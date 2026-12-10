import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import GhostLogo from '@/components/effects/GhostLogo';
import { useAuth } from '@/context/AuthContext';
import { useEmotion } from '@/context/EmotionContext';

const links = [
  { to: '/feed', label: 'Feed' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/soulmatch', label: 'Soul Match' },
  { to: '/dashboard', label: 'Mood' },
];

export default function Navbar() {
  const { user } = useAuth();
  const { emotion } = useEmotion();
  const loc = useLocation();
  if (loc.pathname === '/' || loc.pathname === '/login') return null;

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="glass-strong flex items-center gap-2 rounded-full px-3 py-2 shadow-glow">
        <Link to="/feed" className="flex items-center gap-2 pl-2 pr-3">
          <GhostLogo size={26} animated={false} />
          <span className="font-display text-sm tracking-[0.3em] text-white">
            GHOST
          </span>
        </Link>
        <div className="mx-2 h-5 w-px bg-white/10" />
        <nav className="flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative rounded-full px-3 py-1.5 text-xs uppercase tracking-[0.2em] transition ${
                  isActive
                    ? 'text-white'
                    : 'text-ghost-muted hover:text-ghost-soft'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mx-2 h-5 w-px bg-white/10" />
        <Link
          to="/settings"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-ghost-muted hover:text-white"
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: emotion.accent, boxShadow: `0 0 10px ${emotion.accent}` }}
          />
          <span className="uppercase tracking-[0.2em]">{user?.handle || 'ghost'}</span>
        </Link>
      </div>
    </motion.header>
  );
}
