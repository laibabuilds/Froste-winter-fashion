import React, { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  accentColor: string;
  inkColor: string;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({
  accentColor,
  inkColor,
}) => {
  const [enabled, setEnabled] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [hidden, setHidden] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement | null>(null);

  const targetPos = useRef({ x: -120, y: -120 });
  const ringPos = useRef({ x: -120, y: -120 });
  const trailPos = useRef({ x: -120, y: -120 });

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const check = () => {
      setEnabled(media.matches);
      if (media.matches) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };
    check();
    media.addEventListener('change', check);
    return () => {
      media.removeEventListener('change', check);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      setHidden(false);

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      if (!el) return;

      const interactiveHost = el.closest(
        'a, button, input, select, [role="button"], [data-cursor]'
      );
      setIsInteractive(Boolean(interactiveHost));
    };

    const handleDown = () => setClicked(true);
    const handleUp = () => setClicked(false);
    const handleLeave = () => setHidden(true);
    const handleEnter = () => setHidden(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    let rafId = 0;
    const animate = () => {
      const tx = targetPos.current.x;
      const ty = targetPos.current.y;

      ringPos.current.x += (tx - ringPos.current.x) * 0.16;
      ringPos.current.y += (ty - ringPos.current.y) * 0.16;

      trailPos.current.x += (tx - trailPos.current.x) * 0.09;
      trailPos.current.y += (ty - trailPos.current.y) * 0.09;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailPos.current.x}px, ${trailPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const baseSize = isInteractive ? 38 : 30;
  const ringSize = clicked ? 24 : baseSize;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[200] transition-opacity duration-300 ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div
        ref={trailRef}
        className="fixed top-0 left-0 rounded-full transition-colors duration-700"
        style={{
          width: 48,
          height: 48,
          background: `radial-gradient(circle, ${accentColor}30 0%, transparent 72%)`,
          willChange: 'transform',
        }}
      />

      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full transition-[width,height,background-color,border-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          width: ringSize,
          height: ringSize,
          border: `1.25px solid ${isInteractive ? accentColor : inkColor}99`,
          backgroundColor: isInteractive ? `${accentColor}1c` : 'transparent',
          willChange: 'transform',
        }}
      />

      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full transition-[width,height,background-color] duration-150"
        style={{
          width: clicked ? 4 : 5,
          height: clicked ? 4 : 5,
          backgroundColor: isInteractive ? accentColor : inkColor,
          willChange: 'transform',
        }}
      />
    </div>
  );
};
