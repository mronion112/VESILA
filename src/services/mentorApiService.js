export async function requestMentorReply(payload) {
  const response = await fetch('/api/mentor', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  })

  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || 'Mentor service is unavailable.')
  return result
}

export async function checkMentorService() {
  const response = await fetch('/api/mentor', { method: 'GET', cache: 'no-store' })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error('Mentor service is unavailable.')
  return result
}
