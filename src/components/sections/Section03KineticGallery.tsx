import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

interface Section03KineticGalleryProps {
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
}

const GALLERY_LOOKS = EDITORIAL_LOOKS.slice(0, 6);

export const Section03KineticGallery: React.FC<Section03KineticGalleryProps> = ({
  onAddSingleItem,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(GALLERY_LOOKS.length - 1, Math.floor(v * GALLERY_LOOKS.length * 0.99));
    if (idx !== focusedIndex && idx >= 0) {
      setFocusedIndex(idx);
    }
  });

  // Opposing dual-track horizontal parallax locked across full sticky scroll span
  const topTrackX = useTransform(smoothProgress, [0, 1], ['4%', '-36%']);
  const bottomTrackX = useTransform(smoothProgress, [0, 1], ['-32%', '4%']);
  const topSkew = useTransform(smoothProgress, [0, 0.5, 1], [-1.5, 0, 1.5]);

  const jumpTo = (idx: number) => {
    setFocusedIndex(idx);
    const el = outerRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const span = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + (idx / (GALLERY_LOOKS.length - 1)) * span,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="section-03"
      ref={outerRef}
      className="relative min-h-[300vh] border-y border-[#DEDCD4] bg-[#EAE8E1]"
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-between overflow-hidden py-8 lg:py-10">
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

            {/* 6 Quick Focus Milestone Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {GALLERY_LOOKS.map((lk, idx) => (
                <button
                  key={lk.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    focusedIndex === idx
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
        <div className="my-auto py-4">
          {/* Track 1: Editorial Studio Looks Gliding Left on Scroll */}
          <motion.div
            style={{ x: topTrackX, skewX: topSkew }}
            className="flex gap-5 px-6 sm:gap-7"
          >
            {GALLERY_LOOKS.map((look, idx) => {
              const isHighlighted = idx === focusedIndex;
              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`group relative flex h-[280px] w-[220px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer sm:h-[330px] sm:w-[260px] ${
                    isHighlighted
                      ? 'scale-[1.04] border-[#141414] bg-[#F6F5F1] shadow-lg'
                      : 'border-[#D8D6CE] bg-[#F3F2EE] opacity-80 hover:opacity-100'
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
                </button>
              );
            })}
          </motion.div>

          {/* Track 2: Paired Garments Gliding Right on Scroll */}
          <motion.div style={{ x: bottomTrackX }} className="mt-5 flex gap-5 px-6 sm:gap-7">
            {GALLERY_LOOKS.map((look, idx) => {
              const item = look.items[idx % look.items.length];
              const isAdded = addedId === item.id;
              const isHighlighted = idx === focusedIndex;
              return (
                <div
                  key={`${look.id}-${item.id}`}
                  className={`flex w-[280px] shrink-0 items-center gap-4 rounded-xl border p-3.5 transition-all duration-300 sm:w-[320px] ${
                    isHighlighted
                      ? 'border-[#141414] bg-white shadow-md -translate-y-1'
                      : 'border-[#D8D6CE] bg-[#FAF9F7] hover:-translate-y-0.5'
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
                    <h3 className="text-[13.5px] font-medium text-[#141414] truncate">
                      {item.name}
                    </h3>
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
                    {isAdded ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="mx-auto flex w-full max-w-6xl justify-between px-5 text-[11px] font-mono text-[#7A7A75] sm:px-8 lg:px-14">
          <span>SCROLL TO GLIDE BOTH TRACKS</span>
          <span>0{focusedIndex + 1} / 06</span>
        </div>
      </div>
    </section>
  );
};
