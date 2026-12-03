import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Layers } from 'lucide-react';
import {
  EDITORIAL_LOOKS,
  EditorialLook,
  getLookBundleTotal,
  getLookOriginalTotal,
} from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

interface Section05LayeringDeckProps {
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
  onAddFullLook,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [added, setAdded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(DECK_BUILDS.length - 1, Math.floor(v * DECK_BUILDS.length * 0.99));
    if (idx !== activeIdx && idx >= 0) {
      setActiveIdx(idx);
    }
  });

  const jumpTo = (idx: number) => {
    const clamped = ((idx % DECK_BUILDS.length) + DECK_BUILDS.length) % DECK_BUILDS.length;
    setActiveIdx(clamped);
    const el = outerRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const span = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + (clamped / (DECK_BUILDS.length - 1)) * span, behavior: 'smooth' });
  };

  const activeBuild = DECK_BUILDS[activeIdx];
  const bundlePrice = getLookBundleTotal(activeBuild.look);
  const originalPrice = getLookOriginalTotal(activeBuild.look);

  return (
    <section
      id="section-05"
      ref={outerRef}
      className="relative min-h-[300vh] border-t border-[#D6D8D1] bg-[#E5E7E2] px-5 sm:px-8 lg:px-14"
    >
      <div className="sticky top-0 mx-auto flex min-h-screen max-w-6xl flex-col justify-between py-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CFD2C9] pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.12em] text-[#666A62]">05</span>
            <span className="h-3 w-px bg-[#141414]/20" aria-hidden="true" />
            <h2 className="text-[14px] font-medium text-[#141414]">The Layering Studio</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => jumpTo(activeIdx - 1)}
              aria-label="Previous layered build"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/15 bg-white/70 text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono text-[12px] text-[#52564E] tabular-nums px-1.5">
              0{activeIdx + 1} / 05
            </span>
            <button
              type="button"
              onClick={() => jumpTo(activeIdx + 1)}
              aria-label="Next layered build"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/15 bg-white/70 text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Main 3D Peeling Deck + Live 3-Layer Breakdown */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12">
          {/* Left 3D Stacked Peeling Deck */}
          <div className="relative flex h-[390px] items-center justify-center sm:h-[460px] lg:col-span-6">
            {DECK_BUILDS.map((build, idx) => {
              const offset = idx - activeIdx;
              const isPast = offset < 0;
              const isCurrent = offset === 0;

              return (
                <motion.button
                  key={build.code}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  animate={
                    isPast
                      ? {
                          x: -240,
                          y: -90,
                          rotate: -14,
                          scale: 0.84,
                          opacity: 0,
                        }
                      : {
                          x: offset * 24,
                          y: offset * 12,
                          rotate: offset * 3.5,
                          scale: Math.max(0.8, 1 - offset * 0.065),
                          opacity: offset > 3 ? 0 : 1 - offset * 0.14,
                        }
                  }
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    zIndex: DECK_BUILDS.length - idx,
                    pointerEvents: isCurrent || offset === 1 ? 'auto' : 'none',
                  }}
                  className="absolute flex h-[360px] w-[270px] flex-col overflow-hidden rounded-2xl border border-[#CFCFC8] bg-[#F5F4F0] p-3 shadow-xl outline-none cursor-pointer sm:h-[420px] sm:w-[320px]"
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

          {/* Right Live Layered Kit Breakdown */}
          <div className="lg:col-span-6">
            <motion.div
              key={activeBuild.code}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#CFD2C9] bg-[#FAF9F7] p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#7A7A75]">
                    {activeBuild.code} · {activeBuild.subtitle}
                  </p>
                  <h3 className="mt-1 text-[22px] font-medium tracking-[-0.025em] text-[#141414]">
                    {activeBuild.look.title} Kit
                  </h3>
                </div>
                <Layers className="h-5 w-5 text-[#7A7A75]" />
              </div>

              <div className="mt-5 divide-y divide-[#ECEAE4] border-y border-[#ECEAE4]">
                {activeBuild.look.items.map((item, layerIdx) => (
                  <div key={item.id} className="flex items-center gap-3.5 py-3.5">
                    <span className="font-mono text-[10.5px] text-[#8E8E88] w-12 shrink-0">
                      L{layerIdx + 1}
                    </span>
                    <ProductThumbnail
                      imageUrl={item.imageUrl}
                      alt={item.name}
                      className="h-[58px] w-[54px] shrink-0"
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

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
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
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#141414] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#272724] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {added ? <Check className="h-4 w-4" /> : null}
                  <span>{added ? 'Kit added' : 'Add layered kit'}</span>
                </button>
              </div>
            </motion.div>

            {/* 5-Step Deck Tabs */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {DECK_BUILDS.map((b, idx) => (
                <button
                  key={b.code}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    idx === activeIdx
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

        <div className="flex justify-between text-[11px] font-mono text-[#666A62]">
          <span>SCROLL TO PEEL LAYERING CARDS</span>
          <span>5 CURATED KITS</span>
        </div>
      </div>
    </section>
  );
};
