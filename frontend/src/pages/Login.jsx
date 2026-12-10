import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shuffle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import GhostLogo from '@/components/effects/GhostLogo';
import ParticleField from '@/components/effects/ParticleField';
import MagneticButton from '@/components/ui/MagneticButton';

const SEEDS = ['silent-moth', 'pale-echo', 'glass-ash', 'velvet-tide', 'still-haze', 'lone-drift'];

export default function Login() {
  const [handle, setHandle] = useState('');
  const [loading, setLoading] = useState(false);
  const { enter } = useAuth();
  const nav = useNavigate();

  const shuffle = () => {
    const s = SEEDS[Math.floor(Math.random() * SEEDS.length)];
    setHandle(`${s}-${Math.floor(Math.random() * 90 + 10)}`);
  };

  const onEnter = async () => {
    setLoading(true);
    await enter(handle.trim() || undefined);
    setTimeout(() => nav('/emotion'), 400);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <ParticleField intensity={0.7} />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="glass-strong relative z-10 w-full max-w-md rounded-3xl p-10 shadow-glow-lg"
      >
        <div className="flex flex-col items-center text-center">
          <GhostLogo size={56} />
          <p className="mt-6 text-[10px] uppercase tracking-[0.4em] text-ghost-muted">
            anonymous entry
          </p>
          <h1 className="mt-3 font-display text-3xl tracking-tight text-gradient">
            Choose a ghost name
          </h1>
          <p className="mt-3 max-w-sm text-sm text-ghost-muted">
            It vanishes when you leave. No email. No face. No history.
          </p>

          <div className="mt-8 w-full">
            <div className="relative">
              <input
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="velvet-tide-42"
                className="input-ghost pr-12 text-center font-mono tracking-wider"
                maxLength={28}
              />
              <button
                onClick={shuffle}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ghost-muted hover:text-white hover:bg-white/5"
                aria-label="Randomize"
              >
                <Shuffle className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-ghost-muted">
              leave empty to auto-generate
            </p>
          </div>

          <div className="mt-8">
            <MagneticButton variant="primary" onClick={onEnter} disabled={loading}>
              {loading ? 'entering…' : 'Enter Ghost Line'} <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-ghost-muted">
            by entering you accept silence as a feature
          </p>
        </div>
      </motion.div>
    </main>
  );
}
