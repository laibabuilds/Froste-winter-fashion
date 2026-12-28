import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { ALL_THEMES, CollectionTheme, Product } from '../data/products';

export interface BagItem {
  product: Product;
  size: string;
  quantity: number;
}

interface ProductDetailDrawerProps {
  product: Product | null;
  theme: CollectionTheme;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
}

export const ProductDetailDrawer: React.FC<ProductDetailDrawerProps> = ({
  product,
  theme,
  onClose,
  onAddToBag,
}) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] || product.sizes[0]);
      setAdded(false);
    }
  }, [product]);

  if (!product) return null;
  const col = ALL_THEMES.find((c) => c.id === product.collection) || theme;

  const handleAdd = () => {
    onAddToBag(product, selectedSize || product.sizes[0]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="absolute inset-0 bg-[#141210]/45 transition-opacity"
        onClick={onClose}
      />

      <div
        className="relative z-10 w-full max-w-2xl h-full overflow-y-auto flex flex-col justify-between shadow-2xl"
        style={{ backgroundColor: col.bg, color: col.ink }}
      >
        <div>
          <div
            className="sticky top-0 z-20 px-6 md:px-10 py-5 flex items-center justify-between border-b"
            style={{ backgroundColor: col.bg, borderColor: col.line }}
          >
            <span className="text-[11px] tracking-[0.2em] uppercase" style={{ color: col.muted }}>
              {col.name} Collection · {product.gender === 'men' ? 'Men' : 'Women'}
            </span>
            <button
              onClick={onClose}
              data-cursor="CLOSE"
              className="w-9 h-9 inline-flex items-center justify-center hover:opacity-70 transition-opacity"
              aria-label="Close product details"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
            <div
              className="aspect-[3/4] w-full overflow-hidden"
              style={{ backgroundColor: col.surface }}
            >
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: product.objectPosition,
                  transform: product.imageScale ? `scale(${product.imageScale})` : undefined,
                  filter: product.toneFilter,
                }}
              />
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase" style={{ color: col.muted }}>
                  {product.category}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-light leading-tight mt-1">
                  {product.name}
                </h2>
                <p className="text-xl font-medium tabular-nums mt-3">
                  ${product.price.toLocaleString()}
                </p>

                <p className="text-sm leading-relaxed font-light mt-5" style={{ color: col.muted }}>
                  {product.description}
                </p>

                <div className="mt-6 flex items-center gap-3 text-xs">
                  <span
                    className="w-5 h-5 border"
                    style={{ backgroundColor: product.colorHex, borderColor: col.line }}
                  />
                  <span>{product.colorName}</span>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase mb-2.5">
                    <span>Select Size</span>
                    <span style={{ color: col.muted }}>True to Size</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className="min-w-[46px] h-10 px-3 text-xs font-medium border transition-colors"
                          style={{
                            backgroundColor: active ? col.ink : 'transparent',
                            color: active ? col.bg : col.ink,
                            borderColor: active ? col.ink : col.line,
                          }}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={handleAdd}
                  data-cursor="ADD"
                  className="w-full py-4 text-xs tracking-[0.22em] uppercase font-medium inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                  style={{ backgroundColor: col.ink, color: col.bg }}
                >
                  {added ? (
                    <>
                      <Check size={14} /> Added to Bag
                    </>
                  ) : (
                    `Add to Bag — $${product.price.toLocaleString()}`
                  )}
                </button>
                <p className="text-[11px] text-center" style={{ color: col.muted }}>
                  Complimentary alpine courier delivery & atelier garment bag.
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 md:px-10 pb-10">
            <div className="border-t pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs" style={{ borderColor: col.line }}>
              <div>
                <p className="uppercase tracking-[0.14em] mb-1" style={{ color: col.muted }}>
                  Composition
                </p>
                <p className="leading-relaxed">{product.material}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.14em] mb-1" style={{ color: col.muted }}>
                  Atelier Origin
                </p>
                <p>{product.origin}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.14em] mb-1" style={{ color: col.muted }}>
                  Weight & Climate
                </p>
                <p>{product.weight}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  theme: CollectionTheme;
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onClearBag: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  items,
  theme,
  onClose,
  onUpdateQty,
  onClearBag,
}) => {
  const [reservedRef, setReservedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) setReservedRef(null);
  }, [open]);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  const handleCheckout = () => {
    const code = `FR-${Math.floor(1000 + Math.random() * 8999)}`;
    setReservedRef(code);
    onClearBag();
  };

  return (
    <div
      className="fixed inset-0 z-[130] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="absolute inset-0 bg-[#141210]/45" onClick={onClose} />
      <div
        className="relative z-10 w-full max-w-md h-full flex flex-col justify-between shadow-2xl"
        style={{ backgroundColor: theme.bg, color: theme.ink }}
      >
        <div
          className="px-6 py-5 border-b flex items-center justify-between"
          style={{ borderColor: theme.line }}
        >
          <span className="text-xs tracking-[0.2em] uppercase font-medium">
            Your Atelier Bag ({items.reduce((s, i) => s + i.quantity, 0)})
          </span>
          <button
            onClick={onClose}
            data-cursor="CLOSE"
            className="w-9 h-9 inline-flex items-center justify-center hover:opacity-70"
            aria-label="Close shopping bag"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {reservedRef ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <div
                className="w-12 h-12 flex items-center justify-center border"
                style={{ borderColor: theme.accent, color: theme.accent }}
              >
                <Check size={20} />
              </div>
              <h3 className="font-display text-3xl font-light">Order Reserved</h3>
              <p className="text-sm font-light max-w-xs" style={{ color: theme.muted }}>
                Reference <span className="font-medium tabular-nums">{reservedRef}</span> has been held in our Paris studio. This is a campaign showcase preview—no payment was charged.
              </p>
              <button
                onClick={onClose}
                className="mt-3 px-6 py-3 text-xs tracking-[0.2em] uppercase font-medium"
                style={{ backgroundColor: theme.ink, color: theme.bg }}
              >
                Return to FROSTÉ
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display text-3xl font-light">Your bag is empty</p>
              <p className="text-sm font-light mt-2" style={{ color: theme.muted }}>
                Explore the five winter collections or crack open an edition in the Frozen Vault.
              </p>
            </div>
          ) : (
            <div className="flex flex-col divide-y" style={{ borderColor: theme.line }}>
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="py-5 flex gap-4 first:pt-0"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-24 object-cover shrink-0"
                    style={{ objectPosition: item.product.objectPosition }}
                  />
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <p className="font-display text-lg leading-tight truncate">
                        {item.product.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.12em] mt-1" style={{ color: theme.muted }}>
                        Size {item.size} · {item.product.colorName}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border" style={{ borderColor: theme.line }}>
                        <button
                          onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                          className="w-7 h-7 inline-flex items-center justify-center hover:opacity-70"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-7 text-center text-xs tabular-nums">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                          className="w-7 h-7 inline-flex items-center justify-center hover:opacity-70"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-sm font-medium tabular-nums">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !reservedRef && (
          <div className="p-6 border-t flex flex-col gap-4" style={{ borderColor: theme.line }}>
            <div className="flex items-center justify-between text-sm">
              <span style={{ color: theme.muted }}>Estimated Subtotal</span>
              <span className="font-medium tabular-nums">${subtotal.toLocaleString()}</span>
            </div>
            <button
              onClick={handleCheckout}
              data-cursor="RESERVE"
              className="w-full py-4 text-xs tracking-[0.22em] uppercase font-medium"
              style={{ backgroundColor: theme.ink, color: theme.bg }}
            >
              Reserve Showcase Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
