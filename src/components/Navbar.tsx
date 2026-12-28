import React, { useState } from 'react';
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'vault', label: 'Vault' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'all', label: 'All' },
  { id: 'about', label: 'Story' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  bagCount,
  onOpenBag,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className="absolute top-0 left-0 right-0 z-40 px-4 md:px-10 pt-3.5 md:pt-4 pointer-events-none"
      style={{ color: '#FAF8F5' }}
    >
      <div
        className="max-w-[1440px] mx-auto px-5 md:px-7 h-[60px] flex items-center justify-between gap-6 rounded-full transition-all duration-500 pointer-events-auto"
        style={{
          backgroundColor: 'rgba(28, 25, 22, 0.36)',
          border: '1px solid rgba(255, 255, 255, 0.24)',
          boxShadow: '0 10px 26px -14px rgba(8,10,14,0.34)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLink('hero');
          }}
          data-cursor="HOME"
          className="font-display text-xl md:text-[23px] font-bold tracking-[0.04em] whitespace-nowrap shrink-0"
          style={{ color: '#FAF8F5' }}
        >
          FROSTÉ
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 p-1 rounded-full"
          style={{
            backgroundColor: 'rgba(18, 16, 14, 0.26)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'hero' && activeSection === 'collections');
            return (
              <button
                key={item.id}
                onClick={() => handleLink(item.id)}
                className="px-4 py-1.5 rounded-full text-[12px] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 transition-all duration-300"
                style={{
                  backgroundColor: isActive ? '#FAF8F5' : 'transparent',
                  color: isActive ? '#1C1916' : '#FAF8F5',
                  opacity: isActive ? 1 : 0.86,
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              if (bagCount > 0) {
                onOpenBag();
              } else {
                handleLink('vault');
              }
            }}
            data-cursor={bagCount > 0 ? 'BAG' : 'EXPLORE'}
            className="hidden md:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-[12px] font-semibold tracking-[0.03em] whitespace-nowrap shrink-0 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            style={{
              backgroundColor: '#FAF8F5',
              color: '#1C1916',
            }}
          >
            <span>{bagCount > 0 ? `Bag (${bagCount})` : 'Explore'}</span>
            <span
              className="w-7 h-7 rounded-full inline-flex items-center justify-center"
              style={{
                backgroundColor: '#D8BA92',
                color: '#1C1916',
              }}
            >
              {bagCount > 0 ? (
                <ShoppingBag size={13} strokeWidth={2.2} />
              ) : (
                <ArrowUpRight size={13} strokeWidth={2.2} />
              )}
            </span>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            style={{
              color: '#FAF8F5',
              border: '1px solid rgba(255, 255, 255, 0.24)',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden mt-2.5 rounded-3xl p-5 flex flex-col gap-3 pointer-events-auto shadow-2xl"
          style={{
            backgroundColor: 'rgba(28, 25, 22, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            color: '#FAF8F5',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLink(item.id)}
              className="text-left font-display text-2xl font-bold py-1 hover:opacity-80 transition-opacity"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              if (bagCount > 0) {
                onOpenBag();
              } else {
                handleLink('vault');
              }
            }}
            className="mt-2 py-3 rounded-full text-center text-xs font-semibold tracking-[0.08em] uppercase"
            style={{
              backgroundColor: '#FAF8F5',
              color: '#1C1916',
            }}
          >
            {bagCount > 0 ? `Open Bag (${bagCount})` : 'Explore Frozen Vault'}
          </button>
        </div>
      )}
    </header>
  );
};
