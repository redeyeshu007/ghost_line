import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Sparkles, Waves, Radio, Lock, Brain } from 'lucide-react';

import GhostLogo from '@/components/effects/GhostLogo';
import ParticleField from '@/components/effects/ParticleField';
import MagneticButton from '@/components/ui/MagneticButton';
import GhostCard from '@/components/ui/GhostCard';
import Reveal from '@/components/ui/Reveal';

export default function Landing() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-word]', {
        yPercent: 110,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: 'expo.out',
        delay: 0.4,
      });
      gsap.from('[data-hero-sub]', {
        y: 18,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        delay: 1.1,
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative">
      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <ParticleField intensity={1.1} />
        <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="mb-8 inline-flex items-center justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 -m-8 rounded-full bg-white/5 blur-3xl animate-breathe" />
              <GhostLogo size={92} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] uppercase tracking-[0.32em] text-ghost-muted"
          >
            <span className="h-1.5 w-1.5 animate-breathe rounded-full bg-white/70" />
            anonymous · emotional · ai
          </motion.div>

          <h1 className="font-display text-[clamp(2.6rem,8vw,7rem)] font-medium leading-[0.95] tracking-[-0.04em]">
            <span className="block overflow-hidden">
              <span data-hero-word className="inline-block text-gradient-glow">Feel</span>{' '}
              <span data-hero-word className="inline-block text-gradient-glow">Without</span>{' '}
              <span data-hero-word className="inline-block text-gradient-glow">Faces.</span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mx-auto mt-8 max-w-2xl text-balance text-base text-ghost-muted md:text-lg"
          >
            Anonymous emotional connections powered by AI. No profiles. No followers. No noise —
            only the shape of how you feel, meeting others who feel the same.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton as={Link} to="/login" variant="primary">
              Enter Ghost Line <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton as={Link} to="/rooms">
              Explore Rooms
            </MagneticButton>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="mt-20 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.3em] text-ghost-muted"
          >
            <span className="h-px w-10 bg-white/20" />
            scroll
            <span className="h-px w-10 bg-white/20" />
          </motion.div>
        </motion.div>

        {/* corner sigils */}
        <div className="pointer-events-none absolute left-6 top-6 text-[10px] uppercase tracking-[0.4em] text-ghost-muted">
          v.01 · ghost-line
        </div>
        <div className="pointer-events-none absolute right-6 top-6 text-[10px] uppercase tracking-[0.4em] text-ghost-muted">
          encrypted · ephemeral
        </div>
        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-ghost-muted">
          a quieter internet
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative px-6 py-32 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="chip">the design</p>
            <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight tracking-tight text-gradient md:text-6xl">
              A social layer built around emotion, not identity.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <GhostCard className="h-full">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <f.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-display text-xl text-white">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ghost-muted">{f.body}</p>
                </GhostCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="relative px-6 py-32 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="chip">how it works</p>
            <h2 className="mt-6 max-w-3xl font-display text-4xl tracking-tight text-gradient md:text-6xl">
              Type a thought. The world re-tunes around it.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-3 md:grid-cols-4">
            {workflow.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="glass relative h-full rounded-2xl p-6">
                  <div className="text-xs uppercase tracking-[0.3em] text-ghost-muted">
                    0{i + 1}
                  </div>
                  <h4 className="mt-4 font-display text-lg text-white">{w.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ghost-muted">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-6 pb-40 pt-20 md:px-12">
        <Reveal>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-12 text-center md:p-20">
            <h3 className="font-display text-4xl leading-tight tracking-tight text-gradient md:text-6xl">
              Step in. Stay nameless. Be heard.
            </h3>
            <p className="mx-auto mt-6 max-w-xl text-ghost-muted">
              No accounts. No photos. Just one anonymous handle that disappears when you do.
            </p>
            <div className="mt-10 flex justify-center">
              <MagneticButton as={Link} to="/login" variant="primary">
                Enter Ghost Line <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </Reveal>
        <p className="mt-16 text-center text-[10px] uppercase tracking-[0.4em] text-ghost-muted">
          © Ghost Line · feel quietly
        </p>
      </section>
    </div>
  );
}

const features = [
  {
    icon: Brain,
    title: 'AI Emotion Detection',
    body: 'Type a sentence. Our model maps it to a primary and secondary emotion, then re-skins the experience to match.',
  },
  {
    icon: Waves,
    title: 'Mood Rooms',
    body: 'Realtime ambient spaces — Rain, Forest, Void, Neon — where strangers speak to the feeling, not the face.',
  },
  {
    icon: Sparkles,
    title: 'Soul Match',
    body: 'Find the one stranger whose current emotional shape mirrors yours. Talk for an hour. Then dissolve.',
  },
  {
    icon: Radio,
    title: 'Anonymous Feed',
    body: 'A timeline of feelings, not flexes. Each post wears an AI-derived mood label — no usernames, no metrics.',
  },
  {
    icon: Lock,
    title: 'Disappearing Chat',
    body: 'Messages fade like breath on glass. Nothing archived, nothing screenshotable on purpose.',
  },
  {
    icon: Sparkles,
    title: 'Ambient UI',
    body: 'The interface breathes with you. Sad slows the particles, motivation sharpens them. The product is the mood.',
  },
];

const workflow = [
  { title: 'Whisper', body: 'Write what you actually feel, not what you want to show.' },
  { title: 'Detect', body: 'AI labels the emotion and softly re-tunes lighting, motion and music.' },
  { title: 'Match', body: 'Get pulled toward the room or person closest to that shape.' },
  { title: 'Dissolve', body: 'When you leave, the trail goes with you. Nothing to scroll back to.' },
];
