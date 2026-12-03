import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AllLooksOverlay } from './components/AllLooksOverlay';
import { LookCarouselStage } from './components/LookCarouselStage';
import { LookDetailModal } from './components/LookDetailModal';
import { OutfitSidebar } from './components/OutfitSidebar';
import { BagItem, ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import {
  SECTION_01_STEPS,
  Section01SilhouetteStory,
} from './components/sections/Section01SilhouetteStory';
import {
  SECTION_02_STEPS,
  Section02SneakerVault,
} from './components/sections/Section02SneakerVault';
import {
  SECTION_03_STEPS,
  Section03KineticGallery,
} from './components/sections/Section03KineticGallery';
import {
  SECTION_04_STEPS,
  Section04MaterialLab,
} from './components/sections/Section04MaterialLab';
import {
  SECTION_05_STEPS,
  Section05LayeringDeck,
} from './components/sections/Section05LayeringDeck';
import {
  SECTION_06_STEPS,
  Section06GymTelemetry,
} from './components/sections/Section06GymTelemetry';
import {
  SECTION_07_STEPS,
  Section07CapsuleMatrix,
} from './components/sections/Section07CapsuleMatrix';
import {
  EDITORIAL_LOOKS,
  EditorialLook,
  LOOK_CATEGORIES,
  LookCategory,
  LookProduct,
} from './data/looks';

const SECTION_META = [
  { code: '00', label: 'Stage' },
  { code: '01', label: 'Silhouettes' },
  { code: '02', label: 'Footwear' },
  { code: '03', label: 'Gallery' },
  { code: '04', label: 'Materials' },
  { code: '05', label: 'Layering' },
  { code: '06', label: 'Training' },
  { code: '07', label: 'Capsules' },
] as const;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'All' | LookCategory>('All');
  const [activeSection, setActiveSection] = useState<number>(0);
  const [sectionDirection, setSectionDirection] = useState<1 | -1>(1);
  const [sectionSteps, setSectionSteps] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);

  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);
  const [isAllLooksOpen, setIsAllLooksOpen] = useState<boolean>(false);
  const [detailLook, setDetailLook] = useState<EditorialLook | null>(null);

  const sectionViewportRef = useRef<HTMLDivElement | null>(null);
  const wheelAccumRef = useRef<number>(0);
  const lastWheelTsRef = useRef<number>(0);
  const wheelLockUntilRef = useRef<number>(0);
  const horizontalScrubRef = useRef<number>(0);
  const horizontalLockUntilRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

  const filteredLooks = useMemo(() => {
    if (activeCategory === 'All') return EDITORIAL_LOOKS;
    return EDITORIAL_LOOKS.filter((look) => look.categories.includes(activeCategory));
  }, [activeCategory]);

  const totalLooks = filteredLooks.length;
  const stepCounts = useMemo(
    () => [
      totalLooks,
      SECTION_01_STEPS,
      SECTION_02_STEPS,
      SECTION_03_STEPS,
      SECTION_04_STEPS,
      SECTION_05_STEPS,
      SECTION_06_STEPS,
      SECTION_07_STEPS,
    ],
    [totalLooks]
  );

  const safeHeroIndex = Math.min(sectionSteps[0] ?? 0, Math.max(0, totalLooks - 1));
  const activeLook = filteredLooks[safeHeroIndex] ?? EDITORIAL_LOOKS[0];
  const isModalOpen = isBagOpen || isAllLooksOpen || Boolean(detailLook);
  const isDarkSection = activeSection === 2 || activeSection === 6;

  // Keep fresh snapshot for global wheel/touch/keyboard listeners
  const engineRef = useRef({
    activeSection,
    sectionSteps,
    stepCounts,
    isModalOpen,
  });
  engineRef.current = {
    activeSection,
    sectionSteps,
    stepCounts,
    isModalOpen,
  };

  // Strict step-by-step scroll engine:
  // Section transitions only occur after every step in the current section is visited.
  const stepScroll = useCallback((dir: 1 | -1) => {
    const { activeSection: sec, sectionSteps: steps, stepCounts: counts } = engineRef.current;
    const maxStep = Math.max(0, (counts[sec] ?? 1) - 1);
    const currentStep = Math.max(0, Math.min(maxStep, steps[sec] ?? 0));

    if (dir > 0) {
      if (currentStep < maxStep) {
        setSectionSteps((prev) => {
          const next = [...prev];
          next[sec] = currentStep + 1;
          return next;
        });
      } else if (sec < counts.length - 1) {
        setSectionDirection(1);
        setActiveSection(sec + 1);
        setSectionSteps((prev) => {
          const next = [...prev];
          next[sec + 1] = 0;
          return next;
        });
      }
      return;
    }

    if (currentStep > 0) {
      setSectionSteps((prev) => {
        const next = [...prev];
        next[sec] = currentStep - 1;
        return next;
      });
    } else if (sec > 0) {
      const prevMax = Math.max(0, (counts[sec - 1] ?? 1) - 1);
      setSectionDirection(-1);
      setActiveSection(sec - 1);
      setSectionSteps((prev) => {
        const next = [...prev];
        next[sec - 1] = prevMax;
        return next;
      });
    }
  }, []);

  // Reset mobile scroll position whenever changing section
  useEffect(() => {
    if (sectionViewportRef.current) {
      sectionViewportRef.current.scrollTop = 0;
    }
  }, [activeSection]);

  // Global non-passive wheel lock + inertia damping (1 flick = 1 crisp step)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (engineRef.current.isModalOpen) return;

      // Let Hero's horizontal swipe / trackpad gesture handle carousel scrubbing
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        return;
      }

      const scroller = sectionViewportRef.current;
      if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) {
        const atTop = scroller.scrollTop <= 4;
        const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
          return;
        }
      }

      e.preventDefault();

      const now = Date.now();
      if (now < wheelLockUntilRef.current) {
        wheelAccumRef.current = 0;
        return;
      }

      if (
        now - lastWheelTsRef.current > 180 ||
        (wheelAccumRef.current !== 0 &&
          Math.sign(e.deltaY) !== Math.sign(wheelAccumRef.current))
      ) {
        wheelAccumRef.current = 0;
      }

      lastWheelTsRef.current = now;
      wheelAccumRef.current += e.deltaY;

      if (Math.abs(wheelAccumRef.current) >= 24) {
        const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        wheelLockUntilRef.current = now + 440;
        stepScroll(dir);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (engineRef.current.isModalOpen) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepScroll(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepScroll(-1);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (engineRef.current.isModalOpen || e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (engineRef.current.isModalOpen || touchStartYRef.current === null) return;
      const startY = touchStartYRef.current;
      touchStartYRef.current = null;
      const endY = e.changedTouches[0]?.clientY;
      if (typeof endY !== 'number') return;

      const dy = startY - endY;
      if (Math.abs(dy) < 42) return;

      const scroller = sectionViewportRef.current;
      if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) {
        const atTop = scroller.scrollTop <= 4;
        const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
        if ((dy > 0 && !atBottom) || (dy < 0 && !atTop)) {
          return;
        }
      }

      stepScroll(dy > 0 ? 1 : -1);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [stepScroll]);

  const setSectionStep = useCallback((sectionIdx: number, stepIdx: number) => {
    setSectionSteps((prev) => {
      const next = [...prev];
      next[sectionIdx] = stepIdx;
      return next;
    });
  }, []);

  const handleRequestSelectHeroIndex = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(totalLooks - 1, targetIdx));
      setSectionStep(0, clamped);
    },
    [setSectionStep, totalLooks]
  );

  // Horizontal drag / trackpad swipe on Hero carousel wraps looks smoothly
  const handleHorizontalScrub = useCallback(
    (deltaLooks: number) => {
      const now = Date.now();
      if (now < horizontalLockUntilRef.current) {
        horizontalScrubRef.current = 0;
        return;
      }
      horizontalScrubRef.current += deltaLooks;
      if (Math.abs(horizontalScrubRef.current) >= 0.34) {
        const dir = horizontalScrubRef.current > 0 ? 1 : -1;
        horizontalScrubRef.current = 0;
        horizontalLockUntilRef.current = now + 220;
        setSectionSteps((prev) => {
          const next = [...prev];
          const cur = Math.min(prev[0] ?? 0, Math.max(0, totalLooks - 1));
          next[0] = ((cur + dir) % totalLooks + totalLooks) % totalLooks;
          return next;
        });
      }
    },
    [totalLooks]
  );

  const handleSelectCategory = useCallback((category: 'All' | LookCategory) => {
    setActiveCategory(category);
    setSectionSteps((prev) => {
      const next = [...prev];
      next[0] = 0;
      return next;
    });
  }, []);

  const handleSelectSize = useCallback((productId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  }, []);

  const addItemsToBag = useCallback(
    (
      entries: Array<{ look: EditorialLook; product: LookProduct; size: string }>,
      openDrawer: boolean
    ) => {
      setBagItems((prev) => {
        const next = [...prev];
        for (const entry of entries) {
          const key = `${entry.product.id}__${entry.size}`;
          const existingIdx = next.findIndex((i) => i.key === key);
          if (existingIdx >= 0) {
            next[existingIdx] = {
              ...next[existingIdx],
              quantity: next[existingIdx].quantity + 1,
            };
          } else {
            next.push({
              key,
              lookId: entry.look.id,
              lookTitle: entry.look.title,
              product: entry.product,
              size: entry.size,
              quantity: 1,
            });
          }
        }
        return next;
      });
      if (openDrawer) {
        setIsBagOpen(true);
      }
    },
    []
  );

  const handleAddSingleItem = useCallback(
    (look: EditorialLook, product: LookProduct, size: string) => {
      addItemsToBag([{ look, product, size }], false);
    },
    [addItemsToBag]
  );

  const handleAddFullLook = useCallback(
    (look: EditorialLook) => {
      const entries = look.items.map((product) => ({
        look,
        product,
        size: selectedSizes[product.id] ?? product.defaultSize,
      }));
      addItemsToBag(entries, true);
    },
    [addItemsToBag, selectedSizes]
  );

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const handleJumpToSection = useCallback((targetSection: number) => {
    setActiveSection((prev) => {
      setSectionDirection(targetSection >= prev ? 1 : -1);
      return targetSection;
    });
  }, []);

  const handleJumpToTopLook = useCallback(
    (lookId: string) => {
      setActiveCategory('All');
      const idx = EDITORIAL_LOOKS.findIndex((l) => l.id === lookId);
      const targetIdx = idx >= 0 ? idx : 0;
      setSectionDirection(-1);
      setActiveSection(0);
      setSectionStep(0, targetIdx);
    },
    [setSectionStep]
  );

  const handleBackToTop = useCallback(() => {
    setSectionDirection(-1);
    setActiveSection(0);
    setSectionStep(0, 0);
  }, [setSectionStep]);

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  // Global overall step progress across Hero + Sections 01–07
  const globalProgress = useMemo(() => {
    const totalAllSteps = stepCounts.reduce((acc, c) => acc + c, 0);
    let completed = 0;
    for (let i = 0; i < activeSection; i += 1) {
      completed += stepCounts[i] ?? 0;
    }
    completed += Math.min(
      sectionSteps[activeSection] ?? 0,
      Math.max(0, (stepCounts[activeSection] ?? 1) - 1)
    );
    return Math.min(1, completed / Math.max(1, totalAllSteps - 1));
  }, [activeSection, sectionSteps, stepCounts]);

  const currentSectionMax = stepCounts[activeSection] ?? 1;
  const currentSectionStep = Math.min(
    sectionSteps[activeSection] ?? 0,
    Math.max(0, currentSectionMax - 1)
  );

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#F3F2EE]">
      {/* Precision Top Progress Bar Across All 8 Sections */}
      <motion.div
        animate={{ scaleX: globalProgress }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'left' }}
        className={`fixed top-0 left-0 right-0 z-50 h-[2px] transition-colors duration-300 ${
          isDarkSection ? 'bg-[#F5F4F0]' : 'bg-[#141414]'
        }`}
      />

      {/* Persistent Bag Button on Sections 01–07 */}
      <AnimatePresence>
        {activeSection > 0 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsBagOpen(true)}
            className="fixed right-5 top-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#141414]/20 bg-white/92 px-3.5 py-1.5 text-[12px] font-medium text-[#141414] shadow-sm backdrop-blur-md transition-colors hover:bg-[#141414] hover:text-white cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="tabular-nums">Bag ({totalBagCount})</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Subtle Left Section Index Rail (Wide Desktop) */}
      <nav
        aria-label="Editorial section navigation"
        className={`fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1.5 rounded-full border px-1.5 py-2 backdrop-blur-md transition-colors duration-300 2xl:flex ${
          isDarkSection
            ? 'border-white/15 bg-[#1C1C1A]/80 text-[#F5F4F0]'
            : 'border-[#141414]/12 bg-white/75 text-[#141414]'
        }`}
      >
        {SECTION_META.map((item, idx) => {
          const isCurrent = idx === activeSection;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => handleJumpToSection(idx)}
              title={`${item.code} · ${item.label}`}
              aria-label={`Jump to section ${item.code}: ${item.label}`}
              className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-[9.5px] font-medium transition-all cursor-pointer ${
                isCurrent
                  ? isDarkSection
                    ? 'bg-[#F5F4F0] text-[#111110]'
                    : 'bg-[#141414] text-white'
                  : isDarkSection
                    ? 'text-[#999992] hover:bg-white/10 hover:text-white'
                    : 'text-[#7A7A75] hover:bg-black/5 hover:text-[#141414]'
              }`}
            >
              {item.code}
            </button>
          );
        })}
      </nav>

      {/* Subtle Step Lock Status Whisper (Sections 01–07 on mobile/tablet) */}
      {activeSection > 0 && (
        <div
          className={`pointer-events-none fixed left-5 top-4 z-30 flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase 2xl:hidden ${
            isDarkSection ? 'text-[#9B9A94]' : 'text-[#7A7A75]'
          }`}
        >
          <span>{SECTION_META[activeSection].code}</span>
          <span>·</span>
          <span className="tabular-nums">
            Step {currentSectionStep + 1}/{currentSectionMax}
          </span>
        </div>
      )}

      {/* Active Full-Viewport Section Stage */}
      <AnimatePresence initial={false} mode="popLayout" custom={sectionDirection}>
        <motion.div
          key={activeSection}
          ref={sectionViewportRef}
          custom={sectionDirection}
          initial={{
            y: sectionDirection > 0 ? '100%' : '-100%',
            opacity: 0.45,
          }}
          animate={{
            y: '0%',
            opacity: 1,
          }}
          exit={{
            y: sectionDirection > 0 ? '-32%' : '32%',
            opacity: 0,
          }}
          transition={{
            duration: 0.48,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="h-screen w-full overflow-y-auto overflow-x-hidden lg:overflow-hidden"
        >
          {activeSection === 0 && (
            <section className="flex min-h-screen w-full flex-col bg-[#F3F2EE] lg:h-screen lg:flex-row lg:overflow-hidden">
              <div className="min-w-0 flex-1">
                <LookCarouselStage
                  looks={filteredLooks}
                  categories={LOOK_CATEGORIES}
                  activeCategory={activeCategory}
                  onSelectCategory={handleSelectCategory}
                  activeIndex={safeHeroIndex}
                  scrollDrivenOffset={null}
                  onRequestSelectIndex={handleRequestSelectHeroIndex}
                  onHorizontalScrub={handleHorizontalScrub}
                  onOpenLookDetail={setDetailLook}
                  onOpenAllLooks={() => setIsAllLooksOpen(true)}
                  onOpenBag={() => setIsBagOpen(true)}
                  bagCount={totalBagCount}
                />
              </div>

              <OutfitSidebar
                look={activeLook}
                selectedSizes={selectedSizes}
                onSelectSize={handleSelectSize}
                onAddSingleItem={handleAddSingleItem}
                onAddFullLook={handleAddFullLook}
              />
            </section>
          )}

          {activeSection === 1 && (
            <Section01SilhouetteStory
              activeStep={sectionSteps[1] ?? 0}
              onSelectStep={(step) => setSectionStep(1, step)}
              onAddSingleItem={handleAddSingleItem}
            />
          )}

          {activeSection === 2 && (
            <Section02SneakerVault
              activeStep={sectionSteps[2] ?? 0}
              onSelectStep={(step) => setSectionStep(2, step)}
              onAddSingleItem={handleAddSingleItem}
            />
          )}

          {activeSection === 3 && (
            <Section03KineticGallery
              activeStep={sectionSteps[3] ?? 0}
              onSelectStep={(step) => setSectionStep(3, step)}
              onAddSingleItem={handleAddSingleItem}
            />
          )}

          {activeSection === 4 && (
            <Section04MaterialLab
              activeStep={sectionSteps[4] ?? 0}
              onSelectStep={(step) => setSectionStep(4, step)}
              onAddSingleItem={handleAddSingleItem}
            />
          )}

          {activeSection === 5 && (
            <Section05LayeringDeck
              activeStep={sectionSteps[5] ?? 0}
              onSelectStep={(step) => setSectionStep(5, step)}
              onAddFullLook={handleAddFullLook}
            />
          )}

          {activeSection === 6 && (
            <Section06GymTelemetry
              activeStep={sectionSteps[6] ?? 0}
              onSelectStep={(step) => setSectionStep(6, step)}
              onAddSingleItem={handleAddSingleItem}
            />
          )}

          {activeSection === 7 && (
            <Section07CapsuleMatrix
              activeStep={sectionSteps[7] ?? 0}
              onSelectStep={(step) => setSectionStep(7, step)}
              onAddSingleItem={handleAddSingleItem}
              onAddFullLook={handleAddFullLook}
              onJumpToTopLook={handleJumpToTopLook}
              onBackToTop={handleBackToTop}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Quick Look Detail Modal ("VIEW") */}
      <LookDetailModal
        look={detailLook}
        onClose={() => setDetailLook(null)}
        selectedSizes={selectedSizes}
        onSelectSize={handleSelectSize}
        onAddSingleItem={handleAddSingleItem}
        onAddFullLook={handleAddFullLook}
      />

      {/* All Looks Editorial Grid Overlay */}
      <AllLooksOverlay
        isOpen={isAllLooksOpen}
        onClose={() => setIsAllLooksOpen(false)}
        looks={filteredLooks}
        activeIndex={safeHeroIndex}
        onSelectLook={handleRequestSelectHeroIndex}
      />

      {/* Slide-Over Shopping Bag & Express Checkout */}
      <ShoppingBagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        looks={EDITORIAL_LOOKS}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
