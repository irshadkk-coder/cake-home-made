import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Brush,
  CakeSlice,
  MapPin,
  MessageCircle,
  Sparkles,
  Wheat,
} from 'lucide-react';
import {
  ATELIER_INFO,
  CAKES,
  cakeSrcSet,
  EDITORIAL_IMAGES,
  formatINR,
  GALLERY_ITEMS,
} from '../data/cakes';
import { AppView, Cake, CakeCategory } from '../types';
import { HeroSection } from './HeroSection';
import {
  FlavourMarquee,
  GoldDividerDraw,
  LUXE_EASE,
  ParallaxPhoto,
  PhotoUnveil,
  ScrollReveal,
} from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface HomepageViewProps {
  onSelectCake: (cake: Cake) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenGalleryItem: (idx: number) => void;
}

const CATEGORIES: CakeCategory[] = [
  'All',
  'Chocolate',
  'Classic',
  'Fruit & Floral',
  'Luxe & Specialty',
];

export function HomepageView({
  onSelectCake,
  onNavigate,
  onOpenGalleryItem,
}: HomepageViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CakeCategory>('All');

  const filteredCakes = useMemo(() => {
    if (selectedCategory === 'All') return CAKES;
    return CAKES.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      {/* 01. Interactive Hero Section */}
      <HeroSection
        onSelectHeroCake={onSelectCake}
        onExploreCollection={() => onNavigate('home', 'collection')}
      />

      {/* Slow Scrolling Flavour Strip */}
      <FlavourMarquee />

      {/* 02. Brand Introduction Section */}
      <section className="relative bg-cream py-16 md:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <PhotoUnveil className="rounded-[2px] bg-blush group">
              <ParallaxPhoto distance={26} mobileDistance={10}>
                <SafeImage
                  src={EDITORIAL_IMAGES.introCraft}
                  srcSet={cakeSrcSet(EDITORIAL_IMAGES.introCraft)}
                  alt="Sliced pistachio and rosewater buttercream cake garnished with rosebuds"
                  fallbackLabel="Pistachio & Rosewater"
                  width={896}
                  height={1200}
                  sizes="(max-width: 1023px) calc(100vw - 48px), 576px"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[280px] sm:h-[380px] lg:h-[460px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </ParallaxPhoto>
            </PhotoUnveil>
          </div>
          <ScrollReveal className="lg:col-span-6 flex flex-col gap-5 lg:pl-8" delay={0.1}>
            <span className="text-label-editorial text-cocoa">Our Philosophy</span>
            <h2 className="text-section-fluid text-chocolate text-balance">
              Not Just Cake. A Little Piece of Happiness.
            </h2>
            <GoldDividerDraw className="w-16 h-px bg-gold" />
            <p className="text-[15px] md:text-[16px] leading-[1.65] text-cocoa max-w-prose">
              Every cake tells a story. From carefully selected ingredients to the final finishing
              touch, we create something special for every occasion.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('home', 'our-story')}
                className="inline-flex items-center gap-2 text-label-editorial text-wine border-b border-wine pb-1 transition-colors hover:text-chocolate hover:border-chocolate cursor-pointer"
              >
                <span>Explore Our Story</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 03. Signature Cake Collection (All 22 Cakes) */}
      <section
        id="collection"
        className="relative py-16 md:py-24 lg:py-28 scroll-mt-20"
      >
        <GoldDividerDraw className="absolute top-0 left-0 right-0 w-full h-px bg-gold/40" />
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="text-label-editorial text-cocoa">Our Collection</span>
              <h2 className="text-section-fluid text-chocolate text-balance">
                Made to Make Every Moment Special.
              </h2>
            </div>
            <p className="text-[15px] md:text-[16px] leading-[1.65] text-cocoa max-w-sm">
              Discover our collection of handcrafted flavours, baked to order in small batches.
            </p>
          </ScrollReveal>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter cakes by flavour family"
            className="flex items-center gap-6 overflow-x-auto pb-4 mb-10 border-b border-gold/40"
          >
            {CATEGORIES.map((category) => {
              const isActive = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative text-label-editorial whitespace-nowrap shrink-0 pb-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-wine'
                      : 'text-cocoa hover:text-chocolate'
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="collectionTabUnderline"
                      transition={{ duration: 0.35, ease: LUXE_EASE }}
                      className="absolute left-0 right-0 bottom-0 h-px bg-wine"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Editorial Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-14 items-start">
            {filteredCakes.map((cake, idx) => (
              <motion.article
                key={cake.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.52,
                  delay: Math.min((idx % 3) * 0.06, 0.14),
                  ease: LUXE_EASE,
                }}
                onClick={() => onSelectCake(cake)}
                className="group flex flex-col gap-3 cursor-pointer"
              >
                <div className="overflow-hidden rounded-[2px] bg-blush/40">
                  <SafeImage
                    src={cake.img}
                    srcSet={cakeSrcSet(cake.img)}
                    alt={`${cake.name} cake`}
                    fallbackLabel={cake.name}
                    width={896}
                    height={1200}
                    sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) calc(50vw - 40px), 384px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[300px] sm:h-[320px] lg:h-[360px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-3 pt-1">
                  <h3 className="text-cake-title text-chocolate group-hover:text-wine transition-colors">
                    {cake.name}
                  </h3>
                  <span className="text-[14px] md:text-[15px] text-cocoa tabular-nums whitespace-nowrap shrink-0">
                    From {formatINR(cake.pricePerKg)} / KG
                  </span>
                </div>
                <p className="text-[15px] leading-[1.6] text-cocoa flex-1">{cake.shortDesc}</p>
                <div className="pt-1 overflow-hidden">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCake(cake);
                    }}
                    className="inline-flex items-center gap-1.5 text-label-editorial text-wine border-b border-wine pb-0.5 cursor-pointer transition-all duration-300 ease-out md:translate-y-2 md:opacity-75 md:group-hover:translate-y-0 md:group-hover:opacity-100 group-hover:text-chocolate group-hover:border-chocolate active:scale-95"
                  >
                    <span>Order Now</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          <ScrollReveal className="mt-14 pt-8 relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <GoldDividerDraw className="absolute top-0 left-0 right-0 w-full h-px bg-gold/50" />
            <span className="text-[13px] text-cocoa tabular-nums">
              Showing {filteredCakes.length} of {CAKES.length} signature flavours · Available in 0.5
              KG, 1 KG, 1.5 KG &amp; 2 KG
            </span>
            <button
              type="button"
              onClick={() => onNavigate('custom')}
              className="btn-wipe-outline inline-flex items-center justify-center bg-transparent text-chocolate px-7 py-3 rounded-[2px] border border-cocoa text-label-editorial whitespace-nowrap cursor-pointer"
            >
              Request a Custom Cake
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* 04. Custom Cake Blush Section */}
      <section
        id="custom-cakes"
        className="relative bg-blush text-on-blush py-16 md:py-24 lg:py-28 scroll-mt-20"
      >
        <GoldDividerDraw className="absolute top-0 left-0 right-0 w-full h-px bg-gold/40" />
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <ScrollReveal className="lg:col-span-6 flex flex-col gap-5">
            <span className="text-label-editorial text-cocoa">Made Just For You</span>
            <h2 className="text-section-fluid text-chocolate text-balance">
              Your Vision. Our Creation.
            </h2>
            <GoldDividerDraw className="w-16 h-px bg-gold" />
            <p className="text-[15px] md:text-[16px] leading-[1.65] text-cocoa max-w-prose">
              Have something special in mind? Let us create a cake that is uniquely yours—tailored
              in flavour, shape, and decoration for weddings, birthdays, and family gatherings.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('custom')}
                className="btn-wipe-wine w-full sm:w-auto inline-flex items-center justify-center bg-wine text-on-wine px-8 py-3.5 rounded-[2px] border border-wine text-label-editorial whitespace-nowrap cursor-pointer"
              >
                Design Your Cake
              </button>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-6">
            <PhotoUnveil delay={0.1}>
              <div className="border border-gold/80 p-3 sm:p-4 rounded-t-full bg-cream/65 editorial-shadow group">
                <ParallaxPhoto
                  distance={28}
                  mobileDistance={10}
                  className="rounded-t-full border border-gold/25"
                >
                  <SafeImage
                    src={EDITORIAL_IMAGES.customCelebration}
                    srcSet={cakeSrcSet(EDITORIAL_IMAGES.customCelebration)}
                    alt="Spanish Delight almond praline cake crowned with spun caramel sugar"
                    fallbackLabel="Spanish Delight"
                    width={896}
                    height={1200}
                    sizes="(max-width: 1023px) calc(100vw - 48px), 544px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[340px] sm:h-[440px] lg:h-[520px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </ParallaxPhoto>
              </div>
            </PhotoUnveil>
          </div>
        </div>
        <GoldDividerDraw className="absolute bottom-0 left-0 right-0 w-full h-px bg-gold/40" />
      </section>

      {/* 05. Why Choose Us Section — Velvet Espresso Anchor Band */}
      <section className="relative bg-chocolate text-on-chocolate py-16 md:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal className="max-w-2xl mb-10 md:mb-14">
            <span className="text-label-editorial text-gold">The Atelier Standard</span>
            <h2 className="text-section-fluid text-cream text-balance mt-2">
              The Little Things Make It Special.
            </h2>
          </ScrollReveal>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 pt-8 md:pt-10">
            <GoldDividerDraw className="absolute top-0 left-0 right-0 w-full h-px bg-gold/40" />

            <ScrollReveal delay={0.04} className="flex flex-col gap-3 pb-6 md:pb-0 border-b md:border-b-0 border-gold/25 lg:pr-4">
              <Wheat className="w-7 h-7 text-gold" strokeWidth={1.35} aria-hidden="true" />
              <h3 className="text-cake-title text-cream">Freshly Baked</h3>
              <p className="text-[15px] leading-[1.65] text-cream/75">
                Baked fresh to order before pickup or delivery—never frozen.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="flex flex-col gap-3 pb-6 md:pb-0 border-b md:border-b-0 lg:border-l border-gold/25 lg:pl-6 lg:pr-4">
              <Sparkles className="w-7 h-7 text-gold" strokeWidth={1.35} aria-hidden="true" />
              <h3 className="text-cake-title text-cream">Premium Ingredients</h3>
              <p className="text-[15px] leading-[1.65] text-cream/75">
                Real chocolate, vanilla pods, fresh cream, and seasonal fruit.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.16} className="flex flex-col gap-3 pb-6 md:pb-0 border-b md:border-b-0 lg:border-l border-gold/25 lg:pl-6 lg:pr-4">
              <Brush className="w-7 h-7 text-gold" strokeWidth={1.35} aria-hidden="true" />
              <h3 className="text-cake-title text-cream">Handcrafted Details</h3>
              <p className="text-[15px] leading-[1.65] text-cream/75">
                Finished by hand with smooth buttercream, chocolate curls, and simple garnishes.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.22} className="flex flex-col gap-3 lg:border-l border-gold/25 lg:pl-6">
              <CakeSlice className="w-7 h-7 text-gold" strokeWidth={1.35} aria-hidden="true" />
              <h3 className="text-cake-title text-cream">Made for Every Celebration</h3>
              <p className="text-[15px] leading-[1.65] text-cream/75">
                Sized and decorated to suit birthdays, anniversaries, and weddings.
              </p>
            </ScrollReveal>
          </div>
        </div>
        <GoldDividerDraw className="absolute bottom-0 left-0 right-0 w-full h-px bg-gold/40" />
      </section>

      {/* 06. Cake Gallery Preview */}
      <section
        id="gallery"
        className="relative py-16 md:py-24 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <span className="text-label-editorial text-cocoa">Gallery</span>
              <h2 className="text-section-fluid text-chocolate mt-2">
                A Gallery of Sweet Moments.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-label-editorial text-wine border-b border-wine pb-0.5 self-start sm:self-auto hover:text-chocolate hover:border-chocolate transition-colors cursor-pointer"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-stretch">
            <PhotoUnveil className="md:col-span-5">
              <button
                type="button"
                onClick={() => onOpenGalleryItem(3)}
                className="w-full h-full overflow-hidden rounded-[2px] bg-blush group cursor-pointer block"
                aria-label="Inspect Spanish Delight praline cake"
              >
                <ParallaxPhoto distance={24} mobileDistance={8} className="h-full">
                  <SafeImage
                    src={GALLERY_ITEMS[3].src}
                    srcSet={cakeSrcSet(GALLERY_ITEMS[3].src)}
                    alt={GALLERY_ITEMS[3].alt}
                    fallbackLabel={GALLERY_ITEMS[3].title}
                    width={896}
                    height={1200}
                    sizes="(max-width: 767px) calc(100vw - 48px), 460px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[360px] md:h-[520px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </ParallaxPhoto>
              </button>
            </PhotoUnveil>
            <div className="md:col-span-4 flex flex-col gap-5 md:gap-6">
              <PhotoUnveil delay={0.08} className="flex-1">
                <button
                  type="button"
                  onClick={() => onOpenGalleryItem(2)}
                  className="w-full h-full overflow-hidden rounded-[2px] bg-blush group cursor-pointer block"
                  aria-label="Inspect rich chocolate truffle mirror glaze cake"
                >
                  <SafeImage
                    src={GALLERY_ITEMS[2].src}
                    srcSet={cakeSrcSet(GALLERY_ITEMS[2].src)}
                    alt={GALLERY_ITEMS[2].alt}
                    fallbackLabel={GALLERY_ITEMS[2].title}
                    width={896}
                    height={1200}
                    sizes="(max-width: 767px) calc(100vw - 48px), 360px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[240px] md:h-[248px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>
              </PhotoUnveil>
              <PhotoUnveil delay={0.14} className="flex-1">
                <button
                  type="button"
                  onClick={() => onOpenGalleryItem(4)}
                  className="w-full h-full overflow-hidden rounded-[2px] bg-blush group cursor-pointer block"
                  aria-label="Inspect pistachio rosewater buttercream cake"
                >
                  <SafeImage
                    src={GALLERY_ITEMS[4].src}
                    srcSet={cakeSrcSet(GALLERY_ITEMS[4].src)}
                    alt={GALLERY_ITEMS[4].alt}
                    fallbackLabel={GALLERY_ITEMS[4].title}
                    width={896}
                    height={1200}
                    sizes="(max-width: 767px) calc(100vw - 48px), 360px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[240px] md:h-[248px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>
              </PhotoUnveil>
            </div>
            <div className="md:col-span-3 flex flex-col gap-5 md:gap-6">
              <PhotoUnveil delay={0.12}>
                <button
                  type="button"
                  onClick={() => onOpenGalleryItem(5)}
                  className="w-full overflow-hidden rounded-[2px] bg-blush group cursor-pointer block"
                  aria-label="Inspect red velvet cream cheese cake"
                >
                  <SafeImage
                    src={GALLERY_ITEMS[5].src}
                    srcSet={cakeSrcSet(GALLERY_ITEMS[5].src)}
                    alt={GALLERY_ITEMS[5].alt}
                    fallbackLabel={GALLERY_ITEMS[5].title}
                    width={896}
                    height={1200}
                    sizes="(max-width: 767px) calc(100vw - 48px), 270px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[240px] md:h-[310px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>
              </PhotoUnveil>
              <PhotoUnveil delay={0.18} className="flex-1">
                <button
                  type="button"
                  onClick={() => onOpenGalleryItem(1)}
                  className="w-full h-full overflow-hidden rounded-[2px] bg-blush group cursor-pointer block"
                  aria-label="Inspect Alphonso mango rose cake"
                >
                  <SafeImage
                    src={GALLERY_ITEMS[1].src}
                    srcSet={cakeSrcSet(GALLERY_ITEMS[1].src)}
                    alt={GALLERY_ITEMS[1].alt}
                    fallbackLabel={GALLERY_ITEMS[1].title}
                    width={896}
                    height={1200}
                    sizes="(max-width: 767px) calc(100vw - 48px), 270px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[200px] md:h-[186px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>
              </PhotoUnveil>
            </div>
          </div>
        </div>
        <GoldDividerDraw className="absolute bottom-0 left-0 right-0 w-full h-px bg-gold/40" />
      </section>

      {/* 07. About Us / Our Story Section */}
      <section
        id="our-story"
        className="relative py-16 md:py-24 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-5">
            <span className="text-label-editorial text-cocoa">Our Story</span>
            <h2 className="text-section-fluid text-chocolate text-balance">
              Made With Passion. Shared With Love.
            </h2>
            <GoldDividerDraw className="w-16 h-px bg-gold" />
            <p className="text-[15px] md:text-[16px] leading-[1.65] text-cocoa">
              Maison Crème bakes every cake from scratch in small batches. We keep our sweetness
              balanced and never rush the frosting.
            </p>
            <p className="text-[15px] md:text-[16px] leading-[1.65] text-cocoa">
              Using real butter, dark chocolate, and fresh cream, we make celebration cakes that
              look thoughtful and taste even better.
            </p>
          </ScrollReveal>
          <div className="lg:col-span-7">
            <PhotoUnveil delay={0.1} className="rounded-[2px] bg-blush">
              <ParallaxPhoto distance={26} mobileDistance={10}>
                <SafeImage
                  src={EDITORIAL_IMAGES.aboutAtelier}
                  srcSet={cakeSrcSet(EDITORIAL_IMAGES.aboutAtelier)}
                  alt="Nutty Bubble praline cake on the sunlit Maison Crème bakery counter"
                  fallbackLabel="Maison Crème Atelier"
                  width={896}
                  height={1200}
                  sizes="(max-width: 1023px) calc(100vw - 48px), 664px"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[280px] sm:h-[380px] lg:h-[460px] object-cover"
                />
              </ParallaxPhoto>
            </PhotoUnveil>
          </div>
        </div>
        <GoldDividerDraw className="absolute bottom-0 left-0 right-0 w-full h-px bg-gold/40" />
      </section>

      {/* 08. Contact & Atelier Location */}
      <section id="contact" className="py-16 md:py-24 lg:py-28 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <ScrollReveal className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <span className="text-label-editorial text-cocoa block mb-2">
                Visit &amp; Order
              </span>
              <h2 className="text-section-fluid text-chocolate text-balance">
                Let Us Bake for Your Next Celebration.
              </h2>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5">
              <GoldDividerDraw className="absolute top-0 left-0 right-0 w-full h-px bg-gold/50" />
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">
                  Phone &amp; WhatsApp
                </span>
                <p className="text-[15px] md:text-base text-chocolate tabular-nums">
                  {ATELIER_INFO.phoneDisplay}
                </p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">Opening Hours</span>
                <p className="text-[15px] md:text-base text-chocolate">{ATELIER_INFO.hours}</p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">
                  Atelier Location
                </span>
                <p className="text-[15px] md:text-base text-chocolate">{ATELIER_INFO.location}</p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">Instagram</span>
                <p className="text-[15px] md:text-base text-chocolate">{ATELIER_INFO.instagram}</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${ATELIER_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wipe-wine w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-wine text-on-wine px-8 py-3.5 rounded-[2px] border border-wine text-label-editorial whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                <span>Talk to Us on WhatsApp</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="lg:col-span-6">
            <div className="bg-blush/60 border border-gold/60 rounded-[2px] p-10 md:p-14 flex flex-col items-center justify-center text-center min-h-[340px] md:min-h-[380px] gap-4">
              <MapPin className="w-10 h-10 text-wine" strokeWidth={1.4} aria-hidden="true" />
              <h3 className="text-cake-title text-chocolate">
                {ATELIER_INFO.brandName} Atelier
              </h3>
              <p className="text-[15px] md:text-base text-cocoa max-w-xs">
                {ATELIER_INFO.location} · Pickup by appointment &amp; local delivery
              </p>
              <a
                href={ATELIER_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-label-editorial text-wine border-b border-wine pb-0.5 mt-1 hover:text-chocolate hover:border-chocolate transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
