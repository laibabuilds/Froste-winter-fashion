import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { CollectionTheme, Product } from '../data/products';

interface IceBlockCardProps {
  product: Product;
  theme: CollectionTheme;
  chamberColorHex?: string;
  vaultAccentHex?: string;
  onViewProduct: (product: Product) => void;
  onCrack: (product: Product) => void;
}

interface CrackBranch {
  points: { x: number; y: number }[];
  width: number;
  delay: number;
}

interface Shard {
  pts: { x: number; y: number }[];
  cx: number;
  cy: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  alpha: number;
  tint: string;
  spec: number;
}

interface FrostDust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  life: number;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  speed: number;
  alpha: number;
}

function playCrystalCrackSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const bufferSize = ctx.sampleRate * 0.22;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, 3.2);
      data[i] = (Math.random() * 2 - 1) * env * 0.55;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3400, now);
    filter.frequency.exponentialRampToValueAtTime(1200, now + 0.22);
    filter.Q.value = 1.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    [2100, 3280, 4420].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const oGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.03);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.85, now + 0.35 + idx * 0.05);
      oGain.gain.setValueAtTime(0.03, now + idx * 0.03);
      oGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.35 + idx * 0.05);
      osc.connect(oGain);
      oGain.connect(ctx.destination);
      osc.start(now + idx * 0.03);
      osc.stop(now + 0.45 + idx * 0.05);
    });
  } catch {
  }
}

export const IceBlockCard: React.FC<IceBlockCardProps> = ({
  product,
  theme,
  chamberColorHex,
  vaultAccentHex,
  onViewProduct,
  onCrack,
}) => {
  const accentRing = vaultAccentHex || '#85C5FF';
  const baseColor = chamberColorHex || product.colorHex;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [iceState, setIceState] = useState<'frozen' | 'cracking' | 'revealed'>('frozen');
  const [shaking, setShaking] = useState(false);

  const stateRef = useRef<'frozen' | 'cracking' | 'revealed'>('frozen');
  const pointerRef = useRef({ x: 0.5, y: 0.5, hover: false });
  const impactRef = useRef({ x: 0.5, y: 0.5, startTime: 0 });
  const cracksRef = useRef<CrackBranch[]>([]);
  const shardsRef = useRef<Shard[]>([]);
  const dustRef = useRef<FrostDust[]>([]);
  const bubblesRef = useRef<Bubble[]>([]);

  useEffect(() => {
    stateRef.current = iceState;
  }, [iceState]);

  const buildCracksAndShards = (w: number, h: number, ix: number, iy: number) => {
    const cracks: CrackBranch[] = [];
    const primaryCount = 11;
    const baseAngleOffset = Math.random() * Math.PI;

    for (let i = 0; i < primaryCount; i++) {
      const baseAngle =
        baseAngleOffset + (i / primaryCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const pts: { x: number; y: number }[] = [{ x: ix, y: iy }];
      let cx = ix;
      let cy = iy;
      const segs = 5 + Math.floor(Math.random() * 4);
      const maxLen = Math.hypot(w, h) * 0.95;

      for (let s = 1; s <= segs; s++) {
        const step = (maxLen / segs) * (0.65 + Math.random() * 0.5);
        const angle = baseAngle + (Math.random() - 0.5) * 0.42;
        cx += Math.cos(angle) * step;
        cy += Math.sin(angle) * step;
        pts.push({ x: cx, y: cy });

        if (s === 2 || s === 3) {
          const forkPts = [{ x: cx, y: cy }];
          let fx = cx;
          let fy = cy;
          const forkAngle = angle + (Math.random() > 0.5 ? 0.65 : -0.65);
          for (let f = 0; f < 3; f++) {
            const fStep = 24 + Math.random() * 46;
            fx += Math.cos(forkAngle + (Math.random() - 0.5) * 0.4) * fStep;
            fy += Math.sin(forkAngle + (Math.random() - 0.5) * 0.4) * fStep;
            forkPts.push({ x: fx, y: fy });
          }
          cracks.push({ points: forkPts, width: 1.1, delay: s * 0.025 });
        }
      }
      cracks.push({ points: pts, width: 1.8 + Math.random() * 1.1, delay: Math.random() * 0.04 });
    }
    cracksRef.current = cracks;

    const shards: Shard[] = [];
    const cols = 6;
    const rows = 7;
    const cellW = w / cols;
    const cellH = h / rows;

    const grid: { x: number; y: number }[][] = [];
    for (let r = 0; r <= rows; r++) {
      const rowPts: { x: number; y: number }[] = [];
      for (let c = 0; c <= cols; c++) {
        const edgeX = c === 0 || c === cols;
        const edgeY = r === 0 || r === rows;
        const jx = edgeX ? 0 : (Math.random() - 0.5) * cellW * 0.55;
        const jy = edgeY ? 0 : (Math.random() - 0.5) * cellH * 0.55;
        rowPts.push({ x: c * cellW + jx, y: r * cellH + jy });
      }
      grid.push(rowPts);
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p0 = grid[r][c];
        const p1 = grid[r][c + 1];
        const p2 = grid[r + 1][c + 1];
        const p3 = grid[r + 1][c];
        const tris =
          (r + c) % 2 === 0
            ? [
                [p0, p1, p2],
                [p0, p2, p3],
              ]
            : [
                [p0, p1, p3],
                [p1, p2, p3],
              ];
        for (const tri of tris) {
          const cx = (tri[0].x + tri[1].x + tri[2].x) / 3;
          const cy = (tri[0].y + tri[1].y + tri[2].y) / 3;
          const dx = cx - ix;
          const dy = cy - iy;
          const dist = Math.hypot(dx, dy) + 1;
          const power = 210 + Math.random() * 280;
          const tintPick = Math.random();
          const tint =
            tintPick > 0.65
              ? 'rgba(235,248,255,0.82)'
              : tintPick > 0.3
              ? 'rgba(186,222,245,0.74)'
              : 'rgba(148,194,226,0.72)';

          shards.push({
            pts: tri.map((p) => ({ x: p.x - cx, y: p.y - cy })),
            cx,
            cy,
            vx: (dx / dist) * power * (0.55 + Math.random() * 0.7) + (Math.random() - 0.5) * 90,
            vy: (dy / dist) * power * (0.5 + Math.random() * 0.6) - 85 - Math.random() * 120,
            rot: 0,
            vrot: (Math.random() - 0.5) * 6.5,
            alpha: 1,
            tint,
            spec: 0.4 + Math.random() * 0.6,
          });
        }
      }
    }
    shardsRef.current = shards;

    const dust: FrostDust[] = [];
    for (let i = 0; i < 64; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 260;
      dust.push({
        x: ix + (Math.random() - 0.5) * 60,
        y: iy + (Math.random() - 0.5) * 60,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 30,
        r: 1.5 + Math.random() * 4.5,
        alpha: 0.75 + Math.random() * 0.25,
        life: 0.65 + Math.random() * 0.6,
      });
    }
    dustRef.current = dust;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const initSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (bubblesRef.current.length === 0) {
        const list: Bubble[] = [];
        for (let i = 0; i < 38; i++) {
          list.push({
            x: Math.random() * rect.width,
            y: Math.random() * rect.height,
            r: 0.9 + Math.random() * 2.8,
            speed: 5 + Math.random() * 14,
            alpha: 0.28 + Math.random() * 0.45,
          });
        }
        bubblesRef.current = list;
      }
    };

    initSize();
    const ro = new ResizeObserver(initSize);
    ro.observe(container);

    let rafId = 0;
    let lastTs = performance.now();

    const drawFrozenOverlay = (w: number, h: number, now: number, dt: number) => {
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const hover = pointerRef.current.hover;

      const iceGrad = ctx.createLinearGradient(0, 0, w, h);
      iceGrad.addColorStop(0, hover ? 'rgba(220,242,255,0.44)' : 'rgba(216,236,248,0.36)');
      iceGrad.addColorStop(0.45, 'rgba(176,210,232,0.16)');
      iceGrad.addColorStop(1, hover ? 'rgba(165,204,230,0.46)' : 'rgba(160,198,224,0.40)');
      ctx.fillStyle = iceGrad;
      ctx.fillRect(0, 0, w, h);

      const rim = Math.min(w, h) * 0.085;

      const topG = ctx.createLinearGradient(0, 0, 0, rim);
      topG.addColorStop(0, 'rgba(255,255,255,0.72)');
      topG.addColorStop(1, 'rgba(220,242,255,0.0)');
      ctx.fillStyle = topG;
      ctx.fillRect(0, 0, w, rim);

      const botG = ctx.createLinearGradient(0, h, 0, h - rim * 1.45);
      botG.addColorStop(0, 'rgba(242,249,255,0.88)');
      botG.addColorStop(0.45, 'rgba(195,224,242,0.38)');
      botG.addColorStop(1, 'rgba(195,224,242,0)');
      ctx.fillStyle = botG;
      ctx.fillRect(0, h - rim * 1.45, w, rim * 1.45);

      const leftG = ctx.createLinearGradient(0, 0, rim, 0);
      leftG.addColorStop(0, 'rgba(255,255,255,0.58)');
      leftG.addColorStop(1, 'rgba(200,230,248,0)');
      ctx.fillStyle = leftG;
      ctx.fillRect(0, 0, rim, h);

      const rightG = ctx.createLinearGradient(w, 0, w - rim, 0);
      rightG.addColorStop(0, 'rgba(148,188,214,0.56)');
      rightG.addColorStop(1, 'rgba(148,188,214,0)');
      ctx.fillStyle = rightG;
      ctx.fillRect(w - rim, 0, rim, h);

      const sweepX = w * (0.2 + px * 0.6);
      const sweepG = ctx.createLinearGradient(sweepX - 110, 0, sweepX + 120, h * 0.85);
      sweepG.addColorStop(0, 'rgba(255,255,255,0)');
      sweepG.addColorStop(0.48, hover ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.22)');
      sweepG.addColorStop(0.54, hover ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)');
      sweepG.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sweepG;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.14);
      ctx.lineTo(w * 0.13, h * 0.08);
      ctx.lineTo(w * 0.2, h * 0.16);
      ctx.moveTo(w, h * 0.78);
      ctx.lineTo(w * 0.84, h * 0.72);
      ctx.lineTo(w * 0.76, h * 0.84);
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < bubblesRef.current.length; i++) {
        const b = bubblesRef.current[i];
        b.y -= b.speed * dt * (hover ? 1.4 : 0.45);
        if (b.y < -6) {
          b.y = h + 6;
          b.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${b.alpha * (hover ? 1.25 : 0.88)})`;
        ctx.fill();
      }

      if (hover) {
        const hg = ctx.createRadialGradient(px * w, py * h, 4, px * w, py * h, 145);
        hg.addColorStop(0, 'rgba(255,255,255,0.34)');
        hg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = hg;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.beginPath();
      ctx.roundRect(1, 1, w - 2, h - 2, 31);
      ctx.strokeStyle = hover ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.62)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(rim * 0.45, rim * 0.45, w - rim * 0.9, h - rim * 0.9, 22);
      ctx.strokeStyle = 'rgba(130,175,205,0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();
      void now;
    };

    const drawCracking = (w: number, h: number, now: number, dt: number) => {
      const elapsed = Math.max(0, (now - impactRef.current.startTime) * 0.001);

      if (elapsed < 0.28) {
        drawFrozenOverlay(w, h, now, dt);
        const t = Math.max(0, Math.min(1, elapsed / 0.22));

        const ix = impactRef.current.x;
        const iy = impactRef.current.y;
        const outerRadius = Math.max(3, 120 * t + 30);
        const flash = ctx.createRadialGradient(ix, iy, 2, ix, iy, outerRadius);
        flash.addColorStop(0, `rgba(255,255,255,${Math.max(0, 0.95 * (1 - t * 0.5))})`);
        flash.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = flash;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const crack of cracksRef.current) {
          const ct = Math.max(0, Math.min(1, (elapsed - crack.delay) / 0.16));
          if (ct <= 0) continue;
          const pts = crack.points;
          const totalSegs = pts.length - 1;
          const drawUpTo = ct * totalSegs;

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let s = 1; s <= Math.floor(drawUpTo); s++) {
            ctx.lineTo(pts[s].x, pts[s].y);
          }
          const frac = drawUpTo - Math.floor(drawUpTo);
          const idx = Math.floor(drawUpTo);
          if (idx < totalSegs) {
            ctx.lineTo(
              pts[idx].x + (pts[idx + 1].x - pts[idx].x) * frac,
              pts[idx].y + (pts[idx + 1].y - pts[idx].y) * frac
            );
          }
          ctx.strokeStyle = 'rgba(255,255,255,0.96)';
          ctx.lineWidth = crack.width;
          ctx.shadowColor = 'rgba(200,238,255,0.95)';
          ctx.shadowBlur = 7;
          ctx.stroke();

          ctx.strokeStyle = 'rgba(92,138,168,0.55)';
          ctx.lineWidth = crack.width * 0.45;
          ctx.shadowBlur = 0;
          ctx.stroke();
        }
        ctx.restore();
        return;
      }

      let anyVisible = false;
      for (const s of shardsRef.current) {
        s.vy += 680 * dt;
        s.cx += s.vx * dt;
        s.cy += s.vy * dt;
        s.rot += s.vrot * dt;
        s.alpha = Math.max(0, s.alpha - dt * 1.15);
        if (s.alpha <= 0.01) continue;
        anyVisible = true;

        ctx.save();
        ctx.translate(s.cx, s.cy);
        ctx.rotate(s.rot);
        ctx.globalAlpha = s.alpha;

        ctx.beginPath();
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        ctx.lineTo(s.pts[1].x, s.pts[1].y);
        ctx.lineTo(s.pts[2].x, s.pts[2].y);
        ctx.closePath();

        ctx.fillStyle = s.tint;
        ctx.fill();

        ctx.strokeStyle = `rgba(255,255,255,${0.95 * s.spec})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      for (const d of dustRef.current) {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vy += 120 * dt;
        d.vx *= 0.96;
        d.alpha = Math.max(0, d.alpha - dt / d.life);
        if (d.alpha <= 0.01) continue;
        anyVisible = true;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${d.alpha * 0.85})`;
        ctx.fill();
      }

      if (!anyVisible) {
        setIceState('revealed');
        stateRef.current = 'revealed';
      }
    };

    const loop = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) * 0.001);
      lastTs = ts;
      const rect = container.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      if (stateRef.current === 'frozen') {
        drawFrozenOverlay(rect.width, rect.height, ts, dt);
      } else if (stateRef.current === 'cracking') {
        drawCracking(rect.width, rect.height, ts, dt);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handleCrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (iceState !== 'frozen') return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const ix = e.clientX - rect.left;
    const iy = e.clientY - rect.top;

    playCrystalCrackSound();
    onCrack(product);
    buildCracksAndShards(rect.width, rect.height, ix, iy);
    impactRef.current = { x: ix, y: iy, startTime: performance.now() };
    setShaking(true);
    setIceState('cracking');
    stateRef.current = 'cracking';
    window.setTimeout(() => setShaking(false), 320);
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    cracksRef.current = [];
    shardsRef.current = [];
    dustRef.current = [];
    setIceState('frozen');
    stateRef.current = 'frozen';
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current = { x: nx, y: ny, hover: true };

    const rotY = (nx - 0.5) * 9;
    const rotX = (0.5 - ny) * 9;
    el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    pointerRef.current.hover = false;
    if (containerRef.current) {
      containerRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        ref={containerRef}
        onClick={handleCrackClick}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        data-cursor={iceState === 'frozen' ? 'CRACK ICE' : 'VIEW'}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (iceState === 'frozen' && containerRef.current) {
              const r = containerRef.current.getBoundingClientRect();
              playCrystalCrackSound();
              onCrack(product);
              buildCracksAndShards(r.width, r.height, r.width * 0.5, r.height * 0.45);
              impactRef.current = { x: r.width * 0.5, y: r.height * 0.45, startTime: performance.now() };
              setIceState('cracking');
              stateRef.current = 'cracking';
            } else if (iceState === 'revealed') {
              onViewProduct(product);
            }
          }
        }}
        className={`relative aspect-[4/5] w-full rounded-[32px] overflow-hidden select-none transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:ring-2 ${
          shaking ? 'animate-ice-shake' : ''
        }`}
        style={{
          backgroundColor: baseColor,
          boxShadow:
            iceState === 'frozen'
              ? `0 26px 58px -18px ${baseColor}CC, inset 0 0 0 2px ${accentRing}66`
              : `0 22px 48px -18px ${baseColor}AA`,
          border: `2px solid ${accentRing}88`,
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            iceState === 'frozen' ? 'scale-[0.94] brightness-[1.03] saturate-[0.88]' : 'scale-100 brightness-100 saturate-100'
          }`}
          style={{
            objectPosition: product.objectPosition,
            filter:
              iceState === 'frozen'
                ? 'contrast(1.04) brightness(1.02) saturate(0.84) blur(0.6px)'
                : 'none',
          }}
        />

        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {iceState === 'frozen' && (
          <div
            className="absolute inset-x-0 bottom-0 p-5 pt-14 flex items-end justify-between pointer-events-none"
            style={{
              background: `linear-gradient(180deg, transparent 0%, ${baseColor}C2 100%)`,
            }}
          >
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase font-semibold text-white">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{
                  backgroundColor: accentRing,
                  boxShadow: `0 0 10px ${accentRing}`,
                }}
              />
              {product.vaultTag || 'Frozen Archive'}
            </span>
            <span className="text-[11px] tracking-[0.16em] uppercase text-white/90 font-medium">
              Click to Crack
            </span>
          </div>
        )}

        {iceState === 'revealed' && (
          <div
            className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between gap-2"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(16,20,24,0.68) 100%)',
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewProduct(product);
              }}
              data-cursor="VIEW"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] tracking-[0.12em] uppercase font-semibold bg-[#fcf9f4] text-[#1c1a17] hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Product</span>
              <ArrowUpRight size={13} />
            </button>

            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] tracking-[0.14em] uppercase text-[#f4f8fc] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
              aria-label={`Re-freeze ${product.name}`}
            >
              <RotateCcw size={12} />
              <span>Freeze</span>
            </button>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-4 pt-1">
        <div>
          <p
            className="text-[11px] tracking-[0.14em] uppercase font-medium inline-flex items-center gap-2"
            style={{ color: theme.muted }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/40"
              style={{ backgroundColor: baseColor }}
            />
            <span>{product.colorName}</span>
          </p>
          <h3 className="font-display text-2xl font-bold mt-1 leading-tight">
            {product.name}
          </h3>
        </div>
        <span
          className="text-sm font-bold tabular-nums pt-1"
          style={{ color: theme.accent }}
        >
          ${product.price.toLocaleString()}
        </span>
      </div>
    </div>
  );
};
