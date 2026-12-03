import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Layers } from 'lucide-react';
import {
  EDITORIAL_LOOKS,
  EditorialLook,
  getLookBundleTotal,
  getLookOriginalTotal,
} from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

export const SECTION_05_STEPS = 5;

interface Section05LayeringDeckProps {
  activeStep: number;
  onSelectStep: (step: number) => void;
  onAddFullLook: (look: EditorialLook) => void;
}

const DECK_BUILDS = [
  {
    code: 'L01',
    subtitle: 'Field Utility Layering',
    image: '/src/assets/images/editorial_street_layering_1796319890772.jpg',
    look: EDITORIAL_LOOKS[6],
  },
  {
    code: 'L02',
    subtitle: 'Signature Street Proportions',
    image: EDITORIAL_LOOKS[4].modelImage,
    look: EDITORIAL_LOOKS[4],
  },
  {
    code: 'L03',
    subtitle: 'All-Weather Track Shell',
    image: EDITORIAL_LOOKS[3].modelImage,
    look: EDITORIAL_LOOKS[3],
  },
  {
    code: 'L04',
    subtitle: 'Merino Knit & Tailored Wool',
    image: EDITORIAL_LOOKS[2].modelImage,
    look: EDITORIAL_LOOKS[2],
  },
  {
    code: 'L05',
    subtitle: 'Endurance Half-Zip System',
    image: EDITORIAL_LOOKS[7].modelImage,
    look: EDITORIAL_LOOKS[7],
  },
];

export const Section05LayeringDeck: React.FC<Section05LayeringDeckProps> = ({
  activeStep,
  onSelectStep,
  onAddFullLook,
}) => {
  const [added, setAdded] = useState(false);
  const safeStep = Math.max(0, Math.min(DECK_BUILDS.length - 1, activeStep));
  const activeBuild = DECK_BUILDS[safeStep];
  const bundlePrice = getLookBundleTotal(activeBuild.look);
  const originalPrice = getLookOriginalTotal(activeBuild.look);

  return (
    <section
      id="section-05"
      className="flex min-h-full w-full flex-col justify-between gap-5 overflow-x-hidden border-t border-[#D6D8D1] bg-[#E5E7E2] px-5 py-6 sm:px-8 lg:h-full lg:gap-0 lg:overflow-hidden lg:px-14 lg:py-9"
    >
      {/* Header */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-[#CFD2C9] pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#666A62]">05</span>
          <span className="h-3 w-px bg-[#141414]/20" aria-hidden="true" />
          <h2 className="text-[14px] font-medium text-[#141414]">The Layering Studio</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectStep(Math.max(0, safeStep - 1))}
            disabled={safeStep === 0}
            aria-label="Previous layered build"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/15 bg-white/70 text-[#141414] disabled:opacity-35 hover:bg-[#141414] hover:text-white transition-colors cursor-pointer disabled:cursor-default"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono text-[12px] text-[#52564E] tabular-nums px-1.5">
            0{safeStep + 1} / 05
          </span>
          <button
            type="button"
            onClick={() => onSelectStep(Math.min(DECK_BUILDS.length - 1, safeStep + 1))}
            disabled={safeStep === DECK_BUILDS.length - 1}
            aria-label="Next layered build"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/15 bg-white/70 text-[#141414] disabled:opacity-35 hover:bg-[#141414] hover:text-white transition-colors cursor-pointer disabled:cursor-default"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main 3D Peeling Deck + Live 3-Layer Breakdown */}
      <div className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12">
        <div className="relative flex h-[340px] items-center justify-center sm:h-[430px] lg:col-span-6">
          {DECK_BUILDS.map((build, idx) => {
            const offset = idx - safeStep;
            const isPast = offset < 0;
            const isCurrent = offset === 0;

            return (
              <motion.button
                key={build.code}
                type="button"
                onClick={() => onSelectStep(idx)}
                animate={
                  isPast
                    ? {
                        x: -280,
                        y: -110,
                        rotate: -18,
                        scale: 0.82,
                        opacity: 0,
                      }
                    : {
                        x: offset * 24,
                        y: offset * 12,
                        rotate: offset * 3.8,
                        scale: Math.max(0.8, 1 - offset * 0.065),
                        opacity: offset > 3 ? 0 : 1 - offset * 0.14,
                      }
                }
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  zIndex: DECK_BUILDS.length - idx,
                  pointerEvents: isCurrent || offset === 1 ? 'auto' : 'none',
                }}
                className="absolute flex h-[320px] w-[245px] flex-col overflow-hidden rounded-2xl border border-[#CFCFC8] bg-[#F5F4F0] p-3 shadow-xl outline-none cursor-pointer sm:h-[400px] sm:w-[300px]"
              >
                <div className="flex items-center justify-between px-1 pb-2 font-mono text-[10.5px] text-[#6E6E69]">
                  <span>{build.code}</span>
                  <span>{build.look.category}</span>
                </div>
                <div className="relative flex-1 overflow-hidden rounded-xl bg-[#EFEEEA]">
                  <img
                    src={build.image}
                    alt={build.look.title}
                    referrerPolicy="no-referrer"
                    className="model-blend-mask h-full w-full object-cover object-top mix-blend-multiply"
                  />
                </div>
                <div className="flex items-center justify-between pt-2.5 px-1">
                  <span className="text-[13px] font-medium text-[#141414]">
                    {build.look.title}
                  </span>
                  <span className="font-mono text-[12px] text-[#5C5C58] tabular-nums">
                    ${getLookBundleTotal(build.look).toFixed(0)}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBuild.code}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#CFD2C9] bg-[#FAF9F7] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#7A7A75]">
                    {activeBuild.code} · {activeBuild.subtitle}
                  </p>
                  <h3 className="mt-1 text-[21px] font-medium tracking-[-0.025em] text-[#141414]">
                    {activeBuild.look.title} Kit
                  </h3>
                </div>
                <Layers className="h-5 w-5 text-[#7A7A75]" />
              </div>

              <div className="mt-4 divide-y divide-[#ECEAE4] border-y border-[#ECEAE4]">
                {activeBuild.look.items.map((item, layerIdx) => (
                  <div key={item.id} className="flex items-center gap-3.5 py-3">
                    <span className="font-mono text-[10.5px] text-[#8E8E88] w-10 shrink-0">
                      L{layerIdx + 1}
                    </span>
                    <ProductThumbnail
                      imageUrl={item.imageUrl}
                      alt={item.name}
                      className="h-[54px] w-[50px] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-medium tracking-[0.08em] uppercase text-[#8A8A84]">
                        {item.brand}
                      </p>
                      <p className="text-[13.5px] font-medium text-[#141414] truncate">
                        {item.name}
                      </p>
                    </div>
                    <span className="font-mono text-[13px] text-[#141414] tabular-nums">
                      ${item.price.toFixed(0)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="tabular-nums">
                  <span className="text-[11.5px] text-[#7A7A75]">3-Piece Bundle (10% Off)</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[18px] font-semibold text-[#141414]">
                      ${bundlePrice.toFixed(2)}
                    </span>
                    <span className="text-[12.5px] text-[#9E9D97] line-through">
                      ${originalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddFullLook(activeBuild.look);
                    setAdded(true);
                    window.setTimeout(() => setAdded(false), 1100);
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#141414] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#272724] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {added ? <Check className="h-4 w-4" /> : null}
                  <span>{added ? 'Kit added' : 'Add layered kit'}</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {DECK_BUILDS.map((b, idx) => (
              <button
                key={b.code}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`rounded-md px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  idx === safeStep
                    ? 'bg-[#141414] text-white'
                    : 'bg-white/60 text-[#52564E] hover:bg-white'
                }`}
              >
                {b.code} · {b.look.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl justify-between text-[11px] font-mono text-[#666A62]">
        <span>
          {safeStep < DECK_BUILDS.length - 1
            ? `SCROLL TO PEEL ${DECK_BUILDS[safeStep + 1].code}`
            : 'SCROLL ONCE MORE FOR SECTION 06'}
        </span>
        <span>0{safeStep + 1} / 05</span>
      </div>
    </section>
  );
};
