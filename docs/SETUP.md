# Setup Instructions

## Prerequisites

| Tool | Version |
|------|---------|
| Node | 18+ |
| npm  | 9+ |
| Java | 17 |
| Maven | 3.9+ |
| (optional) Docker | 24+ |

---

## 1. Clone

```bash
git clone <repo>
cd ghost-line
```

## 2. Frontend

```bash
cd frontend
cp .env.example .env
# edit VITE_API_BASE_URL if your backend lives elsewhere
npm install
npm run dev
```

Vite serves on `http://localhost:5173`.

### Build & preview

```bash
npm run build
npm run preview
```

## 3. Backend

```bash
cd ../backend
cp .env.example .env
# set GHOSTLINE_JWT_SECRET (32+ chars)
mvn spring-boot:run
```

API on `http://localhost:8080`.

### Docker

```bash
docker build -t ghost-line-api .
docker run --env-file .env -p 8080:8080 ghost-line-api
```

---

## 4. Wire AI emotion detection (optional)

Default is the built-in heuristic — works offline. To enable real ML:

1. Get a [Hugging Face token](https://huggingface.co/settings/tokens) (free).
2. Set in `backend/.env`:
   ```
   EMOTION_PROVIDER=huggingface
   EMOTION_API_KEY=hf_xxx
   ```
3. Restart the API. Calls to `POST /api/v1/emotion/detect` will now hit
   `j-hartmann/emotion-english-distilroberta-base` and fall back to the
   heuristic if the model is cold-starting.

## 5. Wire Firestore (optional)

See [`FIREBASE.md`](FIREBASE.md).

---

## 6. First run checklist

- [ ] Backend health: `curl http://localhost:8080/` returns `{"status":"ok"}`
- [ ] Frontend loads → click **Enter Ghost Line**
- [ ] Emotion page changes ambient color when you switch moods
- [ ] Feed accepts a whisper and labels it with an AI emotion
- [ ] Rooms list opens; entering a room shows the live chat
- [ ] Cursor glow tracks the pointer
- [ ] Loading screen fades on first load

If any step fails, check the browser console and `mvn spring-boot:run` output.
