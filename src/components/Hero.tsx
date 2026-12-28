import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import {
  COLLECTIONS,
  CollectionTheme,
  Product,
  PRODUCTS,
} from '../data/products';

interface HorizontalCollectionsProps {
  onThemeChange?: (theme: CollectionTheme) => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
}

const SHORT_ITEM_TITLES: Record<string, string> = {
  'solstice-champagne-coat': 'Solstice Coat',
  'glacier-pearl-puffer': 'Glacier Puffer',
  'vesper-lavender-wrap': 'Vesper Wrap',
  'aurora-blush-puffer': 'Aurora Jacket',
  'fjord-evergreen-overcoat': 'Fjord Overcoat',
};

export const HorizontalCollections: React.FC<HorizontalCollectionsProps> = ({
  onThemeChange,
  onSelectProduct,
  onAddToBag,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentCol = COLLECTIONS[activeIndex];

  const goToSlide = (nextIdx: number) => {
    const bounded = (nextIdx + COLLECTIONS.length) % COLLECTIONS.length;
    setActiveIndex(bounded);
    onThemeChange?.(COLLECTIONS[bounded]);
  };

  return (
    <section
      id="hero"
      className="relative w-full h-[100svh] lg:h-[100vh] overflow-hidden"
      style={{ backgroundColor: currentCol.bg }}
    >
      <div
        id="collections"
        className="flex w-full h-full will-change-transform transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
        }}
      >
        {COLLECTIONS.map((col, idx) => {
          const featured = PRODUCTS.find((p) => p.id === col.featuredProductId);
          const isActive = activeIndex === idx;
          const bgItemTitle =
            (featured && SHORT_ITEM_TITLES[featured.id]) ||
            featured?.name ||
            col.headline;

          return (
            <article
              key={col.id}
              className="relative w-full min-w-full h-full shrink-0 flex flex-col justify-between px-6 md:px-12 pt-[92px] pb-10 overflow-hidden transition-colors duration-700"
              style={{
                background: `radial-gradient(circle at 52% 48%, ${col.accentSoft}55 0%, ${col.bg} 56%, ${col.surface} 100%)`,
                color: col.ink,
              }}
            >
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78vw] h-[78vw] max-w-[860px] max-h-[860px] rounded-full transition-all duration-1000"
                style={{
                  background: `radial-gradient(circle, ${col.glow} 0%, transparent 64%)`,
                  opacity: isActive ? 1 : 0.45,
                  transform: isActive
                    ? 'translate(-50%, -50%) scale(1)'
                    : 'translate(-50%, -50%) scale(0.9)',
                }}
              />

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden px-4 select-none">
                <span
                  className="font-display font-black leading-none tracking-[-0.04em] whitespace-nowrap transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    fontSize: 'clamp(3.6rem, 13.5vw, 13rem)',
                    color: col.ink,
                    opacity: isActive ? 0.24 : 0.08,
                    transform: isActive
                      ? 'translateY(-4%) scale(1)'
                      : 'translateY(4%) scale(0.92)',
                  }}
                >
                  {bgItemTitle}
                </span>
              </div>

              <div className="relative z-10 max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.12em] uppercase">
                  <span className="tabular-nums">{col.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{col.name} Collection</span>
                  <span className="hidden sm:inline" aria-hidden="true">·</span>
                  <span className="hidden sm:inline opacity-80">Winter 2026</span>
                </div>

                <span
                  className="hidden sm:inline-block text-[11px] font-medium tracking-[0.14em] uppercase"
                  style={{ color: col.muted }}
                >
                  {col.atelier}
                </span>
              </div>

              <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-end gap-4 lg:gap-8">
                <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col justify-end lg:mb-10 gap-3">
                  <p
                    className="text-[11px] font-semibold tracking-[0.18em] uppercase"
                    style={{ color: col.accent }}
                  >
                    {featured?.category || col.mood} · {featured?.gender === 'men' ? 'Men' : 'Women'}
                  </p>

                  <h2
                    className="font-display font-bold leading-[0.98] tracking-[-0.02em]"
                    style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.3rem)' }}
                  >
                    {featured?.name || col.name}
                  </h2>

                  <p
                    className="text-xs md:text-sm leading-relaxed max-w-sm"
                    style={{ color: col.muted }}
                  >
                    {col.subtitle}
                  </p>

                  {featured && (
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <span
                        className="text-lg font-bold tabular-nums"
                        style={{ color: col.accent }}
                      >
                        ${featured.price.toLocaleString()}
                      </span>

                      <button
                        onClick={() =>
                          onAddToBag(featured, featured.sizes[1] || featured.sizes[0])
                        }
                        className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.04em] transition-transform hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0"
                        style={{ backgroundColor: col.ink, color: col.bg }}
                      >
                        <span>Add to Bag</span>
                        <span
                          className="w-6 h-6 rounded-full inline-flex items-center justify-center"
                          style={{ backgroundColor: col.accent, color: '#1b1614' }}
                        >
                          <Plus size={12} strokeWidth={2.4} />
                        </span>
                      </button>

                      <button
                        onClick={() => onSelectProduct(featured)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.08em] uppercase hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
                        style={{ color: col.ink }}
                      >
                        <span>Details</span>
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 order-1 lg:order-2 flex items-end justify-center h-[48vh] sm:h-[58vh] lg:h-[82vh]">
                  <button
                    onClick={() => goToSlide(idx + 1)}
                    aria-label={`Next collection: ${COLLECTIONS[(idx + 1) % COLLECTIONS.length].name}`}
                    className="group relative h-full w-auto max-w-full rounded-[32px] overflow-hidden focus:outline-none focus-visible:ring-2 transition-all duration-700"
                    style={{
                      transform: isActive
                        ? 'translateY(0px) scale(1)'
                        : 'translateY(20px) scale(0.95)',
                      boxShadow: '0 30px 64px -22px rgba(6, 10, 14, 0.52)',
                    }}
                  >
                    <img
                      src={col.heroImage}
                      alt={featured?.name || `${col.name} winter garment`}
                      referrerPolicy="no-referrer"
                      className="h-full w-auto max-w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </button>
                </div>

                <div className="hidden lg:flex lg:col-span-3 order-3 flex-col items-end justify-end mb-10 gap-5 text-right">
                  <div>
                    <p
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-2"
                      style={{ color: col.muted }}
                    >
                      Palette · {col.mood}
                    </p>
                    <div className="flex items-center justify-end gap-2">
                      {col.swatchHex.map((hex) => (
                        <span
                          key={hex}
                          className="w-7 h-7 rounded-full border"
                          style={{
                            backgroundColor: hex,
                            borderColor: `${col.ink}35`,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => goToSlide(idx - 1)}
                      aria-label="Previous collection"
                      className="w-11 h-11 rounded-full inline-flex items-center justify-center border transition-transform hover:scale-105 active:scale-95"
                      style={{ borderColor: col.line, color: col.ink }}
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      onClick={() => goToSlide(idx + 1)}
                      aria-label="Next collection"
                      className="inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.06em] transition-transform hover:scale-105 active:scale-95"
                      style={{ backgroundColor: col.ink, color: col.bg }}
                    >
                      <span>Next</span>
                      <span
                        className="w-8 h-8 rounded-full inline-flex items-center justify-center"
                        style={{ backgroundColor: col.accent, color: '#1b1614' }}
                      >
                        <ArrowRight size={15} strokeWidth={2.2} />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
