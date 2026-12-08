import { defineConfig } from 'vite'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createMentorHandler, parseGeminiKeys } from './server/mentorApi.mjs'

function mentorApiPlugin(env) {
  const handleMentor = createMentorHandler({
    apiKeys: parseGeminiKeys(env.GEMINI_API_KEYS),
    model: env.GEMINI_MODEL || 'gemini-3.1-flash-lite'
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
