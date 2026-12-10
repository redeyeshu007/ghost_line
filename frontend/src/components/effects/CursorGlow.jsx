import { useEffect, useRef } from 'react';
import { useEmotion } from '@/context/EmotionContext';

export default function CursorGlow() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const { emotion } = useEmotion();

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.documentElement.classList.add('cursor-glow');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    let raf = requestAnimationFrame(tick);
    window.addEventListener('mousemove', move);

    const hoverables = 'a, button, [data-cursor="hover"]';
    const onEnter = () => ringRef.current?.classList.add('scale-[1.8]');
    const onLeave = () => ringRef.current?.classList.remove('scale-[1.8]');
    document.querySelectorAll(hoverables).forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
      document.documentElement.classList.remove('cursor-glow');
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] -ml-5 -mt-5 h-10 w-10 rounded-full border border-white/40 transition-transform duration-300 ease-out"
        style={{
          boxShadow: `0 0 30px ${emotion.aura}`,
          background: `radial-gradient(circle, ${emotion.aura} 0%, transparent 70%)`,
        }}
      />
    </>
  );
}
