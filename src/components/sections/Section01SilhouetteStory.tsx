import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUp, Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

export const SECTION_01_STEPS = 5;

interface Section01SilhouetteStoryProps {
  activeStep: number;
  onSelectStep: (step: number) => void;
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
}

const CHAPTERS = [
  {
    step: '01',
    kicker: 'Heavyweight Workwear',
    title: 'Structured Canvas Architecture',
    copy: 'Cut boxy through the shoulder with dropped sleeves and a cropped hem that frames wide-leg selvedge denim.',
    gsm: 410,
    gsmLabel: '410 GSM Duck Canvas',
    lookIndex: 0,
    bgTint: '#EBE9E1',
    tilt: -2.2,
    zoom: 1.0,
  },
  {
    step: '02',
    kicker: 'Core Fleece',
    title: '520 GSM Brushed Terry',
    copy: 'Double-lined structured hood and articulated raglan seams engineered for heavy drape without collar collapse.',
    gsm: 520,
    gsmLabel: '520 GSM Combed Fleece',
    lookIndex: 1,
    bgTint: '#E5E3DC',
    tilt: 1.8,
    zoom: 1.06,
  },
  {
    step: '03',
    kicker: 'Merino Knitwear',
    title: '5-Gauge Fisherman Rib',
    copy: 'Lofty extra-fine Australian merino spun in a dense vertical rib that holds architectural volume over pleated wool.',
    gsm: 480,
    gsmLabel: '480 GSM Merino Rib',
    lookIndex: 2,
    bgTint: '#ECE4DC',
    tilt: -1.5,
    zoom: 1.1,
  },
  {
    step: '04',
    kicker: 'All-Weather Track',
    title: 'Japanese DWR Ripstop',
    copy: 'Featherweight micro-grid nylon treated for rain resistance while keeping underarm laser perforations breathable.',
    gsm: 135,
    gsmLabel: '135 GSM Micro-Ripstop',
    lookIndex: 3,
    bgTint: '#E1E6EB',
    tilt: 2.0,
    zoom: 1.04,
  },
  {
    step: '05',
    kicker: 'Strength Compression',
    title: 'Mapped Seamless Elastane',
    copy: 'Four-way recovery knit mapped around high-output zones to stabilize posture through heavy compound lifts.',
    gsm: 230,
    gsmLabel: '230 GSM 4-Way Stretch',
    lookIndex: 5,
    bgTint: '#E2E7E3',
    tilt: 0,
    zoom: 1.08,
  },
];

export const Section01SilhouetteStory: React.FC<Section01SilhouetteStoryProps> = ({
  activeStep,
  onSelectStep,
  onAddSingleItem,
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);
  const safeStep = Math.max(0, Math.min(CHAPTERS.length - 1, activeStep));
  const chapter = CHAPTERS[safeStep];
  const look = EDITORIAL_LOOKS[chapter.lookIndex] ?? EDITORIAL_LOOKS[0];
  const heroProduct = look.items[0];

  return (
    <section
      id="section-01"
      className="flex min-h-full w-full flex-col justify-between gap-5 overflow-x-hidden bg-[#F3F2EE] px-5 py-6 sm:px-8 lg:h-full lg:gap-0 lg:overflow-hidden lg:px-14 lg:py-9"
    >
      {/* Top Section Header */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-[#E2E0D9] pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#7A7A75]">
            01
          </span>
          <span className="h-3 w-px bg-[#141414]/20" aria-hidden="true" />
          <h2 className="text-[14px] font-medium tracking-[-0.01em] text-[#141414]">
            Silhouette Evolution
          </h2>
        </div>

        {/* 5 Interactive Scroll Chapter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.step}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                idx === safeStep
                  ? 'bg-[#141414] text-white'
                  : 'text-[#7A7A75] hover:bg-black/5 hover:text-[#141414]'
              }`}
            >
              {ch.step} · {ch.kicker.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Column Choreography */}
      <div className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-7 py-4 lg:grid-cols-12 lg:gap-12">
        {/* Left Morphing Studio Portrait with Dramatic Transition */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <motion.div
            animate={{ backgroundColor: chapter.bgTint }}
            transition={{ duration: 0.45 }}
            className="relative flex h-[320px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-2xl border border-[#DFDDD6] sm:h-[430px] lg:h-[470px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={chapter.step}
                initial={{
                  opacity: 0,
                  scale: 1.14,
                  rotate: chapter.tilt * 2,
                  clipPath: 'inset(12% 0% 12% 0%)',
                }}
                animate={{
                  opacity: 1,
                  scale: chapter.zoom,
                  rotate: chapter.tilt,
                  clipPath: 'inset(0% 0% 0% 0%)',
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                  rotate: -chapter.tilt,
                  clipPath: 'inset(0% 14% 0% 14%)',
                }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full w-full items-center justify-center"
              >
                <img
                  src={look.modelImage}
                  alt={chapter.title}
                  referrerPolicy="no-referrer"
                  className="model-blend-mask h-[92%] w-auto object-contain mix-blend-multiply"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#6E6E69]">
              <span>{look.collection}</span>
              <span>
                {chapter.step} / 0{CHAPTERS.length}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Animated Chapter Detail + Direct Quick-Buy */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={chapter.step}
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -18, filter: 'blur(4px)' }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#7A7A75]">
                Scroll {chapter.step} of 05 · {chapter.kicker}
              </p>
              <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.5rem)] font-medium tracking-[-0.03em] text-[#141414] leading-[1.1] text-balance">
                {chapter.title}
              </h3>
              <p className="mt-3.5 max-w-lg text-[14.5px] leading-relaxed text-[#5C5C58]">
                {chapter.copy}
              </p>

              {/* Animated Fabric Weight Gauge */}
              <div className="mt-5 max-w-md">
                <div className="flex items-center justify-between text-[12px] text-[#5C5C58]">
                  <span>Textile Density</span>
                  <span className="font-mono font-medium text-[#141414] tabular-nums">
                    {chapter.gsmLabel}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DFDDD6]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (chapter.gsm / 560) * 100)}%` }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-[#141414]"
                  />
                </div>
              </div>

              {/* Paired Key Piece Card */}
              <div className="mt-6 flex items-center gap-4 rounded-xl border border-[#DFDDD6] bg-[#FAF9F7] p-3.5 max-w-md">
                <ProductThumbnail
                  imageUrl={heroProduct.imageUrl}
                  alt={heroProduct.name}
                  className="h-[70px] w-[64px] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] font-medium tracking-[0.08em] uppercase text-[#8A8A84]">
                    {heroProduct.brand}
                  </p>
                  <p className="text-[14px] font-medium text-[#141414] truncate">
                    {heroProduct.name}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#5C5C58] tabular-nums">
                    ${heroProduct.price.toFixed(2)} · Size {heroProduct.defaultSize}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddSingleItem(look, heroProduct, heroProduct.defaultSize);
                    setAddedId(heroProduct.id);
                    window.setTimeout(() => setAddedId(null), 1100);
                  }}
                  aria-label={`Add ${heroProduct.name} to bag`}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    addedId === heroProduct.id
                      ? 'border-[#141414] bg-[#141414] text-white'
                      : 'border-[#DFDDD7] bg-white text-[#141414] hover:border-[#141414] hover:bg-[#141414] hover:text-white'
                  }`}
                >
                  {addedId === heroProduct.id ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Step Progress Bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectStep(Math.max(0, safeStep - 1))}
            disabled={safeStep === 0}
            aria-label="Previous chapter"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D6CE] text-[#141414] disabled:opacity-35 hover:bg-white cursor-pointer disabled:cursor-default"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectStep(Math.min(CHAPTERS.length - 1, safeStep + 1))}
            disabled={safeStep === CHAPTERS.length - 1}
            aria-label="Next chapter"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D6CE] text-[#141414] disabled:opacity-35 hover:bg-white cursor-pointer disabled:cursor-default"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <span className="ml-1 text-[11px] font-mono uppercase tracking-[0.06em] text-[#7A7A75]">
            {safeStep < CHAPTERS.length - 1
              ? `Scroll to unlock ${CHAPTERS[safeStep + 1].step}`
              : 'Scroll once more for Section 02'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.step}
              type="button"
              onClick={() => onSelectStep(idx)}
              aria-label={`Jump to step ${ch.step}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx <= safeStep ? 'w-6 bg-[#141414]' : 'w-2 bg-[#D3D1C9]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
