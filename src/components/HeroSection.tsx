import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ATELIER_INFO, CAKES, formatINR } from '../data/cakes';
import { Cake } from '../types';
import { LUXE_EASE } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface HeroFlavour {
  id: string;
  cakeId: string;
  name: string;
  pricePerKg: number;
  image: string;
  srcSet: string;
  archFrameBg: string;
  archBorderColor: string;
  haloBg: string;
  swatchColor: string;
  imageScaleClass?: string;
}

const HERO_IMAGE_SIZES =
  '(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 440px, 490px';

const HERO_FLAVOURS: HeroFlavour[] = [
  {
    id: 'chocolate-truffle',
    cakeId: 'chocolate-truffle',
    name: 'Chocolate Truffle',
    pricePerKg: 800,
    image: '/images/hero/hero-chocolate-truffle.webp',
    srcSet:
      '/images/hero/hero-chocolate-truffle-480.webp 480w, /images/hero/hero-chocolate-truffle-768.webp 768w, /images/hero/hero-chocolate-truffle.webp 896w',
    archFrameBg: '#EAE0D5',
    archBorderColor: '#B99E8A',
    haloBg: '#E6D9CB',
    swatchColor: '#4A2B1D',
  },
  {
    id: 'red-velvet',
    cakeId: 'red-velvet',
    name: 'Red Velvet',
    pricePerKg: 750,
    image: '/images/hero/hero-red-velvet.webp',
    srcSet:
      '/images/hero/hero-red-velvet-480.webp 480w, /images/hero/hero-red-velvet-768.webp 768w, /images/hero/hero-red-velvet.webp 896w',
    archFrameBg: '#F2E2DF',
    archBorderColor: '#C99596',
    haloBg: '#EFDFDC',
    swatchColor: '#8D2634',
  },
  {
    id: 'mango',
    cakeId: 'mango',
    name: 'Mango',
    pricePerKg: 700,
    image: '/images/hero/hero-mango.webp',
    srcSet:
      '/images/hero/hero-mango-480.webp 480w, /images/hero/hero-mango-768.webp 768w, /images/hero/hero-mango.webp 896w',
    archFrameBg: '#F5ECD7',
    archBorderColor: '#CEB072',
    haloBg: '#F3E9D2',
    swatchColor: '#DF9E2A',
  },
  {
    id: 'pista',
    cakeId: 'pista',
    name: 'Pista',
    pricePerKg: 800,
    image: '/images/hero/hero-pista.webp',
    srcSet:
      '/images/hero/hero-pista-480.webp 480w, /images/hero/hero-pista-768.webp 768w, /images/hero/hero-pista.webp 896w',
    archFrameBg: '#E3E9DE',
    archBorderColor: '#95AB8E',
    haloBg: '#E0E7DA',
    swatchColor: '#7F9E74',
    imageScaleClass: 'scale-[1.06]',
  },
];

// Subtle artisanal gold leaf flecks drifting softly outside the arch perimeter
const GOLD_FLECKS = [
  { top: '12%', left: '-4%', size: 5, duration: 7.2, delay: 0, dx: 6, dy: -12 },
  { top: '28%', right: '-5%', size: 4, duration: 8.6, delay: 0.8, dx: -5, dy: -14 },
  { top: '52%', left: '-6%', size: 3.5, duration: 6.8, delay: 1.4, dx: 7, dy: -9 },
  { top: '68%', right: '-4%', size: 5.5, duration: 9.2, delay: 0.4, dx: -6, dy: -11 },
  { top: '4%', left: '16%', size: 3, duration: 7.8, delay: 2.0, dx: 5, dy: -10 },
  { top: '8%', right: '14%', size: 4, duration: 8.2, delay: 1.1, dx: -4, dy: -13 },
];

interface HeroSectionProps {
  onSelectHeroCake: (cake: Cake) => void;
  onExploreCollection: () => void;
}

export function HeroSection({ onSelectHeroCake, onExploreCollection }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedFlavourId, setSelectedFlavourId] = useState<string>(HERO_FLAVOURS[0].id);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const [direction, setDirection] = useState(1);
  const prevIdxRef = useRef(0);

  const activeIdx = HERO_FLAVOURS.findIndex((f) => f.id === selectedFlavourId);
  const activeFlavour = HERO_FLAVOURS[activeIdx >= 0 ? activeIdx : 0];

  // Gently prewarm alternate flavour WebPs after initial hero paint for instant switching
  useEffect(() => {
    const timer = window.setTimeout(() => {
      HERO_FLAVOURS.slice(1).forEach((flavour) => {
        const img = new Image();
        img.sizes = HERO_IMAGE_SIZES;
        img.srcset = flavour.srcSet;
        img.src = flavour.image;
      });
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  // Automatically rotate hero cake every 5 seconds; restarts on manual selection
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const currentIdx = HERO_FLAVOURS.findIndex((f) => f.id === selectedFlavourId);
      const nextIdx = (currentIdx + 1) % HERO_FLAVOURS.length;
      setDirection(1);
      prevIdxRef.current = nextIdx;
      setSelectedFlavourId(HERO_FLAVOURS[nextIdx].id);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [selectedFlavourId, timerResetKey]);

  const handleSelectFlavour = (id: string) => {
    const nextIdx = HERO_FLAVOURS.findIndex((f) => f.id === id);
    if (nextIdx === -1) return;
    setTimerResetKey((k) => k + 1);
    if (id === selectedFlavourId) return;
    setDirection(nextIdx > prevIdxRef.current ? 1 : -1);
    prevIdxRef.current = nextIdx;
    setSelectedFlavourId(id);
  };

  const handleOrderClick = () => {
    const matchedCake = CAKES.find((c) => c.id === activeFlavour.cakeId);
    const cakeForModal: Cake = matchedCake
      ? {
          ...matchedCake,
          pricePerKg: activeFlavour.pricePerKg,
          img: activeFlavour.image,
          thumbnails: [
            activeFlavour.image,
            ...matchedCake.thumbnails.filter((t) => t !== activeFlavour.image),
          ].slice(0, 3),
        }
      : {
          id: activeFlavour.cakeId,
          name: activeFlavour.name,
          pricePerKg: activeFlavour.pricePerKg,
          img: activeFlavour.image,
          thumbnails: [activeFlavour.image],
          shortDesc: `Handcrafted ${activeFlavour.name} celebration cake.`,
          detailDesc: `Handcrafted ${activeFlavour.name} celebration cake baked fresh to order.`,
          category: 'Classic',
        };
    onSelectHeroCake(cakeForModal);
  };

  return (
    <section
      id="home"
      className="bg-cream border-b border-gold/35 overflow-x-clip lg:min-h-[calc(100svh-80px)] lg:max-h-[840px] flex items-center"
    >
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-16 py-6 sm:py-8 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* LEFT COLUMN (Desktop) / SECOND (Mobile): Editorial Brand Headline, One Line & Two Buttons */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col gap-5 lg:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: LUXE_EASE }}
              className="flex items-center gap-3.5"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease: LUXE_EASE }}
                style={{ transformOrigin: '0% 50%' }}
                className="w-8 h-px bg-gold shrink-0"
              />
              <span className="text-label-editorial text-cocoa">{ATELIER_INFO.tagline}</span>
            </motion.div>

            {/* Headline lines rise into view one by one */}
            <h1 className="font-display-serif text-[clamp(2.9rem,5.2vw,5.4rem)] leading-[1.01] tracking-[-0.028em] font-normal text-chocolate text-balance">
              <span className="block overflow-hidden pb-1 -mb-1">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.14, ease: LUXE_EASE }}
                >
                  Moments Deserve
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1.5 -mb-1.5">
                <motion.span
                  className="italic text-wine block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.76, delay: 0.28, ease: LUXE_EASE }}
                >
                  Something Sweeter.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: LUXE_EASE }}
              className="text-[16px] md:text-[17px] leading-[1.6] text-cocoa max-w-md"
            >
              Small-batch celebration cakes, baked fresh to order.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: LUXE_EASE }}
              className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={handleOrderClick}
                className="btn-wipe-wine inline-flex items-center justify-center gap-2.5 bg-wine text-on-wine px-8 py-4 rounded-[2px] border border-wine text-label-editorial whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-2"
              >
                <span>Order This Cake</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreCollection}
                className="btn-wipe-outline inline-flex items-center justify-center bg-transparent text-chocolate px-7 py-4 rounded-[2px] border border-cocoa/45 text-label-editorial whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-2"
              >
                Explore All Cakes
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (Desktop) / FIRST (Mobile): Self-Drawing Arch + Floating Cake + Gold Flecks + Slim Dot Row */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[440px] lg:max-w-[490px] flex flex-col items-center gap-3.5">
              {/* Softly Tinted Architectural Arch Container */}
              <div className="relative w-full">
                {/* Ambient drifting gold leaf flecks around the cake */}
                {!prefersReduced &&
                  GOLD_FLECKS.map((fleck, i) => (
                    <motion.span
                      key={i}
                      aria-hidden="true"
                      className="absolute rounded-full bg-gold pointer-events-none z-20"
                      style={{
                        top: fleck.top,
                        left: fleck.left,
                        right: fleck.right,
                        width: fleck.size,
                        height: fleck.size,
                        boxShadow: '0 0 8px rgba(182, 142, 76, 0.55)',
                      }}
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{
                        opacity: [0.18, 0.72, 0.25, 0.18],
                        scale: [0.85, 1.15, 0.9, 0.85],
                        x: [0, fleck.dx, -fleck.dx * 0.4, 0],
                        y: [0, fleck.dy, fleck.dy * 0.35, 0],
                      }}
                      transition={{
                        duration: fleck.duration,
                        delay: 0.75 + fleck.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  ))}

                {/* Soft flavour-tinted radial halo behind the arch */}
                <motion.div
                  aria-hidden="true"
                  className="absolute -inset-2.5 sm:-inset-3 rounded-t-full opacity-55 pointer-events-none"
                  animate={{ backgroundColor: activeFlavour.haloBg }}
                  transition={{ duration: 0.55, ease: LUXE_EASE }}
                />

                {/* Tinted Arch Frame with Exact Self-Drawing Border */}
                <motion.div
                  className="relative p-2.5 sm:p-3 rounded-t-full editorial-shadow"
                  animate={{ backgroundColor: activeFlavour.archFrameBg }}
                  transition={{ duration: 0.55, ease: LUXE_EASE }}
                >
                  {/* Pixel-perfect rounded-t-full border that draws smoothly upward */}
                  <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-t-full border-[1.5px] pointer-events-none z-20"
                    initial={
                      prefersReduced
                        ? { clipPath: 'inset(0% 0% 0% 0%)' }
                        : { clipPath: 'inset(100% 0% 0% 0%)' }
                    }
                    animate={{
                      clipPath: 'inset(0% 0% 0% 0%)',
                      borderColor: activeFlavour.archBorderColor,
                    }}
                    transition={{
                      clipPath: { duration: 0.9, ease: LUXE_EASE },
                      borderColor: { duration: 0.55, ease: LUXE_EASE },
                    }}
                  />

                  {/* Masked Inner Arch Photo Viewport */}
                  <motion.div
                    animate={{ backgroundColor: activeFlavour.archFrameBg }}
                    transition={{ duration: 0.55, ease: LUXE_EASE }}
                    className="relative w-full h-[350px] sm:h-[440px] lg:h-[clamp(380px,calc(100svh-244px),600px)] overflow-hidden rounded-t-full"
                  >
                    {/* Initial cake entrance: fades & scales in after arch begins drawing */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.85, delay: 0.22, ease: LUXE_EASE }}
                      className="w-full h-full relative"
                    >
                      {/* Overscanned gentle float so the bottom edge never exposes a gap */}
                      <motion.div
                        animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                        transition={{
                          duration: 5.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="absolute -inset-y-2.5 inset-x-0 will-change-transform"
                      >
                        <AnimatePresence initial={false} custom={direction}>
                          <motion.div
                            key={activeFlavour.id}
                            custom={direction}
                            variants={{
                              enter: (dir: number) => ({
                                x: prefersReduced ? 0 : dir * 32,
                                opacity: 0,
                                scale: prefersReduced ? 1 : 1.03,
                              }),
                              center: {
                                x: 0,
                                opacity: 1,
                                scale: 1,
                              },
                              exit: (dir: number) => ({
                                x: prefersReduced ? 0 : dir * -32,
                                opacity: 0,
                                scale: prefersReduced ? 1 : 0.97,
                              }),
                            }}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.48, ease: LUXE_EASE }}
                            className="absolute inset-0 w-full h-full"
                          >
                            <SafeImage
                              src={activeFlavour.image}
                              srcSet={activeFlavour.srcSet}
                              sizes={HERO_IMAGE_SIZES}
                              width={896}
                              height={1200}
                              alt={`${activeFlavour.name} artisan celebration cake on ceramic stand`}
                              fallbackLabel={activeFlavour.name}
                              loading="eager"
                              decoding={activeFlavour.id === HERO_FLAVOURS[0].id ? 'sync' : 'async'}
                              fetchPriority={
                                activeFlavour.id === HERO_FLAVOURS[0].id ? 'high' : 'auto'
                              }
                              className={`w-full h-full object-cover object-center ${
                                activeFlavour.imageScaleClass ?? ''
                              }`}
                            />
                          </motion.div>
                        </AnimatePresence>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>

              {/* One Slim Row of Coloured Dots with Flavour Names */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.62, ease: LUXE_EASE }}
                className="w-full flex flex-col items-center gap-1.5 pt-0.5"
              >
                <div
                  role="tablist"
                  aria-label="Select hero cake flavour"
                  className="w-full flex items-center justify-center gap-3 sm:gap-5 overflow-x-auto scrollbar-none py-1"
                >
                  {HERO_FLAVOURS.map((flavour) => {
                    const isActive = flavour.id === activeFlavour.id;
                    return (
                      <button
                        key={flavour.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectFlavour(flavour.id)}
                        className={`group shrink-0 inline-flex items-center gap-1.5 sm:gap-2 py-1 text-[12px] sm:text-[13px] whitespace-nowrap cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-4 ${
                          isActive
                            ? 'text-chocolate font-medium'
                            : 'text-cocoa/85 hover:text-chocolate'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-200 ${
                            isActive
                              ? 'scale-110 ring-1 ring-wine ring-offset-2 ring-offset-cream'
                              : 'opacity-85 group-hover:opacity-100 group-hover:scale-105'
                          }`}
                          style={{ backgroundColor: flavour.swatchColor }}
                        />
                        <span>{flavour.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Small Active Flavour · Price Caption */}
                <div className="h-5 relative w-full flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={activeFlavour.id}
                      aria-live="polite"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: LUXE_EASE }}
                      className="text-[12.5px] tracking-[0.04em] text-cocoa tabular-nums text-center"
                    >
                      {activeFlavour.name} · {formatINR(activeFlavour.pricePerKg)}/kg
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
