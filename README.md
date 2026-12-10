# Ghost Line

> Feel without faces. Anonymous emotional connections powered by AI.

Ghost Line is a futuristic, premium social platform built around **emotions**, not identity.
No profile pictures. No followers. No metrics. Users connect through anonymous thoughts,
AI-detected moods, ambient rooms, and ephemeral chat.

This repository ships a complete production-ready stack:

| Layer | Stack |
|------|-------|
| Frontend | React 18 · Vite · Tailwind · Framer Motion · GSAP · Lenis smooth scroll · React Router |
| Backend | Java 17 · Spring Boot 3 · Spring Security · JWT (jjwt) · WebClient |
| Database | Firebase Firestore (optional — runs stateless without it) |
| AI | Hugging Face Inference API (configurable) with internal heuristic fallback |
| Deploy | Vercel (frontend) · Render / Docker (backend) |

---

## Folder structure

```
ghost-line/
├── frontend/              # React + Vite
│   ├── public/
│   └── src/
│       ├── components/    # effects, ui, layout
│       ├── context/       # EmotionContext, AuthContext
│       ├── hooks/         # useLenis
│       ├── lib/           # api, firebase, cn, emotions
│       ├── pages/         # 10 routes
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
└── backend/               # Spring Boot
    └── src/main/java/com/ghostline/api/
        ├── config/        # Security, Firebase, CORS, properties
        ├── controller/    # auth, emotion, feed, rooms, health
        ├── dto/           # request/response records
        ├── exception/     # global handler
        ├── model/         # Post
        ├── security/      # JwtService, JwtAuthFilter
        ├── service/       # EmotionService, FeedService, GhostNameService
        └── GhostLineApplication.java
```

---

## Quick start

### 1. Backend

```bash
cd backend
cp .env.example .env          # edit secrets
mvn spring-boot:run
# → http://localhost:8080
```

Or with Docker:

```bash
cd backend
docker build -t ghost-line-api .
docker run -p 8080:8080 --env-file .env ghost-line-api
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env          # set VITE_API_BASE_URL=http://localhost:8080/api/v1
npm install
npm run dev
# → http://localhost:5173
```

The frontend gracefully degrades: if the backend is unreachable, all features still work
locally (auth is mocked, emotion detection uses a heuristic, feed cached in memory).

---

## Pages

1. `/` — **Landing** · cinematic hero, parallax, hero-word stagger, features, CTA
2. `/login` — **Anonymous entry** · ghost-name generator
3. `/emotion` — **Emotion selection** · 6 moods + AI text detection
4. `/feed` — **Anonymous feed** · whispers tagged by AI emotion
5. `/rooms` — **Mood Rooms** · Rain · Forest · Void · Neon · Sunrise · Static
6. `/rooms/:id` — **Realtime Chat** · ephemeral, typing indicator, reactions
7. `/soulmatch` — **AI Soul Match** · radar UI matches your emotional vector
8. `/chat/:id` — **Temporary chat** (alias for room chat)
9. `/dashboard` — **Mood dashboard** · 7-day mood trace, breakdown
10. `/settings` — **Settings** · ambient toggles, dissolve identity
11. `*` — **Premium 404**

---

## API

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| `POST` | `/api/v1/auth/anonymous` | — | Issue JWT + ghost handle |
| `POST` | `/api/v1/emotion/detect` | — | Detect emotion from text |
| `GET`  | `/api/v1/emotion/vocabulary` | — | Emotion labels |
| `GET`  | `/api/v1/feed` | — | List anonymous posts |
| `POST` | `/api/v1/feed` | Bearer | Create a whisper |
| `GET`  | `/api/v1/rooms` | — | Available mood rooms |
| `GET`  | `/` | — | Health |

See [`docs/API.md`](docs/API.md) for full examples.

---

## Architecture

```
   ┌──────────────┐    HTTPS    ┌──────────────────┐    Admin SDK     ┌───────────────┐
   │   React +    │ ──────────▶ │  Spring Boot API │ ───────────────▶ │   Firestore   │
   │     Vite     │ ◀────────── │   (JWT secured)  │ ◀─────────────── │  (optional)   │
   └──────────────┘             └────────┬─────────┘                  └───────────────┘
                                         │ WebClient
                                         ▼
                                ┌────────────────────┐
                                │ HuggingFace Emotion│
                                │     Inference      │
                                └────────────────────┘
```

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for Vercel + Render walkthrough,
and [`docs/FIREBASE.md`](docs/FIREBASE.md) for credentials setup.

---

## Design system

- **Palette:** `#000000` background · `#0D0D0D` deep · `#111111` card · `#1F1F1F` border · `#FFFFFF` primary · `#EAEAEA` soft · `#9F9F9F` muted
- **Type:** Space Grotesk (display) · Inter (body) · JetBrains Mono (codes)
- **Effects:** glassmorphism · soft shadows · radial glow · neon white drop-shadow · breathing UI
- **Motion:** Framer Motion page transitions · GSAP hero stagger · Lenis smooth scroll · magnetic buttons · particle field tinted by current emotion · custom cursor glow

---

## License

MIT — be kind with it.
