# Ghost Line API

Base URL (local): `http://localhost:8080/api/v1`

All endpoints return JSON. Authentication is anonymous: a JWT is issued on entry and
sent as `Authorization: Bearer <token>` on subsequent requests.

---

## `POST /auth/anonymous`

Create an anonymous session.

```bash
curl -X POST http://localhost:8080/api/v1/auth/anonymous \
  -H "Content-Type: application/json" \
  -d '{ "handle": "velvet-tide-42" }'
```

```json
{
  "token": "eyJhbGciOiJI...",
  "anonId": "9f3c...",
  "handle": "velvet-tide-42"
}
```

Pass an empty body to auto-generate a ghost name.

---

## `POST /emotion/detect`

Detect the emotional shape of a sentence.

```bash
curl -X POST http://localhost:8080/api/v1/emotion/detect \
  -H "Content-Type: application/json" \
  -d '{ "text": "I feel empty today." }'
```

```json
{
  "primary": "sad",
  "secondary": "lonely",
  "confidence": 0.86,
  "source": "huggingface"
}
```

Vocabulary: `happy | sad | lonely | calm | motivated | anxiety`.

---

## `GET /feed?limit=30`

List anonymous whispers, newest first.

```json
{
  "posts": [
    {
      "id": "uuid",
      "body": "Some days the missing just lives in your ribs.",
      "emotion": "sad",
      "likes": 1283,
      "replies": 201,
      "createdAt": 1731600000000
    }
  ]
}
```

## `POST /feed`

```bash
curl -X POST http://localhost:8080/api/v1/feed \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "body": "Sat by the window with tea. Did nothing. Felt human." }'
```

If `emotion` is omitted the backend runs detection automatically.

---

## `GET /rooms`

```json
[
  { "id": "rain", "name": "Rain Room", "emotion": "sad", "listeners": 1284 },
  { "id": "forest", "name": "Calm Forest", "emotion": "calm", "listeners": 932 }
]
```

---

## Errors

```json
{ "error": "validation_failed", "details": { "body": "must not be blank" } }
```
