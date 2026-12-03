import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

interface Section04MaterialLabProps {
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
}

const MATERIALS = [
  {
    id: 'mat-01',
    code: 'M01',
    name: '520 GSM Brushed Fleece',
    origin: 'Portugal · Ring-Spun Organic Cotton',
    summary:
      'Dense double-faced loopback jersey brushed twice internally for structure without stiffness.',
    zoom: 1.08,
    panX: '-4%',
    panY: '8%',
    breathability: 78,
    abrasion: 92,
    thermal: 88,
    lookRef: EDITORIAL_LOOKS[4],
    productRef: EDITORIAL_LOOKS[4].items[0],
  },
  {
    id: 'mat-02',
    code: 'M02',
    name: '5-Gauge Merino Rib',
    origin: 'Biella, Italy · Extra-Fine Virgin Wool',
    summary:
      'High-twist merino yarn knitted in deep vertical channels that recover shape after every wear.',
    zoom: 1.24,
    panX: '0%',
    panY: '0%',
    breathability: 84,
    abrasion: 80,
    thermal: 95,
    lookRef: EDITORIAL_LOOKS[2],
    productRef: EDITORIAL_LOOKS[2].items[0],
  },
  {
    id: 'mat-03',
    code: 'M03',
    name: 'Japanese DWR Ripstop',
    origin: 'Fukui, Japan · Micro-Grid Nylon',
    summary:
      'Cross-hatched ripstop weave blocks wind and light rain while weighing under 140 grams per square meter.',
    zoom: 1.38,
    panX: '8%',
    panY: '-6%',
    breathability: 90,
    abrasion: 96,
    thermal: 64,
    lookRef: EDITORIAL_LOOKS[3],
    productRef: EDITORIAL_LOOKS[3].items[0],
  },
  {
    id: 'mat-04',
    code: 'M04',
    name: 'Seamless 4-Way Elastane',
    origin: 'Performance Lab · Mapped Nylon Knit',
    summary:
      'Zero-chafe tubular construction with zoned ventilation panels across spine and chest.',
    zoom: 1.28,
    panX: '-6%',
    panY: '-4%',
    breathability: 97,
    abrasion: 86,
    thermal: 55,
    lookRef: EDITORIAL_LOOKS[5],
    productRef: EDITORIAL_LOOKS[5].items[0],
  },
  {
    id: 'mat-05',
    code: 'M05',
    name: '14oz Washed Duck Canvas',
    origin: 'Okayama, Japan · Enzyme-Washed Twill',
    summary:
      'Heavy workwear twill stone-tumbled for an immediate broken-in handfeel and sharp creases.',
    zoom: 1.18,
    panX: '5%',
    panY: '5%',
    breathability: 72,
    abrasion: 98,
    thermal: 82,
    lookRef: EDITORIAL_LOOKS[6],
    productRef: EDITORIAL_LOOKS[6].items[0],
  },
];

export const Section04MaterialLab: React.FC<Section04MaterialLabProps> = ({
  onAddSingleItem,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(MATERIALS.length - 1, Math.floor(v * MATERIALS.length * 0.99));
    if (next !== activeIdx && next >= 0) {
      setActiveIdx(next);
    }
  });

  const lensRotate = useTransform(scrollYProgress, [0, 1], [-8, 12]);
  const current = MATERIALS[activeIdx];

  const jumpTo = (idx: number) => {
    setActiveIdx(idx);
    const el = outerRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const span = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + (idx / (MATERIALS.length - 1)) * span, behavior: 'smooth' });
  };

  return (
    <section
      id="section-04"
      ref={outerRef}
      className="relative min-h-[320vh] bg-[#FAF9F7] px-5 sm:px-8 lg:px-14"
    >
      <div className="sticky top-0 mx-auto flex min-h-screen max-w-6xl flex-col justify-between py-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E4DF] pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.12em] text-[#7A7A75]">04</span>
            <span className="h-3 w-px bg-[#141414]/20" aria-hidden="true" />
            <h2 className="text-[14px] font-medium text-[#141414]">Material Architecture</h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {MATERIALS.map((mat, idx) => (
              <button
                key={mat.id}
                type="button"
                onClick={() => jumpTo(idx)}
                className={`rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? 'bg-[#141414] text-white'
                    : 'bg-[#EFEEEA] text-[#5C5C58] hover:text-[#141414]'
                }`}
              >
                {mat.code}
              </button>
            ))}
          </div>
        </div>

        {/* Center Microscope Lens & Live Performance Gauges */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12">
          {/* Macro Textile Zoom Lens */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="relative flex h-[320px] w-[320px] items-center justify-center overflow-hidden rounded-full border border-[#DCDAD2] bg-[#EAE8E1] shadow-inner sm:h-[400px] sm:w-[400px]">
              <motion.img
                src="/src/assets/images/editorial_fabric_macro_1796319891441.jpg"
                alt={current.name}
                referrerPolicy="no-referrer"
                animate={{
                  scale: current.zoom,
                  x: current.panX,
                  y: current.panY,
                }}
                style={{ rotate: lensRotate }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover"
              />
              {/* Precision Crosshair Reticle */}
              <div className="pointer-events-none absolute inset-6 rounded-full border border-white/45" />
              <div className="pointer-events-none absolute bottom-6 rounded-full bg-[#141414]/80 px-3.5 py-1 font-mono text-[10.5px] tracking-[0.08em] text-white backdrop-blur-sm">
                {current.code} · {Math.round(current.zoom * 100)}% MACRO
              </div>
            </div>
          </div>

          {/* Right Spec Sheet & Performance Bars */}
          <div className="lg:col-span-6">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#7A7A75]">
                {current.origin}
              </p>
              <h3 className="mt-1.5 text-[clamp(1.7rem,2.8vw,2.45rem)] font-medium tracking-[-0.03em] text-[#141414]">
                {current.name}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#5C5C58] max-w-lg">
                {current.summary}
              </p>

              {/* 3 Animated Performance Meters */}
              <div className="mt-6 space-y-3.5 max-w-md">
                {[
                  { label: 'Breathability', val: current.breathability },
                  { label: 'Abrasion Grade', val: current.abrasion },
                  { label: 'Thermal Retention', val: current.thermal },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between text-[12px] text-[#4C4C48]">
                      <span>{metric.label}</span>
                      <span className="font-mono tabular-nums text-[#141414]">
                        {metric.val} / 100
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E6E4DF]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${metric.val}%` }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-[#141414]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Paired Product Quick Add */}
              <div className="mt-7 flex items-center gap-4 rounded-xl border border-[#E4E2DC] bg-white p-3.5 max-w-md">
                <ProductThumbnail
                  imageUrl={current.productRef.imageUrl}
                  alt={current.productRef.name}
                  className="h-[68px] w-[62px] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-medium tracking-[0.08em] uppercase text-[#8A8A84]">
                    Featured in {current.productRef.brand}
                  </p>
                  <p className="text-[13.5px] font-medium text-[#141414] truncate">
                    {current.productRef.name}
                  </p>
                  <p className="text-[12.5px] text-[#5C5C58] tabular-nums">
                    ${current.productRef.price.toFixed(2)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddSingleItem(
                      current.lookRef,
                      current.productRef,
                      current.productRef.defaultSize
                    );
                    setAddedId(current.productRef.id);
                    window.setTimeout(() => setAddedId(null), 1100);
                  }}
                  aria-label={`Add ${current.productRef.name} to bag`}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    addedId === current.productRef.id
                      ? 'border-[#141414] bg-[#141414] text-white'
                      : 'border-[#DFDDD7] bg-[#FAF9F7] text-[#141414] hover:border-[#141414] hover:bg-[#141414] hover:text-white'
                  }`}
                >
                  {addedId === current.productRef.id ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#8A8A84]">
          <span>SCROLL TO INSPECT 5 MILL TEXTILES</span>
          <span>0{activeIdx + 1} / 05</span>
        </div>
      </div>
    </section>
  );
};
