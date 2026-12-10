import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GhostLogo from '@/components/effects/GhostLogo';
import ParticleField from '@/components/effects/ParticleField';
import MagneticButton from '@/components/ui/MagneticButton';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <ParticleField intensity={1.4} />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative z-10 mx-auto max-w-xl px-6 text-center"
      >
        <div className="mx-auto mb-8 inline-flex">
          <div className="relative">
            <div className="absolute inset-0 -m-8 rounded-full bg-white/5 blur-3xl animate-breathe" />
            <GhostLogo size={72} />
          </div>
        </div>
        <p className="chip mx-auto">404 · vanished</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,12vw,7rem)] leading-none tracking-[-0.04em] text-gradient-glow">
          gone
        </h1>
        <p className="mt-5 text-balance text-ghost-muted">
          The page you were looking for slipped through the line. Some things here are meant to disappear.
        </p>
        <div className="mt-10 flex justify-center gap-3">
          <MagneticButton as={Link} to="/" variant="primary">
            Back to silence
          </MagneticButton>
          <MagneticButton as={Link} to="/rooms">
            Find a room
          </MagneticButton>
        </div>
      </motion.div>
    </main>
  );
}
