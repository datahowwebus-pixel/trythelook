import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, LayoutGrid, Pause, Play, ShoppingBag } from 'lucide-react';
import { EditorialLook, LookCategory } from '../data/looks';

interface LookCarouselStageProps {
  looks: EditorialLook[];
  categories: Array<'All' | LookCategory>;
  activeCategory: 'All' | LookCategory;
  onSelectCategory: (category: 'All' | LookCategory) => void;
  activeIndex: number;
  scrollDrivenOffset: number | null;
  onRequestSelectIndex: (index: number) => void;
  onHorizontalScrub: (deltaLooks: number) => void;
  onOpenLookDetail: (look: EditorialLook) => void;
  onOpenAllLooks: () => void;
  onOpenBag: () => void;
  bagCount: number;
}

function shortestCircularDelta(itemIndex: number, offset: number, total: number): number {
  let delta = ((itemIndex - offset) % total + total) % total;
  if (delta > total / 2) {
    delta -= total;
  }
  return delta;
}

function wrapIndex(index: number, total: number): number {
  return ((index % total) + total) % total;
}

export const LookCarouselStage: React.FC<LookCarouselStageProps> = ({
  looks,
  categories,
  activeCategory,
  onSelectCategory,
  activeIndex,
  scrollDrivenOffset,
  onRequestSelectIndex,
  onHorizontalScrub,
  onOpenLookDetail,
  onOpenAllLooks,
  onOpenBag,
  bagCount,
}) => {
  const total = looks.length;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const carouselAreaRef = useRef<HTMLDivElement | null>(null);

  // Local spring state for mobile or fine-grained velocity blur
  const offsetRef = useRef<number>(activeIndex);
  const targetRef = useRef<number>(activeIndex);
  const velocityRef = useRef<number>(0);
  const prevExternalOffsetRef = useRef<number>(activeIndex);

  const [renderState, setRenderState] = useState({
    offset: activeIndex,
    motionBlur: 0,
  });
  const [stageWidth, setStageWidth] = useState<number>(960);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Custom circular cursor ("VIEW" / "FOCUS" / "DRAG")
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [cursorMode, setCursorMode] = useState<'hidden' | 'view' | 'select' | 'drag'>('hidden');
  const [isFinePointer, setIsFinePointer] = useState<boolean>(false);

  // Drag tracking
  const dragStartXRef = useRef<number>(0);
  const lastPointerXRef = useRef<number>(0);
  const dragMovedRef = useRef<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const handleChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Measure stage width for responsive 3D spread
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateSize = () => setStageWidth(el.clientWidth);
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reset when category changes
  useEffect(() => {
    offsetRef.current = activeIndex;
    targetRef.current = activeIndex;
    velocityRef.current = 0;
    prevExternalOffsetRef.current = activeIndex;
    setRenderState({ offset: activeIndex, motionBlur: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory, total]);

  // Sync from scrollDrivenOffset (desktop vertical scroll) or activeIndex (mobile)
  useEffect(() => {
    if (scrollDrivenOffset !== null) {
      const speed = Math.abs(scrollDrivenOffset - prevExternalOffsetRef.current);
      prevExternalOffsetRef.current = scrollDrivenOffset;
      offsetRef.current = scrollDrivenOffset;
      targetRef.current = scrollDrivenOffset;
      setRenderState({
        offset: scrollDrivenOffset,
        motionBlur: Math.min(2.2, speed * 14),
      });
      return;
    }

    const delta = shortestCircularDelta(activeIndex, offsetRef.current, total);
    targetRef.current = offsetRef.current + delta;
  }, [scrollDrivenOffset, activeIndex, total]);

  // Mobile spring loop when scrollDrivenOffset is null
  useEffect(() => {
    if (scrollDrivenOffset !== null) return;
    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      const diff = targetRef.current - offsetRef.current;
      const stiffness = 135;
      const damping = 21;
      velocityRef.current += (diff * stiffness - velocityRef.current * damping) * dt;
      offsetRef.current += velocityRef.current * dt;

      if (Math.abs(diff) < 0.0008 && Math.abs(velocityRef.current) < 0.001) {
        offsetRef.current = targetRef.current;
        velocityRef.current = 0;
      }

      const motionBlur = Math.min(2.2, Math.abs(velocityRef.current) * 0.25);
      setRenderState((prev) => {
        if (
          Math.abs(prev.offset - offsetRef.current) < 0.0004 &&
          Math.abs(prev.motionBlur - motionBlur) < 0.02
        ) {
          return prev;
        }
        return { offset: offsetRef.current, motionBlur };
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scrollDrivenOffset]);

  // Horizontal trackpad swipe -> translate to scroll scrub
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const isHorizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontalIntent) {
        return; // Allow normal vertical page scroll (which drives scrollDrivenOffset!)
      }
      e.preventDefault();
      setIsPlaying(false);
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      onHorizontalScrub(delta * 0.0032);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [onHorizontalScrub]);

  const stepBy = useCallback(
    (dir: number) => {
      const next = wrapIndex(activeIndex + dir, total);
      onRequestSelectIndex(next);
    },
    [activeIndex, total, onRequestSelectIndex]
  );

  // Auto-play runway
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      stepBy(1);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [isPlaying, stepBy]);

  // Keyboard arrows
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setIsPlaying(false);
        stepBy(1);
      } else if (e.key === 'ArrowLeft') {
        setIsPlaying(false);
        stepBy(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepBy]);

  const stepSpacing = Math.min(250, Math.max(128, stageWidth * 0.225));

  // Pointer drag interaction
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    setIsPlaying(false);
    setIsDragging(true);
    setCursorMode('drag');
    dragStartXRef.current = e.clientX;
    lastPointerXRef.current = e.clientX;
    dragMovedRef.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (cursorRef.current && carouselAreaRef.current && isFinePointer) {
      const rect = carouselAreaRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cursorRef.current.style.transform = `translate3d(${x - 32}px, ${y - 32}px, 0)`;
    }

    if (!isDragging) return;
    const totalDx = e.clientX - dragStartXRef.current;
    if (Math.abs(totalDx) > 6) {
      dragMovedRef.current = true;
    }

    const dx = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;
    if (dx !== 0) {
      onHorizontalScrub(-dx / stepSpacing);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    setCursorMode('view');
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    }
  };

  const handleModelClick = (lookIndex: number) => {
    if (dragMovedRef.current) return;
    setIsPlaying(false);
    const delta = shortestCircularDelta(lookIndex, renderState.offset, total);
    if (Math.abs(delta) < 0.28) {
      onOpenLookDetail(looks[lookIndex]);
    } else {
      onRequestSelectIndex(lookIndex);
    }
  };

  const currentLook = looks[activeIndex] ?? looks[0];

  return (
    <section
      ref={stageRef}
      className="studio-cyclorama relative flex h-[62vh] min-h-[470px] w-full flex-col justify-between overflow-hidden select-none lg:h-screen"
    >
      {/* Top Stage Header */}
      <header className="relative z-30 flex flex-col gap-3 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-10 lg:pt-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-[clamp(1.65rem,2.5vw,2.25rem)] font-medium tracking-[-0.035em] text-[#141414] leading-[1.08]">
              Try the Look.
            </h1>
            <p className="mt-1 text-[12px] tracking-[-0.01em] text-[#7A7A75]">
              Scroll down or swipe to explore all {total} looks
            </p>
          </div>

          <div className="flex items-center gap-4 sm:gap-5 pt-1">
            <button
              type="button"
              onClick={onOpenAllLooks}
              className="group inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.04em] uppercase text-[#5C5C58] transition-colors hover:text-[#141414] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#7A7A75] transition-colors group-hover:text-[#141414]" />
              <span>All Looks</span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 rounded-full border border-[#141414]/15 bg-white/75 px-3.5 py-1.5 text-[12px] font-medium text-[#141414] backdrop-blur-sm transition-all duration-150 hover:border-[#141414] hover:bg-[#141414] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="tabular-nums">Bag ({bagCount})</span>
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar self-start rounded-lg bg-[#E6E4DD]/70 p-1">
          {categories.map((cat) => {
            const isSelected = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  onSelectCategory(cat);
                }}
                className={`rounded-md px-3 py-1 text-[11.5px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#141414] shadow-xs'
                    : 'text-[#666661] hover:text-[#141414]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </header>

      {/* Center 3D Depth Model Carousel */}
      <div
        ref={carouselAreaRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          setCursorMode('hidden');
          setIsDragging(false);
        }}
        className={`relative z-20 flex-1 w-full touch-pan-y ${
          isFinePointer && cursorMode !== 'hidden'
            ? 'cursor-none'
            : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        {/* Subtle scroll hint */}
        <div className="pointer-events-none absolute top-2 right-5 sm:right-8 lg:right-10 z-10 hidden sm:block">
          <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#8E8E88]">
            Scroll or drag
          </span>
        </div>

        {/* Custom Frosted Circular Cursor ("VIEW" / "FOCUS" / "DRAG") */}
        {isFinePointer && (
          <div
            ref={cursorRef}
            className={`pointer-events-none absolute top-0 left-0 z-50 flex h-16 w-16 items-center justify-center rounded-full border border-[#141414]/25 bg-white/55 backdrop-blur-md transition-opacity duration-150 ${
              cursorMode === 'hidden' ? 'opacity-0' : 'opacity-100'
            }`}
            style={{ willChange: 'transform, opacity' }}
          >
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#141414]">
              {cursorMode === 'drag' ? 'DRAG' : cursorMode === 'select' ? 'FOCUS' : 'VIEW'}
            </span>
          </div>
        )}

        {/* Models projected in 3D depth space */}
        <div className="relative flex h-full w-full items-center justify-center">
          {looks.map((look, index) => {
            const delta = shortestCircularDelta(index, renderState.offset, total);
            const absDelta = Math.abs(delta);
            const isVisible = absDelta <= 2.48;

            const translateX =
              delta * stepSpacing -
              Math.sign(delta) * Math.pow(absDelta, 1.32) * (stepSpacing * 0.11);
            const translateY = absDelta * 12;
            const scale = Math.max(0.55, 1.0 - absDelta * 0.165);
            const depthBlur = absDelta < 0.14 ? 0 : Math.min(2.6, (absDelta - 0.14) * 1.15);
            const totalBlur =
              depthBlur + renderState.motionBlur * (absDelta > 0.08 ? 1 : 0.45);
            const opacity = !isVisible ? 0 : Math.max(0.4, 1 - absDelta * 0.22);
            const zIndex = Math.round(45 - absDelta * 10);
            const isFocused = absDelta < 0.28;

            return (
              <div
                key={look.id}
                role="button"
                tabIndex={isFocused ? 0 : -1}
                aria-label={`${look.title} — ${
                  isFocused ? 'View full outfit details' : 'Focus this look'
                }`}
                onClick={() => handleModelClick(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleModelClick(index);
                  }
                }}
                onPointerEnter={() => {
                  if (!isDragging) {
                    setCursorMode(isFocused ? 'view' : 'select');
                  }
                }}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
                  opacity,
                  zIndex,
                  filter: totalBlur > 0.12 ? `blur(${totalBlur.toFixed(2)}px)` : 'none',
                  pointerEvents: isVisible ? 'auto' : 'none',
                  willChange: 'transform, opacity, filter',
                }}
                className="absolute flex flex-col items-center justify-end outline-none focus-visible:ring-2 focus-visible:ring-[#141414]/40 rounded-2xl"
              >
                <div className="relative h-[42vh] min-h-[280px] max-h-[560px] lg:h-[64vh] aspect-[3/4] overflow-hidden">
                  <img
                    src={look.modelImage}
                    alt={`${look.title} full-body ${look.category.toLowerCase()} outfit`}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="model-blend-mask h-full w-full object-cover object-center mix-blend-multiply transition-transform duration-300"
                  />
                </div>

                <div
                  className="pointer-events-none -mt-3 h-4 w-[44%] rounded-full transition-opacity duration-200"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(20, 20, 18, 0.22) 0%, rgba(20, 20, 18, 0) 72%)',
                    opacity: isFocused ? 0.9 : 0.45,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Stage Controls */}
      <footer className="relative z-30 flex items-center justify-between px-5 pb-5 pt-2 sm:px-8 sm:pb-6 lg:px-10 lg:pb-7">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-[13px] font-medium tracking-[-0.01em] text-[#141414] truncate">
            {currentLook.title}
          </span>
          <span className="hidden sm:inline text-[11.5px] text-[#7A7A75] whitespace-nowrap">
            · {currentLook.category}
          </span>
          <span className="h-3 w-px bg-[#141414]/20 shrink-0" aria-hidden="true" />
          <span className="font-mono text-[12px] tracking-[0.02em] text-[#7A7A75] tabular-nums shrink-0">
            <strong className="font-medium text-[#141414]">
              {String(activeIndex + 1).padStart(2, '0')}
            </strong>
            <span className="mx-1 text-[#A4A39D]">/</span>
            <span>{String(total).padStart(2, '0')}</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              stepBy(-1);
            }}
            aria-label="Previous look"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4C4C48] transition-colors duration-150 hover:bg-black/5 hover:text-[#141414] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 stroke-[1.75]" />
          </button>

          <div className="hidden sm:flex items-center gap-1.5" aria-label="Look selector">
            {looks.map((look, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={look.id}
                  type="button"
                  aria-label={`Select look ${i + 1}: ${look.title}`}
                  onClick={() => {
                    setIsPlaying(false);
                    onRequestSelectIndex(i);
                  }}
                  className={`h-1 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'w-5 bg-[#141414]'
                      : 'w-1.5 bg-[#141414]/20 hover:bg-[#141414]/45'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              stepBy(1);
            }}
            aria-label="Next look"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4C4C48] transition-colors duration-150 hover:bg-black/5 hover:text-[#141414] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4 stroke-[1.75]" />
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause runway auto-scroll' : 'Play runway auto-scroll'}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4C4C48] transition-colors duration-150 hover:bg-black/5 hover:text-[#141414] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 stroke-[2]" />
            ) : (
              <Play className="h-3.5 w-3.5 stroke-[2] translate-x-[0.5px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              stepBy(1);
            }}
            aria-label="Next outfit"
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-[#4C4C48] transition-colors duration-150 hover:bg-black/5 hover:text-[#141414] cursor-pointer"
          >
            <ArrowRight className="h-3.5 w-3.5 stroke-[1.75]" />
          </button>
        </div>
      </footer>
    </section>
  );
};
