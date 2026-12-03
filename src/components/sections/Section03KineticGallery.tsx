import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

export const SECTION_03_STEPS = 6;

interface Section03KineticGalleryProps {
  activeStep: number;
  onSelectStep: (step: number) => void;
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
}

const GALLERY_LOOKS = EDITORIAL_LOOKS.slice(0, 6);

export const Section03KineticGallery: React.FC<Section03KineticGalleryProps> = ({
  activeStep,
  onSelectStep,
  onAddSingleItem,
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);
  const total = GALLERY_LOOKS.length;
  const safeStep = Math.max(0, Math.min(total - 1, activeStep));

  // Dramatic step-locked opposing track offsets:
  // Track 1 glides sharply left on each scroll; Track 2 glides right on each scroll!
  const topOffset = 140 - safeStep * 255;
  const bottomOffset = -680 + safeStep * 175;

  return (
    <section
      id="section-03"
      className="flex min-h-full w-full flex-col justify-between gap-5 overflow-x-hidden border-y border-[#DEDCD4] bg-[#EAE8E1] py-6 lg:h-full lg:gap-0 lg:overflow-hidden lg:py-9"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#D8D6CE] pb-4">
          <div>
            <div className="flex items-center gap-3 text-[#7A7A75]">
              <span className="font-mono text-[11px] tracking-[0.12em]">03</span>
              <span className="h-3 w-px bg-[#141414]/20" aria-hidden="true" />
              <span className="text-[12px] tracking-[0.06em] uppercase">
                Opposing Parallax Stream
              </span>
            </div>
            <h2 className="mt-1.5 text-[clamp(1.75rem,3vw,2.65rem)] font-medium tracking-[-0.035em] text-[#141414]">
              Kinetic Motion Gallery
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {GALLERY_LOOKS.map((lk, idx) => (
              <button
                key={lk.id}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  safeStep === idx
                    ? 'bg-[#141414] text-white'
                    : 'bg-white/60 text-[#5C5C58] hover:bg-white hover:text-[#141414]'
                }`}
              >
                {lk.indexLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Opposing Dual Tracks */}
      <div className="my-auto py-3">
        {/* Track 1: Glides Left on Every Scroll */}
        <motion.div
          animate={{ x: topOffset }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex gap-5 px-8 sm:gap-7"
        >
          {GALLERY_LOOKS.map((look, idx) => {
            const isHighlighted = idx === safeStep;
            const dist = Math.abs(idx - safeStep);
            return (
              <motion.button
                key={look.id}
                type="button"
                onClick={() => onSelectStep(idx)}
                animate={{
                  scale: isHighlighted ? 1.07 : Math.max(0.86, 0.96 - dist * 0.04),
                  rotate: isHighlighted ? 0 : idx < safeStep ? -2 : 2,
                  opacity: isHighlighted ? 1 : 0.68,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex h-[250px] w-[220px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left cursor-pointer sm:h-[310px] sm:w-[250px] ${
                  isHighlighted
                    ? 'border-[#141414] bg-[#F7F6F2] shadow-xl'
                    : 'border-[#D8D6CE] bg-[#F3F2EE]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#7A7A75]">
                  <span>{look.indexLabel}</span>
                  <span>{look.category}</span>
                </div>

                <div className="relative flex-1 overflow-hidden my-1">
                  <img
                    src={look.modelImage}
                    alt={look.title}
                    referrerPolicy="no-referrer"
                    className="model-blend-mask h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between border-t border-[#E4E2DA] pt-2.5">
                  <span className="text-[13.5px] font-medium text-[#141414]">{look.title}</span>
                  <span className="text-[11px] text-[#7A7A75]">{look.items.length} pieces</span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Track 2: Glides Right on Every Scroll */}
        <motion.div
          animate={{ x: bottomOffset }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 flex gap-5 px-8 sm:gap-7"
        >
          {GALLERY_LOOKS.map((look, idx) => {
            const item = look.items[idx % look.items.length];
            const isAdded = addedId === item.id;
            const isHighlighted = idx === safeStep;
            return (
              <motion.div
                key={`${look.id}-${item.id}`}
                animate={{
                  scale: isHighlighted ? 1.05 : 0.96,
                  y: isHighlighted ? -6 : 0,
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`flex w-[280px] shrink-0 items-center gap-4 rounded-xl border p-3.5 sm:w-[320px] ${
                  isHighlighted
                    ? 'border-[#141414] bg-white shadow-lg'
                    : 'border-[#D8D6CE] bg-[#FAF9F7]/85'
                }`}
              >
                <ProductThumbnail
                  imageUrl={item.imageUrl}
                  alt={item.name}
                  className="h-[68px] w-[62px] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-medium tracking-[0.08em] uppercase text-[#8A8A84] truncate">
                    {item.brand}
                  </p>
                  <h3 className="text-[13.5px] font-medium text-[#141414] truncate">{item.name}</h3>
                  <p className="mt-0.5 text-[12px] text-[#5C5C58] tabular-nums">
                    ${item.price.toFixed(2)} · {item.defaultSize}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddSingleItem(look, item, item.defaultSize);
                    setAddedId(item.id);
                    window.setTimeout(() => setAddedId(null), 1100);
                  }}
                  aria-label={`Add ${item.name} to bag`}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    isAdded
                      ? 'border-[#141414] bg-[#141414] text-white'
                      : 'border-[#DFDDD7] bg-white text-[#141414] hover:border-[#141414] hover:bg-[#141414] hover:text-white'
                  }`}
                >
                  {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl justify-between px-5 text-[11px] font-mono text-[#7A7A75] sm:px-8 lg:px-14">
        <span>
          {safeStep < total - 1
            ? `SCROLL FOR OPPOSING TRACK SHIFT (${safeStep + 1} / ${total})`
            : 'SCROLL ONCE MORE FOR SECTION 04'}
        </span>
        <span>
          0{safeStep + 1} / 0{total}
        </span>
      </div>
    </section>
  );
};
