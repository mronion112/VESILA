import { createMentorHandler, parseApiKeys } from '../server/mentorApi.mjs'
import { createMentorRateLimiter } from '../server/mentorRateLimit.mjs'

const tokenHarborKeys = parseApiKeys(process.env.TOKENHARBOR_API_KEYS)
const geminiKeys = parseApiKeys(process.env.GEMINI_API_KEYS)
const handleMentor = createMentorHandler({
  tokenHarborKeys,
  tokenHarborModel: process.env.TOKENHARBOR_MODEL || 'deepseek-v4.1-flash',
  geminiKeys,
  geminiModel: process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
  rateLimiter: createMentorRateLimiter({
    redisUrl: process.env.UPSTASH_REDIS_REST_URL,
    redisToken: process.env.UPSTASH_REDIS_REST_TOKEN,
    hashSecret: process.env.MENTOR_RATE_LIMIT_HASH_SECRET || tokenHarborKeys[0] || geminiKeys[0] || 'vesila-local-rate-limit'
  })
})

export default async function mentor(request, response) {
  try {
    await handleMentor(request, response)
  } catch {
    if (!response.headersSent) response.writeHead(500, { 'content-type': 'application/json; charset=utf-8' })
    response.end(JSON.stringify({ error: 'Mentor service is temporarily unavailable.' }))
  }
}
