import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Plus, X } from 'lucide-react';
import {
  EditorialLook,
  LookProduct,
  getLookBundleTotal,
  getLookOriginalTotal,
} from '../data/looks';
import { ProductThumbnail } from './ProductThumbnail';

interface LookDetailModalProps {
  look: EditorialLook | null;
  onClose: () => void;
  selectedSizes: Record<string, string>;
  onSelectSize: (productId: string, size: string) => void;
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
  onAddFullLook: (look: EditorialLook) => void;
}

export const LookDetailModal: React.FC<LookDetailModalProps> = ({
  look,
  onClose,
  selectedSizes,
  onSelectSize,
  onAddSingleItem,
  onAddFullLook,
}) => {
  return (
    <AnimatePresence>
      {look && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/35 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-[920px] grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#FAF9F7] shadow-2xl md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close look details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E2DC] bg-white/90 text-[#141414] transition-colors hover:bg-[#141414] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Full-Body Studio Portrait */}
            <div className="studio-cyclorama relative flex items-center justify-center overflow-hidden bg-[#F2F1EC] md:col-span-5 min-h-[280px]">
              <img
                src={look.modelImage}
                alt={look.title}
                referrerPolicy="no-referrer"
                className="model-blend-mask h-[320px] md:h-[520px] w-auto object-contain mix-blend-multiply"
              />
              <div className="absolute bottom-4 left-5 font-mono text-[11px] tracking-[0.08em] uppercase text-[#7A7A75]">
                Look {look.indexLabel} · {look.category}
              </div>
            </div>

            {/* Right Garment Breakdown & Size Selectors */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 md:col-span-7">
              <div>
                <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8A8A84]">
                  {look.collection}
                </p>
                <h2 className="mt-1 text-[24px] font-medium tracking-[-0.025em] text-[#141414]">
                  {look.title}
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#6E6E69]">
                  {look.description}
                </p>

                <div className="mt-6 divide-y divide-[#EAE8E3] border-t border-b border-[#EAE8E3]">
                  {look.items.map((item) => {
                    const activeSize = selectedSizes[item.id] ?? item.defaultSize;
                    return (
                      <div key={item.id} className="flex items-center gap-4 py-4">
                        <ProductThumbnail
                          imageUrl={item.imageUrl}
                          alt={`${item.brand} ${item.name}`}
                          className="h-[74px] w-[66px] shrink-0"
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-[10.5px] font-medium tracking-[0.08em] uppercase text-[#8A8A84]">
                              {item.brand}
                            </p>
                            <span className="text-[13px] font-medium tabular-nums text-[#141414]">
                              ${item.price.toFixed(2)}
                            </span>
                          </div>
                          <h3 className="text-[14px] font-medium text-[#141414]">{item.name}</h3>
                          <p className="text-[11.5px] text-[#7A7A75]">{item.material}</p>

                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            {item.sizes.map((size) => (
                              <button
                                key={size}
                                type="button"
                                onClick={() => onSelectSize(item.id, size)}
                                className={`rounded border px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                                  activeSize === size
                                    ? 'border-[#141414] bg-[#141414] text-white'
                                    : 'border-[#DFDDD7] bg-white text-[#52524E] hover:border-[#141414]/45'
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onAddSingleItem(look, item, activeSize)}
                          aria-label={`Add ${item.name} to bag`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DFDDD7] bg-white text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="tabular-nums">
                  <p className="text-[11.5px] text-[#7A7A75]">Bundle all 3 & save 10%</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[18px] font-semibold text-[#141414]">
                      ${getLookBundleTotal(look).toFixed(2)}
                    </span>
                    <span className="text-[13px] text-[#A2A19B] line-through">
                      ${getLookOriginalTotal(look).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddFullLook(look);
                    onClose();
                  }}
                  className="group flex h-11 items-center justify-center gap-3 rounded-lg bg-[#141414] px-6 text-[13px] font-medium text-white transition-colors hover:bg-[#272724] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Add full look to bag</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
