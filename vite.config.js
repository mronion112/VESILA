import { defineConfig } from 'vite'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createMentorHandler, parseApiKeys } from './server/mentorApi.mjs'
import { createMentorRateLimiter } from './server/mentorRateLimit.mjs'

function mentorApiPlugin(env) {
  const handleMentor = createMentorHandler({
    tokenHarborKeys: parseApiKeys(env.TOKENHARBOR_API_KEYS),
    tokenHarborModel: env.TOKENHARBOR_MODEL || 'deepseek-v4.1-flash',
    geminiKeys: parseApiKeys(env.GEMINI_API_KEYS),
    geminiModel: env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
    rateLimiter: createMentorRateLimiter({
      redisUrl: env.UPSTASH_REDIS_REST_URL,
      redisToken: env.UPSTASH_REDIS_REST_TOKEN,
      hashSecret: env.MENTOR_RATE_LIMIT_HASH_SECRET || env.TOKENHARBOR_API_KEYS?.split(/[\n,;]+/)[0] || env.GEMINI_API_KEYS?.split(/[\n,;]+/)[0] || 'vesila-local-rate-limit'
    })
  })

  return {
    name: 'vesila-mentor-api',
    configureServer(server) {
      server.middlewares.use('/api/mentor', (req, res, next) => {
        if (req.method !== 'POST' && req.method !== 'GET') return next()
        handleMentor(req, res).catch(() => {
          if (!res.headersSent) res.writeHead(500, { 'content-type': 'application/json' })
          res.end(JSON.stringify({ error: 'Mentor service is temporarily unavailable.' }))
        })
      })
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return { plugins: [react(), mentorApiPlugin(env)] }
})
