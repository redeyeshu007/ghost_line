import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Trash2, Eye, EyeOff } from 'lucide-react';

import PageShell from '@/components/layout/PageShell';
import GhostCard from '@/components/ui/GhostCard';
import Reveal from '@/components/ui/Reveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { useAuth } from '@/context/AuthContext';
import { useEmotion } from '@/context/EmotionContext';

export default function Settings() {
  const { user, leave } = useAuth();
  const { emotion } = useEmotion();
  const nav = useNavigate();
  const [ambient, setAmbient] = useState(true);
  const [particles, setParticles] = useState(true);
  const [ephemeral, setEphemeral] = useState(true);
  const [reveal, setReveal] = useState(false);

  const onLeave = () => {
    leave();
    nav('/');
  };

  return (
    <PageShell>
      <div className="relative z-10 mx-auto max-w-3xl">
        <Reveal>
          <p className="chip">settings · ambient</p>
          <h1 className="mt-5 font-display text-4xl tracking-tight text-gradient md:text-5xl">
            Tune the silence.
          </h1>
        </Reveal>

        <Reveal delay={0.05}>
          <GhostCard interactive={false} className="mt-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-ghost-muted">
                  ghost name
                </div>
                <div className="mt-3 font-mono text-lg text-white">
                  {reveal ? user?.handle : '•••••••••'}
                </div>
              </div>
              <button
                onClick={() => setReveal((v) => !v)}
                className="rounded-full border border-white/10 bg-white/5 p-2 text-ghost-muted hover:text-white"
                aria-label="toggle reveal"
              >
                {reveal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <div className="divider-soft my-6" />
            <p className="text-sm text-ghost-muted">
              Your name is local. It never leaves this device unless you post.
            </p>
          </GhostCard>
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal delay={0.05}>
            <Toggle
              label="Ambient backgrounds"
              hint="Soft auras tinted by your current emotion."
              value={ambient}
              onChange={setAmbient}
              accent={emotion.accent}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Toggle
              label="Floating particles"
              hint="Slow drifting motion in the background."
              value={particles}
              onChange={setParticles}
              accent={emotion.accent}
            />
          </Reveal>
          <Reveal delay={0.15}>
            <Toggle
              label="Ephemeral chats"
              hint="Messages fade and are never archived."
              value={ephemeral}
              onChange={setEphemeral}
              accent={emotion.accent}
            />
          </Reveal>
          <Reveal delay={0.2}>
            <GhostCard interactive={false}>
              <div className="text-xs uppercase tracking-[0.3em] text-ghost-muted">data</div>
              <div className="mt-4 font-display text-lg text-white">
                Nothing here, by design.
              </div>
              <p className="mt-2 text-sm text-ghost-muted">
                We store mood vectors only — never your words.
              </p>
            </GhostCard>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <GhostCard interactive={false} className="mt-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="font-display text-lg text-white">Leave Ghost Line</div>
                <p className="text-sm text-ghost-muted">
                  Wipes your local handle, token and any cached drafts.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton onClick={onLeave}>
                  <LogOut className="h-4 w-4" /> Log out
                </MagneticButton>
                <MagneticButton onClick={onLeave} variant="primary">
                  <Trash2 className="h-4 w-4" /> Dissolve
                </MagneticButton>
              </div>
            </div>
          </GhostCard>
        </Reveal>
      </div>
    </PageShell>
  );
}

function Toggle({ label, hint, value, onChange, accent }) {
  return (
    <GhostCard interactive={false}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-display text-lg text-white">{label}</div>
          <p className="mt-1 text-sm text-ghost-muted">{hint}</p>
        </div>
        <button
          onClick={() => onChange(!value)}
          className={`relative h-7 w-12 shrink-0 rounded-full border transition ${
            value ? 'border-white/40 bg-white/15' : 'border-white/10 bg-white/[0.03]'
          }`}
        >
          <span
            className="absolute top-0.5 h-5 w-5 rounded-full transition-all"
            style={{
              left: value ? '22px' : '2px',
              background: value ? accent : '#9f9f9f',
              boxShadow: value ? `0 0 16px ${accent}` : 'none',
            }}
          />
        </button>
      </div>
    </GhostCard>
  );
}
