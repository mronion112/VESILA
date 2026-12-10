export async function requestMentorReply(payload) {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 52_000)
  try {
    const response = await fetch('/api/mentor', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      cache: 'no-store',
      signal: controller.signal,
      body: JSON.stringify(payload)
    })

    const result = await response.json().catch(() => ({}))
    if (!response.ok) {
      const retryAfter = Number(response.headers.get('retry-after')) || 0
      const retryHint = response.status === 429 && retryAfter > 0
        ? ` Try again in ${retryAfter >= 3600 ? `${Math.ceil(retryAfter / 3600)} hours` : `${retryAfter} seconds`}.`
        : ''
      const error = new Error(`${result.error || `VESI AI Mentor request failed (${response.status}). Please try again.`}${retryHint}`)
      error.code = result.errorCode || `HTTP_${response.status}`
      error.retryAfter = retryAfter
      throw error
    }
    if (result.mode !== 'vesi-live' || typeof result.reply !== 'string' || !result.reply.trim()) {
      throw new Error('VESI AI Mentor returned an invalid response. Please try again.')
    }
    return result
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
