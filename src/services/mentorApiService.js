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
    if (!response.ok) throw new Error(result.error || `VESI AI Mentor request failed (${response.status}). Please try again.`)
    if (result.mode !== 'gemini' || typeof result.reply !== 'string' || !result.reply.trim()) {
      throw new Error('VESI AI Mentor returned an invalid response. Please try again.')
    }
    return result
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('VESI AI Mentor took too long to respond. Your draft is still here; please try again.')
    if (error instanceof TypeError) throw new Error('Could not reach the Mentor API. Check the deployment and try again.')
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
