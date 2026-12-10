import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Search } from 'lucide-react';

import PageShell from '@/components/layout/PageShell';
import ParticleField from '@/components/effects/ParticleField';
import MagneticButton from '@/components/ui/MagneticButton';
import { useEmotion } from '@/context/EmotionContext';
import { EMOTIONS } from '@/lib/emotions';

export default function SoulMatch() {
  const { emotion } = useEmotion();
  const [stage, setStage] = useState('idle');

  const start = () => {
    setStage('tuning');
    setTimeout(() => setStage('searching'), 1400);
    setTimeout(() => setStage('empty'), 4200);
  };

  return (
    <PageShell>
      <ParticleField intensity={1.2} className="opacity-70" />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="chip mx-auto">ai · soul match</p>
        <h1 className="mt-5 font-display text-4xl tracking-tight text-gradient md:text-6xl">
          Find your nearest stranger.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-ghost-muted">
          We compare your emotional vector to every other anonymous ghost online and surface the one whose shape mirrors yours.
        </p>

        {/* radar */}
        <div className="relative mx-auto mt-16 aspect-square w-full max-w-[420px]">
          <Rings emotion={emotion} active={stage !== 'idle'} />
          <AnimatePresence mode="wait">
            {stage === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <Sparkles className="h-7 w-7 text-white/70" />
                <p className="mt-3 text-xs uppercase tracking-[0.3em] text-ghost-muted">
                  ready to scan
                </p>
              </motion.div>
            )}
            {stage === 'tuning' && (
              <Center key="tune" label="tuning to your emotion" sub={emotion.label.toLowerCase()} />
            )}
            {stage === 'searching' && (
              <Center key="search" label="reaching out" sub="listening for other ghosts" />
            )}
            {stage === 'empty' && (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
              >
                <div
                  className="font-display text-5xl text-ghost-muted"
                  style={{ textShadow: `0 0 30px ${emotion.aura}` }}
                >
                  {EMOTIONS[emotion.id].glyph}
                </div>
                <p className="mt-3 font-mono text-sm text-white">no ghosts to match</p>
                <p className="mt-1 max-w-xs text-[10px] uppercase tracking-[0.3em] text-ghost-muted">
                  matching needs other anonymous users online · come back later
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-12">
          {stage === 'idle' && (
            <MagneticButton variant="primary" onClick={start}>
              Find my match <Search className="h-4 w-4" />
            </MagneticButton>
          )}
          {stage === 'empty' && (
            <div className="flex flex-wrap justify-center gap-3">
              <MagneticButton onClick={() => setStage('idle')}>Try again</MagneticButton>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}

function Center({ label, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 flex flex-col items-center justify-center"
    >
      <div className="font-display text-lg text-white">{label}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-ghost-muted">{sub}</div>
    </motion.div>
  );
}

function Rings({ emotion, active }) {
  return (
    <div className="absolute inset-0">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border"
          style={{
            borderColor: `${emotion.accent}22`,
            transform: `scale(${1 - i * 0.16})`,
            boxShadow: `inset 0 0 60px ${emotion.aura}`,
          }}
          animate={
            active
              ? {
                  scale: [1 - i * 0.16, 1 - i * 0.16 + 0.04, 1 - i * 0.16],
                  opacity: [0.4, 0.9, 0.4],
                }
              : { opacity: 0.4 }
          }
          transition={{
            duration: 2.2,
            repeat: Infinity,
            delay: i * 0.25,
            ease: 'easeInOut',
          }}
        />
      ))}
      <motion.div
        className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: emotion.accent,
          boxShadow: `0 0 30px ${emotion.accent}`,
        }}
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
