import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { AllLooksOverlay } from './components/AllLooksOverlay';
import { LookCarouselStage } from './components/LookCarouselStage';
import { LookDetailModal } from './components/LookDetailModal';
import { OutfitSidebar } from './components/OutfitSidebar';
import { BagItem, ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import { Section01SilhouetteStory } from './components/sections/Section01SilhouetteStory';
import { Section02SneakerVault } from './components/sections/Section02SneakerVault';
import { Section03KineticGallery } from './components/sections/Section03KineticGallery';
import { Section04MaterialLab } from './components/sections/Section04MaterialLab';
import { Section05LayeringDeck } from './components/sections/Section05LayeringDeck';
import { Section06GymTelemetry } from './components/sections/Section06GymTelemetry';
import { Section07CapsuleMatrix } from './components/sections/Section07CapsuleMatrix';
import {
  EDITORIAL_LOOKS,
  EditorialLook,
  LOOK_CATEGORIES,
  LookCategory,
  LookProduct,
} from './data/looks';

export default function App() {
  const heroWrapperRef = useRef<HTMLDivElement | null>(null);

  const [activeCategory, setActiveCategory] = useState<'All' | LookCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [heroContinuousOffset, setHeroContinuousOffset] = useState<number>(0);
  const [isDesktop, setIsDesktop] = useState<boolean>(true);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);
  const [isAllLooksOpen, setIsAllLooksOpen] = useState<boolean>(false);
  const [detailLook, setDetailLook] = useState<EditorialLook | null>(null);
  const [showFloatingBag, setShowFloatingBag] = useState<boolean>(false);

  const filteredLooks = useMemo(() => {
    if (activeCategory === 'All') return EDITORIAL_LOOKS;
    return EDITORIAL_LOOKS.filter((look) => look.categories.includes(activeCategory));
  }, [activeCategory]);

  const totalLooks = filteredLooks.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, totalLooks - 1));
  const activeLook = filteredLooks[safeIndex] ?? EDITORIAL_LOOKS[0];

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress: pageProgress, scrollY } = useScroll();
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroWrapperRef,
    offset: ['start start', 'end end'],
  });

  const smoothHeroProgress = useSpring(heroScrollProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  const mappedHeroOffset = useTransform(
    smoothHeroProgress,
    [0, 1],
    [0, Math.max(0, totalLooks - 1)]
  );

  useMotionValueEvent(mappedHeroOffset, 'change', (val) => {
    if (!isDesktop) return;
    setHeroContinuousOffset(val);
    const nearest = Math.max(0, Math.min(totalLooks - 1, Math.round(val)));
    if (nearest !== activeIndex) {
      setActiveIndex(nearest);
    }
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const pastHero = (heroWrapperRef.current?.offsetHeight ?? 800) - window.innerHeight * 0.5;
    setShowFloatingBag(latest > pastHero);
  });

  // Scroll the hero wrapper smoothly to any look index
  const handleRequestSelectIndex = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(totalLooks - 1, targetIdx));
      if (!isDesktop || !heroWrapperRef.current || totalLooks <= 1) {
        setActiveIndex(clamped);
        return;
      }
      const wrapper = heroWrapperRef.current;
      const top = window.scrollY + wrapper.getBoundingClientRect().top;
      const span = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const targetScrollY = top + (clamped / (totalLooks - 1)) * span;
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    },
    [isDesktop, totalLooks]
  );

  // Horizontal trackpad swipe / drag scrubs the hero scroll span proportionally
  const handleHorizontalScrub = useCallback(
    (deltaLooks: number) => {
      if (!isDesktop || !heroWrapperRef.current || totalLooks <= 1) {
        if (Math.abs(deltaLooks) > 0.25) {
          setActiveIndex((prev) => ((prev + (deltaLooks > 0 ? 1 : -1)) % totalLooks + totalLooks) % totalLooks);
        }
        return;
      }
      const span = Math.max(1, heroWrapperRef.current.offsetHeight - window.innerHeight);
      const pxPerLook = span / (totalLooks - 1);
      window.scrollBy({ top: deltaLooks * pxPerLook });
    },
    [isDesktop, totalLooks]
  );

  const handleSelectCategory = useCallback((category: 'All' | LookCategory) => {
    setActiveCategory(category);
    setActiveIndex(0);
    setHeroContinuousOffset(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const handleJumpToTopLook = useCallback(
    (lookId: string) => {
      setActiveCategory('All');
      const idx = EDITORIAL_LOOKS.findIndex((l) => l.id === lookId);
      const targetIdx = idx >= 0 ? idx : 0;
      window.setTimeout(() => {
        if (heroWrapperRef.current) {
          const top = window.scrollY + heroWrapperRef.current.getBoundingClientRect().top;
          const span = Math.max(1, heroWrapperRef.current.offsetHeight - window.innerHeight);
          const y = top + (targetIdx / Math.max(1, EDITORIAL_LOOKS.length - 1)) * span;
          window.scrollTo({ top: y, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    },
    []
  );

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  return (
    <div className="relative min-h-screen w-full bg-[#F3F2EE]">
      {/* Precision Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX: pageProgress, transformOrigin: 'left' }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#141414]"
      />

      {/* Floating Bag Button when scrolled below hero */}
      <AnimatePresence>
        {showFloatingBag && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsBagOpen(true)}
            className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#141414]/20 bg-white/90 px-4 py-2.5 text-[12.5px] font-medium text-[#141414] shadow-lg backdrop-blur-md transition-colors hover:bg-[#141414] hover:text-white cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="tabular-nums">Bag ({totalBagCount})</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Hero: Sticky Scroll-Locked Try the Look 3D Stage + Sidebar */}
      <div
        ref={heroWrapperRef}
        style={{
          minHeight: isDesktop ? `${100 + Math.max(1, totalLooks - 1) * 44}vh` : undefined,
        }}
        className="relative w-full bg-[#F3F2EE]"
      >
        <section className="flex w-full flex-col bg-[#F3F2EE] lg:sticky lg:top-0 lg:h-screen lg:flex-row lg:overflow-hidden">
          <div className="min-w-0 flex-1">
            <LookCarouselStage
              looks={filteredLooks}
              categories={LOOK_CATEGORIES}
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
              activeIndex={safeIndex}
              scrollDrivenOffset={isDesktop ? heroContinuousOffset : null}
              onRequestSelectIndex={handleRequestSelectIndex}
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
      </div>

      {/* 7 Distinct Sticky Scroll-Choreographed Editorial Sections Below */}
      <Section01SilhouetteStory onAddSingleItem={handleAddSingleItem} />
      <Section02SneakerVault onAddSingleItem={handleAddSingleItem} />
      <Section03KineticGallery onAddSingleItem={handleAddSingleItem} />
      <Section04MaterialLab onAddSingleItem={handleAddSingleItem} />
      <Section05LayeringDeck onAddFullLook={handleAddFullLook} />
      <Section06GymTelemetry onAddSingleItem={handleAddSingleItem} />
      <Section07CapsuleMatrix
        onAddSingleItem={handleAddSingleItem}
        onAddFullLook={handleAddFullLook}
        onJumpToTopLook={handleJumpToTopLook}
      />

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
        activeIndex={safeIndex}
        onSelectLook={handleRequestSelectIndex}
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
