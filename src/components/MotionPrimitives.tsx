import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { CAKES, formatINR } from '../data/cakes';

export const LUXE_EASE = [0.22, 1, 0.36, 1] as const;

export function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);

  return isMobile;
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: LUXE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface GoldDividerDrawProps {
  className?: string;
  delay?: number;
}

/** Accent gold bar or full-width hairline that draws from left to right on scroll. */
export function GoldDividerDraw({ className = 'w-16 h-px bg-gold', delay = 0.08 }: GoldDividerDrawProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, delay, ease: LUXE_EASE }}
      style={{ transformOrigin: '0% 50%' }}
      className={className}
    />
  );
}

interface PhotoUnveilProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Reveals imagery cleanly from bottom to top using clip-path inset. */
export function PhotoUnveil({ children, className = '', delay = 0 }: PhotoUnveilProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.82, delay, ease: LUXE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhotoProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  mobileDistance?: number;
}

/** Smooth scroll-linked vertical parallax; gentler on phones and disabled for reduced motion. */
export function ParallaxPhoto({
  children,
  className = '',
  distance = 28,
  mobileDistance = 10,
}: ParallaxPhotoProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isMobile = useIsMobile();
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const shift = prefersReduced ? 0 : isMobile ? mobileDistance : distance;
  const y = useTransform(scrollYProgress, [0, 1], [-shift, shift]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale: prefersReduced ? 1 : isMobile ? 1.05 : 1.1 }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface AnimatedPriceProps {
  value: number;
  className?: string;
}

/** Smoothly counts INR totals whenever weight or item changes. */
export function AnimatedPrice({ value, className = '' }: AnimatedPriceProps) {
  const prefersReduced = useReducedMotion();
  const motionVal = useMotionValue(value);
  const [displayValue, setDisplayValue] = useState(value);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current || prefersReduced) {
      isFirst.current = false;
      motionVal.set(value);
      setDisplayValue(value);
      return;
    }

    const controls = animate(motionVal, value, {
      duration: 0.36,
      ease: LUXE_EASE,
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [value, motionVal, prefersReduced]);

  return <span className={className}>{formatINR(displayValue)}</span>;
}

/** Whisper-thin slow scrolling strip of signature flavour names directly below the hero. */
export function FlavourMarquee() {
  const names = CAKES.map((c) => c.name);

  return (
    <div
      aria-label="Signature cake flavours"
      className="bg-cream border-b border-gold/40 py-3.5 overflow-hidden select-none"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1}
            className="flex items-center shrink-0 gap-8 pr-8"
          >
            {names.map((name) => (
              <span key={`${copyIdx}-${name}`} className="inline-flex items-center gap-8 shrink-0">
                <span className="font-display-serif italic text-[17px] md:text-[18px] tracking-[0.01em] text-cocoa whitespace-nowrap">
                  {name}
                </span>
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rotate-45 bg-gold/75 shrink-0"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
