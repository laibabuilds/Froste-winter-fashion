import React, { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { CollectionTheme, Product, WheelOutfitItem } from '../data/products';

interface OutfitWheelStudioProps {
  id: 'men' | 'women';
  departmentLabel: string;
  sectionTitle: string;
  watermarkWord: string;
  outfits: WheelOutfitItem[];
  onThemeChange?: (theme: CollectionTheme) => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
}

export const OutfitWheelStudio: React.FC<OutfitWheelStudioProps> = ({
  id,
  departmentLabel,
  sectionTitle,
  watermarkWord,
  outfits,
  onThemeChange,
  onSelectProduct,
  onAddToBag,
}) => {
  const count = outfits.length;
  const stepAngle = 360 / count;

  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationSteps, setRotationSteps] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const activeOutfit = outfits[activeIndex];
  const theme = activeOutfit.theme;

  const selectIndex = useCallback(
    (targetIdx: number) => {
      const normalizedTarget = ((targetIdx % count) + count) % count;
      if (normalizedTarget === activeIndex) return;

      let delta = normalizedTarget - activeIndex;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;

      setActiveIndex(normalizedTarget);
      setRotationSteps((prev) => prev + delta);
      setIsAnimating(true);

      if (onThemeChange) {
        onThemeChange(outfits[normalizedTarget].theme);
      }
    },
    [activeIndex, count, onThemeChange, outfits]
  );

  const handleStep = useCallback(
    (dir: 1 | -1) => {
      const next = (activeIndex + dir + count) % count;
      setActiveIndex(next);
      setRotationSteps((prev) => prev + dir);
      setIsAnimating(true);
      if (onThemeChange) {
        onThemeChange(outfits[next].theme);
      }
    },
    [activeIndex, count, onThemeChange, outfits]
  );

  useEffect(() => {
    if (!isAnimating) return;
    const t = window.setTimeout(() => setIsAnimating(false), 680);
    return () => window.clearTimeout(t);
  }, [isAnimating]);

  const wheelRotationDeg = -rotationSteps * stepAngle;

  return (
    <section
      id={id}
      className="relative w-full min-h-[100svh] lg:h-[100svh] lg:min-h-[720px] overflow-hidden flex items-center select-none"
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
        transition: 'background-color 750ms cubic-bezier(0.22, 1, 0.36, 1), color 500ms ease',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle at 46% 52%, ${theme.glow} 0%, transparent 56%), radial-gradient(circle at 78% 50%, ${theme.accentSoft}55 0%, transparent 52%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden"
      >
        <span
          className="font-display font-bold uppercase tracking-[-0.04em] whitespace-nowrap leading-none opacity-[0.045]"
          style={{
            fontSize: 'clamp(7rem, 19vw, 19rem)',
            color: theme.ink,
          }}
        >
          {watermarkWord}
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full h-full px-6 md:px-10 xl:px-14 pt-24 pb-10 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4 xl:gap-8">
        <div className="w-full lg:w-[29%] xl:w-[27%] flex flex-col justify-center items-start order-2 lg:order-1">
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-[11px] font-medium tracking-[0.22em] uppercase"
              style={{ color: theme.muted }}
            >
              {departmentLabel}
            </span>
            <span
              className="w-6 h-[1px]"
              style={{ backgroundColor: theme.line }}
            />
            <span
              className="text-[11px] font-medium tabular-nums tracking-[0.14em]"
              style={{ color: theme.accent }}
            >
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          <h2
            className="font-display font-bold tracking-[-0.025em] leading-[1.02] mb-2"
            style={{
              fontSize: 'clamp(1.75rem, 2.7vw, 2.55rem)',
              color: theme.muted,
              opacity: 0.9,
            }}
          >
            {sectionTitle}
          </h2>

          <div
            key={activeOutfit.id}
            className="w-full animate-[fadeSlideUp_420ms_cubic-bezier(0.22,1,0.36,1)]"
          >
            <h3
              className="font-display font-semibold tracking-[-0.02em] leading-[1.06] mt-3"
              style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 3.1rem)',
                color: theme.ink,
              }}
            >
              {activeOutfit.product.name}
            </h3>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-4">
              <span className="inline-flex items-center gap-2 text-xs tracking-[0.1em] uppercase" style={{ color: theme.ink }}>
                <span
                  className="w-3 h-3 rounded-full border border-white/40 shadow-sm shrink-0"
                  style={{ backgroundColor: activeOutfit.product.colorHex }}
                />
                {activeOutfit.theme.name}
              </span>
              <span style={{ color: theme.line }}>·</span>
              <span className="text-xs tracking-[0.1em] uppercase" style={{ color: theme.muted }}>
                {activeOutfit.shortLabel}
              </span>
            </div>

            <p
              className="mt-3 text-sm font-light leading-relaxed max-w-sm"
              style={{ color: theme.muted }}
            >
              {activeOutfit.product.material}
            </p>

            <div className="mt-5 flex items-baseline gap-3">
              <span
                className="font-display text-3xl font-semibold tabular-nums"
                style={{ color: theme.accent }}
              >
                ${activeOutfit.product.price.toLocaleString()}
              </span>
              <span
                className="text-[11px] uppercase tracking-[0.14em]"
                style={{ color: theme.muted }}
              >
                {activeOutfit.product.weight}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button
                onClick={() =>
                  onAddToBag(
                    activeOutfit.product,
                    activeOutfit.product.sizes[1] || activeOutfit.product.sizes[0]
                  )
                }
                data-cursor="ADD"
                className="group inline-flex items-center gap-3.5 pl-5 pr-2 py-2 rounded-full text-xs font-medium tracking-[0.06em] transition-all duration-300 hover:opacity-92 active:scale-[0.98] whitespace-nowrap shrink-0 shadow-lg"
                style={{
                  backgroundColor: theme.ink,
                  color: theme.bg,
                }}
              >
                <span>Add to Bag</span>
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center transition-transform duration-300 group-hover:rotate-90"
                  style={{
                    backgroundColor: theme.accent,
                    color: '#171514',
                  }}
                >
                  <Plus size={14} strokeWidth={2.3} />
                </span>
              </button>

              <button
                onClick={() => onSelectProduct(activeOutfit.product)}
                data-cursor="VIEW"
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase opacity-80 hover:opacity-100 transition-opacity whitespace-nowrap shrink-0"
                style={{ color: theme.ink }}
              >
                <span>Details</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2.5">
            {outfits.map((outfit, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={outfit.id}
                  onClick={() => selectIndex(idx)}
                  title={`${outfit.shortLabel} — ${outfit.theme.name}`}
                  aria-label={`Select ${outfit.product.name}`}
                  className="transition-all duration-300 rounded-full border focus:outline-none"
                  style={{
                    width: active ? '28px' : '12px',
                    height: '12px',
                    backgroundColor: active ? outfit.theme.accent : outfit.theme.accentSoft,
                    borderColor: active ? theme.ink : 'rgba(255,255,255,0.28)',
                    opacity: active ? 1 : 0.72,
                  }}
                />
              );
            })}
          </div>
        </div>

        <div className="w-full lg:w-[34%] xl:w-[33%] flex items-center justify-center order-1 lg:order-2">
          <div
            onClick={() => onSelectProduct(activeOutfit.product)}
            role="button"
            tabIndex={0}
            data-cursor="VIEW"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProduct(activeOutfit.product);
              }
            }}
            className="relative w-full max-w-[340px] sm:max-w-[370px] lg:max-w-[385px] xl:max-w-[430px] aspect-[3/4] max-h-[62svh] lg:max-h-[78svh] rounded-[36px] overflow-hidden cursor-pointer group focus:outline-none focus-visible:ring-2"
            style={{
              backgroundColor: theme.surface,
              border: `1.5px solid ${theme.accent}44`,
              boxShadow: `0 34px 70px -22px rgba(8, 10, 14, 0.62), 0 0 0 1px rgba(255,255,255,0.08)`,
            }}
          >
            {outfits.map((outfit, idx) => {
              const isActive = idx === activeIndex;
              return (
                <img
                  key={outfit.id}
                  src={outfit.modelImage}
                  alt={outfit.product.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]"
                  style={{
                    objectPosition: outfit.objectPosition,
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? 'scale(1)' : 'scale(1.045)',
                    zIndex: isActive ? 2 : 1,
                    pointerEvents: 'none',
                  }}
                />
              );
            })}

            <div
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,12,16,0.06) 0%, transparent 24%, transparent 72%, rgba(10,12,16,0.44) 100%)',
              }}
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-5 flex items-center justify-between">
              <span
                className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.14em] uppercase"
                style={{
                  backgroundColor: 'rgba(14, 16, 20, 0.56)',
                  color: '#FAF8F5',
                  border: '1px solid rgba(255,255,255,0.18)',
                }}
              >
                {String(activeIndex + 1).padStart(2, '0')} · {activeOutfit.shortLabel}
              </span>
              <span
                className="w-7 h-7 rounded-full border-2 border-white/80 shadow-md"
                style={{ backgroundColor: activeOutfit.product.colorHex }}
              />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[37%] xl:w-[40%] flex flex-col items-center justify-center order-3">
          <p
            className="hidden sm:block text-[11px] uppercase tracking-[0.2em] mb-4 lg:mb-5 text-center"
            style={{ color: theme.muted }}
          >
            Select an outfit to style the look
          </p>

          <div className="hidden sm:flex relative items-center justify-center w-[340px] h-[340px] md:w-[376px] md:h-[376px] xl:w-[432px] xl:h-[432px]">
            <div
              className="pointer-events-none absolute inset-[26px] md:inset-[30px] xl:inset-[34px] rounded-full transition-colors duration-700"
              style={{
                border: `1px solid ${theme.line}`,
                background: `radial-gradient(circle at 50% 50%, ${theme.surface}80 0%, ${theme.surface}30 62%, transparent 72%)`,
              }}
            />

            <div
              className="pointer-events-none absolute inset-[68px] md:inset-[76px] xl:inset-[88px] rounded-full border-dashed transition-colors duration-700"
              style={{
                border: `1px dashed ${theme.accent}48`,
              }}
            />

            <div
              className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 flex items-center"
              aria-hidden="true"
            >
              <div
                className="hidden lg:flex items-center -ml-9 xl:-ml-12 mr-1"
                style={{ color: theme.accent }}
              >
                <span className="w-2 h-2 rotate-45 border-l-2 border-b-2" style={{ borderColor: theme.accent }} />
                <span className="w-6 xl:w-8 h-[1.5px] -ml-1.5" style={{ backgroundColor: theme.accent }} />
              </div>
              <div
                className="w-[98px] h-[98px] md:w-[108px] md:h-[108px] xl:w-[122px] xl:h-[122px] rounded-full transition-all duration-700"
                style={{
                  border: `2px solid ${theme.accent}`,
                  boxShadow: `0 0 28px ${theme.accent}55, inset 0 0 14px ${theme.accent}22`,
                }}
              />
            </div>

            <div
              className="absolute inset-0 transition-transform duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: `rotate(${wheelRotationDeg}deg)`,
              }}
            >
              {outfits.map((outfit, idx) => {
                const baseAngle = 180 + idx * stepAngle;
                const rad = (baseAngle * Math.PI) / 180;
                const radiusPct = 36.2;
                const leftPct = 50 + radiusPct * Math.cos(rad);
                const topPct = 50 + radiusPct * Math.sin(rad);
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={outfit.id}
                    onClick={() => selectIndex(idx)}
                    data-cursor="TRY"
                    aria-label={`Try on ${outfit.product.name}`}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none transition-shadow duration-500"
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                  >
                    <div
                      className="transition-transform duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                      style={{
                        transform: `rotate(${-wheelRotationDeg}deg) scale(${isActive ? 1.14 : 0.94})`,
                      }}
                    >
                      <div
                        className="w-[82px] h-[82px] md:w-[90px] md:h-[90px] xl:w-[104px] xl:h-[104px] rounded-full overflow-hidden bg-[#F4F5F7] p-1.5 shadow-xl transition-all duration-500 group-hover:scale-105"
                        style={{
                          border: isActive
                            ? `3px solid ${theme.accent}`
                            : '2px solid rgba(255,255,255,0.68)',
                          boxShadow: isActive
                            ? `0 18px 34px -10px rgba(0,0,0,0.55), 0 0 0 3px ${theme.accent}35`
                            : '0 12px 26px -12px rgba(0,0,0,0.45)',
                        }}
                      >
                        <img
                          src={outfit.garmentImage}
                          alt={outfit.shortLabel}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain rounded-full mix-blend-multiply"
                        />
                      </div>

                      <span
                        className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-6 whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-[0.06em] transition-all duration-300"
                        style={{
                          backgroundColor: isActive ? theme.ink : 'rgba(12,14,18,0.55)',
                          color: isActive ? theme.bg : '#F6F4F0',
                          opacity: isActive ? 1 : 0.82,
                        }}
                      >
                        {outfit.shortLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              className="relative z-10 w-[132px] h-[132px] md:w-[144px] md:h-[144px] xl:w-[162px] xl:h-[162px] rounded-full flex flex-col items-center justify-center text-center px-3 shadow-2xl transition-colors duration-700"
              style={{
                backgroundColor: theme.surface,
                border: `1px solid ${theme.accent}48`,
                boxShadow: `0 22px 46px -18px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.12)`,
              }}
            >
              <span
                className="text-[10px] uppercase tracking-[0.2em] tabular-nums"
                style={{ color: theme.accent }}
              >
                Look {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span
                className="font-display text-base xl:text-lg font-semibold leading-tight mt-1"
                style={{ color: theme.ink }}
              >
                {activeOutfit.shortLabel}
              </span>
              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={() => handleStep(-1)}
                  aria-label="Previous outfit"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center border transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    borderColor: theme.line,
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    color: theme.ink,
                  }}
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  onClick={() => handleStep(1)}
                  aria-label="Next outfit"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center border transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    borderColor: theme.line,
                    backgroundColor: theme.accent,
                    color: '#171514',
                  }}
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex sm:hidden flex-col items-center gap-3 w-full">
            <div className="flex items-center justify-between w-full">
              <span
                className="text-[11px] uppercase tracking-[0.18em]"
                style={{ color: theme.muted }}
              >
                Tap an outfit to change
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleStep(-1)}
                  aria-label="Previous outfit"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center border"
                  style={{ borderColor: theme.line, color: theme.ink }}
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  onClick={() => handleStep(1)}
                  aria-label="Next outfit"
                  className="w-8 h-8 rounded-full inline-flex items-center justify-center"
                  style={{ backgroundColor: theme.accent, color: '#171514' }}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar w-full py-2 px-1">
              {outfits.map((outfit, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={outfit.id}
                    onClick={() => selectIndex(idx)}
                    className="flex flex-col items-center gap-1.5 shrink-0 focus:outline-none"
                  >
                    <div
                      className="w-[72px] h-[72px] rounded-full overflow-hidden bg-[#F4F5F7] p-1.5 transition-transform duration-300"
                      style={{
                        border: isActive
                          ? `3px solid ${theme.accent}`
                          : '2px solid rgba(255,255,255,0.55)',
                        transform: isActive ? 'scale(1.08)' : 'scale(0.95)',
                      }}
                    >
                      <img
                        src={outfit.garmentImage}
                        alt={outfit.shortLabel}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain rounded-full mix-blend-multiply"
                      />
                    </div>
                    <span
                      className="text-[10px] tracking-[0.06em] whitespace-nowrap"
                      style={{ color: isActive ? theme.ink : theme.muted }}
                    >
                      {outfit.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
