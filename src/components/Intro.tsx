import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/products';

interface OpeningPalaceProps {
  visible: boolean;
  onComplete: () => void;
}

interface Snowflake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  swayOffset: number;
  swaySpeed: number;
}

export const OpeningPalace: React.FC<OpeningPalaceProps> = ({
  visible,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (visible) {
      setExiting(false);
    }
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Snowflake[] = [];

    const createFlakes = () => {
      const count = Math.min(130, Math.max(70, Math.floor((width * height) / 14000)));
      flakes = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.9 + depth * 2.8,
          vy: 18 + depth * 46,
          vx: -6 + Math.random() * 14,
          alpha: 0.25 + depth * 0.62,
          swayOffset: Math.random() * Math.PI * 2,
          swaySpeed: 0.5 + Math.random() * 1.1,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createFlakes();
    };

    resize();
    window.addEventListener('resize', resize);

    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) * 0.001);
      last = now;
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(t * f.swaySpeed + f.swayOffset) * 14) * dt;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 250, 255, ${f.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [visible]);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 680);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden select-none"
      style={{
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'scale(1.045)' : 'scale(1)',
        transition:
          'opacity 680ms cubic-bezier(0.22, 1, 0.36, 1), transform 780ms cubic-bezier(0.22, 1, 0.36, 1)',
        backgroundColor: '#1E2D3D',
      }}
    >
      <img
        src={IMAGES.openingAlpineHero}
        alt="Twilight snow-covered Swiss Alps winter horizon"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center animate-[alpineDrift_20s_ease-in-out_infinite_alternate]"
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16, 28, 42, 0.42) 0%, rgba(20, 34, 50, 0.24) 44%, rgba(16, 26, 38, 0.56) 100%)',
        }}
      />

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      <div className="relative z-10 w-full px-6 md:px-12 pt-6 flex items-center justify-between text-[#F5F8FC]">
        <span className="font-display text-xl md:text-2xl font-bold tracking-[0.06em]">
          FROSTÉ
        </span>

        <span className="hidden sm:inline-block text-[11px] font-medium tracking-[0.24em] uppercase opacity-85">
          Alpine Collection · Winter 2026
        </span>

        <button
          onClick={handleEnter}
          className="px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase border border-white/35 bg-white/10 hover:bg-white/20 transition-colors text-[#F5F8FC]"
        >
          Skip
        </button>
      </div>

      <div className="relative z-10 h-[calc(100%-92px)] flex flex-col items-center justify-center text-center px-6 -mt-6">
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.34em] uppercase text-[#E6EFF8]/90 mb-5">
          Paris · Milan · Zermatt · Oslo
        </p>

        <h1
          className="font-display font-bold text-[#FAFBFD] leading-[0.94] tracking-[0.04em] drop-shadow-[0_12px_36px_rgba(12,20,32,0.45)]"
          style={{
            fontSize: 'clamp(3.8rem, 11vw, 9.2rem)',
          }}
        >
          FROSTÉ
        </h1>

        <p className="mt-5 text-sm sm:text-base font-light tracking-[0.04em] text-[#EBF2FA]/92 max-w-md leading-relaxed">
          Architectural outerwear and quiet winter silhouettes crafted for cold mountain light.
        </p>

        <button
          onClick={handleEnter}
          data-cursor="ENTER"
          className="group mt-9 inline-flex items-center gap-4 pl-7 pr-2.5 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase bg-[#F7F9FC] text-[#1D2B3A] shadow-[0_22px_48px_-14px_rgba(8,14,24,0.55)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
        >
          <span>Enter Experience</span>
          <span className="w-9 h-9 rounded-full bg-[#3A658E] text-white inline-flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight size={16} strokeWidth={2.2} />
          </span>
        </button>

        <span className="mt-8 text-[10.5px] tracking-[0.22em] uppercase text-[#DDE8F4]/72">
          Men’s &amp; Women’s Editions
        </span>
      </div>
    </div>
  );
};
