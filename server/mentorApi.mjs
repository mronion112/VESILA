import { getMentorRole, getMentorTrack } from '../src/data/mentorProfiles.js'

const jsonHeaders = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }

export function parseGeminiKeys(value = '') {
  return [...new Set(String(value).split(/[\n,;]+/).map(key => key.trim()).filter(Boolean))]
}

function sendJson(res, status, payload) {
  res.writeHead(status, jsonHeaders)
  res.end(JSON.stringify(payload))
}

function readJson(req, limit = 48_000) {
  // Vercel's Node.js functions may provide an already parsed request body.
  if (req.body !== undefined) {
    try {
      const parsedBody = typeof req.body === 'string'
        ? req.body
        : typeof Buffer !== 'undefined' && Buffer.isBuffer(req.body)
          ? req.body.toString('utf8')
          : req.body
      if (typeof parsedBody === 'object' && parsedBody !== null) return Promise.resolve(parsedBody)
      if (typeof parsedBody !== 'string') return Promise.resolve({})
      if (parsedBody.length > limit) return Promise.reject(Object.assign(new Error('Request is too large.'), { status: 413 }))
      return Promise.resolve(JSON.parse(parsedBody || '{}'))
    } catch (error) {
      return Promise.reject(Object.assign(new Error(error.status === 413 ? error.message : 'Invalid JSON body.'), { status: error.status || 400 }))
    }
  }

  return new Promise((resolve, reject) => {
    let raw = ''
    req.setEncoding('utf8')
    req.on('data', chunk => {
      raw += chunk
      if (raw.length > limit) {
        reject(Object.assign(new Error('Request is too large.'), { status: 413 }))
        req.destroy()
      }
    })
    req.on('end', () => {
      try { resolve(JSON.parse(raw || '{}')) }
      catch { reject(Object.assign(new Error('Invalid JSON body.'), { status: 400 })) }
    })
    req.on('error', reject)
  })
}

function systemPrompt({ track, role, language, task }) {
  const lang = language === 'vi' ? 'Vietnamese' : 'English'
  return [
    `You are ${track.mentorName}, a ${track.mentorRole.en} mentoring a student in a realistic, simulated company internship.`,
    `Industry: ${track.label.en}. Internship role: ${role.title.en}.`,
    `Persona: ${track.personality}`,
    `Coaching method: ${track.coaching}`,
    `Active job brief: ${role.brief.en}`,
    `Expected evidence: ${role.outputs.en}.`,
    task ? `The student's current company task is ${task.title || 'not selected'} (${task.id || 'no ID'}). Brief: ${task.description || 'No additional task brief supplied.'}. Status: ${task.status || 'unknown'}; days to due date: ${task.dueDays ?? 'unknown'}.` : 'No company task is selected; help the learner work through the chosen job brief.',
    `Reply in ${lang}. Be concise but useful: start with the key point, then give practical steps or a small example, and end with one check or question when needed. Do not claim to approve work, assign real scores, browse sources, or perform actions. Clearly label assumptions. Do not invent facts or test results. Help the learner produce portfolio-ready work while preserving their own authorship.`,
    'This is an educational simulation. For code, avoid exposing secrets and explain how the student can verify the change. For marketing, require evidence for factual or product claims and distinguish campaign hypotheses from measured results.'
  ].join('\n\n')
}

function isQuotaError(status, details) {
  if (status === 429) return true
  return status === 403 && /resource_exhausted|quota|rate.?limit|too many/i.test(details)
}

function isKeyError(status, details) {
  return [400, 401, 403].includes(status) && /api.?key|credential|unauthenticated|permission_denied|access_token_type_unsupported|invalid.?key|revoked|expired/i.test(details)
}

export function createMentorHandler({ apiKeys = [], model = 'gemini-3.1-flash-lite', fetchImpl = fetch } = {}) {
  let nextKeyIndex = 0

  return async function handleMentor(req, res) {
    if (req.method === 'GET') return sendJson(res, 200, { configured: apiKeys.length > 0, model })
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST for Mentor AI.' })
    if (!apiKeys.length) return sendJson(res, 503, { error: 'Gemini keys are not configured. The local demo mentor is still available.' })

    let body
    try { body = await readJson(req) }
    catch (error) { return sendJson(res, error.status || 400, { error: error.message || 'Invalid request.' }) }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return sendJson(res, 400, { error: 'The request body must be a JSON object.' })

    const message = String(body.message || '').trim().slice(0, 6000)
    if (!message) return sendJson(res, 400, { error: 'Write a message for your mentor.' })

    const track = getMentorTrack(body.trackId)
    const role = getMentorRole(track.id, body.roleId)
    const task = body.task && typeof body.task === 'object' ? body.task : null
    const history = Array.isArray(body.history) ? body.history.slice(-8).filter(item => {
      return item && ['user', 'assistant'].includes(item.role) && typeof item.text === 'string'
    }) : []
    const contents = history.map(item => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.text.slice(0, 3000) }]
    }))
    contents.push({ role: 'user', parts: [{ text: message }] })

    const start = nextKeyIndex % apiKeys.length
    nextKeyIndex = (nextKeyIndex + 1) % apiKeys.length
    let lastError = ''
    let failureKind = ''

    for (let attempt = 0; attempt < apiKeys.length; attempt += 1) {
      const apiKey = apiKeys[(start + attempt) % apiKeys.length]
      let response
      try {
        response = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey },
          signal: AbortSignal.timeout(30_000),
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt({ track, role, language: body.language, task }) }] },
            contents,
            generationConfig: { temperature: 0.65, maxOutputTokens: 900 }
          })
        })
      } catch {
        return sendJson(res, 502, { error: 'Gemini could not be reached. Try again in a moment.' })
      }

      const result = await response.json().catch(() => ({}))
      if (response.ok) {
        const reply = (result.candidates?.[0]?.content?.parts || []).map(part => part.text || '').join('').trim()
        if (reply) return sendJson(res, 200, { reply, mode: 'gemini', model })
        lastError = 'Gemini returned an empty response.'
        break
      }

      const details = result.error?.message || ''
      if (isQuotaError(response.status, `${result.error?.status || ''} ${details}`)) {
        lastError = 'All configured Gemini keys reached a quota or rate limit.'
        failureKind = 'quota'
        continue
      }
      if (isKeyError(response.status, `${result.error?.status || ''} ${details}`)) {
        lastError = 'Gemini rejected this API key; trying the next configured key.'
        failureKind = 'key'
        continue
      }
      if (response.status >= 500 && attempt + 1 < apiKeys.length) {
        lastError = 'Gemini is temporarily unavailable.'
        failureKind = 'unavailable'
        continue
      }
      return sendJson(res, 502, { error: 'Gemini could not complete this reply. Check the API model and key configuration.' })
    }

    if (failureKind === 'quota') return sendJson(res, 429, { error: 'All configured Gemini keys reached a quota or rate limit.' })
    if (failureKind === 'key') return sendJson(res, 401, { error: 'Gemini rejected all configured API keys. Replace or re-enable a key in Google AI Studio.' })
    return sendJson(res, 503, { error: lastError || 'Gemini is temporarily unavailable. Please try again.' })
  }
}
