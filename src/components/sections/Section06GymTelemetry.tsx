import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Activity, Check, Plus } from 'lucide-react';
import { EDITORIAL_LOOKS, EditorialLook, LookProduct } from '../../data/looks';
import { ProductThumbnail } from '../ProductThumbnail';

interface Section06GymTelemetryProps {
  onAddSingleItem: (look: EditorialLook, product: LookProduct, size: string) => void;
}

const TRAINING_ZONES = [
  {
    zone: 'Z1',
    title: 'Mobility Warm-Up',
    intensity: 34,
    bpm: '112 BPM',
    focus: 'Articulated Range & Breathability',
    image: '/src/assets/images/products/look_gym_clean.jpg',
    imageScale: 1.0,
    lookRef: EDITORIAL_LOOKS[5],
    productRef: EDITORIAL_LOOKS[5].items[1],
  },
  {
    zone: 'Z2',
    title: 'Hypertrophy Strength',
    intensity: 62,
    bpm: '138 BPM',
    focus: 'Mapped Seamless Posture Compression',
    image: '/src/assets/images/editorial_gym_motion_1796319891345.jpg',
    imageScale: 1.04,
    lookRef: EDITORIAL_LOOKS[5],
    productRef: EDITORIAL_LOOKS[5].items[0],
  },
  {
    zone: 'Z3',
    title: 'Threshold Tempo Run',
    intensity: 84,
    bpm: '164 BPM',
    focus: 'Sweat-Wicking Rulu Ventilation',
    image: EDITORIAL_LOOKS[7].modelImage,
    imageScale: 1.08,
    lookRef: EDITORIAL_LOOKS[7],
    productRef: EDITORIAL_LOOKS[7].items[0],
  },
  {
    zone: 'Z4',
    title: 'Sprint & Power Output',
    intensity: 95,
    bpm: '182 BPM',
    focus: 'HyperLift Ground Stability',
    image: '/src/assets/images/editorial_gym_motion_1796319891345.jpg',
    imageScale: 1.12,
    lookRef: EDITORIAL_LOOKS[5],
    productRef: EDITORIAL_LOOKS[5].items[2],
  },
  {
    zone: 'Z5',
    title: 'All-Weather Track Cool-Down',
    intensity: 48,
    bpm: '124 BPM',
    focus: 'DWR Ripstop Wind Protection',
    image: '/src/assets/images/products/look_sport_clean.jpg',
    imageScale: 1.02,
    lookRef: EDITORIAL_LOOKS[3],
    productRef: EDITORIAL_LOOKS[3].items[0],
  },
];

export const Section06GymTelemetry: React.FC<Section06GymTelemetryProps> = ({
  onAddSingleItem,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(TRAINING_ZONES.length - 1, Math.floor(v * TRAINING_ZONES.length * 0.99));
    if (idx !== activeZoneIdx && idx >= 0) {
      setActiveZoneIdx(idx);
    }
  });

  const jumpToZone = (idx: number) => {
    setActiveZoneIdx(idx);
    const el = outerRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const span = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + (idx / (TRAINING_ZONES.length - 1)) * span, behavior: 'smooth' });
  };

  const current = TRAINING_ZONES[activeZoneIdx];
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - current.intensity / 100);

  return (
    <section
      id="section-06"
      ref={outerRef}
      className="relative min-h-[300vh] bg-[#181A1B] px-5 text-[#F2F3F4] sm:px-8 lg:px-14"
    >
      <div className="sticky top-0 mx-auto flex min-h-screen max-w-6xl flex-col justify-between py-10">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.12em] text-[#94989E]">06</span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <h2 className="text-[14px] font-medium text-white">Kinetic Training Systems</h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {TRAINING_ZONES.map((z, idx) => (
              <button
                key={z.zone}
                type="button"
                onClick={() => jumpToZone(idx)}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  idx === activeZoneIdx
                    ? 'bg-white text-[#181A1B]'
                    : 'bg-white/5 text-white/65 hover:bg-white/15 hover:text-white'
                }`}
              >
                {z.zone}
              </button>
            ))}
          </div>
        </div>

        {/* Main Athletic Split Stage */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12">
          {/* Left Motion Athlete Portrait */}
          <div className="relative flex h-[360px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#121415] sm:h-[460px] lg:col-span-6">
            <motion.img
              key={`${current.zone}-${current.image}`}
              src={current.image}
              alt={current.title}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0.25, scale: 1.12, filter: 'blur(6px)' }}
              animate={{
                opacity: 1,
                scale: current.imageScale,
                filter: 'blur(0px)',
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={`h-full w-full ${
                current.image.includes('editorial_gym_motion')
                  ? 'object-cover object-center'
                  : 'object-contain bg-[#EFEEEA] p-4'
              }`}
            />

            <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-black/65 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
              <Activity className="h-3.5 w-3.5 text-[#A7F3D0]" />
              <span>{current.bpm}</span>
            </div>
          </div>

          {/* Right Animated Telemetry Gauge + Paired Training Gear */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-6">
              {/* SVG Circular Output Ring */}
              <div className="relative flex h-[136px] w-[136px] shrink-0 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 136 136">
                  <circle
                    cx="68"
                    cy="68"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="68"
                    cy="68"
                    r={radius}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset: strokeOffset }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="font-mono text-[24px] font-semibold text-white tabular-nums">
                    {current.intensity}%
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.08em] text-[#94989E]">Output</p>
                </div>
              </div>

              <motion.div
                key={current.zone}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#94989E]">
                  {current.zone} · Gym & Performance
                </p>
                <h3 className="mt-1 text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium tracking-[-0.03em] text-white">
                  {current.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#B4B8BE]">{current.focus}</p>
              </motion.div>
            </div>

            {/* 5 Zone Step Selector Bars */}
            <div className="mt-7 grid grid-cols-5 gap-2">
              {TRAINING_ZONES.map((z, idx) => (
                <button
                  key={z.zone}
                  type="button"
                  onClick={() => jumpToZone(idx)}
                  className={`rounded-lg border p-2.5 text-left transition-all cursor-pointer ${
                    idx === activeZoneIdx
                      ? 'border-white bg-white/10'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                  }`}
                >
                  <span className="font-mono text-[10.5px] text-white/60">{z.zone}</span>
                  <p className="mt-0.5 text-[11px] font-medium text-white truncate">
                    {z.title.split(' ')[0]}
                  </p>
                </button>
              ))}
            </div>

            {/* Paired Athletic Gear Quick Buy */}
            <div className="mt-6 flex items-center gap-4 rounded-xl border border-white/12 bg-[#212426] p-4">
              <ProductThumbnail
                imageUrl={current.productRef.imageUrl}
                alt={current.productRef.name}
                className="h-[72px] w-[66px] shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] font-medium tracking-[0.08em] uppercase text-[#94989E]">
                  {current.productRef.brand}
                </p>
                <p className="text-[14px] font-medium text-white truncate">
                  {current.productRef.name}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#B4B8BE] tabular-nums">
                  ${current.productRef.price.toFixed(2)} · Size {current.productRef.defaultSize}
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
                    ? 'border-white bg-white text-[#181A1B]'
                    : 'border-white/25 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#181A1B]'
                }`}
              >
                {addedId === current.productRef.id ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between text-[11px] font-mono text-[#7E8288]">
          <span>SCROLL THROUGH 5 TRAINING INTENSITY ZONES</span>
          <span>0{activeZoneIdx + 1} / 05</span>
        </div>
      </div>
    </section>
  );
};
