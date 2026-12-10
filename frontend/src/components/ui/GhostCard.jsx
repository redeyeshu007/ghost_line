import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export default function GhostCard({ children, className = '', interactive = true, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={interactive ? { y: -3 } : undefined}
      className={cn(
        'card-ghost relative overflow-hidden p-6',
        interactive && 'cursor-pointer',
        className
      )}
      {...rest}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 hover:opacity-100">
        <div className="absolute -inset-px rounded-[1.25rem] bg-[radial-gradient(120%_120%_at_50%_0%,rgba(255,255,255,0.08),transparent_60%)]" />
      </div>
      {children}
    </motion.div>
  );
}
