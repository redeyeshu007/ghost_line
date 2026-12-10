import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loginAnonymous } from '@/lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('gl_user');
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem('gl_user');
      }
    }
    setReady(true);
  }, []);

  const enter = async (handle) => {
    const data = await loginAnonymous(handle);
    const u = {
      anonId: data.anonId,
      handle: data.handle || generateGhostName(),
      since: Date.now(),
    };
    localStorage.setItem('gl_user', JSON.stringify(u));
    setUser(u);
    return u;
  };

  const leave = () => {
    localStorage.removeItem('gl_user');
    localStorage.removeItem('gl_token');
    setUser(null);
  };

  const value = useMemo(() => ({ user, ready, enter, leave }), [user, ready]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

function generateGhostName() {
  const a = ['silent', 'soft', 'quiet', 'pale', 'still', 'lone', 'velvet', 'glass'];
  const b = ['moth', 'echo', 'drift', 'star', 'ash', 'tide', 'ghost', 'haze'];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  return `${pick(a)}-${pick(b)}-${Math.floor(Math.random() * 90 + 10)}`;
}
