# VESI AI Mentor — Gemini setup

The Mentor and mock interview use the Gemini API only. Provider credentials stay on the server; a demo reply is never used when a provider request fails.

## Local development

Set `GEMINI_API_KEYS` to up to five comma-separated Gemini API keys and optionally set `GEMINI_MODEL`. The default model is `gemini-3.1-flash-lite`.

Vite reads `.env.vercel` for local Mentor API requests as well as the standard `.env.local` and `.env.development` files. `.env.vercel` is ignored by Git. Never prefix provider keys with `VITE_`.

Run `npm run dev`; the Vite middleware serves `GET` and `POST /api/mentor`.

## Vercel

In **Vercel → Project → Settings → Environment Variables**, add these to the environments you deploy, then redeploy:

- `GEMINI_API_KEYS` — up to five keys separated by commas, without quotes or spaces around commas.
- `GEMINI_MODEL` — optional; defaults to `gemini-3.1-flash-lite`.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` — recommended for shared rate limits across Vercel instances.
- `MENTOR_RATE_LIMIT_HASH_SECRET` — optional random secret for hashing rate-limit identifiers.

The Vercel function has a 60-second maximum duration. The stream is capped below that limit, and the browser preserves the learner's draft and exposes a retry action when the API fails.

## API behavior

`GET /api/mentor` reports whether keys are present and the selected model. `connection: "not_checked"` means the endpoint has not made a provider request; only a successful chat response confirms live access. `POST /api/mentor` streams `delta`, `done`, or `error` server-sent events (SSE); the browser renders each text delta as it arrives. Failures never expose API keys or raw provider payloads.

The endpoint accepts same-origin JSON, caps messages at 4,000 characters and history at six recent messages, and limits requests to 12 per minute and 120 per day. Without Upstash, the limit is in-memory per Vercel instance; with Upstash, it is shared. If configured Redis is unavailable, requests fail closed.

Up to five keys are attempted in order after key-specific access errors or temporary provider failures. Temporary network and provider errors use a short exponential delay before the next key. A quota response stops the request and returns `429` with a retry delay; Google applies Gemini quotas per project, not per key, so trying more keys from the same project cannot add quota. Check active limits and usage in Google AI Studio if the API returns a quota response.

## Prompt configuration and privacy

All runtime system prompt rules are maintained in `server/aiPromptConfig.mjs`. It contains shared professional and safety rules, separate AI Mentor and mock interview modes, IT and Marketing guidance, and role-specific interview guidance. The server selects the prompt mode and role profile; prompt instructions are not sent from the browser. The mentor guides planning, debugging, review, evidence quality, and handover without inventing facts or claiming to grade work. A human mentor remains responsible for official approval.

Conversation history is saved in the learner's browser. New messages, recent history, and selected task context are sent to Gemini for processing. The demo has no account authentication yet; use synthetic examples and avoid personal or confidential data.
