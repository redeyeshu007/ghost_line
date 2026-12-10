import { AnimatePresence, motion } from 'framer-motion';
import GhostLogo from './GhostLogo';

export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ghost-black"
        >
          <div className="absolute inset-0 grid-overlay opacity-40" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="absolute inset-0 -m-10 rounded-full bg-white/5 blur-3xl animate-breathe" />
            <GhostLogo size={88} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="mt-10 font-display text-xl tracking-[0.35em] text-ghost-soft"
          >
            GHOST LINE
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.8, duration: 0.9 }}
            className="mt-3 text-xs uppercase tracking-[0.4em] text-ghost-muted"
          >
            calibrating emotions
          </motion.div>
          <div className="mt-10 h-[1px] w-40 overflow-hidden bg-white/10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
