import { useEffect, useState } from 'react';
import { Menu, MessageCircle } from 'lucide-react';
import { ATELIER_INFO } from '../data/cakes';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenMobileMenu: () => void;
  onEditOrder?: () => void;
}

export function Header({
  currentView,
  onNavigate,
  onOpenMobileMenu,
  onEditOrder,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (currentView === 'success') {
    return (
      <header className="bg-cream border-b border-gold/50">
        <div className="max-w-7xl mx-auto px-6 md:px-16 h-16 md:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home', 'home')}
            className="font-display-serif text-2xl md:text-[28px] font-medium text-chocolate tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-4"
          >
            {ATELIER_INFO.brandName}
          </button>
          <span className="text-label-editorial text-cocoa whitespace-nowrap shrink-0">
            <span className="hidden sm:inline">WhatsApp Order Handoff</span>
            <span className="sm:hidden">WhatsApp Handoff</span>
          </span>
        </div>
      </header>
    );
  }

  const navItems: Array<{ label: string; view: AppView; sectionId?: string; isActive: boolean }> = [
    { label: 'Home', view: 'home', sectionId: 'home', isActive: currentView === 'home' },
    { label: 'Our Cakes', view: 'home', sectionId: 'collection', isActive: false },
    { label: 'Custom Cakes', view: 'custom', isActive: currentView === 'custom' },
    { label: 'Our Story', view: 'home', sectionId: 'our-story', isActive: false },
    { label: 'Gallery', view: 'gallery', isActive: currentView === 'gallery' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ease-out ${
        isScrolled
          ? 'bg-cream/85 backdrop-blur-md border-gold/40 shadow-[0_10px_28px_-18px_rgba(27,17,14,0.2)]'
          : 'bg-cream/95 backdrop-blur-sm border-gold/50 shadow-none'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between gap-6 md:gap-8 transition-all duration-300 ease-out ${
          isScrolled ? 'h-14 md:h-[64px]' : 'h-16 md:h-20'
        }`}
      >
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home', 'home')}
          className={`font-display-serif font-medium text-chocolate tracking-tight whitespace-nowrap shrink-0 cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-4 ${
            isScrolled ? 'text-[22px] md:text-[24px]' : 'text-2xl md:text-[28px]'
          }`}
        >
          {ATELIER_INFO.brandName}
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.view, item.sectionId)}
              className={`nav-link text-label-editorial whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-4 ${
                item.isActive ? 'text-wine nav-link-active' : 'text-chocolate hover:text-wine'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action & Mobile Controls */}
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          {currentView === 'review' && onEditOrder && (
            <button
              type="button"
              onClick={onEditOrder}
              className="lg:hidden text-label-editorial text-wine border-b border-wine pb-0.5 whitespace-nowrap shrink-0"
            >
              Edit Order
            </button>
          )}

          <a
            href={`https://wa.me/${ATELIER_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message on WhatsApp"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-gold/60 text-chocolate transition-all duration-200 hover:bg-chocolate hover:text-cream hover:border-chocolate active:scale-95 focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-2"
          >
            <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onNavigate('home', 'collection')}
            className={`btn-wipe-wine hidden lg:inline-flex items-center justify-center bg-wine text-on-wine px-5 rounded-[2px] border border-wine text-label-editorial whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-2 ${
              isScrolled ? 'py-2' : 'py-2.5'
            }`}
          >
            Order Now
          </button>

          {!(currentView === 'review' && onEditOrder) && (
            <a
              href={`https://wa.me/${ATELIER_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message on WhatsApp"
              className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-gold/60 text-chocolate transition-colors active:bg-chocolate active:text-cream active:scale-95"
            >
              <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-cocoa/50 text-chocolate transition-colors hover:bg-chocolate hover:text-cream hover:border-chocolate active:scale-95 focus-visible:outline-2 focus-visible:outline-wine focus-visible:outline-offset-2"
          >
            <Menu className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
