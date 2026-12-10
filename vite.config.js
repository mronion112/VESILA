import { defineConfig } from 'vite'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createMentorHandler, parseApiKeys } from './server/mentorApi.mjs'
import { createMentorRateLimiter } from './server/mentorRateLimit.mjs'

function mentorApiPlugin(env) {
  const handleMentor = createMentorHandler({
    geminiKeys: parseApiKeys(env.GEMINI_API_KEYS),
    geminiModel: env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
    rateLimiter: createMentorRateLimiter({
      redisUrl: env.UPSTASH_REDIS_REST_URL,
      redisToken: env.UPSTASH_REDIS_REST_TOKEN,
      hashSecret: env.MENTOR_RATE_LIMIT_HASH_SECRET || env.GEMINI_API_KEYS?.split(/[\n,;]+/)[0] || 'vesila-local-rate-limit'
    })
  })

  return {
    name: 'vesila-mentor-api',
    configureServer(server) {
      server.middlewares.use('/api/mentor', (req, res, next) => {
        if (req.method !== 'POST' && req.method !== 'GET') return next()
        handleMentor(req, res).catch(() => {
          if (!res.headersSent) res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' })
          res.end(JSON.stringify({ error: 'VESI AI Mentor is temporarily unavailable.', errorCode: 'SERVER_ERROR' }))
        })
      })
    }
  }
}

export default defineConfig(({ mode }) => {
  // The project provides .env.vercel for deployment setup. Vite does not load
  // custom mode files unless that mode is selected, so merge it for local chat too.
  const env = {
    ...loadEnv('vercel', process.cwd(), ''),
    ...loadEnv(mode, process.cwd(), '')
  }
  return { plugins: [react(), mentorApiPlugin(env)] }
})
