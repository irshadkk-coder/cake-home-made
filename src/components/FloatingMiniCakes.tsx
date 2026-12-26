import type { CSSProperties } from 'react';

interface CakeSliceConfig {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotate: number;
  opacity: number;
  desktopOnly?: boolean;
}

const CAKE_SLICES: CakeSliceConfig[] = [
  { left: '4%', size: 24, duration: 24, delay: -4, drift: 20, rotate: 12, opacity: 0.62 },
  { left: '13%', size: 19, duration: 21, delay: -13, drift: -16, rotate: -14, opacity: 0.56 },
  { left: '21%', size: 22, duration: 26, delay: -8, drift: 15, rotate: 10, opacity: 0.54, desktopOnly: true },
  { left: '30%', size: 26, duration: 29, delay: -19, drift: -22, rotate: -10, opacity: 0.6 },
  { left: '39%', size: 18, duration: 22, delay: -2, drift: 18, rotate: 15, opacity: 0.55, desktopOnly: true },
  { left: '48%', size: 23, duration: 25, delay: -15, drift: -14, rotate: -12, opacity: 0.58 },
  { left: '57%', size: 20, duration: 23, delay: -6, drift: 22, rotate: 11, opacity: 0.54, desktopOnly: true },
  { left: '66%', size: 26, duration: 30, delay: -22, drift: -18, rotate: -14, opacity: 0.64 },
  { left: '74%', size: 19, duration: 20, delay: -11, drift: 14, rotate: 13, opacity: 0.56 },
  { left: '82%', size: 24, duration: 27, delay: -17, drift: -20, rotate: -11, opacity: 0.6, desktopOnly: true },
  { left: '90%', size: 21, duration: 24, delay: -5, drift: 16, rotate: 14, opacity: 0.6 },
  { left: '95%', size: 19, duration: 22, delay: -14, drift: -15, rotate: -12, opacity: 0.55, desktopOnly: true },
];

function CakeSliceSvg() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-full h-full drop-shadow-[0_1px_2px_rgba(27,17,14,0.08)]">
      {/* Top creamy frosting wedge */}
      <path
        d="M5 17.6L26.2 10.6C28.4 11.4 30.1 13 30.8 15.2L5 17.6Z"
        fill="#FFFDF9"
        stroke="#B68E4C"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Back curved frosting crust */}
      <path
        d="M30.8 15.2C31.3 17.2 31.3 24.4 30.6 26.8C29.8 27.6 28.4 28.1 27.2 28.2V16.8L30.8 15.2Z"
        fill="#F4E9DA"
        stroke="#B68E4C"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />

      {/* Front triangular cut face: golden sponge + cream layers */}
      {/* Top golden sponge layer */}
      <path d="M5 17.6L27.2 16.8V20.4H5V17.6Z" fill="#F5C76B" />
      {/* Middle vanilla cream layer */}
      <path d="M5 20.4H27.2V23.2H5V20.4Z" fill="#FFF9F0" />
      {/* Subtle strawberry jam accent inside cream */}
      <path d="M5.4 21.8H26.8" stroke="#E78A8E" strokeWidth="0.9" strokeOpacity="0.65" />
      {/* Bottom golden sponge layer */}
      <path d="M5 23.2H27.2V27.2C27.2 27.8 26.7 28.2 26.1 28.2H6.1C5.5 28.2 5 27.8 5 27.2V23.2Z" fill="#EBB454" />
      {/* Bottom cream base rim */}
      <path d="M5.2 27.1H27" stroke="#FFF9F0" strokeWidth="1.2" strokeLinecap="round" />

      {/* Outer crisp outline of front face */}
      <path
        d="M5 17.6L27.2 16.8V27.2C27.2 27.8 26.7 28.2 26.1 28.2H6.1C5.5 28.2 5 27.8 5 27.2V17.6Z"
        stroke="#8C6239"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />

      {/* Subtle sponge crumb dots */}
      <circle cx="11" cy="19" r="0.45" fill="#C4882E" fillOpacity="0.55" />
      <circle cx="18.5" cy="18.6" r="0.45" fill="#C4882E" fillOpacity="0.55" />
      <circle cx="23.5" cy="19.1" r="0.4" fill="#C4882E" fillOpacity="0.55" />
      <circle cx="9.5" cy="25.3" r="0.45" fill="#B57922" fillOpacity="0.55" />
      <circle cx="16" cy="24.8" r="0.45" fill="#B57922" fillOpacity="0.55" />
      <circle cx="22.5" cy="25.5" r="0.45" fill="#B57922" fillOpacity="0.55" />

      {/* Whipped cream dollop on top */}
      <path
        d="M14.8 14.3C14.8 12.9 16.1 12 17.6 12C18.4 11.1 20.1 11.1 21 12C22.4 12.1 23.4 13.1 23.3 14.4C21.2 15 17.4 15.1 14.8 14.3Z"
        fill="#FFFDF9"
        stroke="#D8C6B0"
        strokeWidth="0.7"
      />

      {/* Plump strawberry topping */}
      <path
        d="M19.2 6.8C21.2 6.8 22.8 8.2 22.6 10.2C22.4 12.1 20.6 13.7 19.2 13.7C17.8 13.7 16 12.1 15.8 10.2C15.6 8.2 17.2 6.8 19.2 6.8Z"
        fill="#D9414E"
        stroke="#A62632"
        strokeWidth="0.75"
      />
      {/* Strawberry highlight & seeds */}
      <ellipse cx="18" cy="9.4" rx="0.75" ry="1.3" transform="rotate(-14 18 9.4)" fill="#F37C85" fillOpacity="0.65" />
      <circle cx="19.6" cy="9.5" r="0.35" fill="#FCE6B4" />
      <circle cx="20.7" cy="10.8" r="0.35" fill="#FCE6B4" />
      <circle cx="18.6" cy="11.5" r="0.35" fill="#FCE6B4" />

      {/* Strawberry green leaf crown */}
      <path
        d="M17.2 7.2C18 6.4 18.8 6.8 19.2 7.4C19.6 6.8 20.4 6.4 21.2 7.2C20.4 7.7 19.8 7.8 19.2 7.6C18.6 7.8 18 7.7 17.2 7.2Z"
        fill="#5C9154"
        stroke="#43703C"
        strokeWidth="0.55"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FloatingMiniCakes() {
  return (
    <div aria-hidden="true" className="floating-cakes-layer">
      {CAKE_SLICES.map((slice, idx) => {
        const style = {
          left: slice.left,
          width: `${slice.size}px`,
          height: `${slice.size}px`,
          animationDuration: `${slice.duration}s`,
          animationDelay: `${slice.delay}s`,
          '--cake-drift': `${slice.drift}px`,
          '--cake-rotate': `${slice.rotate}deg`,
          '--cake-opacity': slice.opacity,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className={`floating-cake ${slice.desktopOnly ? 'hidden sm:block' : ''}`}
          >
            <CakeSliceSvg />
          </span>
        );
      })}
    </div>
  );
}
