import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

interface Section01SilhouetteStoryProps {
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
    bgTint: '#F2F1EC',
  },
  {
    step: '02',
    kicker: 'Core Fleece',
    title: '520 GSM Brushed Terry',
    copy: 'Double-lined structured hood and articulated raglan seams engineered for heavy drape without collar collapse.',
    gsm: 520,
    gsmLabel: '520 GSM Combed Fleece',
    lookIndex: 1,
    bgTint: '#ECEAE3',
  },
  {
    step: '03',
    kicker: 'Merino Knitwear',
    title: '5-Gauge Fisherman Rib',
    copy: 'Lofty extra-fine Australian merino spun in a dense vertical rib that holds architectural volume over pleated wool.',
    gsm: 480,
    gsmLabel: '480 GSM Merino Rib',
    lookIndex: 2,
    bgTint: '#EFEAE4',
  },
  {
    step: '04',
    kicker: 'All-Weather Track',
    title: 'Japanese DWR Ripstop',
    copy: 'Featherweight micro-grid nylon treated for rain resistance while keeping underarm laser perforations breathable.',
    gsm: 135,
    gsmLabel: '135 GSM Micro-Ripstop',
    lookIndex: 3,
    bgTint: '#E9ECEF',
  },
  {
    step: '05',
    kicker: 'Strength Compression',
    title: 'Mapped Seamless Elastane',
    copy: 'Four-way recovery knit mapped around high-output zones to stabilize posture through heavy compound lifts.',
    gsm: 230,
    gsmLabel: '230 GSM 4-Way Stretch',
    lookIndex: 5,
    bgTint: '#EAECE9',
  },
];

export const Section01SilhouetteStory: React.FC<Section01SilhouetteStoryProps> = ({
  onAddSingleItem,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(CHAPTERS.length - 1, Math.floor(latest * CHAPTERS.length * 0.99));
    if (idx !== activeChapter && idx >= 0) {
      setActiveChapter(idx);
    }
  });

  const portraitScale = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [1, 1.05, 1.02, 1.07, 1.03]
  );
  const portraitRotate = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [-1.5, 1.2, -1.0, 1.4, 0]
  );
  const progressBarScaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const jumpToChapter = (index: number) => {
    setActiveChapter(index);
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = docTop + (index / (CHAPTERS.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const chapter = CHAPTERS[activeChapter];
  const look = EDITORIAL_LOOKS[chapter.lookIndex] ?? EDITORIAL_LOOKS[0];
  const heroProduct = look.items[0];

  return (
    <section
      id="section-01"
      ref={containerRef}
      className="relative min-h-[340vh] border-t border-[#E2E0D9] bg-[#F3F2EE]"
    >
      {/* Sticky Viewport Canvas */}
      <div className="sticky top-0 flex min-h-screen w-full flex-col justify-between overflow-hidden px-5 py-8 sm:px-8 lg:px-14 lg:py-10">
        {/* Top Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E0D9] pb-4">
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
                onClick={() => jumpToChapter(idx)}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  idx === activeChapter
                    ? 'bg-[#141414] text-white'
                    : 'text-[#7A7A75] hover:bg-black/5 hover:text-[#141414]'
                }`}
              >
                {ch.step} · {ch.kicker.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-Column Sticky Choreography */}
        <div className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Morphing Studio Portrait */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <motion.div
              style={{
                scale: portraitScale,
                rotate: portraitRotate,
                backgroundColor: chapter.bgTint,
              }}
              className="relative flex h-[380px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-2xl border border-[#DFDDD6] transition-colors duration-500 sm:h-[470px]"
            >
              {CHAPTERS.map((ch, idx) => {
                const chLook = EDITORIAL_LOOKS[ch.lookIndex];
                const isActive = idx === activeChapter;
                return (
                  <motion.img
                    key={ch.step}
                    src={chLook.modelImage}
                    alt={ch.title}
                    referrerPolicy="no-referrer"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.08,
                      y: isActive ? 0 : 18,
                      filter: isActive ? 'blur(0px)' : 'blur(6px)',
                    }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="model-blend-mask absolute inset-0 m-auto h-[92%] w-auto object-contain mix-blend-multiply"
                  />
                );
              })}

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#6E6E69]">
                <span>{look.collection}</span>
                <span>{chapter.step} / 05</span>
              </div>
            </motion.div>
          </div>

          {/* Right Animated Chapter Detail + Direct Quick-Buy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.div
              key={chapter.step}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#7A7A75]">
                Chapter {chapter.step} · {chapter.kicker}
              </p>
              <h3 className="mt-2 text-[clamp(1.75rem,3vw,2.6rem)] font-medium tracking-[-0.03em] text-[#141414] leading-[1.1] text-balance">
                {chapter.title}
              </h3>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#5C5C58]">
                {chapter.copy}
              </p>

              {/* Animated Fabric Weight Gauge */}
              <div className="mt-6 max-w-md">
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
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-[#141414]"
                  />
                </div>
              </div>

              {/* Paired Key Piece Card */}
              <div className="mt-7 flex items-center gap-4 rounded-xl border border-[#DFDDD6] bg-[#FAF9F7] p-3.5 max-w-md">
                <ProductThumbnail
                  imageUrl={heroProduct.imageUrl}
                  alt={heroProduct.name}
                  className="h-[72px] w-[66px] shrink-0"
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
          </div>
        </div>

        {/* Bottom Scroll Progress Track */}
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] uppercase text-[#7A7A75]">
            <ArrowDown className="h-3 w-3" />
            Keep scrolling for 5 silhouette shifts
          </span>
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#DEDCD5]">
            <motion.div
              style={{ scaleX: progressBarScaleX, transformOrigin: 'left' }}
              className="h-full w-full bg-[#141414]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
