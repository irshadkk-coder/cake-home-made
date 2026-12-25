import { MouseEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cakeSrcSet, GALLERY_ITEMS } from '../data/cakes';
import { LUXE_EASE, PhotoUnveil, ScrollReveal } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface GalleryViewProps {
  activeLightboxIndex: number | null;
  onOpenLightbox: (index: number) => void;
  onCloseLightbox: () => void;
}

interface OriginOffset {
  x: number;
  y: number;
  scale: number;
}

export function GalleryView({
  activeLightboxIndex,
  onOpenLightbox,
  onCloseLightbox,
}: GalleryViewProps) {
  const [originOffset, setOriginOffset] = useState<OriginOffset>({ x: 0, y: 0, scale: 0.86 });

  useEffect(() => {
    if (activeLightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseLightbox();
      } else if (e.key === 'ArrowLeft') {
        setOriginOffset({ x: -36, y: 0, scale: 0.96 });
        onOpenLightbox((activeLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      } else if (e.key === 'ArrowRight') {
        setOriginOffset({ x: 36, y: 0, scale: 0.96 });
        onOpenLightbox((activeLightboxIndex + 1) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeLightboxIndex, onOpenLightbox, onCloseLightbox]);

  const handleOpenFromThumb = (index: number, e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const vx = window.innerWidth / 2;
    const vy = window.innerHeight / 2;
    const approxScale = Math.max(0.32, Math.min(0.65, rect.width / Math.min(896, window.innerWidth * 0.9)));
    setOriginOffset({
      x: cx - vx,
      y: cy - vy,
      scale: approxScale,
    });
    onOpenLightbox(index);
  };

  const activeItem =
    activeLightboxIndex !== null ? GALLERY_ITEMS[activeLightboxIndex] : null;

  return (
    <div className="max-w-7xl mx-auto w-full px-6 md:px-16 py-10 md:py-16">
      <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gold/50 pb-6 mb-10 md:mb-14">
        <div>
          <span className="text-label-editorial text-cocoa block mb-2">Gallery</span>
          <h1 className="text-section-fluid text-chocolate">A Gallery of Sweet Moments.</h1>
        </div>
        <span className="text-[13px] text-cocoa">Click any photograph to open lightbox</span>
      </ScrollReveal>

      {/* Asymmetric Masonry Grid matching Desktop_Gallery.html */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Column 1 */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <PhotoUnveil>
            <button
              type="button"
              onClick={(e) => handleOpenFromThumb(0, e)}
              className="group w-full overflow-hidden rounded-[2px] bg-blush/40 text-left cursor-pointer block"
            >
              <SafeImage
                src={GALLERY_ITEMS[0].src}
                srcSet={cakeSrcSet(GALLERY_ITEMS[0].src)}
                alt={GALLERY_ITEMS[0].alt}
                fallbackLabel={GALLERY_ITEMS[0].title}
                width={896}
                height={1200}
                sizes="(max-width: 767px) calc(100vw - 48px), 460px"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-[360px] md:h-[520px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>
          </PhotoUnveil>
          <PhotoUnveil delay={0.08}>
            <button
              type="button"
              onClick={(e) => handleOpenFromThumb(1, e)}
              className="group w-full overflow-hidden rounded-[2px] bg-blush/40 text-left cursor-pointer block"
            >
              <SafeImage
                src={GALLERY_ITEMS[1].src}
                srcSet={cakeSrcSet(GALLERY_ITEMS[1].src)}
                alt={GALLERY_ITEMS[1].alt}
                fallbackLabel={GALLERY_ITEMS[1].title}
                width={896}
                height={1200}
                sizes="(max-width: 767px) calc(100vw - 48px), 460px"
                loading="lazy"
                decoding="async"
                className="w-full h-[260px] md:h-[300px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>
          </PhotoUnveil>
        </div>

        {/* Column 2 */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <PhotoUnveil delay={0.06}>
            <button
              type="button"
              onClick={(e) => handleOpenFromThumb(2, e)}
              className="group w-full overflow-hidden rounded-[2px] bg-blush/40 text-left cursor-pointer block"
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
                className="w-full h-[300px] md:h-[340px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>
          </PhotoUnveil>
          <PhotoUnveil delay={0.14}>
            <button
              type="button"
              onClick={(e) => handleOpenFromThumb(3, e)}
              className="group w-full overflow-hidden rounded-[2px] bg-blush/40 text-left cursor-pointer block"
            >
              <SafeImage
                src={GALLERY_ITEMS[3].src}
                srcSet={cakeSrcSet(GALLERY_ITEMS[3].src)}
                alt={GALLERY_ITEMS[3].alt}
                fallbackLabel={GALLERY_ITEMS[3].title}
                width={896}
                height={1200}
                sizes="(max-width: 767px) calc(100vw - 48px), 360px"
                loading="lazy"
                decoding="async"
                className="w-full h-[360px] md:h-[480px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>
          </PhotoUnveil>
        </div>

        {/* Column 3 */}
        <div className="md:col-span-3 flex flex-col gap-6">
          <PhotoUnveil delay={0.1}>
            <button
              type="button"
              onClick={(e) => handleOpenFromThumb(4, e)}
              className="group w-full overflow-hidden rounded-[2px] bg-blush/40 text-left cursor-pointer block"
            >
              <SafeImage
                src={GALLERY_ITEMS[4].src}
                srcSet={cakeSrcSet(GALLERY_ITEMS[4].src)}
                alt={GALLERY_ITEMS[4].alt}
                fallbackLabel={GALLERY_ITEMS[4].title}
                width={896}
                height={1200}
                sizes="(max-width: 767px) calc(100vw - 48px), 270px"
                loading="lazy"
                decoding="async"
                className="w-full h-[240px] md:h-[260px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>
          </PhotoUnveil>
          <PhotoUnveil delay={0.16}>
            <button
              type="button"
              onClick={(e) => handleOpenFromThumb(5, e)}
              className="group w-full overflow-hidden rounded-[2px] bg-blush/40 text-left cursor-pointer block"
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
                className="w-full h-[240px] md:h-[260px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>
          </PhotoUnveil>
          <PhotoUnveil delay={0.22}>
            <button
              type="button"
              onClick={(e) => handleOpenFromThumb(6, e)}
              className="group w-full overflow-hidden rounded-[2px] bg-blush/40 text-left cursor-pointer block"
            >
              <SafeImage
                src={GALLERY_ITEMS[6].src}
                srcSet={cakeSrcSet(GALLERY_ITEMS[6].src)}
                alt={GALLERY_ITEMS[6].alt}
                fallbackLabel={GALLERY_ITEMS[6].title}
                width={896}
                height={1200}
                sizes="(max-width: 767px) calc(100vw - 48px), 270px"
                loading="lazy"
                decoding="async"
                className="w-full h-[260px] md:h-[276px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </button>
          </PhotoUnveil>
        </div>
      </div>

      {/* Interactive Lightbox Dialog Expanding Outward from Clicked Photo */}
      <AnimatePresence>
        {activeItem && activeLightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: LUXE_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={(e) => {
              if (e.target === e.currentTarget) onCloseLightbox();
            }}
            className="fixed inset-0 z-50 bg-chocolate/85 backdrop-blur-[3px] flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              key="gallery-lightbox-frame"
              initial={{
                opacity: 0,
                x: originOffset.x,
                y: originOffset.y,
                scale: originOffset.scale,
              }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.42, ease: LUXE_EASE }}
              className="bg-chocolate text-cream p-5 md:p-8 max-w-4xl w-full rounded-[2px] border border-gold/50 flex flex-col gap-5"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-gold/40">
                <div>
                  <span className="font-display-serif text-2xl md:text-[28px] text-gold block">
                    {activeItem.title}
                  </span>
                  <span className="text-[13px] text-cream/75 mt-1 block">{activeItem.caption}</span>
                </div>
                <button
                  type="button"
                  onClick={onCloseLightbox}
                  aria-label="Close lightbox"
                  className="p-2 rounded-[2px] border border-gold/40 text-cream hover:bg-gold hover:text-chocolate active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-3 md:gap-5">
                <button
                  type="button"
                  onClick={() => {
                    setOriginOffset({ x: -24, y: 0, scale: 0.98 });
                    onOpenLightbox(
                      (activeLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    );
                  }}
                  aria-label="Previous image"
                  className="p-2.5 md:p-3 rounded-[2px] border border-gold/50 text-cream hover:bg-gold hover:text-chocolate active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                </button>

                <div className="flex-1 overflow-hidden rounded-[2px] bg-chocolate/60 flex items-center justify-center relative">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.src}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: LUXE_EASE }}
                      className="w-full"
                    >
                      <SafeImage
                        src={activeItem.src}
                        srcSet={cakeSrcSet(activeItem.src)}
                        alt={activeItem.alt}
                        fallbackLabel={activeItem.title}
                        width={896}
                        height={1200}
                        sizes="(max-width: 767px) 92vw, 800px"
                        loading="eager"
                        fetchPriority="high"
                        decoding="sync"
                        className="w-full h-[300px] sm:h-[420px] md:h-[500px] object-contain"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setOriginOffset({ x: 24, y: 0, scale: 0.98 });
                    onOpenLightbox((activeLightboxIndex + 1) % GALLERY_ITEMS.length);
                  }}
                  aria-label="Next image"
                  className="p-2.5 md:p-3 rounded-[2px] border border-gold/50 text-cream hover:bg-gold hover:text-chocolate active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <div className="text-center text-label-editorial text-cream/70 tabular-nums">
                {activeLightboxIndex + 1} / {GALLERY_ITEMS.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
