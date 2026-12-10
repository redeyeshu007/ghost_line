import { motion } from 'framer-motion';

export default function PageShell({ children, className = '' }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className={`relative z-10 min-h-screen w-full px-5 pb-32 pt-28 md:px-10 ${className}`}
    >
      {children}
    </motion.main>
  );
}
