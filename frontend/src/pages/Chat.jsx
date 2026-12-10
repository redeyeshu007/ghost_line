import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Send, Sparkles } from 'lucide-react';

import PageShell from '@/components/layout/PageShell';
import ParticleField from '@/components/effects/ParticleField';
import { ROOMS, emotionFromId } from '@/lib/emotions';
import { useEmotion } from '@/context/EmotionContext';
import { useAuth } from '@/context/AuthContext';
import { detectEmotion, fetchRoomMessages, sendRoomMessage } from '@/lib/api';

const REACTIONS = ['♡', '✦', '◐', '◯', '✶'];

export default function Chat() {
  const { id } = useParams();
  const { emotion, setEmotion } = useEmotion();
  const { user } = useAuth();
  const room = useMemo(() => ROOMS.find((r) => r.id === id) || ROOMS[0], [id]);
  const roomEmotion = useMemo(() => emotionFromId(room.emotion), [room]);

  useEffect(() => {
    setEmotion(room.emotion, 0.9);
  }, [room, setEmotion]);

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const listRef = useRef(null);
  const myMessageIds = useRef(new Set());
  const myHandle = user?.handle || 'ghost';

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    myMessageIds.current = new Set();
    let alive = true;
    const decorate = (list) =>
      list.map((m) => ({ ...m, mine: myMessageIds.current.has(m.id) }));
    const load = async () => {
      const list = await fetchRoomMessages(room.id, 50);
      if (alive) setMessages(decorate(list));
    };
    load();
    const t = setInterval(load, 2000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [room.id]);

  const send = async () => {
    if (!text.trim()) return;
    const body = text.trim();
    setText('');
    const optimisticId = `local-${crypto.randomUUID()}`;
    myMessageIds.current.add(optimisticId);
    const optimistic = {
      id: optimisticId,
      author: myHandle,
      body,
      mine: true,
      createdAt: Date.now(),
    };
    setMessages((m) => [...m, optimistic]);
    const saved = await sendRoomMessage(room.id, body);
    if (saved) {
      myMessageIds.current.delete(optimisticId);
      myMessageIds.current.add(saved.id);
      setMessages((m) =>
        m.map((x) => (x.id === optimisticId ? { ...saved, mine: true } : x))
      );
      if (saved.emotion) setEmotion(saved.emotion, 0.85);
    } else {
      const det = await detectEmotion(body);
      if (det?.primary) setEmotion(det.primary, det.confidence);
    }
  };

  return (
    <PageShell>
      <ParticleField intensity={1} className="opacity-60" />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col">
        {/* room header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong flex items-center justify-between rounded-2xl px-5 py-4"
        >
          <Link to="/rooms" className="flex items-center gap-2 text-ghost-muted hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-xs uppercase tracking-[0.25em]">rooms</span>
          </Link>
          <div className="text-center">
            <div className="font-display text-lg text-white">{room.name}</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-ghost-muted">
              {room.tag} · live
            </div>
          </div>
          <div
            className="flex items-center gap-2 text-xs"
            style={{ color: roomEmotion.accent }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: roomEmotion.accent, boxShadow: `0 0 12px ${roomEmotion.accent}` }}
            />
            {roomEmotion.label}
          </div>
        </motion.div>

        {/* messages */}
        <div
          ref={listRef}
          className="mt-5 flex h-[58vh] flex-col gap-3 overflow-y-auto rounded-2xl border border-white/[0.06] bg-black/40 p-5 backdrop-blur-xl"
        >
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className={`flex ${m.mine ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.mine
                      ? 'bg-white text-black'
                      : 'border border-white/8 bg-white/[0.04] text-white/90'
                  }`}
                  style={
                    !m.mine
                      ? { boxShadow: `0 0 30px -10px ${roomEmotion.aura}` }
                      : undefined
                  }
                >
                  {!m.mine && (
                    <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-ghost-muted">
                      {m.author}
                    </div>
                  )}
                  {m.body}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {messages.length === 0 && (
            <div className="m-auto text-center text-xs uppercase tracking-[0.3em] text-ghost-muted">
              the room is quiet. say something.
            </div>
          )}
        </div>

        {/* reactions */}
        <div className="mt-3 flex items-center justify-center gap-3">
          {REACTIONS.map((r) => (
            <button
              key={r}
              className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-sm text-white hover:border-white/25 hover:bg-white/[0.08]"
              style={{ color: roomEmotion.accent }}
              onClick={async () => {
                const optimistic = {
                  id: `local-${crypto.randomUUID()}`,
                  author: myHandle,
                  body: r,
                  mine: true,
                  createdAt: Date.now(),
                };
                setMessages((m) => [...m, optimistic]);
                const saved = await sendRoomMessage(room.id, r);
                if (saved) {
                  setMessages((m) =>
                    m.map((x) =>
                      x.id === optimistic.id
                        ? { ...saved, mine: saved.author === myHandle }
                        : x
                    )
                  );
                }
              }}
            >
              {r}
            </button>
          ))}
        </div>

        {/* composer */}
        <div className="glass-strong mt-3 flex items-center gap-3 rounded-2xl p-2 pl-5">
          <Sparkles className="h-4 w-4 text-ghost-muted" />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="speak softly. messages fade."
            className="flex-1 bg-transparent py-3 text-sm text-white placeholder:text-ghost-muted focus:outline-none"
          />
          <button onClick={send} className="btn-ghost btn-ghost-primary !px-4 !py-2 text-xs">
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="mt-3 text-center text-[10px] uppercase tracking-[0.3em] text-ghost-muted">
          live · everyone in this room sees what you say
        </p>
      </div>
    </PageShell>
  );
}

