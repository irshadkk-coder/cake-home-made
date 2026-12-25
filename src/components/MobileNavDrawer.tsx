import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { ATELIER_INFO } from '../data/cakes';
import { AppView } from '../types';
import { LUXE_EASE } from './MotionPrimitives';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

const LINKS: Array<{ num: string; label: string; view: AppView; sectionId?: string }> = [
  { num: '01', label: 'Home', view: 'home', sectionId: 'home' },
  { num: '02', label: 'Our Cakes', view: 'home', sectionId: 'collection' },
  { num: '03', label: 'Custom Cakes', view: 'custom' },
  { num: '04', label: 'Our Story', view: 'home', sectionId: 'our-story' },
  { num: '05', label: 'Gallery', view: 'gallery' },
];

export function MobileNavDrawer({ isOpen, onClose, onNavigate }: MobileNavDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    onClose();
    onNavigate(view, sectionId);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-nav-drawer"
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: '0%' }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ duration: 0.36, ease: LUXE_EASE }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-chocolate text-on-chocolate flex flex-col justify-between px-6 py-6 overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-gold/40 pb-5">
            <span className="font-display-serif text-2xl font-medium text-gold">
              {ATELIER_INFO.brandName}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-[2px] border border-gold/50 text-cream transition-all hover:bg-gold hover:text-chocolate active:scale-95"
            >
              <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          {/* Staggered Editorial Navigation Links */}
          <motion.nav
            aria-label="Mobile menu links"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.065, delayChildren: 0.14 },
              },
            }}
            className="flex flex-col gap-6 py-10"
          >
            {LINKS.map((link) => (
              <motion.button
                key={link.num}
                type="button"
                variants={{
                  hidden: { opacity: 0, x: 24 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.42, ease: LUXE_EASE },
                  },
                }}
                onClick={() => handleLinkClick(link.view, link.sectionId)}
                className="flex items-baseline justify-between border-b border-gold/25 pb-4 text-left group cursor-pointer active:scale-[0.98] transition-transform"
              >
                <span className="font-display-serif text-4xl text-cream transition-colors group-hover:text-gold">
                  {link.label}
                </span>
                <span className="text-label-editorial text-gold tabular-nums">{link.num}</span>
              </motion.button>
            ))}
          </motion.nav>

          {/* Bottom Concierge Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.42, ease: LUXE_EASE }}
            className="flex flex-col gap-3 border-t border-gold/40 pt-6"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'collection')}
              className="btn-wipe-wine w-full inline-flex items-center justify-center bg-wine text-on-wine py-3.5 rounded-[2px] border border-wine text-label-editorial"
            >
              Order Now
            </button>
            <a
              href={`https://wa.me/${ATELIER_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-transparent text-gold py-3.5 rounded-[2px] border border-gold/60 text-label-editorial transition-colors hover:bg-gold hover:text-chocolate active:scale-[0.97]"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span>WhatsApp Concierge</span>
            </a>
            <p className="text-[13px] text-cream/70 text-center pt-1">{ATELIER_INFO.hours}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
