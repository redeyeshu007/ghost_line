import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MessageCircle, Sparkles, Send } from 'lucide-react';

import PageShell from '@/components/layout/PageShell';
import GhostCard from '@/components/ui/GhostCard';
import Reveal from '@/components/ui/Reveal';
import ParticleField from '@/components/effects/ParticleField';
import { useEmotion } from '@/context/EmotionContext';
import { detectEmotion, fetchFeed, postFeed } from '@/lib/api';
import { emotionFromId, EMOTIONS } from '@/lib/emotions';

export default function Feed() {
  const { emotion } = useEmotion();
  const [posts, setPosts] = useState([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const remote = await fetchFeed();
      setPosts(remote || []);
      setLoading(false);
    })();
  }, []);

  const submit = async () => {
    if (!draft.trim()) return;
    setSending(true);
    const detection = await detectEmotion(draft.trim());
    const saved = await postFeed({
      body: draft.trim(),
      emotion: detection.primary,
    });
    const post = {
      id: saved?.id || crypto.randomUUID(),
      body: saved?.body || draft.trim(),
      emotion: saved?.emotion || detection.primary,
      likes: saved?.likes ?? 0,
      replies: saved?.replies ?? 0,
      createdAt: saved?.createdAt || Date.now(),
    };
    setPosts((prev) => [post, ...prev]);
    setDraft('');
    setSending(false);
  };

  const filtered = filter === 'all' ? posts : posts.filter((p) => p.emotion === filter);

  return (
    <PageShell>
      <ParticleField intensity={0.4} className="opacity-40" />
      <div className="relative z-10 mx-auto max-w-3xl">
        <Reveal>
          <p className="chip">the feed · anonymous</p>
          <h1 className="mt-5 font-display text-4xl tracking-tight text-gradient md:text-5xl">
            Whispers, not posts.
          </h1>
          <p className="mt-3 text-ghost-muted">
            Every entry wears an AI-derived emotion. No usernames. No metrics that matter.
          </p>
        </Reveal>

        {/* composer */}
        <Reveal delay={0.1}>
          <div className="glass-strong mt-10 rounded-2xl p-4">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={3}
              maxLength={280}
              placeholder="say the thing you usually swallow…"
              className="w-full resize-none bg-transparent text-base text-white placeholder:text-ghost-muted focus:outline-none"
            />
            <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
              <div className="flex items-center gap-2 text-xs text-ghost-muted">
                <Sparkles className="h-3.5 w-3.5" />
                <span>ai will tag the emotion</span>
                <span className="ml-2 text-white/40">·</span>
                <span>{draft.length}/280</span>
              </div>
              <button
                onClick={submit}
                disabled={sending || !draft.trim()}
                className="btn-ghost btn-ghost-primary !px-4 !py-2 text-xs disabled:opacity-50"
              >
                {sending ? 'sending…' : 'Whisper'} <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* filter */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          <FilterChip active={filter === 'all'} onClick={() => setFilter('all')}>
            all
          </FilterChip>
          {Object.values(EMOTIONS).map((e) => (
            <FilterChip
              key={e.id}
              active={filter === e.id}
              onClick={() => setFilter(e.id)}
              accent={e.accent}
            >
              {e.label.toLowerCase()}
            </FilterChip>
          ))}
        </div>

        {/* posts */}
        <div className="mt-8 space-y-4">
          {!loading && filtered.length === 0 && (
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 text-center text-sm text-ghost-muted">
              {posts.length === 0
                ? 'no whispers yet. be the first.'
                : `no ${filter} whispers yet.`}
            </div>
          )}
          <AnimatePresence initial={false}>
            {filtered.map((p) => {
              const em = emotionFromId(p.emotion);
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <GhostCard interactive={false}>
                    <div
                      className="pointer-events-none absolute inset-0 opacity-50"
                      style={{
                        background: `radial-gradient(80% 60% at 0% 0%, ${em.aura}, transparent 60%)`,
                      }}
                    />
                    <div className="relative flex items-center justify-between text-xs uppercase tracking-[0.25em] text-ghost-muted">
                      <span className="flex items-center gap-2">
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ background: em.accent, boxShadow: `0 0 10px ${em.accent}` }}
                        />
                        <span style={{ color: em.accent }}>{em.label}</span>
                      </span>
                      <span>{formatAge(p.createdAt)}</span>
                    </div>
                    <p className="relative mt-4 text-lg leading-relaxed text-white/90">
                      “{p.body}”
                    </p>
                    <div className="relative mt-5 flex items-center gap-5 text-xs text-ghost-muted">
                      <button className="group flex items-center gap-1.5 hover:text-white">
                        <Heart className="h-4 w-4 transition-transform group-hover:scale-110" />
                        {p.likes}
                      </button>
                      <button className="flex items-center gap-1.5 hover:text-white">
                        <MessageCircle className="h-4 w-4" />
                        {p.replies}
                      </button>
                      <span className="ml-auto text-[10px] uppercase tracking-[0.3em]">
                        echoed in {emotion.label.toLowerCase()}
                      </span>
                    </div>
                  </GhostCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </PageShell>
  );
}

function formatAge(ts) {
  if (!ts) return '';
  const ms = Date.now() - Number(ts);
  if (ms < 60_000) return 'just now';
  const m = Math.floor(ms / 60_000);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  return `${d}d`;
}

function FilterChip({ children, active, onClick, accent }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.2em] transition ${
        active
          ? 'border-white/30 bg-white/10 text-white'
          : 'border-white/5 bg-white/[0.02] text-ghost-muted hover:border-white/15 hover:text-white'
      }`}
      style={active && accent ? { borderColor: accent, color: accent } : undefined}
    >
      {children}
    </button>
  );
}
