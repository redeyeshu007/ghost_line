import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Calendar, Sparkles } from 'lucide-react';

import PageShell from '@/components/layout/PageShell';
import GhostCard from '@/components/ui/GhostCard';
import Reveal from '@/components/ui/Reveal';
import { useEmotion } from '@/context/EmotionContext';
import { useAuth } from '@/context/AuthContext';
import { EMOTIONS } from '@/lib/emotions';

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const HISTORY_KEY = 'gl_mood_history';

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function buildWeek(history) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const day = new Date(today);
    day.setDate(today.getDate() - i);
    const ts = day.getTime();
    const entry = history.find((h) => h.day === ts);
    out.push({
      d: DAY_LABELS[day.getDay()],
      emotion: entry?.emotion || null,
      i: entry?.intensity || 0,
    });
  }
  return out;
}

function streakDays(history) {
  if (!history.length) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let count = 0;
  for (let i = 0; i < 365; i++) {
    const day = new Date(today);
    day.setDate(today.getDate() - i);
    const has = history.some((h) => h.day === day.getTime());
    if (has) count++;
    else break;
  }
  return count;
}

export default function Dashboard() {
  const { emotion } = useEmotion();
  const { user } = useAuth();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const week = useMemo(() => buildWeek(history), [history]);
  const streak = useMemo(() => streakDays(history), [history]);

  const breakdown = useMemo(() => {
    const map = {};
    for (const d of week) {
      if (!d.emotion) continue;
      map[d.emotion] = (map[d.emotion] || 0) + d.i;
    }
    const total = Object.values(map).reduce((s, v) => s + v, 0);
    if (!total) return [];
    return Object.entries(map)
      .map(([k, v]) => ({ id: k, pct: Math.round((v / total) * 100) }))
      .sort((a, b) => b.pct - a.pct);
  }, [week]);

  const hasData = breakdown.length > 0;

  return (
    <PageShell>
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">your mood · private</p>
          <h1 className="mt-5 font-display text-4xl tracking-tight text-gradient md:text-5xl">
            The shape of your week.
          </h1>
          <p className="mt-3 max-w-2xl text-ghost-muted">
            Only you can see this. It lives in your device, not in a database.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <Reveal>
            <GhostCard interactive={false} className="lg:col-span-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ghost-muted">
                  <Activity className="h-3.5 w-3.5" /> seven-day mood trace
                </div>
                <span className="text-xs text-ghost-muted">
                  current ·{' '}
                  <span style={{ color: emotion.accent }}>{emotion.label.toLowerCase()}</span>
                </span>
              </div>
              <div className="mt-10 flex items-end justify-between gap-2 h-44">
                {week.map((day, i) => {
                  const em = day.emotion ? EMOTIONS[day.emotion] : null;
                  return (
                    <div key={i} className="flex flex-1 flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${day.i * 100}%` }}
                        transition={{ duration: 0.9, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
                        className="w-full rounded-t-full"
                        style={
                          em
                            ? {
                                background: `linear-gradient(180deg, ${em.accent}, transparent)`,
                                boxShadow: `0 0 30px ${em.aura}`,
                              }
                            : { background: 'rgba(255,255,255,0.04)' }
                        }
                      />
                      <span className="text-[10px] uppercase tracking-widest text-ghost-muted">
                        {day.d}
                      </span>
                    </div>
                  );
                })}
              </div>
              {!hasData && (
                <p className="mt-6 text-center text-xs uppercase tracking-[0.3em] text-ghost-muted">
                  no mood data yet · pick a feeling to start your trace
                </p>
              )}
            </GhostCard>
          </Reveal>

          <Reveal delay={0.1}>
            <GhostCard interactive={false}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ghost-muted">
                <Sparkles className="h-3.5 w-3.5" /> identity
              </div>
              <div className="mt-6 font-mono text-lg text-white">{user?.handle || 'ghost'}</div>
              <div className="mt-1 text-xs text-ghost-muted">
                since {user ? new Date(user.since).toLocaleDateString() : 'now'}
              </div>
              <div className="divider-soft my-6" />
              {hasData ? (
                <div className="space-y-3">
                  {breakdown.map((b) => (
                    <div key={b.id} className="flex items-center gap-3 text-xs">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{
                          background: EMOTIONS[b.id].accent,
                          boxShadow: `0 0 10px ${EMOTIONS[b.id].accent}`,
                        }}
                      />
                      <span className="capitalize text-white/80 w-20">{b.id}</span>
                      <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${b.pct}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{ background: EMOTIONS[b.id].accent }}
                        />
                      </div>
                      <span className="text-ghost-muted">{b.pct}%</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-ghost-muted">no breakdown yet.</p>
              )}
            </GhostCard>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal>
            <GhostCard interactive={false}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ghost-muted">
                <Calendar className="h-3.5 w-3.5" /> streak
              </div>
              <div className="mt-6 font-display text-4xl text-white">
                {streak} {streak === 1 ? 'day' : 'days'}
              </div>
              <p className="mt-2 text-sm text-ghost-muted">
                {streak > 0
                  ? 'of showing up to feel — even when quietly.'
                  : 'pick an emotion today to begin.'}
              </p>
            </GhostCard>
          </Reveal>
          <Reveal delay={0.05}>
            <GhostCard interactive={false}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ghost-muted">
                <Sparkles className="h-3.5 w-3.5" /> dominant tone
              </div>
              {hasData ? (
                <>
                  <div
                    className="mt-6 font-display text-4xl"
                    style={{ color: EMOTIONS[breakdown[0].id].accent }}
                  >
                    {EMOTIONS[breakdown[0].id].label}
                  </div>
                  <p className="mt-2 text-sm text-ghost-muted">
                    most of your week lived here.
                  </p>
                </>
              ) : (
                <>
                  <div className="mt-6 font-display text-4xl text-ghost-muted">—</div>
                  <p className="mt-2 text-sm text-ghost-muted">
                    not enough data yet.
                  </p>
                </>
              )}
            </GhostCard>
          </Reveal>
        </div>
      </div>
    </PageShell>
  );
}
