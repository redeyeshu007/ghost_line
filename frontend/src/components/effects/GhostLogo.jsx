import { motion } from 'framer-motion';

export default function GhostLogo({ size = 56, animated = true, className = '' }) {
  const M = animated ? motion.svg : 'svg';
  return (
    <M
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      style={{ filter: 'drop-shadow(0 0 14px rgba(255,255,255,0.35))' }}
      {...(animated && {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1] },
      })}
    >
      <defs>
        <radialGradient id="ghost-body" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="65%" stopColor="#eaeaea" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9f9f9f" stopOpacity="0.85" />
        </radialGradient>
        <filter id="ghost-blur">
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>
      <motion.path
        d="M16 28a16 16 0 0 1 32 0v22l-4.5-4.5-4.5 4.5-5.5-4.5-5.5 4.5L23.5 46 19 50.5 16 47.5V28z"
        fill="url(#ghost-body)"
        filter="url(#ghost-blur)"
        animate={
          animated
            ? {
                d: [
                  'M16 28a16 16 0 0 1 32 0v22l-4.5-4.5-4.5 4.5-5.5-4.5-5.5 4.5L23.5 46 19 50.5 16 47.5V28z',
                  'M16 28a16 16 0 0 1 32 0v22l-4.5-3.5-4.5 4.5-5.5-3.5-5.5 4.5L23.5 47 19 51.5 16 47.5V28z',
                  'M16 28a16 16 0 0 1 32 0v22l-4.5-4.5-4.5 4.5-5.5-4.5-5.5 4.5L23.5 46 19 50.5 16 47.5V28z',
                ],
              }
            : undefined
        }
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="25" cy="30" r="2.2" fill="#0a0a0a" />
      <circle cx="39" cy="30" r="2.2" fill="#0a0a0a" />
      <circle cx="25" cy="29.4" r="0.6" fill="#fff" />
      <circle cx="39" cy="29.4" r="0.6" fill="#fff" />
    </M>
  );
}
