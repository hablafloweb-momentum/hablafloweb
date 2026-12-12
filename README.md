# HablaFlow v6 — Multi-User Spanish Learning App (Groq AI + Firebase Sync)

## Files Included
- `index.html`: Complete HablaFlow v6 web app (Admin password: `132354`)
- `api/ai.js`: Vercel Serverless Groq AI endpoint (`GROQ_API_KEY` stays hidden on server)
- `vercel.json`: Static + API routing

## Deploy Steps
1. Paste your Firebase Realtime Database URL into `DEFAULT_CLOUD_DB_URL` inside `index.html`.
2. Upload `index.html`, `vercel.json`, `README.md`, and the `api` folder (`api/ai.js`) to GitHub.
3. Import into Vercel (`habla-flow`), add Environment Variable `GROQ_API_KEY` = your `gsk_...` key, and Redeploy.
