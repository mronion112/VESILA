# Gemini Mentor setup

The VESILA web app keeps Gemini credentials on the server. They are never sent to the browser bundle.

1. Add fresh Gemini API keys to `.env.local` (or copy `.env.example` first).
2. Set `GEMINI_API_KEYS` to comma-separated keys and keep `.env.local` private.
3. Start the web app with `npm run dev`. Vite serves the Mentor API at `/api/mentor` during development.

## Deploying to Vercel

The root `api/mentor.js` file exposes the same endpoint as a Vercel Node.js Function. In the Vercel project settings, add `GEMINI_API_KEYS` and optionally `GEMINI_MODEL` under **Settings → Environment Variables** for Preview and Production, then redeploy. Do not put real keys in `VITE_*` variables or commit them. The function has a 60-second maximum duration configured in `vercel.json`.

After deploying, open `/api/mentor` on the deployment URL. A JSON response with `configured: true` confirms that Vercel loaded the key setting; it does not expose the key itself. Send a chat message in the app to confirm a Gemini reply.

The default model is `gemini-3.1-flash-lite`; override it with `GEMINI_MODEL` if needed. Requests rotate through the configured keys and retry the next key when Gemini reports an expired/rejected key or a quota/rate limit. Gemini quotas are shared across keys in the same Google Cloud project, so key rotation only helps when another key has available project quota. `GET /api/mentor` reports whether the server has a key configured and the selected model; it never returns key values.

For a separate Node deployment, set the same environment variables and run `npm run mentor:server`. Route `/api/mentor` from the web host to that server. Without configured keys, the UI falls back to the local role-specific demo mentor.
