import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LIGHT_SITE_THEME, Product } from './data/products';
import { OpeningPalace } from './components/Intro';
import { CustomCursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { HorizontalCollections } from './components/Hero';
import { FrozenVaultSection } from './components/Vault';
import { LookbookSection } from './components/Shop';
import {
  BagDrawer,
  BagItem,
  ProductDetailDrawer,
} from './components/Drawers';
import { BrandStoryAndClosing } from './components/StoryAndContact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [showOpening, setShowOpening] = useState(true);
  const activeTheme = LIGHT_SITE_THEME;
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', activeTheme.bg);
    root.style.setProperty('--theme-surface', activeTheme.surface);
    root.style.setProperty('--theme-ink', activeTheme.ink);
    root.style.setProperty('--theme-muted', activeTheme.muted);
    root.style.setProperty('--theme-accent', activeTheme.accent);
    root.style.setProperty('--theme-accent-soft', activeTheme.accentSoft);
    root.style.setProperty('--theme-line', activeTheme.line);
    root.style.setProperty('--theme-glow', activeTheme.glow);
  }, [activeTheme]);

  useEffect(() => {
    if (showOpening) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(timer);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [showOpening]);

  useEffect(() => {
    if (showOpening) return;
    const ids = ['hero', 'vault', 'men', 'women', 'all', 'about', 'contact'];
    const handleScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= y) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showOpening]);

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'hero' || sectionId === 'collections') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddToBag = useCallback((product: Product, size: string) => {
    setBagItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback(
    (productId: string, size: string, delta: number) => {
      setBagItems((prev) =>
        prev
          .map((item) =>
            item.product.id === productId && item.size === size
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleClearBag = useCallback(() => setBagItems([]), []);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="min-h-screen w-full overflow-x-clip theme-surface"
      style={{ backgroundColor: activeTheme.bg, color: activeTheme.ink }}
    >
      <CustomCursor
        accentColor={activeTheme.accent}
        inkColor={activeTheme.ink}
      />

      <OpeningPalace
        visible={showOpening}
        onComplete={() => setShowOpening(false)}
      />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main>
        <HorizontalCollections
          onSelectProduct={setSelectedProduct}
          onAddToBag={(product, size) => {
            handleAddToBag(product, size);
            setBagOpen(true);
          }}
        />

        <FrozenVaultSection
          onSelectProduct={setSelectedProduct}
        />

        <LookbookSection
          onSelectProduct={setSelectedProduct}
          onAddToBag={(product, size) => {
            handleAddToBag(product, size);
            setBagOpen(true);
          }}
        />

        <BrandStoryAndClosing
          theme={activeTheme}
          onNavigate={handleNavigate}
          onReplayOpening={() => {
            window.scrollTo({ top: 0 });
            setShowOpening(true);
          }}
        />
      </main>

      <ProductDetailDrawer
        product={selectedProduct}
        theme={activeTheme}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        theme={activeTheme}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
