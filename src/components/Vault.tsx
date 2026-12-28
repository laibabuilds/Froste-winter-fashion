import React, { useState } from 'react';
import {
  ALL_THEMES,
  CollectionTheme,
  FROZEN_VAULT_PRODUCTS,
  Product,
} from '../data/products';
import { IceBlockCard } from './IceCard';

const INITIAL_VAULT_THEME: CollectionTheme = {
  id: 'champagne',
  index: '00',
  name: 'Glacial Mist',
  mood: 'Calm Frost',
  atelier: 'Zermatt Archive',
  headline: 'The Frozen Vault',
  subtitle: 'Soft crystalline tones encasing limited winter editions.',
  bg: '#E4EDF4',
  surface: '#DCE7F0',
  ink: '#1F2F3F',
  muted: '#52687C',
  accent: '#4A7EB5',
  accentSoft: '#B9CDE0',
  line: 'rgba(31, 47, 63, 0.14)',
  glow: 'rgba(138, 182, 222, 0.28)',
  heroImage: '',
  heroObjectPosition: 'center center',
  featuredProductId: '',
  swatchHex: ['#E4EDF4', '#5B82A8', '#A86477', '#AD8457'],
};

interface FrozenVaultSectionProps {
  onThemeChange?: (theme: CollectionTheme) => void;
  onSelectProduct: (product: Product) => void;
}

export const FrozenVaultSection: React.FC<FrozenVaultSectionProps> = ({
  onThemeChange,
  onSelectProduct,
}) => {
  const [vaultTheme, setVaultTheme] = useState<CollectionTheme>(INITIAL_VAULT_THEME);

  const handleCrackTheme = (product: Product) => {
    const matched = ALL_THEMES.find((c) => c.id === product.collection);
    if (matched) {
      setVaultTheme(matched);
      onThemeChange?.(matched);
    }
  };

  return (
    <section
      id="vault"
      className="relative py-24 md:py-32 px-6 md:px-12 theme-surface overflow-hidden"
      style={{
        backgroundColor: vaultTheme.bg,
        color: vaultTheme.ink,
        borderTop: `1px solid ${vaultTheme.line}`,
        borderBottom: `1px solid ${vaultTheme.line}`,
      }}
    >
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[55vw] h-[55vw] max-w-[680px] max-h-[680px] rounded-full opacity-70 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${vaultTheme.glow} 0%, transparent 68%)`,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-xl">
            <p
              className="text-[12px] tracking-[0.22em] uppercase mb-3 font-medium"
              style={{ color: vaultTheme.muted }}
            >
              Exclusive Chambers · Sapphire, Crimson & Amber
            </p>
            <h2
              className="font-display font-bold leading-[1.02] tracking-[-0.02em]"
              style={{
                fontSize: 'clamp(2.4rem, 4.6vw, 4.2rem)',
                textWrap: 'balance',
              }}
            >
              The Frozen Vault
            </h2>
          </div>

          <p
            className="text-sm leading-relaxed max-w-sm"
            style={{ color: vaultTheme.muted }}
          >
            Click any frozen chamber to shatter the ice and tint this vault
            section in soft Sapphire, Berry Crimson, or Burnished Amber.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {FROZEN_VAULT_PRODUCTS.map((product) => {
            const chamberTheme = ALL_THEMES.find((c) => c.id === product.collection);
            return (
              <IceBlockCard
                key={product.id}
                product={product}
                theme={vaultTheme}
                chamberColorHex={chamberTheme?.bg || product.colorHex}
                vaultAccentHex={product.vaultAccentHex || chamberTheme?.accent}
                onViewProduct={onSelectProduct}
                onCrack={handleCrackTheme}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
