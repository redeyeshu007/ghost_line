import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import PageShell from '@/components/layout/PageShell';
import Reveal from '@/components/ui/Reveal';
import ParticleField from '@/components/effects/ParticleField';
import { ROOMS, emotionFromId } from '@/lib/emotions';

export default function Rooms() {
  return (
    <PageShell>
      <ParticleField intensity={0.6} className="opacity-50" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">mood rooms · realtime</p>
          <h1 className="mt-5 font-display text-4xl tracking-tight text-gradient md:text-5xl">
            Step into a feeling.
          </h1>
          <p className="mt-3 max-w-2xl text-ghost-muted">
            Each room is its own atmosphere. Same emotion, different strangers, no faces, no names worth remembering.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((r, i) => {
            const em = emotionFromId(r.emotion);
            return (
              <Reveal key={r.id} delay={i * 0.06}>
                <Link to={`/rooms/${r.id}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="card-ghost group relative h-[300px] overflow-hidden p-7"
                  >
                    <div
                      className="absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(120% 80% at 0% 0%, ${em.aura}, transparent 65%), radial-gradient(80% 60% at 100% 100%, ${em.aura}, transparent 60%)`,
                      }}
                    />
                    <div className="relative flex items-center justify-between">
                      <span className="chip" style={{ color: em.accent, borderColor: `${em.accent}44` }}>
                        {r.tag}
                      </span>
                    </div>
                    <div className="relative mt-16 flex items-end">
                      <div
                        className="absolute -left-2 -top-12 font-display text-[7rem] leading-none opacity-30"
                        style={{ color: em.accent, textShadow: `0 0 40px ${em.aura}` }}
                      >
                        {em.glyph}
                      </div>
                    </div>
                    <div className="absolute bottom-7 left-7 right-7">
                      <h3 className="font-display text-2xl text-white">{r.name}</h3>
                      <p className="mt-2 text-sm text-ghost-muted">{r.description}</p>
                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-ghost-muted">
                          enter →
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
