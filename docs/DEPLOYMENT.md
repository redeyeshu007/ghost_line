# Deployment Guide

Ghost Line is shipped in two pieces: a **Vite/React** frontend (Vercel) and a
**Spring Boot** API (Render or any Docker host). They are fully decoupled — the
frontend will gracefully degrade if the API is offline.

---

## 1. Frontend → Vercel

### One-time

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. **Root directory:** `frontend`
4. Vercel auto-detects Vite. The included `frontend/vercel.json` adds SPA rewrites and security headers.

### Environment variables

Set these in **Project → Settings → Environment Variables**:

| Key | Value |
|-----|-------|
| `VITE_API_BASE_URL` | `https://<your-render-app>.onrender.com/api/v1` |
| `VITE_FIREBASE_*`   | (optional — only if you wire client-side Firestore) |

Re-deploy after setting envs.

### Custom domain

`ghost-line.com` → CNAME → `cname.vercel-dns.com`. Vercel auto-issues TLS.

---

## 2. Backend → Render (Docker)

### One-time

1. On [render.com](https://render.com), choose **New → Web Service → Docker**.
2. Connect the repo and set the **Root Directory** to `backend`.
3. Render picks up `backend/Dockerfile` and `backend/render.yaml`.
4. Set the env vars below.

### Required environment variables

| Key | Notes |
|-----|-------|
| `GHOSTLINE_JWT_SECRET` | 32+ char random string. Render can `generateValue` (see `render.yaml`). |
| `GHOSTLINE_CORS_ORIGINS` | Comma-separated list, e.g. `https://ghost-line.vercel.app,http://localhost:5173` |
| `PORT` | Render injects this automatically. |

### Optional (Firebase)

| Key | Notes |
|-----|-------|
| `FIREBASE_ENABLED` | `true` to persist posts |
| `FIREBASE_PROJECT_ID` | from Firebase console |
| `FIREBASE_CREDENTIALS_JSON` | paste the full service-account JSON here (single line) |

### Optional (Emotion API)

| Key | Notes |
|-----|-------|
| `EMOTION_PROVIDER` | `huggingface` to use HF, otherwise `internal` |
| `EMOTION_API_URL`  | defaults to `j-hartmann/emotion-english-distilroberta-base` |
| `EMOTION_API_KEY`  | Hugging Face access token |

### Health check

Render hits `/` — returns `{"status":"ok"}`.

---

## 3. Local development

```bash
# terminal 1 — API
cd backend && mvn spring-boot:run

# terminal 2 — web
cd frontend && npm install && npm run dev
```

Open http://localhost:5173 and enter Ghost Line.

---

## 4. CI / production tips

- Spring Boot is configured for `forward-headers-strategy: framework` so Render's
  TLS proxy and the `Authorization` header pass through correctly.
- The Docker image is multi-stage and runs on `eclipse-temurin:17-jre-alpine`
  (~110 MB final).
- Vite builds split `framer-motion`, `gsap`, and Firebase into separate chunks
  so the landing page first-paint stays under 100 KB gzipped.

---

## 5. Smoke test

```bash
# 1) auth
TOKEN=$(curl -s -X POST $API/auth/anonymous \
  -H 'Content-Type: application/json' -d '{}' | jq -r .token)

# 2) feed
curl -X POST $API/feed -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"body":"hello from the void"}'

# 3) read
curl $API/feed | jq
```
