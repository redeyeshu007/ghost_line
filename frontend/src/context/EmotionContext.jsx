import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { emotionFromId } from '@/lib/emotions';

const EmotionContext = createContext(null);

export function EmotionProvider({ children }) {
  const [emotionId, setEmotionId] = useState('calm');
  const [confidence, setConfidence] = useState(0.7);

  const setEmotion = useCallback((id, conf = 0.8) => {
    setEmotionId(id);
    setConfidence(conf);
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const day = today.getTime();
      const raw = localStorage.getItem('gl_mood_history');
      const history = raw ? JSON.parse(raw) : [];
      const idx = history.findIndex((h) => h.day === day);
      const entry = { day, emotion: id, intensity: conf };
      if (idx >= 0) history[idx] = entry;
      else history.push(entry);
      const cutoff = day - 365 * 86400000;
      const trimmed = history.filter((h) => h.day >= cutoff);
      localStorage.setItem('gl_mood_history', JSON.stringify(trimmed));
    } catch {}
  }, []);

  const value = useMemo(
    () => ({
      emotion: emotionFromId(emotionId),
      emotionId,
      confidence,
      setEmotion,
    }),
    [emotionId, confidence, setEmotion]
  );

  return (
    <EmotionContext.Provider value={value}>{children}</EmotionContext.Provider>
  );
}

export function useEmotion() {
  const ctx = useContext(EmotionContext);
  if (!ctx) throw new Error('useEmotion must be used inside EmotionProvider');
  return ctx;
}
