import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import {
  CollectionTheme,
  MEN_WHEEL_OUTFITS,
  Product,
  WOMEN_WHEEL_OUTFITS,
  WheelOutfitItem,
} from '../data/products';

interface AllOutfitsSectionProps {
  onThemeChange?: (theme: CollectionTheme) => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
}

export const AllOutfitsSection: React.FC<AllOutfitsSectionProps> = ({
  onThemeChange,
  onSelectProduct,
  onAddToBag,
}) => {
  const allItems = useMemo<WheelOutfitItem[]>(() => {
    const interleaved: WheelOutfitItem[] = [];
    const pairs = 4;
    for (let i = 0; i < pairs; i++) {
      if (MEN_WHEEL_OUTFITS[i]) interleaved.push(MEN_WHEEL_OUTFITS[i]);
      if (WOMEN_WHEEL_OUTFITS[i]) interleaved.push(WOMEN_WHEEL_OUTFITS[i]);
    }
    return interleaved;
  }, []);

  const [activeId, setActiveId] = useState<string>(allItems[0].id);
  const activeItem = allItems.find((item) => item.id === activeId) || allItems[0];
  const theme = activeItem.theme;

  const activateItem = (item: WheelOutfitItem) => {
    setActiveId(item.id);
    onThemeChange?.(item.theme);
  };

  return (
    <section
      id="all"
      className="relative w-full py-20 md:py-28 px-6 md:px-10 xl:px-12 overflow-hidden"
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
        borderTop: `1px solid ${theme.line}`,
        transition: 'background-color 700ms cubic-bezier(0.22, 1, 0.36, 1), color 500ms ease',
      }}
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[72vw] h-[52vw] max-w-[920px] max-h-[560px] rounded-full opacity-75 transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${theme.glow} 0%, transparent 68%)`,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <p
              className="text-[12px] tracking-[0.22em] uppercase mb-2 font-medium"
              style={{ color: theme.muted }}
            >
              Complete Collection · 4 Men &amp; 4 Women
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] leading-none"
              style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.2rem)' }}
            >
              All
            </h2>
          </div>

          <p
            className="text-sm font-light max-w-sm leading-relaxed"
            style={{ color: theme.muted }}
          >
            Hover or tap any panel to expand the look and shift the studio tone across eight signature winter pieces.
          </p>
        </div>

        <div className="hidden lg:flex h-[510px] xl:h-[545px] w-full gap-2">
          {allItems.map((item, idx) => {
            const expanded = item.id === activeItem.id;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => activateItem(item)}
                onFocus={() => activateItem(item)}
                onClick={() => {
                  if (expanded) {
                    onSelectProduct(item.product);
                  } else {
                    activateItem(item);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (expanded) {
                      onSelectProduct(item.product);
                    } else {
                      activateItem(item);
                    }
                  }
                }}
                data-cursor={expanded ? 'VIEW' : 'OPEN'}
                aria-label={`${item.product.name} (${item.product.gender === 'men' ? 'Men' : 'Women'})`}
                className="relative h-full rounded-[26px] overflow-hidden cursor-pointer text-left transition-[flex,border-color,box-shadow] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2"
                style={{
                  flex: expanded ? '4.4' : '1',
                  minWidth: expanded ? '340px' : '72px',
                  backgroundColor: item.theme.surface,
                  border: expanded
                    ? `1.5px solid ${item.theme.accent}99`
                    : '1px solid rgba(255,255,255,0.16)',
                  boxShadow: expanded
                    ? '0 26px 56px -20px rgba(8,10,14,0.62)'
                    : '0 10px 24px -16px rgba(8,10,14,0.42)',
                }}
              >
                <img
                  src={item.modelImage}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    objectPosition: item.objectPosition,
                    transform: expanded ? 'scale(1.03)' : 'scale(1.1)',
                  }}
                />

                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: expanded
                      ? 'linear-gradient(180deg, rgba(12,14,18,0.16) 0%, rgba(12,14,18,0.02) 34%, rgba(12,14,18,0.78) 100%)'
                      : 'linear-gradient(180deg, rgba(12,14,18,0.28) 0%, rgba(12,14,18,0.52) 100%)',
                  }}
                />

                {!expanded && (
                  <div
                    className="pointer-events-none absolute top-0 inset-x-0 h-1.5 opacity-90"
                    style={{ backgroundColor: item.theme.accent }}
                  />
                )}

                <div className="relative z-10 h-full p-4 xl:p-5 flex flex-col justify-between text-[#FAF8F4]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium tracking-[0.16em] tabular-nums opacity-90">
                      {num}
                    </span>
                    {expanded && (
                      <span
                        className="px-2.5 py-1 rounded-full text-[10px] font-medium tracking-[0.12em] uppercase whitespace-nowrap"
                        style={{
                          backgroundColor: 'rgba(12,14,18,0.52)',
                          border: '1px solid rgba(255,255,255,0.22)',
                        }}
                      >
                        {item.product.gender === 'men' ? 'Men' : 'Women'} · {item.shortLabel}
                      </span>
                    )}
                  </div>

                  {!expanded ? (
                    <div className="flex items-end justify-center pb-1">
                      <span
                        className="text-[10px] uppercase tracking-[0.2em] font-medium whitespace-nowrap opacity-90"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                        }}
                      >
                        {item.shortLabel}
                      </span>
                    </div>
                  ) : (
                    <div className="animate-[fadeSlideUp_380ms_cubic-bezier(0.22,1,0.36,1)]">
                      <h3 className="font-display text-2xl xl:text-[28px] font-semibold leading-tight">
                        {item.product.name}
                      </h3>
                      <div className="flex items-center gap-2.5 mt-2 text-xs text-[#F2ECE3]/90">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/60 shrink-0"
                          style={{ backgroundColor: item.product.colorHex }}
                        />
                        <span className="truncate">{item.theme.name}</span>
                        <span>·</span>
                        <span
                          className="font-semibold tabular-nums shrink-0"
                          style={{ color: item.theme.accent }}
                        >
                          ${item.product.price.toLocaleString()}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToBag(
                              item.product,
                              item.product.sizes[1] || item.product.sizes[0]
                            );
                          }}
                          data-cursor="ADD"
                          className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.05em] whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                          style={{
                            backgroundColor: '#FAF8F4',
                            color: '#171514',
                          }}
                        >
                          <span>Add to Bag</span>
                          <span
                            className="w-6 h-6 rounded-full inline-flex items-center justify-center"
                            style={{
                              backgroundColor: item.theme.accent,
                              color: '#171514',
                            }}
                          >
                            <Plus size={12} strokeWidth={2.4} />
                          </span>
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProduct(item.product);
                          }}
                          className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#FAF8F4]/90 hover:text-white whitespace-nowrap shrink-0"
                        >
                          <span>Details</span>
                          <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex lg:hidden gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-6 px-6 md:mx-0 md:px-0">
          {allItems.map((item, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={item.id}
                onClick={() => {
                  activateItem(item);
                  onSelectProduct(item.product);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activateItem(item);
                    onSelectProduct(item.product);
                  }
                }}
                className="relative w-[76vw] sm:w-[270px] h-[390px] sm:h-[420px] shrink-0 snap-center rounded-[28px] overflow-hidden cursor-pointer flex flex-col justify-between p-4 text-[#FAF8F4]"
                style={{
                  backgroundColor: item.theme.surface,
                  border:
                    item.id === activeItem.id
                      ? `1.5px solid ${item.theme.accent}`
                      : '1px solid rgba(255,255,255,0.18)',
                }}
              >
                <img
                  src={item.modelImage}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: item.objectPosition }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(12,14,18,0.18) 0%, transparent 38%, rgba(12,14,18,0.8) 100%)',
                  }}
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.14em] tabular-nums">
                    {num}
                  </span>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-medium tracking-[0.1em] uppercase"
                    style={{
                      backgroundColor: 'rgba(12,14,18,0.52)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  >
                    {item.product.gender === 'men' ? 'Men' : 'Women'} · {item.shortLabel}
                  </span>
                </div>
                <div className="relative z-10">
                  <h3 className="font-display text-2xl font-semibold leading-tight">
                    {item.product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-[#F2ECE3]/90">{item.theme.name}</span>
                    <span
                      className="text-sm font-semibold tabular-nums"
                      style={{ color: item.theme.accent }}
                    >
                      ${item.product.price.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
