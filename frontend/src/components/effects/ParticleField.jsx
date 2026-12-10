import { useEffect, useRef } from 'react';
import { useEmotion } from '@/context/EmotionContext';

export default function ParticleField({ intensity = 1, className = '' }) {
  const canvasRef = useRef(null);
  const { emotion } = useEmotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let particles = [];
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      ctx.scale(DPR, DPR);
    };

    const spawn = () => {
      const count = Math.floor(emotion.density * intensity);
      particles = Array.from({ length: count }).map(() => ({
        x: Math.random() * canvas.clientWidth,
        y: Math.random() * canvas.clientHeight,
        r: Math.random() * 1.4 + 0.2,
        vx: (Math.random() - 0.5) * emotion.speed * 0.3,
        vy: (Math.random() - 0.5) * emotion.speed * 0.3 - emotion.speed * 0.15,
        a: Math.random() * 0.6 + 0.2,
        life: Math.random() * 200 + 100,
      }));
    };

    resize();
    spawn();

    const tick = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        if (p.life <= 0 || p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) {
          p.x = Math.random() * w;
          p.y = h + 10;
          p.life = Math.random() * 200 + 100;
        }
        ctx.beginPath();
        ctx.fillStyle = emotion.particle;
        ctx.shadowColor = emotion.accent;
        ctx.shadowBlur = 12;
        ctx.globalAlpha = p.a;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onResize = () => {
      resize();
      spawn();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [emotion, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
