import { motion } from 'framer-motion';
import { useEmotion } from '@/context/EmotionContext';

export default function AmbientGlow() {
  const { emotion } = useEmotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-ghost-black" />
      <div className="absolute inset-0 grid-overlay opacity-60" />
      <motion.div
        key={emotion.id + 'a'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4 }}
        className="absolute -left-1/4 top-[-20%] h-[60vmax] w-[60vmax] rounded-full blur-[110px]"
        style={{
          background: `radial-gradient(circle, ${emotion.aura} 0%, transparent 70%)`,
        }}
      />
      <motion.div
        key={emotion.id + 'b'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.15 }}
        className="absolute -right-1/4 bottom-[-20%] h-[55vmax] w-[55vmax] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, ${emotion.aura} 0%, transparent 70%)`,
        }}
      />
      <div className="noise-overlay" />
    </div>
  );
}
