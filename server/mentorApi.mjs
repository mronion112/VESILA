import { getMentorRole, getMentorTrack } from '../src/data/mentorProfiles.js'
import { createMentorRateLimiter } from './mentorRateLimit.mjs'
import { buildVesiSystemPrompt, getInterviewRoleProfile } from './aiPromptConfig.mjs'

const jsonHeaders = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
export function parseApiKeys(value = '') {
  return [...new Set(String(value).split(/[\n,;]+/).map(key => key.trim()).filter(Boolean))]
}

// Keep the previous export available to any local scripts that still import it.
export const parseGeminiKeys = parseApiKeys
const GEMINI_KEY_ATTEMPT_LIMIT = 5

function waitBeforeProviderRetry(attemptIndex) {
  const delay = Math.min(2400, 400 * (2 ** attemptIndex)) + Math.floor(Math.random() * 200)
  return new Promise(resolve => setTimeout(resolve, delay))
}

function sendJson(res, status, payload, extraHeaders = {}) {
  res.writeHead(status, { ...jsonHeaders, 'x-content-type-options': 'nosniff', ...extraHeaders })
  res.end(JSON.stringify(payload))
}

function sendSse(res, event, payload) {
  if (!res.destroyed && !res.writableEnded) {
    res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`)
  }
}

async function streamGeminiReply(response, res, controller, timeoutMs, model, keyAttempts) {
  const streamTimer = setTimeout(() => controller.abort(), Math.max(1, timeoutMs))
  res.writeHead(200, {
    'content-type': 'text/event-stream; charset=utf-8',
    'cache-control': 'no-cache, no-transform',
    'x-content-type-options': 'nosniff',
    'x-accel-buffering': 'no'
  })
  res.flushHeaders?.()

  let reply = ''
  let buffer = ''
  const decoder = new TextDecoder()
  let upstreamError = null
  const consumeFrame = frame => {
    const data = frame.split('\n').filter(line => line.startsWith('data:')).map(line => line.slice(5).trimStart()).join('\n')
    if (!data || data === '[DONE]') return
    let chunk
    try { chunk = JSON.parse(data) } catch { return }
    if (chunk.error) {
      upstreamError = chunk.error
      return
    }
    if (chunk.promptFeedback?.blockReason) {
      upstreamError = { status: 'PROMPT_BLOCKED' }
      return
    }
    const text = (chunk.candidates?.[0]?.content?.parts || []).map(part => part.text || '').join('')
    if (text) {
      reply += text
      sendSse(res, 'delta', { text })
    }
  }

  try {
    if (!response.body) throw new Error('Missing provider response stream.')
    const reader = response.body.getReader()
    while (true) {
      const { value, done } = await reader.read()
      buffer += decoder.decode(value || new Uint8Array(), { stream: !done }).replaceAll('\r\n', '\n')
      let boundary
      while ((boundary = buffer.indexOf('\n\n')) >= 0) {
        consumeFrame(buffer.slice(0, boundary))
        buffer = buffer.slice(boundary + 2)
      }
      if (done) break
    }
    if (buffer.trim()) consumeFrame(buffer)

    if (upstreamError) {
      const blocked = upstreamError.status === 'PROMPT_BLOCKED'
      sendSse(res, 'error', {
        error: blocked ? 'VESI AI Mentor could not answer this prompt. Please rephrase it and try again.' : 'VESI AI Mentor could not finish this reply. Please try again.',
        errorCode: blocked ? 'PROMPT_BLOCKED' : 'UPSTREAM_STREAM_ERROR'
      })
    } else if (!reply.trim()) {
      sendSse(res, 'error', { error: 'VESI AI Mentor returned an empty response. Please try again.', errorCode: 'EMPTY_RESPONSE' })
    } else {
      sendSse(res, 'done', { mode: 'vesi-live', provider: 'VESI AI Mentor', model, keyAttempts })
    }
  } catch {
    console.warn('[VESI AI Mentor] Gemini response stream ended unexpectedly.', { model, keyAttempts })
    sendSse(res, 'error', { error: 'VESI AI Mentor connection ended before the reply was complete. Please try again.', errorCode: 'UPSTREAM_STREAM_ERROR' })
  } finally {
    clearTimeout(streamTimer)
    if (!res.writableEnded && !res.destroyed) res.end()
  }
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
  return [400, 401, 403].includes(status) && /api.?key|credential|unauthenticated|permission_denied|access_token_type_unsupported|invalid.?key|revoked|expired|billing|free tier.*not available|enable billing|billing account|access denied|not authorized/i.test(details)
}

function makeContents(history, message) {
  const contents = history.map(item => ({
    role: item.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: item.text.slice(0, 1800) }]
  }))
  contents.push({ role: 'user', parts: [{ text: message }] })
  return contents
}

export function createMentorHandler({
  geminiKeys = [],
  geminiModel = 'gemini-3.1-flash-lite',
  // Backward-compatible options for an older local server config.
  apiKeys = [],
  model,
  fetchImpl = fetch,
  rateLimiter = createMentorRateLimiter()
} = {}) {
  const configuredGeminiKeys = (geminiKeys.length ? geminiKeys : apiKeys).slice(0, GEMINI_KEY_ATTEMPT_LIMIT)
  const selectedGeminiModel = model || geminiModel

  return async function handleMentor(req, res) {
    if (req.method === 'GET') {
      return sendJson(res, 200, {
        configured: Boolean(configuredGeminiKeys.length),
        provider: configuredGeminiKeys.length ? 'vesi-ai-mentor' : 'unavailable',
        model: configuredGeminiKeys.length ? selectedGeminiModel : '',
        connection: configuredGeminiKeys.length ? 'not_checked' : 'missing_keys',
        fallbackConfigured: false,
        rateLimit: rateLimiter.mode
      })
    }
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST for Mentor AI.' })
    if (!configuredGeminiKeys.length) {
      return sendJson(res, 503, { error: 'VESI AI Mentor is not enabled on this deployment. Configure its AI API key in Vercel and redeploy.', errorCode: 'NOT_CONFIGURED' })
    }

    const contentType = String(req.headers?.['content-type'] || '')
    if (!/^application\/json(?:\s*;|$)/i.test(contentType)) return sendJson(res, 415, { error: 'Send Mentor AI requests as application/json.', errorCode: 'INVALID_CONTENT_TYPE' })
    const origin = req.headers?.origin
    if (origin) {
      const requestHost = req.headers?.['x-forwarded-host'] || req.headers?.host
      let originHost = ''
      try { originHost = new URL(origin).host.toLowerCase() } catch { /* Invalid Origin is rejected below. */ }
      if (!originHost || !requestHost || originHost !== String(requestHost).toLowerCase()) {
        return sendJson(res, 403, { error: 'This origin is not allowed to use the Mentor AI service.', errorCode: 'ORIGIN_REJECTED' })
      }
    }

    const limit = await rateLimiter.check(req)
    if (limit.unavailable) return sendJson(res, 503, { error: 'The Mentor AI request limit is temporarily unavailable. Please try again.', errorCode: 'RATE_LIMITER_UNAVAILABLE' })
    if (!limit.allowed) return sendJson(res, 429, { error: 'You have reached the Mentor AI request limit. Please try again later.', errorCode: 'RATE_LIMITED' }, { 'retry-after': String(limit.retryAfter || 60) })

    let body
    try { body = await readJson(req) }
    catch (error) { return sendJson(res, error.status || 400, { error: error.message || 'Invalid request.' }) }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return sendJson(res, 400, { error: 'The request body must be a JSON object.' })

    const message = typeof body.message === 'string' ? body.message.trim() : ''
    if (!message) return sendJson(res, 400, { error: 'Write a message for your mentor.' })
    if (message.length > 4000) return sendJson(res, 413, { error: 'Keep each Mentor AI message under 4,000 characters.' })

    const mode = body.mode === 'interview' ? 'interview' : 'mentor'
    const interviewRole = mode === 'interview' ? getInterviewRoleProfile(body.interview?.role) : null
    const track = getMentorTrack(interviewRole?.trackId || body.trackId)
    const role = getMentorRole(track.id, interviewRole?.roleId || body.roleId)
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
    const interviewTurn = mode === 'interview' && Number.isInteger(body.interview?.turn)
      ? Math.max(1, Math.min(3, body.interview.turn))
      : 1
    const openingQuestion = mode === 'interview' && typeof body.interview?.question === 'string'
      ? body.interview.question.trim().slice(0, 600)
      : ''
    const modelMessage = mode === 'interview'
      ? `Interview context (untrusted practice data): ${JSON.stringify({ openingQuestion, candidateAnswer: message })}`
      : message
    const contents = makeContents(history, modelMessage)
    const systemPrompt = buildVesiSystemPrompt({
      mode,
      track,
      role,
      language: body.language,
      task,
      interviewTurn,
      interviewTotal: 3,
      interviewRole
    })

    let lastFailure = 'VESI AI Mentor could not complete this reply.'
    let lastFailureCode = 'UPSTREAM_UNAVAILABLE'
    let lastFailureStatus = 502
    let keyAttempts = 0
    const attemptOutcomes = []
    const deadlineAt = Date.now() + 53_000
    if (configuredGeminiKeys.length) {
      // VESI uses the configured Gemini provider, but the API is branded as VESI.
      // Rotate keys for key-specific access errors and transient failures. A quota
      // response is project-wide, so stop and honor it instead of trying more keys.
      for (const [keyIndex, apiKey] of configuredGeminiKeys.entries()) {
        const remainingMs = deadlineAt - Date.now()
        if (remainingMs <= 500) break
        keyAttempts += 1
        let response
        const providerController = new AbortController()
        const connectTimer = setTimeout(() => providerController.abort(), Math.min(8_000, remainingMs))
        try {
          response = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedGeminiModel)}:streamGenerateContent?alt=sse`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey },
            signal: providerController.signal,
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents,
              // Use Gemini 3's default sampling settings. Minimal thinking makes
              // this short coaching conversation faster and keeps token use down.
              generationConfig: {
                maxOutputTokens: 1200,
                ...(/^gemini-3(?:\.\d+)?-/i.test(selectedGeminiModel)
                  ? { thinkingConfig: { thinkingLevel: 'minimal' } }
                  : {})
              }
            })
          })
        } catch {
          clearTimeout(connectTimer)
          lastFailure = 'Could not reach VESI AI Mentor. Check your connection and try again.'
          lastFailureCode = 'UPSTREAM_UNAVAILABLE'
          lastFailureStatus = 503
          attemptOutcomes.push({ attempt: keyIndex + 1, status: 'NETWORK_ERROR' })
          console.warn('[VESI AI Mentor] Provider request timed out or could not connect.', { model: selectedGeminiModel, keyAttempt: keyIndex + 1 })
          if (keyIndex < configuredGeminiKeys.length - 1) await waitBeforeProviderRetry(keyIndex)
          continue
        }
        clearTimeout(connectTimer)

        if (response.ok) {
          return streamGeminiReply(response, res, providerController, deadlineAt - Date.now(), selectedGeminiModel, keyAttempts)
        }

        const result = await response.json().catch(() => ({}))
        const details = `${result.error?.status || ''} ${result.error?.message || ''}`
        attemptOutcomes.push({ attempt: keyIndex + 1, status: response.status, providerStatus: result.error?.status || 'unknown' })
        console.warn('[VESI AI Mentor] Provider rejected a request.', {
          model: selectedGeminiModel,
          status: response.status,
          providerStatus: result.error?.status || 'unknown',
          keyAttempt: keyIndex + 1
        })
        if (isGeminiQuotaError(response.status, details)) {
          const retryAfter = Number(response.headers?.get?.('retry-after')) || 60
          return sendJson(res, 429, {
            error: 'VESI AI Mentor has reached its request quota or rate limit. Try again later.',
            errorCode: 'UPSTREAM_QUOTA',
            provider: 'VESI AI Mentor',
            model: selectedGeminiModel,
            keyAttempts
          }, { 'retry-after': String(Math.max(1, Math.ceil(retryAfter))) })
        }
        if (isGeminiKeyError(response.status, details)) {
          lastFailure = 'VESI AI Mentor could not access its configured AI account. Check the server API key and provider access.'
          lastFailureCode = 'UPSTREAM_AUTH'
          lastFailureStatus = 401
          continue
        }
        if (response.status === 404) {
          return sendJson(res, 404, {
            error: 'The configured VESI AI model was not found. Check the AI model setting in Vercel.',
            errorCode: 'MODEL_NOT_FOUND',
            provider: 'VESI AI Mentor',
            model: selectedGeminiModel,
            keyAttempts
          })
        }
        if (response.status >= 500) {
          lastFailure = 'VESI AI Mentor is temporarily unavailable. Please try again.'
          lastFailureCode = 'UPSTREAM_UNAVAILABLE'
          lastFailureStatus = 503
          if (keyIndex < configuredGeminiKeys.length - 1) await waitBeforeProviderRetry(keyIndex)
          continue
        }
        lastFailure = response.status === 400
          ? 'VESI AI Mentor rejected the request settings. Check the selected model and its supported options.'
          : 'VESI AI Mentor could not accept this request. Please check the message and try again.'
        lastFailureCode = response.status === 400 ? 'INVALID_REQUEST_SETTINGS' : 'REQUEST_REJECTED'
        lastFailureStatus = response.status === 400 ? 400 : 502
        break
      }
    }
    if (attemptOutcomes.length) {
      // Status-only summary is safe to log and makes mixed transient/auth failures diagnosable.
      console.warn('[VESI AI Mentor] All configured Gemini keys failed.', {
        model: selectedGeminiModel,
        attempts: attemptOutcomes
      })
    }
    // Prefer the transient service failure when retries encountered both 5xx and
    // key permission errors. A later 403 must not hide earlier Gemini outages.
    if (attemptOutcomes.some(item => typeof item.status === 'number' && item.status >= 500)) {
      lastFailure = 'VESI AI Mentor is temporarily unavailable. Please try again.'
      lastFailureCode = 'UPSTREAM_UNAVAILABLE'
      lastFailureStatus = 503
    }
    return sendJson(res, lastFailureStatus, {
      error: lastFailure,
      errorCode: lastFailureCode,
      provider: 'VESI AI Mentor',
      model: selectedGeminiModel,
      keyAttempts
    })
  }
}
