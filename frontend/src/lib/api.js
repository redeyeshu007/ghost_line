import axios from 'axios';

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('gl_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('gl_token');
    }
    return Promise.reject(err);
  }
);

export async function detectEmotion(text) {
  try {
    const { data } = await api.post('/emotion/detect', { text });
    return data;
  } catch {
    // Graceful fallback so the UI never breaks if backend/AI is offline.
    return fallbackDetect(text);
  }
}

export async function fetchFeed() {
  try {
    const { data } = await api.get('/feed');
    return data.posts || [];
  } catch {
    return [];
  }
}

export async function postFeed(payload) {
  try {
    const { data } = await api.post('/feed', payload);
    return data;
  } catch {
    return { id: crypto.randomUUID(), ...payload, createdAt: Date.now() };
  }
}

export async function loginAnonymous(handle) {
  try {
    const { data } = await api.post('/auth/anonymous', { handle });
    if (data?.token) localStorage.setItem('gl_token', data.token);
    return data;
  } catch {
    const id = crypto.randomUUID();
    const fake = { token: `local.${id}`, anonId: id, handle: handle || 'Ghost' };
    localStorage.setItem('gl_token', fake.token);
    return fake;
  }
}

export async function fetchRoomMessages(roomId, limit = 50) {
  try {
    const { data } = await api.get(`/rooms/${roomId}/messages`, { params: { limit } });
    return data.messages || [];
  } catch {
    return [];
  }
}

export async function sendRoomMessage(roomId, body) {
  try {
    const { data } = await api.post(`/rooms/${roomId}/messages`, { body });
    return data;
  } catch {
    return null;
  }
}

// Local heuristic fallback — keeps the demo alive without a backend.
function fallbackDetect(text) {
  const t = (text || '').toLowerCase();
  const checks = [
    { id: 'sad', words: ['empty', 'sad', 'cry', 'tired', 'alone', 'hurt'] },
    { id: 'lonely', words: ['lonely', 'no one', 'nobody', 'isolated'] },
    { id: 'anxiety', words: ['anxious', 'panic', 'worried', 'racing', 'scared'] },
    { id: 'motivated', words: ['focus', 'win', 'build', 'create', 'push'] },
    { id: 'happy', words: ['happy', 'glad', 'joy', 'love', 'great'] },
    { id: 'calm', words: ['calm', 'peace', 'quiet', 'still', 'okay'] },
  ];
  let best = { id: 'calm', score: 0 };
  for (const c of checks) {
    const score = c.words.reduce((s, w) => (t.includes(w) ? s + 1 : s), 0);
    if (score > best.score) best = { id: c.id, score };
  }
  return {
    primary: best.id,
    confidence: Math.min(0.55 + best.score * 0.12, 0.95),
    secondary: best.id === 'sad' ? 'lonely' : null,
    source: 'fallback',
  };
}
