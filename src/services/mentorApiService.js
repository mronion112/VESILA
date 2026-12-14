function mentorError(result, status, response) {
  const retryAfter = Number(response.headers.get('retry-after')) || 0
  const retryHint = status === 429 && retryAfter > 0
    ? ` Try again in ${retryAfter >= 3600 ? `${Math.ceil(retryAfter / 3600)} hours` : `${retryAfter} seconds`}.`
    : ''
  const error = new Error(`${result.error || `VESI AI Mentor request failed (${status}). Please try again.`}${retryHint}`)
  error.code = result.errorCode || `HTTP_${status}`
  error.retryAfter = retryAfter
  return error
}

function parseSseFrame(frame, onEvent) {
  let event = 'message'
  const data = []
  for (const line of frame.split('\n')) {
    if (line.startsWith('event:')) event = line.slice(6).trim()
    else if (line.startsWith('data:')) data.push(line.slice(5).trimStart())
  }
  if (!data.length) return
  try { onEvent(event, JSON.parse(data.join('\n'))) }
  catch (error) {
    if (error instanceof SyntaxError) return
    throw error
  }
}

export async function requestMentorReply(payload, { onDelta } = {}) {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 52_000)
  try {
    const response = await fetch('/api/mentor', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'text/event-stream' },
      cache: 'no-store',
      signal: controller.signal,
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      const result = await response.json().catch(() => ({}))
      throw mentorError(result, response.status, response)
    }
    if (!response.headers.get('content-type')?.includes('text/event-stream') || !response.body) {
      const result = await response.json().catch(() => ({}))
      if (result.error) throw mentorError(result, response.status, response)
      throw new Error('VESI AI Mentor returned an invalid streaming response. Please try again.')
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let reply = ''
    let completion = null
    let streamError = null
    const handleFrame = (event, data) => {
      if (event === 'delta' && typeof data.text === 'string') {
        reply += data.text
        onDelta?.(data.text)
      } else if (event === 'done') completion = data
      else if (event === 'error') {
        streamError = new Error(data.error || 'VESI AI Mentor could not complete this reply.')
        streamError.code = data.errorCode || 'UPSTREAM_UNAVAILABLE'
      }
    }

    while (true) {
      const { value, done } = await reader.read()
      buffer += decoder.decode(value || new Uint8Array(), { stream: !done }).replaceAll('\r\n', '\n')
      let boundary
      while ((boundary = buffer.indexOf('\n\n')) >= 0) {
        parseSseFrame(buffer.slice(0, boundary), handleFrame)
        buffer = buffer.slice(boundary + 2)
      }
      if (done) break
    }
    if (buffer.trim()) parseSseFrame(buffer, handleFrame)
    if (streamError) throw streamError
    if (!reply.trim() || !completion || completion.mode !== 'vesi-live') {
      throw new Error('VESI AI Mentor ended the stream before completing its reply. Please try again.')
    }
    return { ...completion, reply }
  } catch (error) {
    if (error.name === 'AbortError') {
      const timeoutError = new Error('VESI AI Mentor took too long to respond. Your draft is still here; please try again.')
      timeoutError.code = 'TIMEOUT'
      throw timeoutError
    }
    if (error instanceof TypeError) {
      const networkError = new Error('Could not reach the VESI AI Mentor API. Check the deployment and try again.')
      networkError.code = 'NETWORK_ERROR'
      throw networkError
    }
    throw error
  } finally {
    window.clearTimeout(timeout)
  }
}

export async function checkMentorService() {
  const response = await fetch('/api/mentor', { method: 'GET', cache: 'no-store', signal: AbortSignal.timeout(8_000) })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error('Mentor service is unavailable.')
  return result
}
