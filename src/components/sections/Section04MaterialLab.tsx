import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

export const SECTION_04_STEPS = 5;

interface Section04MaterialLabProps {
  activeStep: number;
  onSelectStep: (step: number) => void;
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
    lensImage: '/src/assets/images/editorial_fabric_macro_1796319891441.jpg',
    zoom: 1.12,
    rotate: 0,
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
    lensImage: '/src/assets/images/products/prod_rust_knit.jpg',
    zoom: 1.45,
    rotate: 12,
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
    lensImage: '/src/assets/images/products/prod_navy_track_jacket.jpg',
    zoom: 1.5,
    rotate: -10,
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
    lensImage: '/src/assets/images/products/prod_charcoal_compression_tee.jpg',
    zoom: 1.42,
    rotate: 8,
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
    lensImage: '/src/assets/images/products/prod_olive_overshirt.jpg',
    zoom: 1.48,
    rotate: -8,
    breathability: 72,
    abrasion: 98,
    thermal: 82,
    lookRef: EDITORIAL_LOOKS[6],
    productRef: EDITORIAL_LOOKS[6].items[0],
  },
];

export const Section04MaterialLab: React.FC<Section04MaterialLabProps> = ({
  activeStep,
  onSelectStep,
  onAddSingleItem,
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);
  const safeStep = Math.max(0, Math.min(MATERIALS.length - 1, activeStep));
  const current = MATERIALS[safeStep];

  return (
    <section
      id="section-04"
      className="flex min-h-full w-full flex-col justify-between gap-5 overflow-x-hidden bg-[#FAF9F7] px-5 py-6 sm:px-8 lg:h-full lg:gap-0 lg:overflow-hidden lg:px-14 lg:py-9"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-[#E6E4DF] pb-4">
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
              onClick={() => onSelectStep(idx)}
              className={`rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                idx === safeStep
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
      <div className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12">
        <div className="flex items-center justify-center lg:col-span-6">
          <div className="relative flex h-[290px] w-[290px] items-center justify-center overflow-hidden rounded-full border border-[#DCDAD2] bg-[#EAE8E1] shadow-inner sm:h-[380px] sm:w-[380px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.lensImage}
                alt={current.name}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.0, rotate: current.rotate - 16 }}
                animate={{ opacity: 1, scale: current.zoom, rotate: current.rotate }}
                exit={{ opacity: 0, scale: 1.65, rotate: current.rotate + 16 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            <motion.div
              animate={{ rotate: safeStep * 45 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-5 rounded-full border border-dashed border-white/60"
            />
            <div className="pointer-events-none absolute bottom-6 rounded-full bg-[#141414]/85 px-3.5 py-1 font-mono text-[10.5px] tracking-[0.08em] text-white backdrop-blur-sm">
              {current.code} · {Math.round(current.zoom * 100)}% MACRO
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#7A7A75]">
                {current.origin}
              </p>
              <h3 className="mt-1.5 text-[clamp(1.65rem,2.8vw,2.4rem)] font-medium tracking-[-0.03em] text-[#141414]">
                {current.name}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5C5C58] max-w-lg">
                {current.summary}
              </p>

              <div className="mt-5 space-y-3 max-w-md">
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
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E6E4DF]">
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

              <div className="mt-6 flex items-center gap-4 rounded-xl border border-[#E4E2DC] bg-white p-3.5 max-w-md">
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
          </AnimatePresence>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl justify-between text-[11px] font-mono text-[#8A8A84]">
        <span>
          {safeStep < MATERIALS.length - 1
            ? `SCROLL TO INSPECT ${MATERIALS[safeStep + 1].code}`
            : 'SCROLL ONCE MORE FOR SECTION 05'}
        </span>
        <span>0{safeStep + 1} / 05</span>
      </div>
    </section>
  );
};
