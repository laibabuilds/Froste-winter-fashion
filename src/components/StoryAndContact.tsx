import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { CollectionTheme, IMAGES } from '../data/products';

interface BrandStoryAndClosingProps {
  theme: CollectionTheme;
  onNavigate: (id: string) => void;
  onReplayOpening: () => void;
}

interface StackLayer {
  id: string;
  src: string;
  label: string;
  material: string;
  widthPct: number;
  bottomPct: number;
  leftOffsetPct: number;
  rotateDeg: number;
  zIndex: number;
}

const STACK_LAYERS: StackLayer[] = [
  {
    id: 'burgundy',
    src: IMAGES.stackCut01Burgundy,
    label: 'Burgundy Melton Overcoat',
    material: 'Boiled Virgin Wool · Base Layer',
    widthPct: 76,
    bottomPct: 0,
    leftOffsetPct: 0,
    rotateDeg: -0.6,
    zIndex: 1,
  },
  {
    id: 'rose',
    src: IMAGES.stackCut02Rose,
    label: 'Dusty Rose Velvet Puffer',
    material: 'Quilted Velvet Ripstop · 850-Fill Down',
    widthPct: 73,
    bottomPct: 11.5,
    leftOffsetPct: 1.0,
    rotateDeg: 0.8,
    zIndex: 2,
  },
  {
    id: 'slate',
    src: IMAGES.stackCut03Slate,
    label: 'Slate Cable-Knit Merino',
    material: '5-Gauge Fisherman Rib Wool',
    widthPct: 70,
    bottomPct: 23.0,
    leftOffsetPct: -1.1,
    rotateDeg: -0.7,
    zIndex: 3,
  },
  {
    id: 'camel',
    src: IMAGES.stackCut04Camel,
    label: 'Honey Camel Shearling Jacket',
    material: 'Supple Lamb Suede · Ivory Shearling',
    widthPct: 73,
    bottomPct: 32.5,
    leftOffsetPct: 0.7,
    rotateDeg: 0.5,
    zIndex: 4,
  },
  {
    id: 'sage',
    src: IMAGES.stackCut05Sage,
    label: 'Sage Double-Faced Wool Coat',
    material: 'Hand-Finished Biella Cashmere Blend',
    widthPct: 68,
    bottomPct: 42.5,
    leftOffsetPct: -0.7,
    rotateDeg: -0.6,
    zIndex: 5,
  },
  {
    id: 'mocha',
    src: IMAGES.stackCut06Mocha,
    label: 'Warm Mocha Sherpa Pullover',
    material: 'Plush Curly Alpine Fleece',
    widthPct: 65,
    bottomPct: 49.5,
    leftOffsetPct: 0.9,
    rotateDeg: 0.7,
    zIndex: 6,
  },
  {
    id: 'boots',
    src: IMAGES.stackCut07Boots,
    label: 'Sage Shearling Alpine Boots',
    material: 'Waterproof Suede & Wool Collar',
    widthPct: 44,
    bottomPct: 61.5,
    leftOffsetPct: -0.4,
    rotateDeg: -0.5,
    zIndex: 7,
  },
  {
    id: 'fedora',
    src: IMAGES.stackCut08Fedora,
    label: 'Espresso Wool Felt Fedora',
    material: 'Brushed Felt · Cream Grosgrain',
    widthPct: 39,
    bottomPct: 79.0,
    leftOffsetPct: 1.8,
    rotateDeg: -4.2,
    zIndex: 8,
  },
];

const PILLARS = [
  {
    index: '01',
    icon: Layers,
    title: 'Alpine Materiality',
    body: 'Double-faced virgin wool milled in Biella, traceable 850-fill down, and hand-stitched cashmere seams built for sub-zero poise.',
  },
  {
    index: '02',
    icon: Palette,
    title: 'Chromatic Silence',
    body: 'Every coat and knit is dyed in calm, softly dimmed mineral shades crafted to harmonize effortlessly when layered together.',
  },
  {
    index: '03',
    icon: Sparkles,
    title: 'Small-Batch Craft',
    body: 'Numbered seasonal runs across our Paris, Milan, Zermatt, and Oslo ateliers—eliminating excess while honoring every seam.',
  },
];

const STUDIO_STATS = [
  { value: '04', label: 'European Studios' },
  { value: '<400', label: 'Pieces Per Edition' },
  { value: '-32°C', label: 'Alpine Tested' },
];

const FEEDBACK_CARDS = [
  {
    id: 'fb-1',
    index: '01',
    initials: 'CV',
    name: 'Charlotte Vance',
    city: 'London',
    piece: 'Honey Camel Shearling Coat',
    quote:
      'The suede feels remarkably soft yet structured against sharp London mornings. Everyone stopped to ask about the muted amber tone—it looks calm, effortless, and unmistakably tailored.',
  },
  {
    id: 'fb-2',
    index: '02',
    initials: 'HM',
    name: 'Henrik Meyer',
    city: 'Zurich',
    piece: 'Fjord Double-Breasted Overcoat',
    quote:
      'I tested the Forest Pine overcoat through a freezing week in Zurich without once needing an extra scarf. The drape over heavy merino knitwear sits exactly like bespoke tailoring.',
  },
  {
    id: 'fb-3',
    index: '03',
    initials: 'SR',
    name: 'Sophia Ross',
    city: 'Milan',
    piece: 'Dusty Rose Velvet Puffer',
    quote:
      'Finding a winter puffer that feels sculptural instead of bulky is rare. The dimmed berry-rose velvet catches daylight softly, and the garment bag presentation felt truly special.',
  },
];

const ORDER_STEPS = [
  {
    num: '01',
    icon: Sparkles,
    title: 'Choose Your Look',
    body: 'Explore the Men’s & Women’s wheels, the All showcase, or crack open a Frozen Vault chamber.',
  },
  {
    num: '02',
    icon: ShoppingBag,
    title: 'Select Fit & Add',
    body: 'Open any piece for fabric notes, select your preferred size, and add it directly to your bag.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Confirm & Dispatch',
    body: 'Complete your inquiry below or check out via the bag for complimentary insured winter delivery.',
  },
];

export const BrandStoryAndClosing: React.FC<BrandStoryAndClosingProps> = ({
  theme,
  onNavigate,
  onReplayOpening,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Place an Order');
  const [contactPiece, setContactPiece] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    setVisibleCount(0);
    const timers: number[] = [];

    STACK_LAYERS.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setVisibleCount(idx + 1);
      }, 220 + idx * 440);
      timers.push(t);
    });

    const loopTimer = window.setTimeout(() => {
      setCycleKey((k) => k + 1);
    }, 220 + STACK_LAYERS.length * 440 + 4000);
    timers.push(loopTimer);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [inView, cycleKey]);

  const handleReplayStack = useCallback(() => {
    setInView(true);
    setCycleKey((k) => k + 1);
  }, []);

  const currentLayerIndex = Math.max(0, Math.min(STACK_LAYERS.length - 1, visibleCount - 1));
  const activeLayer = STACK_LAYERS[currentLayerIndex];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
    setContactSent(true);
  };

  const handleResetContact = () => {
    setContactName('');
    setContactEmail('');
    setContactTopic('Place an Order');
    setContactPiece('');
    setContactMessage('');
    setContactSent(false);
  };

  return (
    <div
      className="theme-surface"
      style={{ backgroundColor: theme.surface, color: theme.ink }}
    >
      <section
        id="about"
        className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-28 border-t overflow-hidden"
        style={{ borderColor: theme.line }}
      >
        <div
          className="pointer-events-none absolute top-1/2 left-[22%] -translate-x-1/2 -translate-y-1/2 w-[56vw] h-[56vw] max-w-[680px] max-h-[680px] rounded-full opacity-75 transition-colors duration-700"
          style={{
            background: `radial-gradient(circle, ${theme.glow} 0%, transparent 66%)`,
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-center">
            <div
              ref={stageRef}
              onClick={handleReplayStack}
              role="button"
              tabIndex={0}
              data-cursor="REPLAY"
              aria-label="Replay stacked winter collection animation"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleReplayStack();
                }
              }}
              className="relative w-full max-w-[390px] sm:max-w-[420px] aspect-[10/14] cursor-pointer select-none focus:outline-none"
            >
              <div
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-2 h-8 rounded-[100%] transition-all duration-700"
                style={{
                  width: visibleCount > 0 ? '82%' : '20%',
                  opacity: visibleCount > 0 ? 0.55 : 0,
                  background:
                    'radial-gradient(ellipse at center, rgba(16,12,10,0.48) 0%, rgba(16,12,10,0.16) 52%, transparent 78%)',
                }}
              />

              {STACK_LAYERS.map((layer, idx) => {
                const isLanded = idx < visibleCount;
                const justLanded = idx === visibleCount - 1;
                const dropY = -120 - (STACK_LAYERS.length - idx) * 14;
                const startRot = layer.rotateDeg + (idx % 2 === 0 ? -7 : 7);

                return (
                  <div
                    key={`${cycleKey}-${layer.id}`}
                    className="pointer-events-none absolute will-change-transform"
                    style={{
                      width: `${layer.widthPct}%`,
                      left: `${(100 - layer.widthPct) / 2 + layer.leftOffsetPct}%`,
                      bottom: `${layer.bottomPct}%`,
                      zIndex: layer.zIndex,
                      opacity: isLanded ? 1 : 0,
                      transform: isLanded
                        ? `translate3d(0, 0, 0) scale(${justLanded ? 1.015 : 1}) rotate(${layer.rotateDeg}deg)`
                        : `translate3d(0, ${dropY}px, 0) scale(1.06) rotate(${startRot}deg)`,
                      transition: isLanded
                        ? 'transform 560ms cubic-bezier(0.22, 1.18, 0.36, 1), opacity 220ms ease-out'
                        : 'none',
                      filter: 'drop-shadow(0 12px 18px rgba(16, 12, 10, 0.32))',
                    }}
                  >
                    <img
                      src={layer.src}
                      alt={layer.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block pointer-events-none"
                      draggable={false}
                    />
                  </div>
                );
              })}
            </div>

            <div
              className="mt-7 w-full max-w-[420px] flex items-center justify-between gap-4 pt-4 border-t"
              style={{ borderColor: theme.line }}
            >
              <div className="min-w-0">
                <p
                  className="text-[11px] font-medium tracking-[0.16em] uppercase tabular-nums"
                  style={{ color: theme.accent }}
                >
                  Layer {String(Math.max(1, visibleCount)).padStart(2, '0')} / {String(STACK_LAYERS.length).padStart(2, '0')}
                </p>
                <p className="font-display text-lg font-semibold leading-tight truncate mt-0.5">
                  {activeLayer.label}
                </p>
                <p className="text-xs font-light truncate" style={{ color: theme.muted }}>
                  {activeLayer.material}
                </p>
              </div>

              <button
                onClick={handleReplayStack}
                aria-label="Replay stack animation"
                className="w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-300 hover:rotate-[-180deg] active:scale-95"
                style={{
                  backgroundColor: theme.ink,
                  color: theme.bg,
                }}
              >
                <RotateCcw size={15} strokeWidth={2.2} />
              </button>
            </div>

            <div className="mt-3 w-full max-w-[420px] flex items-center gap-1.5">
              {STACK_LAYERS.map((layer, idx) => (
                <div
                  key={layer.id}
                  className="h-[2.5px] flex-1 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: idx < visibleCount ? theme.accent : theme.line,
                    opacity: idx < visibleCount ? 1 : 0.65,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 xl:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-3 mb-4">
              <span
                className="w-8 h-[1.5px] rounded-full"
                style={{ backgroundColor: theme.accent }}
              />
              <span
                className="text-[11px] tracking-[0.26em] uppercase font-semibold"
                style={{ color: theme.accent }}
              >
                The House of FROSTÉ · Est. 2019
              </span>
            </div>

            <h2
              className="font-display font-bold leading-[1.0] tracking-[-0.028em]"
              style={{
                fontSize: 'clamp(2.5rem, 4.6vw, 4.25rem)',
                textWrap: 'balance',
              }}
            >
              Layered for{' '}
              <span className="italic font-light" style={{ color: theme.accent }}>
                silence.
              </span>
              <br />
              Crafted for{' '}
              <span className="italic font-light" style={{ color: theme.accent }}>
                winter.
              </span>
            </h2>

            <div
              className="relative mt-8 rounded-[28px] p-6 sm:p-7 overflow-hidden"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.76)',
                border: `1px solid ${theme.line}`,
                boxShadow: '0 20px 44px -26px rgba(36, 32, 30, 0.16)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 right-5 font-display text-[110px] leading-none opacity-[0.09] select-none"
                style={{ color: theme.accent }}
              >
                “
              </span>

              <div className="relative z-10 flex items-start gap-4">
                <div
                  className="hidden sm:flex w-11 h-11 rounded-2xl shrink-0 items-center justify-center font-display text-2xl font-bold mt-0.5"
                  style={{
                    backgroundColor: theme.accent,
                    color: '#FFFFFF',
                  }}
                >
                  F
                </div>
                <p
                  className="text-[15px] sm:text-[16px] leading-[1.7] font-light"
                  style={{ color: theme.ink }}
                >
                  Founded between <strong className="font-semibold">Paris</strong> and{' '}
                  <strong className="font-semibold">Zermatt</strong>, FROSTÉ treats winter
                  wardrobes as a tactile stack of architecture—where each boiled-wool coat,
                  brushed cashmere knit, suede shearling jacket, and alpine boot rests cleanly
                  over the next in softly dimmed, unforgettable mineral color.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.index}
                    className="group rounded-[24px] p-5 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.62)',
                      border: `1px solid ${theme.line}`,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className="w-9 h-9 rounded-full inline-flex items-center justify-center"
                          style={{
                            backgroundColor: `${theme.accent}24`,
                            border: `1px solid ${theme.accent}55`,
                            color: theme.accent,
                          }}
                        >
                          <Icon size={15} strokeWidth={2} />
                        </span>
                        <span
                          className="text-[11px] font-semibold tabular-nums tracking-[0.14em]"
                          style={{ color: theme.muted }}
                        >
                          {pillar.index}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold leading-snug">
                        {pillar.title}
                      </h3>
                      <p
                        className="text-[12.5px] leading-relaxed font-light mt-2"
                        style={{ color: theme.muted }}
                      >
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="mt-6 rounded-[22px] px-6 py-4 grid grid-cols-3 gap-4"
              style={{
                border: `1px solid ${theme.line}`,
                backgroundColor: 'rgba(255, 255, 255, 0.56)',
              }}
            >
              {STUDIO_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={i > 0 ? 'border-l pl-4 sm:pl-6' : ''}
                  style={{ borderColor: theme.line }}
                >
                  <p
                    className="font-display text-2xl sm:text-3xl font-bold tabular-nums leading-none"
                    style={{ color: theme.accent }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="text-[10px] sm:text-[11px] tracking-[0.12em] uppercase mt-1.5"
                    style={{ color: theme.muted }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                onClick={onReplayOpening}
                data-cursor="REPLAY"
                className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-xs font-semibold tracking-[0.06em] transition-all duration-300 hover:opacity-92 active:scale-[0.98]"
                style={{
                  backgroundColor: theme.ink,
                  color: theme.bg,
                }}
              >
                <span>Replay Winter Opening</span>
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5"
                  style={{
                    backgroundColor: theme.accent,
                    color: '#FFFFFF',
                  }}
                >
                  <ArrowRight size={13} strokeWidth={2.2} />
                </span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                data-cursor="CONTACT"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300 hover:opacity-100 opacity-85"
                style={{
                  border: `1px solid ${theme.line}`,
                  color: theme.ink,
                }}
              >
                <span>Contact Concierge</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="feedback"
        className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-20 md:py-24 border-t overflow-hidden"
        style={{ borderColor: theme.line }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 md:mb-14">
          <div>
            <p
              className="text-[11px] tracking-[0.24em] uppercase mb-2.5 font-semibold"
              style={{ color: theme.accent }}
            >
              Client Reflections · Winter 2026
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] leading-[1.02]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)' }}
            >
              Words from the Salon
            </h2>
          </div>
          <p className="text-sm font-light max-w-sm leading-relaxed" style={{ color: theme.muted }}>
            Notes from collectors wearing our dimmed wool coats, shearling outerwear, and down silhouettes across Europe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-start">
          {FEEDBACK_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className={`group relative rounded-[32px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 overflow-hidden ${
                idx === 1 ? 'md:mt-8' : ''
              }`}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.78)',
                border: `1px solid ${theme.line}`,
                boxShadow: '0 22px 46px -28px rgba(36, 32, 30, 0.16)',
              }}
            >
              <div
                className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-40 transition-opacity duration-500 group-hover:opacity-75"
                style={{
                  background: `radial-gradient(circle, ${theme.accent} 0%, transparent 70%)`,
                }}
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-16 right-6 font-display text-[120px] leading-none opacity-[0.07] select-none"
                style={{ color: theme.ink }}
              >
                ”
              </span>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={13}
                        fill={theme.accent}
                        color={theme.accent}
                      />
                    ))}
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-[10px] font-medium tracking-[0.12em] uppercase tabular-nums"
                    style={{
                      backgroundColor: 'rgba(36, 32, 30, 0.04)',
                      border: `1px solid ${theme.line}`,
                      color: theme.muted,
                    }}
                  >
                    {card.index} · Verified
                  </span>
                </div>

                <p
                  className="font-display text-[17px] sm:text-[18px] leading-[1.6] font-normal"
                  style={{ color: theme.ink }}
                >
                  “{card.quote}”
                </p>
              </div>

              <div
                className="relative z-10 mt-8 pt-5 border-t flex items-center gap-3.5"
                style={{ borderColor: theme.line }}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-display text-sm font-bold shrink-0"
                  style={{
                    backgroundColor: theme.accent,
                    color: '#FFFFFF',
                  }}
                >
                  {card.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm leading-tight truncate">
                    {card.name}
                    <span className="font-light opacity-75"> · {card.city}</span>
                  </p>
                  <p
                    className="text-[11.5px] font-light truncate mt-0.5"
                    style={{ color: theme.muted }}
                  >
                    {card.piece}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="relative w-full min-h-[100svh] flex flex-col justify-between px-6 md:px-12 pt-14 pb-8 border-t overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #EEF4F9 0%, #F7EFF2 48%, #F8F2E8 100%)',
          borderColor: theme.line,
          color: theme.ink,
        }}
      >
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-70"
          style={{ background: 'radial-gradient(circle, rgba(114, 165, 209, 0.42) 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute top-12 -right-20 w-[440px] h-[440px] rounded-full blur-3xl opacity-65"
          style={{ background: 'radial-gradient(circle, rgba(204, 134, 154, 0.36) 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 w-[520px] h-[360px] rounded-full blur-3xl opacity-60"
          style={{ background: 'radial-gradient(circle, rgba(212, 174, 122, 0.34) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-center gap-7 lg:gap-8">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-end">
            <div className="xl:col-span-5">
              <div className="inline-flex items-center gap-2.5 mb-2.5">
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#4F83B2]" />
                  <span className="w-2 h-2 rounded-full bg-[#B1697E]" />
                  <span className="w-2 h-2 rounded-full bg-[#C08E56]" />
                </span>
                <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-[#5C4B54]">
                  How to Order &amp; Contact
                </span>
              </div>

              <h2
                className="font-display font-bold leading-[1.0] tracking-[-0.028em] text-[#231F20]"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.35rem)' }}
              >
                Order with our{' '}
                <span
                  className="italic font-normal bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(100deg, #4376A4 0%, #A95D74 52%, #B58246 100%)',
                  }}
                >
                  studio.
                </span>
              </h2>
            </div>

            <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ORDER_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const accents = [
                  { bg: 'rgba(232, 242, 250, 0.85)', border: 'rgba(79, 131, 178, 0.30)', iconBg: '#4F83B2', text: '#2B5378' },
                  { bg: 'rgba(249, 236, 241, 0.85)', border: 'rgba(177, 105, 126, 0.30)', iconBg: '#B1697E', text: '#7A3E50' },
                  { bg: 'rgba(250, 241, 227, 0.85)', border: 'rgba(192, 142, 86, 0.32)', iconBg: '#C08E56', text: '#7E572C' },
                ];
                const tone = accents[idx % accents.length];

                return (
                  <div
                    key={step.num}
                    className="rounded-2xl px-4 py-3 flex items-center gap-3 transition-transform duration-300 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: tone.bg,
                      border: `1px solid ${tone.border}`,
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <span
                      className="w-9 h-9 rounded-xl shrink-0 flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: tone.iconBg }}
                    >
                      <Icon size={16} strokeWidth={2.1} />
                    </span>
                    <div className="min-w-0">
                      <p
                        className="text-[10px] font-bold tracking-[0.16em] uppercase tabular-nums leading-none"
                        style={{ color: tone.text }}
                      >
                        Step {step.num}
                      </p>
                      <p className="font-display text-[15px] font-bold text-[#231F20] leading-tight mt-0.5 truncate">
                        {step.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            <div
              className="lg:col-span-5 rounded-[30px] p-6 sm:p-7 flex flex-col justify-between text-[#FAF8F6] relative overflow-hidden"
              style={{
                background: 'linear-gradient(155deg, #2F4961 0%, #573B4E 54%, #6C4D3B 100%)',
                boxShadow: '0 26px 56px -22px rgba(47, 52, 74, 0.42)',
              }}
            >
              <div
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-35"
                style={{ background: 'radial-gradient(circle, #E8B5C4 0%, transparent 70%)' }}
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-16 w-56 h-56 rounded-full opacity-30"
                style={{ background: 'radial-gradient(circle, #8EC0EA 0%, transparent 70%)' }}
              />

              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <span className="font-display text-2xl font-bold tracking-[0.06em]">
                    FROSTÉ
                  </span>
                  <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.14em] uppercase bg-white/15 border border-white/20">
                    Concierge Desk
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="w-9 h-9 rounded-full shrink-0 inline-flex items-center justify-center bg-[#6BA1CE]/30 border border-[#96C2E8]/40 text-[#EAF4FC]">
                    <Mail size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-white/65">
                      Private Email
                    </p>
                    <p className="font-display text-[17px] font-semibold truncate">
                      atelier@froste-house.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="w-9 h-9 rounded-full shrink-0 inline-flex items-center justify-center bg-[#CE8096]/30 border border-[#E5A7B8]/40 text-[#FCEEF2]">
                    <Phone size={15} />
                  </span>
                  <div>
                    <p className="text-[10px] tracking-[0.16em] uppercase text-white/65">
                      Phone &amp; WhatsApp
                    </p>
                    <p className="font-display text-[17px] font-semibold tabular-nums">
                      +33 1 42 68 55 90
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="w-9 h-9 rounded-full shrink-0 inline-flex items-center justify-center bg-[#D6A66D]/30 border border-[#E7C091]/40 text-[#FDF5EB]">
                    <Clock size={15} />
                  </span>
                  <div>
                    <p className="text-[10px] tracking-[0.16em] uppercase text-white/65">
                      Salon Hours
                    </p>
                    <p className="text-sm font-light text-white/95">
                      Mon – Sat · 10:00 AM – 8:00 PM CET
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-white/15">
                <div className="flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-white/70 mb-2.5">
                  <MapPin size={12} />
                  <span>Flagship Salons</span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs font-light text-white/92">
                  <p>Paris · Rue Saint-Honoré</p>
                  <p>Milan · Via Brera 28</p>
                  <p>Zermatt · Bahnhofstrasse</p>
                  <p>Oslo · Prinsens gate 9</p>
                </div>
              </div>
            </div>

            <div
              className="lg:col-span-7 rounded-[30px] p-6 sm:p-7 flex flex-col justify-center"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.88)',
                border: '1px solid rgba(255, 255, 255, 0.92)',
                boxShadow: '0 24px 54px -26px rgba(64, 52, 62, 0.22)',
                backdropFilter: 'blur(16px)',
              }}
            >
              {contactSent ? (
                <div className="py-8 flex flex-col items-center text-center">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-4 text-white shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #4F83B2 0%, #B1697E 55%, #C08E56 100%)',
                    }}
                  >
                    <Check size={24} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-[#231F20]">
                    Message Received
                  </h3>
                  <p className="text-sm font-light leading-relaxed max-w-md mt-2.5 text-[#5D5652]">
                    Thank you, <strong className="font-semibold text-[#231F20]">{contactName}</strong>. Our studio concierge has received your inquiry regarding{' '}
                    <strong className="font-semibold text-[#231F20]">{contactTopic}</strong> and will reply to {contactEmail} shortly.
                  </p>
                  <button
                    onClick={handleResetContact}
                    className="mt-6 px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.12em] uppercase text-white transition-transform duration-200 hover:scale-[1.03]"
                    style={{
                      background: 'linear-gradient(110deg, #2F4961 0%, #7C4B62 100%)',
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-[#24201E]/10">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-full inline-flex items-center justify-center text-white"
                        style={{ background: 'linear-gradient(135deg, #4F83B2 0%, #B1697E 100%)' }}
                      >
                        <MessageSquare size={14} />
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#231F20]">
                        Write to Our Studio
                      </h3>
                    </div>
                    <span className="hidden sm:inline text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7D6E68]">
                      Reply &lt; 2 hrs
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="flex flex-col gap-1">
                      <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#665E57]">
                        Full Name
                      </span>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="rounded-xl px-4 py-2.5 text-sm bg-[#F8F6F4] focus:bg-white focus:outline-none border border-[#24201E]/12 focus:border-[#4F83B2] transition-colors text-[#231F20] placeholder:text-[#8E8580]"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#665E57]">
                        Email Address
                      </span>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="rounded-xl px-4 py-2.5 text-sm bg-[#F8F6F4] focus:bg-white focus:outline-none border border-[#24201E]/12 focus:border-[#B1697E] transition-colors text-[#231F20] placeholder:text-[#8E8580]"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="flex flex-col gap-1">
                      <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#665E57]">
                        Inquiry Type
                      </span>
                      <select
                        value={contactTopic}
                        onChange={(e) => setContactTopic(e.target.value)}
                        className="rounded-xl px-4 py-2.5 text-sm bg-[#F8F6F4] focus:bg-white focus:outline-none border border-[#24201E]/12 focus:border-[#4F83B2] transition-colors text-[#231F20]"
                      >
                        <option value="Place an Order">Place an Order</option>
                        <option value="Size & Fit Guidance">Size &amp; Fit Guidance</option>
                        <option value="Custom Styling">Custom Styling</option>
                        <option value="Shipping & Returns">Shipping &amp; Returns</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#665E57]">
                        Garment / Color
                      </span>
                      <input
                        type="text"
                        value={contactPiece}
                        onChange={(e) => setContactPiece(e.target.value)}
                        placeholder="e.g. Forest Pine Overcoat (M)"
                        className="rounded-xl px-4 py-2.5 text-sm bg-[#F8F6F4] focus:bg-white focus:outline-none border border-[#24201E]/12 focus:border-[#C08E56] transition-colors text-[#231F20] placeholder:text-[#8E8580]"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#665E57]">
                      Message
                    </span>
                    <textarea
                      required
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Share the look, preferred size, or delivery city..."
                      className="rounded-xl px-4 py-2.5 text-sm bg-[#F8F6F4] focus:bg-white focus:outline-none border border-[#24201E]/12 focus:border-[#B1697E] transition-colors resize-none text-[#231F20] placeholder:text-[#8E8580]"
                    />
                  </label>

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-light text-[#665E57]">
                      Complimentary insured worldwide winter delivery.
                    </p>

                    <button
                      type="submit"
                      data-cursor="SEND"
                      className="group inline-flex items-center gap-3 pl-6 pr-1.5 py-1.5 rounded-full text-xs font-semibold tracking-[0.08em] uppercase text-white shadow-md transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
                      style={{
                        background: 'linear-gradient(110deg, #2F4961 0%, #8C4E65 55%, #B47F46 100%)',
                      }}
                    >
                      <span>Send Message</span>
                      <span className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-white/20 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <Send size={13} strokeWidth={2.2} />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <footer
          className="relative z-10 max-w-[1440px] w-full mx-auto mt-8 pt-5 border-t flex flex-col gap-4"
          style={{ borderColor: 'rgba(36, 32, 30, 0.12)' }}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-display text-lg font-bold tracking-[0.14em] text-[#231F20]">
                FROSTÉ
              </span>
              <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#5C534E]">
                {['hero', 'vault', 'men', 'women', 'all', 'about', 'contact'].map((id) => (
                  <button
                    key={id}
                    onClick={() => onNavigate(id)}
                    className="capitalize hover:text-[#231F20] transition-colors"
                  >
                    {id === 'hero'
                      ? 'Home'
                      : id === 'vault'
                      ? 'Vault'
                      : id === 'about'
                      ? 'Story'
                      : id}
                  </button>
                ))}
              </nav>
            </div>

            <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Private preview email"
                aria-label="Email address for private previews"
                className="flex-1 sm:w-56 rounded-full px-4 py-2 text-xs bg-white/85 border border-[#24201E]/14 focus:outline-none focus:border-[#4F83B2] text-[#231F20] placeholder:text-[#8E8580]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase font-semibold whitespace-nowrap shrink-0 text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: subscribed
                    ? '#4F83B2'
                    : 'linear-gradient(110deg, #2F4961 0%, #8C4E65 100%)',
                }}
              >
                {subscribed ? (
                  <span className="inline-flex items-center gap-1">
                    <Check size={12} /> Joined
                  </span>
                ) : (
                  'Join'
                )}
              </button>
            </form>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-[#6A615B]">
            <p>© 2026 FROSTÉ · Where Winter Becomes a Statement.</p>
            <div className="flex items-center gap-3">
              <span>Winter Campaign · Men &amp; Women</span>
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#4F83B2]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#B1697E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#C08E56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#5F7F6C]" />
              </span>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
};
