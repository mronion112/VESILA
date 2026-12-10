import { createServer } from 'node:http'
import { loadEnv } from 'vite'
import { createMentorHandler, parseApiKeys } from './mentorApi.mjs'
import { createMentorRateLimiter } from './mentorRateLimit.mjs'

const env = loadEnv('development', process.cwd(), '')
const tokenHarborKeys = parseApiKeys(env.TOKENHARBOR_API_KEYS)
const geminiKeys = parseApiKeys(env.GEMINI_API_KEYS)
const handleMentor = createMentorHandler({
  tokenHarborKeys,
  tokenHarborModel: env.TOKENHARBOR_MODEL || 'deepseek-v4.1-flash',
  geminiKeys,
  geminiModel: env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
  rateLimiter: createMentorRateLimiter({
    redisUrl: env.UPSTASH_REDIS_REST_URL,
    redisToken: env.UPSTASH_REDIS_REST_TOKEN,
    hashSecret: env.MENTOR_RATE_LIMIT_HASH_SECRET || tokenHarborKeys[0] || geminiKeys[0] || 'vesila-local-rate-limit'
  })
})
const port = Number(process.env.PORT || env.MENTOR_PORT || 8787)

createServer((req, res) => {
  if (req.url?.split('?')[0] !== '/api/mentor') {
    res.writeHead(404, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ error: 'Not found.' }))
    return
  }
  handleMentor(req, res).catch(() => {
    if (!res.headersSent) res.writeHead(500, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ error: 'Mentor service is temporarily unavailable.' }))
  })
}).listen(port, '0.0.0.0', () => {
  process.stdout.write(`VESILA Mentor API listening on port ${port}\n`)
})
