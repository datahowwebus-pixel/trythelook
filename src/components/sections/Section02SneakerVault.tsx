import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';

export const SECTION_02_STEPS = 6;

interface Section02SneakerVaultProps {
  activeStep: number;
  onSelectStep: (step: number) => void;
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
}

interface FootwearDrop {
  id: string;
  brand: string;
  model: string;
  tag: string;
  price: number;
  heelDrop: string;
  compound: string;
  upper: string;
  image: string;
  isDarkStudio: boolean;
  glow: string;
  lookRef: EditorialLook;
  productRef: LookProduct;
}

const FOOTWEAR_DROPS: FootwearDrop[] = [
  {
    id: 'fw-01',
    brand: 'NEW BALANCE',
    model: '990v6 Grey Suede',
    tag: 'Made in USA',
    price: 215,
    heelDrop: '8 mm',
    compound: 'FuelCell Nitrogen Foam',
    upper: 'Pigskin Suede & Open Mesh',
    image: '/src/assets/images/editorial_sneaker_pedestal_1796319891400.jpg',
    isDarkStudio: true,
    glow: 'rgba(215, 212, 200, 0.16)',
    lookRef: EDITORIAL_LOOKS[0],
    productRef: EDITORIAL_LOOKS[0].items[2],
  },
  {
    id: 'fw-02',
    brand: 'NIKE TRAINING',
    model: 'Metcon 9 Carbon Slate',
    tag: 'Strength & HIIT',
    price: 150,
    heelDrop: '4 mm',
    compound: 'Dual-Density HyperLift',
    upper: 'Ballistic Mesh & Carbon Clip',
    image: '/src/assets/images/editorial_trainer_dark_1796319891795.jpg',
    isDarkStudio: true,
    glow: 'rgba(130, 165, 210, 0.16)',
    lookRef: EDITORIAL_LOOKS[5],
    productRef: EDITORIAL_LOOKS[5].items[2],
  },
  {
    id: 'fw-03',
    brand: 'ASICS',
    model: 'Gel-Kayano 14 Nimbus',
    tag: 'Endurance Road',
    price: 165,
    heelDrop: '10 mm',
    compound: 'Rearfoot GEL & Trusstic',
    upper: 'Breathable Engineered Mesh',
    image: '/src/assets/images/products/prod_running_shoe.jpg',
    isDarkStudio: false,
    glow: 'rgba(180, 195, 205, 0.18)',
    lookRef: EDITORIAL_LOOKS[3],
    productRef: EDITORIAL_LOOKS[3].items[2],
  },
  {
    id: 'fw-04',
    brand: 'COMMON PROJECTS',
    model: 'Retro Low White & Suede',
    tag: 'Italian Leather',
    price: 235,
    heelDrop: '6 mm',
    compound: 'Vulcanized Margom Cupsole',
    upper: 'Full-Grain Nappa Calfskin',
    image: '/src/assets/images/products/prod_white_court_sneaker.jpg',
    isDarkStudio: false,
    glow: 'rgba(240, 236, 224, 0.2)',
    lookRef: EDITORIAL_LOOKS[2],
    productRef: EDITORIAL_LOOKS[2].items[2],
  },
  {
    id: 'fw-05',
    brand: 'NIKE',
    model: 'Air Heritage Low Grey',
    tag: 'Court Archive',
    price: 198,
    heelDrop: '7 mm',
    compound: 'Encapsulated Air-Sole Unit',
    upper: 'Brushed Nubuck & Leather',
    image: '/src/assets/images/products/prod_retro_grey_sneaker.jpg',
    isDarkStudio: false,
    glow: 'rgba(195, 195, 190, 0.18)',
    lookRef: EDITORIAL_LOOKS[4],
    productRef: EDITORIAL_LOOKS[4].items[1],
  },
  {
    id: 'fw-06',
    brand: 'HOKA',
    model: 'Clifton 9 Carbon White',
    tag: 'Marathon Cushion',
    price: 145,
    heelDrop: '5 mm',
    compound: 'Compression-Molded EVA',
    upper: 'Creel Jacquard Engineered Knit',
    image: '/src/assets/images/products/prod_white_court_sneaker.jpg',
    isDarkStudio: false,
    glow: 'rgba(170, 210, 195, 0.18)',
    lookRef: EDITORIAL_LOOKS[7],
    productRef: EDITORIAL_LOOKS[7].items[2],
  },
];

export const Section02SneakerVault: React.FC<Section02SneakerVaultProps> = ({
  activeStep,
  onSelectStep,
  onAddSingleItem,
}) => {
  const [selectedSize, setSelectedSize] = useState('US 10');
  const [added, setAdded] = useState(false);

  const total = FOOTWEAR_DROPS.length;
  const safeStep = Math.max(0, Math.min(total - 1, activeStep));
  const activeShoe = FOOTWEAR_DROPS[safeStep];

  const getDelta = (idx: number) => {
    let d = ((idx - safeStep) % total + total) % total;
    if (d > total / 2) d -= total;
    return d;
  };

  return (
    <section
      id="section-02"
      className="relative flex min-h-full w-full flex-col justify-between gap-5 overflow-x-hidden bg-[#111110] px-5 py-6 text-[#F5F4F0] sm:px-8 lg:h-full lg:gap-0 lg:overflow-hidden lg:px-14 lg:py-9"
    >
      {/* Dynamic spotlight color per scroll step */}
      <motion.div
        animate={{
          background: `radial-gradient(ellipse 62% 55% at 50% 35%, ${activeShoe.glow} 0%, rgba(17,17,16,0) 75%)`,
        }}
        transition={{ duration: 0.5 }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-3 text-[#9B9A94]">
              <span className="font-mono text-[11px] tracking-[0.12em]">02</span>
              <span className="h-3 w-px bg-white/20" aria-hidden="true" />
              <span className="text-[12px] tracking-[0.06em] uppercase">Footwear Archive</span>
            </div>
            <h2 className="mt-1.5 text-[clamp(1.75rem,3vw,2.65rem)] font-medium tracking-[-0.035em] text-white">
              The Sneaker Vault
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectStep((safeStep - 1 + total) % total)}
              aria-label="Previous sneaker"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-[#111110] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-[12px] text-white/60 tabular-nums px-2">
              <strong className="text-white">0{safeStep + 1}</strong> / 0{total}
            </span>
            <button
              type="button"
              onClick={() => onSelectStep((safeStep + 1) % total)}
              aria-label="Next sneaker"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-[#111110] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3D Curved Perspective Arc */}
        <div className="relative my-auto flex h-[260px] items-center justify-center sm:h-[320px]">
          {FOOTWEAR_DROPS.map((shoe, idx) => {
            const d = getDelta(idx);
            const absD = Math.abs(d);
            const isFocused = d === 0;
            const visible = absD <= 2;

            return (
              <motion.button
                key={shoe.id}
                type="button"
                onClick={() => onSelectStep(idx)}
                animate={{
                  x: d * 245,
                  y: absD * 34,
                  scale: isFocused ? 1.14 : Math.max(0.62, 0.88 - absD * 0.14),
                  rotate: d * 11,
                  opacity: !visible ? 0 : isFocused ? 1 : Math.max(0.28, 0.72 - absD * 0.22),
                  filter: isFocused ? 'blur(0px)' : `blur(${Math.min(3, absD * 1.4)}px)`,
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  zIndex: 30 - absD * 5,
                  pointerEvents: visible ? 'auto' : 'none',
                }}
                className="absolute flex w-[250px] flex-col items-center outline-none cursor-pointer sm:w-[320px]"
              >
                <div
                  className={`relative flex h-[190px] w-full items-center justify-center overflow-hidden rounded-2xl border transition-colors sm:h-[225px] ${
                    isFocused
                      ? 'border-white/30 bg-[#1B1B19] shadow-[0_30px_80px_rgba(0,0,0,0.7)]'
                      : 'border-white/10 bg-[#171715]'
                  }`}
                >
                  <img
                    src={shoe.image}
                    alt={shoe.model}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full transition-transform duration-500 ${
                      shoe.isDarkStudio ? 'object-cover' : 'object-contain bg-[#EFEEEA] p-5'
                    } ${isFocused ? 'scale-105' : 'scale-95'}`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Spec Strip & 6 Step Pills */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeShoe.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-center gap-5 rounded-2xl border border-white/10 bg-[#181816] p-5 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#9B9A94]">
                  {activeShoe.brand} · {activeShoe.tag}
                </p>
                <h3 className="mt-1 text-[20px] font-medium tracking-[-0.02em] text-white">
                  {activeShoe.model}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['US 8', 'US 9', 'US 10', 'US 11', 'US 12'].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'border-white bg-white text-[#111110]'
                          : 'border-white/15 text-white/70 hover:border-white/45 hover:text-white'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-3 lg:col-span-4 lg:border-y-0 lg:border-x lg:px-6 lg:py-0">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.08em] text-[#8E8E88]">
                    Heel Drop
                  </p>
                  <p className="mt-1 font-mono text-[13.5px] text-white tabular-nums">
                    {activeShoe.heelDrop}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.08em] text-[#8E8E88]">
                    Midsole
                  </p>
                  <p className="mt-1 text-[12px] text-white/90 leading-snug">
                    {activeShoe.compound}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.08em] text-[#8E8E88]">
                    Upper
                  </p>
                  <p className="mt-1 text-[12px] text-white/90 leading-snug">{activeShoe.upper}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
                <span className="font-mono text-[19px] font-medium text-white tabular-nums">
                  ${activeShoe.price.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onAddSingleItem(activeShoe.lookRef, activeShoe.productRef, selectedSize);
                    setAdded(true);
                    window.setTimeout(() => setAdded(false), 1100);
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-[13px] font-medium text-[#111110] transition-colors hover:bg-[#E4E2DC] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  <span>{added ? 'Added' : 'Add to bag'}</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
            {FOOTWEAR_DROPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`rounded-md px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  idx === safeStep
                    ? 'bg-white text-[#111110]'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                0{idx + 1}. {s.model.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
