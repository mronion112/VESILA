import { createHmac } from 'node:crypto'

export const MENTOR_REQUESTS_PER_MINUTE = 12
export const MENTOR_REQUESTS_PER_DAY = 120

const sharedWindowScript = `
local minuteCount = tonumber(redis.call('GET', KEYS[1]) or '0')
local dayCount = tonumber(redis.call('GET', KEYS[2]) or '0')
if minuteCount >= tonumber(ARGV[1]) then
  return {0, redis.call('TTL', KEYS[1]), minuteCount, dayCount}
end
if dayCount >= tonumber(ARGV[2]) then
  return {0, redis.call('TTL', KEYS[2]), minuteCount, dayCount}
end
minuteCount = redis.call('INCR', KEYS[1])
if minuteCount == 1 then redis.call('EXPIRE', KEYS[1], ARGV[3]) end
dayCount = redis.call('INCR', KEYS[2])
if dayCount == 1 then redis.call('EXPIRE', KEYS[2], ARGV[4]) end
return {1, 0, minuteCount, dayCount}
`

function getClientAddress(req) {
  const headers = req.headers || {}
  const forwarded = headers['x-forwarded-for'] || headers['x-real-ip'] || ''
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded
  return String(value).split(',')[0].trim().slice(0, 100) || 'unknown'
}

export function createMentorRateLimiter({
  redisUrl = '',
  redisToken = '',
  hashSecret = 'vesila-local-rate-limit',
  fetchImpl = fetch,
  now = Date.now
} = {}) {
  const shared = Boolean(redisUrl && redisToken)
  const buckets = new Map()
  const url = String(redisUrl).replace(/\/+$/, '')

  function identity(req) {
    return createHmac('sha256', hashSecret).update(getClientAddress(req)).digest('hex').slice(0, 32)
  }

  function checkInMemory(id) {
    const timestamp = now()
    const minuteWindow = Math.floor(timestamp / 60_000)
    const dayWindow = Math.floor(timestamp / 86_400_000)
    const current = buckets.get(id)
    const bucket = current && current.dayWindow === dayWindow
      ? { ...current, minuteCount: current.minuteWindow === minuteWindow ? current.minuteCount : 0, minuteWindow }
      : { minuteWindow, minuteCount: 0, dayWindow, dayCount: 0 }

    if (bucket.minuteCount >= MENTOR_REQUESTS_PER_MINUTE) {
      return { allowed: false, retryAfter: Math.max(1, Math.ceil(((minuteWindow + 1) * 60_000 - timestamp) / 1000)) }
    }
    if (bucket.dayCount >= MENTOR_REQUESTS_PER_DAY) {
      return { allowed: false, retryAfter: Math.max(1, Math.ceil(((dayWindow + 1) * 86_400_000 - timestamp) / 1000)) }
    }

    bucket.minuteCount += 1
    bucket.dayCount += 1
    buckets.set(id, bucket)
    if (buckets.size > 5000) {
      for (const [key, value] of buckets) if (value.dayWindow < dayWindow) buckets.delete(key)
      while (buckets.size > 5000) buckets.delete(buckets.keys().next().value)
    }
    return { allowed: true }
  }

  async function checkShared(id) {
    const timestamp = now()
    const minuteWindow = Math.floor(timestamp / 60_000)
    const dayWindow = Math.floor(timestamp / 86_400_000)
    const minuteKey = `vesila:mentor:minute:${id}:${minuteWindow}`
    const dayKey = `vesila:mentor:day:${id}:${dayWindow}`
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: { authorization: `Bearer ${redisToken}`, 'content-type': 'application/json' },
      body: JSON.stringify([
        'EVAL', sharedWindowScript, 2, minuteKey, dayKey,
        MENTOR_REQUESTS_PER_MINUTE, MENTOR_REQUESTS_PER_DAY, 120, 172_800
      ]),
      signal: AbortSignal.timeout(2500)
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok || result.error || !Array.isArray(result.result)) throw new Error('Shared rate limiter unavailable.')
    const [allowed, ttl] = result.result.map(Number)
    return allowed === 1 ? { allowed: true } : { allowed: false, retryAfter: Math.max(1, ttl || 60) }
  }

  return {
    mode: shared ? 'shared' : 'instance',
    async check(req) {
      const id = identity(req)
      if (!shared) return checkInMemory(id)
      try { return await checkShared(id) }
      catch { return { allowed: false, unavailable: true } }
    }
  }
}
