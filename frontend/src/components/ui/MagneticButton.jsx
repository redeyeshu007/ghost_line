import { useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

export default function MagneticButton({
  children,
  variant = 'ghost',
  className = '',
  as: As = 'button',
  ...rest
}) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const dx = (mx - rect.width / 2) * 0.18;
    const dy = (my - rect.height / 2) * 0.18;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
    el.style.setProperty('--mx', `${(mx / rect.width) * 100}%`);
    el.style.setProperty('--my', `${(my / rect.height) * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'translate(0,0)';
  };

  return (
    <motion.span
      whileTap={{ scale: 0.97 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block"
    >
      <As
        ref={ref}
        className={cn(
          'btn-ghost transition-transform duration-300 ease-out',
          variant === 'primary' && 'btn-ghost-primary',
          className
        )}
        {...rest}
      >
        {children}
      </As>
    </motion.span>
  );
}
