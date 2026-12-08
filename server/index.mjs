import { createServer } from 'node:http'
import { loadEnv } from 'vite'
import { createMentorHandler, parseGeminiKeys } from './mentorApi.mjs'

const env = loadEnv('development', process.cwd(), '')
const handleMentor = createMentorHandler({
  apiKeys: parseGeminiKeys(env.GEMINI_API_KEYS),
  model: env.GEMINI_MODEL || 'gemini-3.1-flash-lite'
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
