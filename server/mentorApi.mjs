import { getMentorRole, getMentorTrack } from '../src/data/mentorProfiles.js'
import { createMentorRateLimiter } from './mentorRateLimit.mjs'
import { buildMentorSystemPrompt } from './mentorSystemPrompt.mjs'

const jsonHeaders = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
const tokenHarborEndpoint = 'https://tokenharbor.ai/v1/chat/completions'

export function parseApiKeys(value = '') {
  return [...new Set(String(value).split(/[\n,;]+/).map(key => key.trim()).filter(Boolean))]
}

// Keep the previous export available to any local scripts that still import it.
export const parseGeminiKeys = parseApiKeys

function sendJson(res, status, payload, extraHeaders = {}) {
  res.writeHead(status, { ...jsonHeaders, 'x-content-type-options': 'nosniff', ...extraHeaders })
  res.end(JSON.stringify(payload))
}

function readJson(req, limit = 24_000) {
  // Vercel's Node.js functions may provide an already parsed request body.
  if (req.body !== undefined) {
    try {
      const parsedBody = typeof req.body === 'string'
        ? req.body
        : typeof Buffer !== 'undefined' && Buffer.isBuffer(req.body)
          ? req.body.toString('utf8')
          : req.body
      if (typeof parsedBody === 'object' && parsedBody !== null) {
        let serialized
        try { serialized = JSON.stringify(parsedBody) }
        catch { return Promise.reject(Object.assign(new Error('Invalid JSON body.'), { status: 400 })) }
        if (serialized.length > limit) return Promise.reject(Object.assign(new Error('Request is too large.'), { status: 413 }))
        return Promise.resolve(parsedBody)
      }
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

function isGeminiQuotaError(status, details) {
  return status === 429 || (status === 403 && /resource_exhausted|quota|rate.?limit|too many/i.test(details))
}

function isGeminiKeyError(status, details) {
  return [400, 401, 403].includes(status) && /api.?key|credential|unauthenticated|permission_denied|access_token_type_unsupported|invalid.?key|revoked|expired/i.test(details)
}

function shouldRotateTokenHarborKey(status, details) {
  return [401, 402, 403, 429].includes(status)
    || /invalid_api_key|insufficient_quota|rate.?limit|credit|balance|payment_required/i.test(details)
}

function extractOpenAiReply(result) {
  const content = result?.choices?.[0]?.message?.content
  if (typeof content === 'string') return content.trim()
  if (Array.isArray(content)) return content.map(item => typeof item === 'string' ? item : item?.text || '').join('').trim()
  return ''
}

function makeContents(history, message) {
  const contents = history.map(item => ({
    role: item.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: item.text.slice(0, 1800) }]
  }))
  contents.push({ role: 'user', parts: [{ text: message }] })
  return contents
}

function makeOpenAiMessages(contents, systemPrompt) {
  return [
    { role: 'system', content: systemPrompt },
    ...contents.map(item => ({ role: item.role === 'model' ? 'assistant' : 'user', content: item.parts.map(part => part.text || '').join('') }))
  ]
}

export function createMentorHandler({
  tokenHarborKeys = [],
  tokenHarborModel = 'deepseek-v4.1-flash',
  geminiKeys = [],
  geminiModel = 'gemini-3.1-flash-lite',
  // Backward-compatible options for an older local server config.
  apiKeys = [],
  model,
  fetchImpl = fetch,
  rateLimiter = createMentorRateLimiter()
} = {}) {
  const configuredTokenHarborKeys = tokenHarborKeys.length ? tokenHarborKeys : []
  const configuredGeminiKeys = geminiKeys.length ? geminiKeys : apiKeys
  const selectedGeminiModel = model || geminiModel
  let nextTokenHarborKeyIndex = 0
  let nextGeminiKeyIndex = 0

  return async function handleMentor(req, res) {
    const primaryProvider = configuredTokenHarborKeys.length ? 'tokenharbor' : configuredGeminiKeys.length ? 'gemini' : 'demo'
    const primaryModel = primaryProvider === 'tokenharbor' ? tokenHarborModel : primaryProvider === 'gemini' ? selectedGeminiModel : ''
    if (req.method === 'GET') {
      return sendJson(res, 200, {
        configured: primaryProvider !== 'demo',
        provider: primaryProvider,
        model: primaryModel,
        fallbackConfigured: Boolean(configuredTokenHarborKeys.length && configuredGeminiKeys.length),
        rateLimit: rateLimiter.mode
      })
    }
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST for Mentor AI.' })
    if (!configuredTokenHarborKeys.length && !configuredGeminiKeys.length) {
      return sendJson(res, 503, { error: 'No AI provider keys are configured. The local demo mentor is still available.' })
    }

    const contentType = String(req.headers?.['content-type'] || '')
    if (!/^application\/json(?:\s*;|$)/i.test(contentType)) return sendJson(res, 415, { error: 'Send Mentor AI requests as application/json.' })
    const origin = req.headers?.origin
    if (origin) {
      const requestHost = req.headers?.['x-forwarded-host'] || req.headers?.host
      let originHost = ''
      try { originHost = new URL(origin).host.toLowerCase() } catch { /* Invalid Origin is rejected below. */ }
      if (!originHost || !requestHost || originHost !== String(requestHost).toLowerCase()) {
        return sendJson(res, 403, { error: 'This origin is not allowed to use the Mentor AI service.' })
      }
    }

    const limit = await rateLimiter.check(req)
    if (limit.unavailable) return sendJson(res, 503, { error: 'The Mentor AI request limit is temporarily unavailable. Please try again.' })
    if (!limit.allowed) return sendJson(res, 429, { error: 'You have reached the Mentor AI demo limit. Please try again later.' }, { 'retry-after': String(limit.retryAfter || 60) })

    let body
    try { body = await readJson(req) }
    catch (error) { return sendJson(res, error.status || 400, { error: error.message || 'Invalid request.' }) }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return sendJson(res, 400, { error: 'The request body must be a JSON object.' })

    const message = typeof body.message === 'string' ? body.message.trim() : ''
    if (!message) return sendJson(res, 400, { error: 'Write a message for your mentor.' })
    if (message.length > 4000) return sendJson(res, 413, { error: 'Keep each Mentor AI message under 4,000 characters.' })

    const track = getMentorTrack(body.trackId)
    const role = getMentorRole(track.id, body.roleId)
    const taskInput = body.task && typeof body.task === 'object' && !Array.isArray(body.task) ? body.task : null
    const task = taskInput ? {
      id: typeof taskInput.id === 'string' ? taskInput.id.slice(0, 80) : '',
      title: typeof taskInput.title === 'string' ? taskInput.title.slice(0, 180) : '',
      description: typeof taskInput.description === 'string' ? taskInput.description.slice(0, 1200) : '',
      status: typeof taskInput.status === 'string' ? taskInput.status.slice(0, 80) : '',
      dueDays: Number.isFinite(taskInput.dueDays) ? taskInput.dueDays : null,
      progress: Number.isFinite(taskInput.progress) ? taskInput.progress : null,
      competency: Number.isFinite(taskInput.competency) ? taskInput.competency : null
    } : null
    const history = Array.isArray(body.history) ? body.history.slice(-6).filter(item => {
      return item && ['user', 'assistant'].includes(item.role) && typeof item.text === 'string' && item.text.trim()
    }) : []
    const contents = makeContents(history, message)
    const systemPrompt = buildMentorSystemPrompt({ track, role, language: body.language, task })

    let tokenHarborFailure = ''
    let tokenHarborFailureStatus = 502
    if (configuredTokenHarborKeys.length) {
      const start = nextTokenHarborKeyIndex % configuredTokenHarborKeys.length
      nextTokenHarborKeyIndex = (nextTokenHarborKeyIndex + 1) % configuredTokenHarborKeys.length

      for (let attempt = 0; attempt < configuredTokenHarborKeys.length; attempt += 1) {
        const apiKey = configuredTokenHarborKeys[(start + attempt) % configuredTokenHarborKeys.length]
        let response
        try {
          response = await fetchImpl(tokenHarborEndpoint, {
            method: 'POST',
            headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
            signal: AbortSignal.timeout(25_000),
            body: JSON.stringify({
              model: tokenHarborModel,
              messages: makeOpenAiMessages(contents, systemPrompt),
              temperature: 0.55,
              max_tokens: 800
            })
          })
        } catch {
          tokenHarborFailure = 'Token Harbor could not be reached.'
          tokenHarborFailureStatus = 502
          break
        }

        const result = await response.json().catch(() => ({}))
        const reply = response.ok ? extractOpenAiReply(result) : ''
        if (response.ok && reply) return sendJson(res, 200, { reply, mode: 'tokenharbor', provider: 'Token Harbor', model: tokenHarborModel })

        const details = String(result.error?.message || result.message || '')
        tokenHarborFailureStatus = response.status || 502
        tokenHarborFailure = response.ok ? 'Token Harbor returned an empty response.' : 'Token Harbor could not complete this reply.'
        if (!shouldRotateTokenHarborKey(response.status, details)) break
      }
    }

    // Gemini is an explicit secondary provider. It only runs after all configured Token Harbor keys fail.
    if (configuredGeminiKeys.length) {
      const start = nextGeminiKeyIndex % configuredGeminiKeys.length
      nextGeminiKeyIndex = (nextGeminiKeyIndex + 1) % configuredGeminiKeys.length
      let lastGeminiError = ''
      let geminiFailureKind = ''

      for (let attempt = 0; attempt < configuredGeminiKeys.length; attempt += 1) {
        const apiKey = configuredGeminiKeys[(start + attempt) % configuredGeminiKeys.length]
        let response
        try {
          response = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedGeminiModel)}:generateContent`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey },
            signal: AbortSignal.timeout(25_000),
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents,
              generationConfig: { temperature: 0.55, maxOutputTokens: 800 }
            })
          })
        } catch {
          lastGeminiError = 'Gemini could not be reached.'
          break
        }

        const result = await response.json().catch(() => ({}))
        if (response.ok) {
          const reply = (result.candidates?.[0]?.content?.parts || []).map(part => part.text || '').join('').trim()
          if (reply) return sendJson(res, 200, { reply, mode: 'gemini', provider: 'Gemini', model: selectedGeminiModel })
          lastGeminiError = 'Gemini returned an empty response.'
          break
        }

        const details = `${result.error?.status || ''} ${result.error?.message || ''}`
        if (isGeminiQuotaError(response.status, details)) {
          lastGeminiError = 'All configured Gemini keys reached a quota or rate limit.'
          geminiFailureKind = 'quota'
          continue
        }
        if (isGeminiKeyError(response.status, details)) {
          lastGeminiError = 'Gemini rejected this API key.'
          geminiFailureKind = 'key'
          continue
        }
        lastGeminiError = 'Gemini could not complete this reply.'
        break
      }

      if (geminiFailureKind === 'quota') return sendJson(res, 429, { error: 'All configured Gemini keys reached a quota or rate limit.' })
      if (geminiFailureKind === 'key') return sendJson(res, 401, { error: 'Gemini rejected all configured API keys. Replace or re-enable a key in Google AI Studio.' })
      return sendJson(res, 502, { error: tokenHarborFailure ? `${tokenHarborFailure} Gemini fallback is also unavailable.` : lastGeminiError || 'Gemini is temporarily unavailable. Please try again.' })
    }

    if (tokenHarborFailureStatus === 429) return sendJson(res, 429, { error: 'All configured Token Harbor keys reached a rate limit or model allowance.' })
    if ([401, 402, 403].includes(tokenHarborFailureStatus)) return sendJson(res, 401, { error: 'Token Harbor rejected all configured keys or their balance is unavailable.' })
    return sendJson(res, 502, { error: tokenHarborFailure || 'Token Harbor could not complete this reply. Check the model and API key configuration.' })
  }
}
