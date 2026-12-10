# VESILA Mentor AI — local and Vercel setup

## Local preview

1. Copy `.env.example` to `.env.local`.
2. Set `TOKENHARBOR_API_KEYS` to one or more server-side Token Harbor keys, separated by commas. Token Harbor is the primary provider.
3. Set `GEMINI_API_KEYS` to one or more Gemini keys if you want Gemini to be the secondary provider.
4. Keep `.env.local` private. Never use a `VITE_` prefix for secrets.
5. Run `npm run dev`. Vite serves the Mentor API at `/api/mentor`.

The default primary model is `deepseek-v4.1-flash` through Token Harbor. This is the standard Flash model, suitable for short mentor replies. Set `TOKENHARBOR_MODEL` only to an ID currently listed in Token Harbor's catalog. Gemini fallback defaults to `gemini-3.1-flash-lite`.

## Vercel deployment

In **Vercel → Project → Settings → Environment Variables**, add the variables below for **Production** and **Preview** (and Development if you use Vercel CLI). Save, then redeploy:

- `TOKENHARBOR_API_KEYS` — primary provider. Comma-separated keys; the server rotates between them when a key is rejected, has no balance, or is rate-limited.
- `TOKENHARBOR_MODEL` — optional. Defaults to `deepseek-v4.1-flash`.
- `GEMINI_API_KEYS` — optional secondary provider. Gemini is attempted only after Token Harbor fails.
- `GEMINI_MODEL` — optional. Defaults to `gemini-3.1-flash-lite`.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` — recommended for shared rate limits across Vercel function instances.
- `MENTOR_RATE_LIMIT_HASH_SECRET` — optional secret used to pseudonymize IP-based rate-limit identifiers. If omitted, the first configured provider key is used as the HMAC secret.

Use commas between keys in each environment variable; do not include quotes. Set a spending limit for each Token Harbor key in its dashboard. Vercel already configures the Mentor function for up to 60 seconds.

The API caps a client at 12 requests per minute and 120 per day. Without Upstash Redis, it uses an in-memory per-instance limit. That fallback works for a preview, but limits are not shared across serverless instances. With Upstash configured, a single atomic Redis script enforces the shared limits. If configured Redis is unavailable, the API fails closed with a temporary 503 instead of sending an unmetered provider request.

The function accepts same-origin JSON POST requests, checks browser Origin against the request host, caps messages at 4,000 characters and history at six recent messages, and does not return keys. `GET /api/mentor` reports the active provider and model, plus whether Gemini fallback is configured; it never returns a key or key count. `rateLimit` is `shared` or `instance`.

## Mentor behavior

The server builds a role-specific system prompt from `src/data/mentorProfiles.js` and `server/mentorSystemPrompt.mjs`. IT guidance covers requirements, implementation planning, debugging, review, verification, and basic security. Marketing guidance separates evidence from assumptions and avoids invented market data or unverified product claims. Both tracks coach the learner, label uncertainty, avoid doing the whole assignment, and leave official grading and approval to a human mentor. The same prompt is sent to the primary provider and Gemini fallback.

Student messages, recent conversation history, and selected task context are sent to Token Harbor and then the routed DeepSeek model when the primary provider is enabled. Gemini receives the request only after Token Harbor cannot answer. Chat history is also saved in the learner's browser. The Mentor AI panel discloses provider routing and tells learners not to submit personal or confidential data. Use sanitized examples in customer demos.

## Operational notes

- The demo has no account authentication yet. Rate limiting is IP-based, so it is suitable for a controlled customer preview, not per-account quotas or paid access enforcement.
- Multiple Token Harbor keys rotate after per-key authentication, balance, or rate-limit errors. Token Harbor documents that free-account request limits are shared across all keys on the account; key rotation does not multiply account-level quota.
- Token Harbor and its selected model provider are third parties. Review Token Harbor's current privacy and free-tier terms before inviting customers; use synthetic or anonymized examples and never send real personal, payment, or confidential business data.
- If Token Harbor fails, configured Gemini keys are tried in order; Gemini keys rotate on key or quota errors. A demo reply is used only when no live provider returns a response.
- Confirm the deployment with `GET /api/mentor`; with both providers configured, it should report `provider: "tokenharbor"`, `model: "deepseek-v4.1-flash"`, and `fallbackConfigured: true`. Then send one IT and one Marketing question from the deployed app. Do not put credentials in the browser or a public repository.
