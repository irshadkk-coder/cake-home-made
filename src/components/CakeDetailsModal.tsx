import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { cakeSrcSet, formatINR, WEIGHT_OPTIONS } from '../data/cakes';
import { Cake, WeightOption } from '../types';
import { AnimatedPrice, LUXE_EASE } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface CakeDetailsModalProps {
  cake: Cake | null;
  initialWeight?: WeightOption;
  onClose: () => void;
  onOrderNow: (cake: Cake, weight: WeightOption) => void;
}

export function CakeDetailsModal({
  cake,
  initialWeight = 1,
  onClose,
  onOrderNow,
}: CakeDetailsModalProps) {
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>(initialWeight);
  const [activeThumbIdx, setActiveThumbIdx] = useState(0);

  useEffect(() => {
    if (cake) {
      setSelectedWeight(initialWeight);
      setActiveThumbIdx(0);
    }
  }, [cake, initialWeight]);

  useEffect(() => {
    if (!cake) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [cake, onClose]);

  const total = cake ? cake.pricePerKg * selectedWeight : 0;
  const activePhoto = cake ? cake.thumbnails[activeThumbIdx] || cake.img : '';

  return (
    <AnimatePresence>
      {cake && (
        <motion.div
          key="cake-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: LUXE_EASE }}
          className="fixed inset-0 z-50 bg-chocolate/65 backdrop-blur-[2px] flex items-end md:items-center justify-center md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cake-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.section
            key={`cake-modal-panel-${cake.id}`}
            initial={{ opacity: 0, y: 44, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.985 }}
            transition={{ duration: 0.36, ease: LUXE_EASE }}
            className="bg-white text-chocolate rounded-t-[4px] md:rounded-[2px] border-t md:border border-gold/60 max-w-4xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
          >
            {/* Mobile Header Image / Desktop Left Column with 3 Thumbnails */}
            <div className="md:col-span-6 bg-cream/60 md:p-6 flex flex-col gap-3 relative">
              <div className="overflow-hidden md:rounded-[2px] bg-blush/40 relative">
                <SafeImage
                  src={activePhoto}
                  srcSet={cakeSrcSet(activePhoto)}
                  alt={`${cake.name} cake view ${activeThumbIdx + 1}`}
                  fallbackLabel={cake.name}
                  width={896}
                  height={1200}
                  sizes="(max-width: 767px) 100vw, 448px"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="w-full h-[270px] sm:h-[320px] md:h-[430px] object-cover transition-opacity duration-200"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close cake details"
                  className="md:hidden absolute top-4 right-4 w-10 h-10 rounded-[2px] bg-white/95 text-chocolate border border-gold/60 flex items-center justify-center active:bg-chocolate active:text-cream active:scale-95 transition-transform"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <div className="hidden md:grid grid-cols-3 gap-3">
                {cake.thumbnails.slice(0, 3).map((thumb, idx) => {
                  const isSelected = idx === activeThumbIdx;
                  return (
                    <button
                      key={`${cake.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveThumbIdx(idx)}
                      aria-label={`View photo ${idx + 1} of ${cake.name}`}
                      className={`overflow-hidden rounded-[2px] border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-wine opacity-100'
                          : 'border-gold/40 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={thumb}
                        srcSet={cakeSrcSet(thumb)}
                        alt={`${cake.name} preview ${idx + 1}`}
                        fallbackLabel={cake.name}
                        width={896}
                        height={1200}
                        sizes="140px"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-20 object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Details, Weight Selector, Smoothly Counting Live Total Price */}
            <div className="md:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4 border-b border-gold/45 pb-4">
                  <div>
                    <span className="text-label-editorial text-cocoa block mb-1">
                      Signature Flavour · {cake.category}
                    </span>
                    <h2
                      id="cake-modal-title"
                      className="font-display-serif text-3xl md:text-4xl font-normal text-chocolate leading-tight"
                    >
                      {cake.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-[2px] border border-cocoa/30 text-chocolate hover:bg-chocolate hover:text-cream hover:border-chocolate active:scale-95 transition-all cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>

                <p className="text-[15px] md:text-base leading-relaxed text-cocoa">
                  {cake.detailDesc}
                </p>

                <div className="flex items-center justify-between py-3.5 border-y border-gold/40">
                  <span className="text-label-editorial text-cocoa">Base Price per KG</span>
                  <span className="font-display-serif text-2xl font-medium text-chocolate tabular-nums">
                    {formatINR(cake.pricePerKg)}
                  </span>
                </div>

                {/* Weight Selector */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-label-editorial text-chocolate">Select Weight</span>
                    <span className="text-[13px] text-cocoa tabular-nums">
                      Selected: {selectedWeight} KG
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {WEIGHT_OPTIONS.map((w) => {
                      const isActive = w === selectedWeight;
                      return (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setSelectedWeight(w)}
                          className={`py-3 rounded-[2px] border text-label-editorial whitespace-nowrap transition-all cursor-pointer tabular-nums active:scale-95 ${
                            isActive
                              ? 'border-wine bg-wine text-on-wine'
                              : 'border-cocoa text-chocolate hover:border-chocolate hover:bg-cream'
                          }`}
                        >
                          {w} KG
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-cocoa tabular-nums pt-0.5">
                    {WEIGHT_OPTIONS.map((w, i) => (
                      <span key={w}>
                        {i > 0 && ' · '}
                        {w} KG = {formatINR(cake.pricePerKg * w)}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              {/* Updated Total Price (Smooth Counting) & Order Now */}
              <div className="border-t border-gold pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex sm:flex-col items-baseline sm:items-start justify-between">
                  <span className="text-label-editorial text-cocoa">
                    Total Price ({selectedWeight} KG)
                  </span>
                  <AnimatedPrice
                    value={total}
                    className="font-display-serif text-4xl font-normal text-chocolate tabular-nums"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onOrderNow(cake, selectedWeight)}
                  className="btn-wipe-wine w-full sm:w-auto inline-flex items-center justify-center bg-wine text-on-wine px-8 py-3.5 rounded-[2px] border border-wine text-label-editorial whitespace-nowrap cursor-pointer"
                >
                  Order Now
                </button>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
