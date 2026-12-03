import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import {
  EditorialLook,
  LookProduct,
  getLookBundleTotal,
  getLookOriginalTotal,
} from '../data/looks';
import { ProductThumbnail } from './ProductThumbnail';

interface OutfitSidebarProps {
  look: EditorialLook;
  selectedSizes: Record<string, string>;
  onSelectSize: (productId: string, size: string) => void;
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
  onAddFullLook: (look: EditorialLook) => void;
}

export const OutfitSidebar: React.FC<OutfitSidebarProps> = ({
  look,
  selectedSizes,
  onSelectSize,
  onAddSingleItem,
  onAddFullLook,
}) => {
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [recentlyAddedIds, setRecentlyAddedIds] = useState<Record<string, boolean>>({});
  const [bundleAdded, setBundleAdded] = useState<boolean>(false);

  const originalTotal = getLookOriginalTotal(look);
  const bundleTotal = getLookBundleTotal(look);

  const handleQuickAdd = (e: React.MouseEvent, product: LookProduct) => {
    e.stopPropagation();
    const chosenSize = selectedSizes[product.id] ?? product.defaultSize;
    onAddSingleItem(look, product, chosenSize);

    setRecentlyAddedIds((prev) => ({ ...prev, [product.id]: true }));
    window.setTimeout(() => {
      setRecentlyAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1150);
  };

  const handleBundleAdd = () => {
    onAddFullLook(look);
    setBundleAdded(true);
    window.setTimeout(() => setBundleAdded(false), 1200);
  };

  return (
    <aside className="flex w-full flex-col justify-between border-t border-[#E4E2DC] bg-[#FAF9F7] lg:h-screen lg:w-[390px] xl:w-[420px] lg:shrink-0 lg:border-t-0 lg:border-l">
      {/* Header ("In this look" | "3 PIECES") */}
      <div className="flex items-center justify-between border-b border-[#EAE8E3] px-6 py-5 sm:px-7">
        <h2 className="text-[15px] font-medium tracking-[-0.015em] text-[#141414]">
          In this look
        </h2>
        <span className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-[#8A8A84] tabular-nums">
          {look.items.length} PIECES
        </span>
      </div>

      {/* Animated Product List */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 sm:px-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={look.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="divide-y divide-[#ECEAE4]"
          >
            {look.items.map((product, index) => {
              const currentSize = selectedSizes[product.id] ?? product.defaultSize;
              const isExpanded = expandedItemId === product.id;
              const isAdded = Boolean(recentlyAddedIds[product.id]);

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: index * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-5"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setExpandedItemId((prev) => (prev === product.id ? null : product.id))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpandedItemId((prev) => (prev === product.id ? null : product.id));
                      }
                    }}
                    className="group flex items-center gap-4 text-left outline-none cursor-pointer"
                  >
                    {/* Photorealistic Product Studio Flat-Lay */}
                    <ProductThumbnail
                      imageUrl={product.imageUrl}
                      alt={`${product.brand} ${product.name}`}
                      className="h-[88px] w-[78px] shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
                    />

                    {/* Metadata */}
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-medium tracking-[0.08em] uppercase text-[#8E8E88] truncate">
                        {product.brand}
                        {product.categoryTag ? ` • ${product.categoryTag}` : ''}
                      </p>
                      <h3 className="mt-0.5 text-[14.5px] font-medium tracking-[-0.01em] text-[#141414] truncate">
                        {product.name}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-[13px] text-[#5C5C58] tabular-nums">
                        <span>${product.price.toFixed(2)}</span>
                        <span className="text-[#C8C6BF]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[11.5px] text-[#8E8E88]">Size {currentSize}</span>
                      </div>
                    </div>

                    {/* Circular "+" Quick Add Button */}
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, product)}
                      aria-label={`Add ${product.name} (size ${currentSize}) to bag`}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-150 cursor-pointer ${
                        isAdded
                          ? 'border-[#141414] bg-[#141414] text-white scale-95'
                          : 'border-[#DFDDD7] bg-white text-[#141414] hover:border-[#141414] hover:bg-[#141414] hover:text-white'
                      }`}
                    >
                      {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  {/* Expandable Size & Material Row */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3.5 flex flex-col gap-2.5 pl-[94px]">
                          <p className="text-[11.5px] text-[#7A7A75]">{product.material}</p>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {product.sizes.map((size) => {
                              const active = size === currentSize;
                              return (
                                <button
                                  key={size}
                                  type="button"
                                  onClick={() => onSelectSize(product.id, size)}
                                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                    active
                                      ? 'border-[#141414] bg-[#141414] text-white'
                                      : 'border-[#DFDDD7] bg-white text-[#4A4A46] hover:border-[#141414]/45'
                                  }`}
                                >
                                  {size}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Bundle Action Footer ("Complete the look") */}
      <div className="border-t border-[#E6E4DF] bg-[#FAF9F7] px-6 py-5 sm:px-7">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-[13.5px] font-medium tracking-[-0.01em] text-[#141414]">
              Complete the look
            </p>
            <p className="mt-0.5 text-[11.5px] text-[#83837D]">
              Bundle all {look.items.length} and save 10%
            </p>
          </div>
          <div className="text-right tabular-nums">
            <span className="mr-2 text-[12px] text-[#A2A19B] line-through">
              ${originalTotal.toFixed(2)}
            </span>
            <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#141414]">
              ${bundleTotal.toFixed(2)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBundleAdd}
          className="group flex h-12 w-full items-center justify-between rounded-lg bg-[#141414] px-5 text-[13.5px] font-medium text-white transition-all duration-150 hover:bg-[#272724] active:scale-[0.99] cursor-pointer"
        >
          <span>{bundleAdded ? 'Full look added to bag' : 'Add full look to bag'}</span>
          {bundleAdded ? (
            <Check className="h-4 w-4 text-white" />
          ) : (
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          )}
        </button>
      </div>
    </aside>
  );
};
