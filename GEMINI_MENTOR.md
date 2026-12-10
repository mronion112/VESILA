# VESI AI Mentor — Gemini setup

The Mentor and mock interview use the Gemini API only. Provider credentials stay on the server; a demo reply is never used when a provider request fails.

## Local development

Set `GEMINI_API_KEYS` to up to three comma-separated Gemini API keys and optionally set `GEMINI_MODEL`. The default model is `gemini-3.1-flash-lite`.

Vite reads `.env.vercel` for local Mentor API requests as well as the standard `.env.local` and `.env.development` files. `.env.vercel` is ignored by Git. Never prefix provider keys with `VITE_`.

Run `npm run dev`; the Vite middleware serves `GET` and `POST /api/mentor`.

## Vercel

In **Vercel → Project → Settings → Environment Variables**, add these to the environments you deploy, then redeploy:

- `GEMINI_API_KEYS` — up to three keys separated by commas, without quotes or spaces around commas.
- `GEMINI_MODEL` — optional; defaults to `gemini-3.1-flash-lite`.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` — recommended for shared rate limits across Vercel instances.
- `MENTOR_RATE_LIMIT_HASH_SECRET` — optional random secret for hashing rate-limit identifiers.

The Vercel function has a 60-second maximum duration. The browser request preserves the learner's draft and exposes a retry action when the API fails.

## API behavior

`GET /api/mentor` reports whether keys are present and the selected model. `connection: "not_checked"` means the endpoint has not made a provider request; only a successful chat response confirms live access. `POST /api/mentor` returns `mode: "vesi-live"` on success. Failures include a safe error code and never expose API keys or raw provider payloads.

The endpoint accepts same-origin JSON, caps messages at 4,000 characters and history at six recent messages, and limits requests to 12 per minute and 120 per day. Without Upstash, the limit is in-memory per Vercel instance; with Upstash, it is shared. If configured Redis is unavailable, requests fail closed.

Up to three keys are attempted in order after key-specific access errors or temporary provider failures. A quota response stops the request and returns `429` with a retry delay; Google applies Gemini quotas per project, not per key, so trying more keys from the same project cannot add quota. Check active limits and usage in Google AI Studio if the API returns a quota response.

## Mentor behavior and privacy

The server builds role-specific guidance from `src/data/mentorProfiles.js` and `server/mentorSystemPrompt.mjs` for IT and Marketing. The mentor guides planning, debugging, review, evidence quality, and handover without inventing facts or claiming to grade work. A human mentor remains responsible for official approval.

Conversation history is saved in the learner's browser. New messages, recent history, and selected task context are sent to Gemini for processing. The demo has no account authentication yet; use synthetic examples and avoid personal or confidential data.
