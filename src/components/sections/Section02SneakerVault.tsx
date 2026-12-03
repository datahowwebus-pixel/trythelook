import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';

interface Section02SneakerVaultProps {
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
    lookRef: EDITORIAL_LOOKS[7],
    productRef: EDITORIAL_LOOKS[7].items[2],
  },
];

export const Section02SneakerVault: React.FC<Section02SneakerVaultProps> = ({
  onAddSingleItem,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [continuousPos, setContinuousPos] = useState(0);
  const [selectedSize, setSelectedSize] = useState('US 10');
  const [added, setAdded] = useState(false);

  const total = FOOTWEAR_DROPS.length;
  const activeShoe = FOOTWEAR_DROPS[activeIdx];

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  const mappedPos = useTransform(smoothScroll, [0, 1], [0, total - 1]);

  useMotionValueEvent(mappedPos, 'change', (pos) => {
    setContinuousPos(pos);
    const nearest = Math.max(0, Math.min(total - 1, Math.round(pos)));
    if (nearest !== activeIdx) {
      setActiveIdx(nearest);
    }
  });

  const jumpTo = (idx: number) => {
    const wrapped = ((idx % total) + total) % total;
    const el = outerRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const span = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + (wrapped / (total - 1)) * span, behavior: 'smooth' });
  };

  const getDelta = (idx: number) => {
    let d = ((idx - continuousPos) % total + total) % total;
    if (d > total / 2) d -= total;
    return d;
  };

  return (
    <section
      id="section-02"
      ref={outerRef}
      className="relative min-h-[340vh] bg-[#111110] text-[#F5F4F0]"
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-between overflow-hidden px-5 py-8 sm:px-8 lg:px-14 lg:py-10">
        {/* Subtle overhead radial studio spotlight */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 50% 25%, rgba(255,255,255,0.09) 0%, rgba(17,17,16,0) 75%)',
          }}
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
                onClick={() => jumpTo(activeIdx - 1)}
                aria-label="Previous sneaker"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-[#111110] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-[12px] text-white/60 tabular-nums px-2">
                <strong className="text-white">0{activeIdx + 1}</strong> / 0{total}
              </span>
              <button
                type="button"
                onClick={() => jumpTo(activeIdx + 1)}
                aria-label="Next sneaker"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-[#111110] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Continuous 3D Curved Perspective Arc Stage */}
          <div className="relative my-auto flex h-[280px] items-center justify-center sm:h-[340px]">
            {FOOTWEAR_DROPS.map((shoe, idx) => {
              const d = getDelta(idx);
              const absD = Math.abs(d);
              const isFocused = absD < 0.25;
              const visible = absD <= 2.35;
              const scale = Math.max(0.6, 1.12 - absD * 0.22);
              const opacity = !visible ? 0 : Math.max(0.24, 1 - absD * 0.34);
              const blurPx = absD < 0.15 ? 0 : Math.min(3.2, (absD - 0.15) * 1.4);

              return (
                <button
                  key={shoe.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  style={{
                    transform: `translate3d(${d * 245}px, ${absD * 32}px, 0) scale(${scale}) rotate(${d * 10}deg)`,
                    opacity,
                    filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
                    zIndex: Math.round(30 - absD * 5),
                    pointerEvents: visible ? 'auto' : 'none',
                    willChange: 'transform, opacity, filter',
                  }}
                  className="absolute flex w-[260px] flex-col items-center outline-none cursor-pointer sm:w-[330px]"
                >
                  <div
                    className={`relative flex h-[200px] w-full items-center justify-center overflow-hidden rounded-2xl border transition-colors sm:h-[235px] ${
                      isFocused
                        ? 'border-white/25 bg-[#1B1B19] shadow-[0_30px_80px_rgba(0,0,0,0.65)]'
                        : 'border-white/10 bg-[#171715]'
                    }`}
                  >
                    <img
                      src={shoe.image}
                      alt={shoe.model}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full transition-transform duration-300 ${
                        shoe.isDarkStudio
                          ? 'object-cover'
                          : 'object-contain bg-[#EFEEEA] p-5'
                      } ${isFocused ? 'scale-105' : 'scale-95'}`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom 6-Step Selector + Live Technical Specs */}
          <div>
            <motion.div
              key={activeShoe.id}
              initial={{ opacity: 0.5, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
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
                  <p className="text-[10.5px] uppercase tracking-[0.08em] text-[#8E8E88]">Upper</p>
                  <p className="mt-1 text-[12px] text-white/90 leading-snug">
                    {activeShoe.upper}
                  </p>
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

            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
              {FOOTWEAR_DROPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`rounded-md px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    idx === activeIdx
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
      </div>
    </section>
  );
};
