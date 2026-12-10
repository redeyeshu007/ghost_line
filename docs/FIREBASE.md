# Firebase Setup

Ghost Line uses **Firestore** as the optional persistence layer for the
anonymous feed. Without Firebase the API runs in stateless mode (posts cached
in memory, bounded at 200 entries). With Firebase configured, posts persist
globally and the feed becomes truly multi-user.

---

## 1. Create the project

1. Go to https://console.firebase.google.com → **Add project**.
2. Name it `ghost-line` (or anything). Disable Analytics if you don't need it.

## 2. Create the Firestore database

1. In the project, open **Build → Firestore Database → Create database**.
2. Start in **production mode** in your nearest region.
3. We use a single collection: **`ghostline_posts`**.

### Recommended security rules

The backend uses the **Admin SDK**, which bypasses rules. If you ever expose
the database to the client (e.g. for realtime listeners), use:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /ghostline_posts/{id} {
      allow read: if true;
      allow write: if false;  // writes only via the API
    }
  }
}
```

### Index

The feed query orders by `createdAt DESC`. Firestore will auto-prompt to
create the single-field index the first time the query runs in production.

---

## 3. Service-account credentials

1. **Project settings → Service accounts → Generate new private key**.
2. Save the JSON. Treat it like a password — it is admin-level.

### Option A — Local file

```bash
# backend/.env
FIREBASE_ENABLED=true
FIREBASE_PROJECT_ID=ghost-line
FIREBASE_CREDENTIALS=/absolute/path/to/serviceAccount.json
```

### Option B — Inline JSON (Render / Heroku / Docker)

Paste the entire JSON as a single line:

```bash
FIREBASE_ENABLED=true
FIREBASE_PROJECT_ID=ghost-line
FIREBASE_CREDENTIALS_JSON={"type":"service_account","project_id":"ghost-line", ... }
```

---

## 4. Frontend Firebase (optional)

Only needed if you want to add client-side realtime listeners later. Copy the
**web app config** from Firebase console → ⚙ → Project settings → SDK setup →
Config.

```bash
# frontend/.env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=ghost-line.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=ghost-line
VITE_FIREBASE_STORAGE_BUCKET=ghost-line.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

The frontend is built to no-op cleanly if these are empty.

---

## 5. Verifying

```bash
curl -X POST http://localhost:8080/api/v1/feed \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"body":"first whisper"}'

# Firestore console → ghostline_posts should show the doc.
```
