import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUp, Check, Plus } from 'lucide-react';
import {
  EDITORIAL_LOOKS,
  EditorialLook,
  LookProduct,
  getLookBundleTotal,
} from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

export const SECTION_07_STEPS = 5;

interface Section07CapsuleMatrixProps {
  activeStep: number;
  onSelectStep: (step: number) => void;
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
  onAddFullLook: (look: EditorialLook) => void;
  onJumpToTopLook: (lookId: string) => void;
  onBackToTop: () => void;
}

const CAPSULE_PRESETS = [
  {
    id: 'cap-01',
    label: 'Weekend Street',
    tagline: 'Boxy heavyweight jersey paired with wide vintage denim and retro court lows.',
    look: EDITORIAL_LOOKS[4],
    featureImage: '/src/assets/images/editorial_capsule_wide_1796319892412.jpg',
  },
  {
    id: 'cap-02',
    label: 'Morning 10K',
    tagline: 'Weather-sealed Japanese ripstop shell, stretch track pants, and cushioned runners.',
    look: EDITORIAL_LOOKS[3],
    featureImage: '/src/assets/images/products/look_sport_clean.jpg',
  },
  {
    id: 'cap-03',
    label: 'Strength Floor',
    tagline: 'Seamless mapped compression paired with articulated joggers and HyperLift trainers.',
    look: EDITORIAL_LOOKS[5],
    featureImage: '/src/assets/images/editorial_gym_motion_1796319891345.jpg',
  },
  {
    id: 'cap-04',
    label: 'Studio Minimal',
    tagline: 'Merino fisherman knit layered cleanly over pleated virgin wool trousers.',
    look: EDITORIAL_LOOKS[2],
    featureImage: '/src/assets/images/editorial_street_layering_1796319890772.jpg',
  },
  {
    id: 'cap-05',
    label: 'All-Season Travel',
    tagline: 'Heavy cotton canvas overshirt and brushed fleece essentials built for transit.',
    look: EDITORIAL_LOOKS[0],
    featureImage: '/src/assets/images/editorial_fabric_macro_1796319891441.jpg',
  },
];

export const Section07CapsuleMatrix: React.FC<Section07CapsuleMatrixProps> = ({
  activeStep,
  onSelectStep,
  onAddSingleItem,
  onAddFullLook,
  onJumpToTopLook,
  onBackToTop,
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);
  const [bundleAdded, setBundleAdded] = useState(false);

  const safeStep = Math.max(0, Math.min(CAPSULE_PRESETS.length - 1, activeStep));
  const preset = CAPSULE_PRESETS[safeStep];
  const bundlePrice = getLookBundleTotal(preset.look);

  return (
    <section
      id="section-07"
      className="flex min-h-full w-full flex-col justify-between gap-5 overflow-x-hidden border-t border-[#E2E0D9] bg-[#F3F2EE] px-5 py-6 sm:px-8 lg:h-full lg:gap-0 lg:overflow-hidden lg:px-14 lg:py-9"
    >
      {/* Header + 5 Capsule Presets */}
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 border-b border-[#E2E0D9] pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3 text-[#7A7A75]">
            <span className="font-mono text-[11px] tracking-[0.12em]">07</span>
            <span className="h-3 w-px bg-[#141414]/20" aria-hidden="true" />
            <span className="text-[12px] tracking-[0.06em] uppercase">
              Complete Capsule Matrix
            </span>
          </div>
          <h2 className="mt-1 text-[clamp(1.65rem,2.8vw,2.5rem)] font-medium tracking-[-0.035em] text-[#141414]">
            Curated Drop Builder
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CAPSULE_PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={`rounded-md px-3 py-1.5 text-[11.5px] font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                idx === safeStep
                  ? 'bg-[#141414] text-white'
                  : 'bg-[#E6E4DC] text-[#5C5C58] hover:bg-[#DBD8CE] hover:text-[#141414]'
              }`}
            >
              0{idx + 1}. {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Staggered Asymmetric Bento Capsule Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={preset.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 gap-5 py-3 lg:grid-cols-12"
        >
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DFDDD6] bg-[#FAF9F7] lg:col-span-7">
            <div className="relative h-[220px] w-full overflow-hidden sm:h-[290px]">
              <img
                src={preset.featureImage}
                alt={preset.label}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-white/80">
                  {preset.look.collection}
                </p>
                <h3 className="mt-1 text-[21px] font-medium tracking-[-0.02em]">
                  {preset.label} · {preset.look.title}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <p className="max-w-md text-[13px] leading-relaxed text-[#5C5C58]">
                {preset.tagline}
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onJumpToTopLook(preset.look.id)}
                  className="rounded-lg border border-[#D8D6CE] bg-white px-3.5 py-2 text-[12px] font-medium text-[#141414] transition-colors hover:border-[#141414] cursor-pointer whitespace-nowrap"
                >
                  Try on 3D Stage
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddFullLook(preset.look);
                    setBundleAdded(true);
                    window.setTimeout(() => setBundleAdded(false), 1100);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#141414] px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#272724] cursor-pointer whitespace-nowrap"
                >
                  {bundleAdded ? <Check className="h-3.5 w-3.5" /> : null}
                  <span>
                    {bundleAdded ? 'Capsule added' : `Add capsule ($${bundlePrice.toFixed(0)})`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
            {preset.look.items.map((item, idx) => {
              const isAdded = addedId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-1 items-center gap-4 rounded-2xl border border-[#DFDDD6] bg-[#FAF9F7] p-3.5 transition-all hover:-translate-y-0.5 hover:border-[#141414]/35"
                >
                  <ProductThumbnail
                    imageUrl={item.imageUrl}
                    alt={item.name}
                    className="h-[74px] w-[66px] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium tracking-[0.08em] uppercase text-[#8A8A84]">
                      {item.brand}
                    </p>
                    <h4 className="mt-0.5 text-[14px] font-medium text-[#141414] truncate">
                      {item.name}
                    </h4>
                    <p className="mt-0.5 text-[11.5px] text-[#7A7A75] truncate">{item.material}</p>
                    <p className="mt-1 text-[12.5px] font-medium text-[#141414] tabular-nums">
                      ${item.price.toFixed(2)} · Size {item.defaultSize}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onAddSingleItem(preset.look, item, item.defaultSize);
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
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#E2E0D9] pt-4 text-[12px] text-[#7A7A75]">
        <div className="flex items-center gap-4">
          <span className="font-medium text-[#141414]">Try the Look.</span>
          <span>Streetwear · Sportswear · Gym & Fitness</span>
          <span className="font-mono text-[11px]">0{safeStep + 1} / 05</span>
        </div>
        <button
          type="button"
          onClick={onBackToTop}
          className="inline-flex items-center gap-1.5 font-medium text-[#141414] hover:underline cursor-pointer"
        >
          <span>Back to 3D Stage</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </footer>
    </section>
  );
};
