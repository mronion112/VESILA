import { createMentorHandler, parseGeminiKeys } from '../server/mentorApi.mjs'

const handleMentor = createMentorHandler({
  apiKeys: parseGeminiKeys(process.env.GEMINI_API_KEYS),
  model: process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite'
})

export default async function mentor(request, response) {
  try {
    await handleMentor(request, response)
  } catch {
    if (!response.headersSent) response.writeHead(500, { 'content-type': 'application/json; charset=utf-8' })
    response.end(JSON.stringify({ error: 'Mentor service is temporarily unavailable.' }))
  }
}
