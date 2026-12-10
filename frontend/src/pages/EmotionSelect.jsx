import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Wand2 } from 'lucide-react';

import { EMOTION_LIST } from '@/lib/emotions';
import { detectEmotion } from '@/lib/api';
import { useEmotion } from '@/context/EmotionContext';
import PageShell from '@/components/layout/PageShell';
import ParticleField from '@/components/effects/ParticleField';
import MagneticButton from '@/components/ui/MagneticButton';

export default function EmotionSelect() {
  const { emotion, setEmotion } = useEmotion();
  const [hover, setHover] = useState(null);
  const [text, setText] = useState('');
  const [detecting, setDetecting] = useState(false);
  const nav = useNavigate();

  const onDetect = async () => {
    if (!text.trim()) return;
    setDetecting(true);
    const res = await detectEmotion(text.trim());
    setEmotion(res.primary, res.confidence);
    setDetecting(false);
  };

  const onContinue = () => nav('/feed');

  return (
    <PageShell>
      <ParticleField intensity={0.8} className="opacity-70" />
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="chip mx-auto">step 01 · attune</p>
        <h1 className="mt-6 font-display text-4xl leading-tight tracking-tight text-gradient md:text-6xl">
          How do you feel <span className="italic text-white">right now</span>?
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-ghost-muted">
          Pick a mood — or type a sentence and let the AI feel it for you. The interface will breathe with your answer.
        </p>

        {/* AI input */}
        <div className="mx-auto mt-12 max-w-2xl">
          <div className="glass-strong flex items-center gap-3 rounded-2xl p-2 pl-5">
            <Wand2 className="h-4 w-4 text-ghost-muted" />
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onDetect()}
              placeholder="i feel empty today…"
              className="flex-1 bg-transparent py-3 text-sm text-white placeholder:text-ghost-muted focus:outline-none"
            />
            <button
              onClick={onDetect}
              disabled={detecting}
              className="btn-ghost btn-ghost-primary !py-2 !px-4 text-xs"
            >
              {detecting ? 'reading…' : 'Detect'}
            </button>
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-ghost-muted">
            powered by ai · nothing is stored
          </p>
        </div>

        {/* emotion grid */}
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {EMOTION_LIST.map((e) => {
            const active = emotion.id === e.id;
            return (
              <motion.button
                key={e.id}
                onMouseEnter={() => setHover(e.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setEmotion(e.id, 0.9)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className={`relative aspect-square overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300 ${
                  active
                    ? 'border-white/40 bg-white/[0.06]'
                    : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-700"
                  style={{
                    background: `radial-gradient(120% 80% at 50% 0%, ${e.aura}, transparent 70%)`,
                  }}
                />
                <div
                  className="font-display text-3xl"
                  style={{ color: e.accent, textShadow: `0 0 24px ${e.aura}` }}
                >
                  {e.glyph}
                </div>
                <div className="absolute bottom-4 left-5 right-5">
                  <div className="font-display text-lg text-white">{e.label}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-ghost-muted">
                    {e.description}
                  </div>
                </div>
                <AnimatePresence>
                  {active && (
                    <motion.div
                      layoutId="emotion-ring"
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/30"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-center gap-3">
          <MagneticButton variant="primary" onClick={onContinue}>
            Continue to feed <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <p className="text-[10px] uppercase tracking-[0.3em] text-ghost-muted">
            current · {hover || emotion.label.toLowerCase()}
          </p>
        </div>
      </div>
    </PageShell>
  );
}
