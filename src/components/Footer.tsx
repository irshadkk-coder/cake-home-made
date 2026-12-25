import { ATELIER_INFO } from '../data/cakes';
import { AppView } from '../types';

interface FooterProps {
  variant: 'full' | 'compact';
  onNavigate: (view: AppView, sectionId?: string) => void;
}

export function Footer({ variant, onNavigate }: FooterProps) {
  if (variant === 'compact') {
    return (
      <footer className="bg-chocolate text-on-chocolate border-t border-gold mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-8 md:py-10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home', 'home')}
            className="font-display-serif text-2xl font-medium text-gold cursor-pointer"
          >
            {ATELIER_INFO.brandName}
          </button>
          <span className="text-[13px] text-cream/75 text-center sm:text-right">
            © 2026 {ATELIER_INFO.brandName} Atelier · Handcrafted with love
          </span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-chocolate text-on-chocolate border-t border-gold mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 md:pb-14 border-b border-gold/40">
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-display-serif text-[28px] font-medium text-gold">
              {ATELIER_INFO.brandName}
            </span>
            <p className="text-[15px] md:text-base leading-relaxed text-cream/80 max-w-sm">
              Independent cake bakery making custom celebration cakes and classic flavours from
              scratch.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="text-label-editorial text-gold mb-1">Explore</span>
            <button
              type="button"
              onClick={() => onNavigate('home', 'home')}
              className="text-left text-[15px] text-cream/85 hover:text-gold transition-colors w-fit cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'collection')}
              className="text-left text-[15px] text-cream/85 hover:text-gold transition-colors w-fit cursor-pointer"
            >
              Our Cakes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('custom')}
              className="text-left text-[15px] text-cream/85 hover:text-gold transition-colors w-fit cursor-pointer"
            >
              Custom Cakes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'our-story')}
              className="text-left text-[15px] text-cream/85 hover:text-gold transition-colors w-fit cursor-pointer"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="text-left text-[15px] text-cream/85 hover:text-gold transition-colors w-fit cursor-pointer"
            >
              Gallery
            </button>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5">
            <span className="text-label-editorial text-gold mb-1">Contact</span>
            <span className="text-[15px] text-cream/85 tabular-nums">
              {ATELIER_INFO.phoneDisplay}
            </span>
            <span className="text-[15px] text-cream/85">{ATELIER_INFO.location}</span>
            <div className="flex items-center gap-6 pt-2">
              <a
                href={ATELIER_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-label-editorial text-gold border-b border-gold/60 pb-0.5 hover:text-cream hover:border-cream transition-colors"
              >
                Instagram
              </a>
              <a
                href={`https://wa.me/${ATELIER_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-label-editorial text-gold border-b border-gold/60 pb-0.5 hover:text-cream hover:border-cream transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-[13px] text-cream/70">
            © 2026 {ATELIER_INFO.brandName} Atelier. All rights reserved.
          </span>
          <span className="text-[13px] text-gold">Handcrafted with love</span>
        </div>
      </div>
    </footer>
  );
}
