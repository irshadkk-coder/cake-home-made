import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  CAKES,
  cakeSrcSet,
  EDITORIAL_IMAGES,
  formatINR,
} from '../data/cakes';
import { OrderDraft } from '../types';
import { SafeImage } from './SafeImage';

interface WhatsAppSuccessViewProps {
  draft: OrderDraft;
  onReturnHome: () => void;
}

export function WhatsAppSuccessView({ draft, onReturnHome }: WhatsAppSuccessViewProps) {
  const [copied, setCopied] = useState(false);

  const message = buildWhatsAppMessage(draft);
  const whatsappUrl = buildWhatsAppUrl(message);

  const isSignature = draft.kind === 'signature';
  const title = isSignature ? draft.cake.name : `${draft.request.flavourName} (Custom)`;
  const weight = isSignature ? draft.weight : draft.request.weight;
  const pricePerKg = isSignature ? draft.cake.pricePerKg : draft.request.pricePerKg;
  const total = pricePerKg * weight;
  const imgSrc = isSignature
    ? draft.cake.img
    : draft.request.referenceImageDataUrl ||
      CAKES.find((c) => c.id === draft.request.flavourId)?.img ||
      EDITORIAL_IMAGES.customCelebration;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard environments
      const area = document.createElement('textarea');
      area.value = message;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(area);
      }
    }
  };

  return (
    <main className="flex-1 flex items-center justify-center px-6 md:px-16 py-12 md:py-20 anim-page">
      <section className="bg-white border border-gold/60 rounded-[2px] max-w-xl w-full p-7 md:p-14 text-center flex flex-col items-center gap-5">
        <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center text-wine bg-blush/40">
          <MessageCircle className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <span className="text-label-editorial text-cocoa">Action Required in WhatsApp</span>
        <h1 className="font-display-serif text-4xl md:text-[42px] leading-tight text-chocolate text-balance">
          Your Sweet Order Is Almost There!
        </h1>
        <p className="text-[15px] md:text-base leading-relaxed text-cocoa max-w-md">
          Your order message is ready. Please send it through WhatsApp to complete your request.
        </p>

        {/* Order Summary Strip */}
        <div className="w-full bg-cream border border-gold/50 rounded-[2px] p-4 flex items-center gap-4 text-left my-1">
          <SafeImage
            src={imgSrc}
            srcSet={cakeSrcSet(imgSrc)}
            alt={title}
            fallbackLabel={title}
            width={896}
            height={1200}
            sizes="(max-width: 639px) 64px, 80px"
            loading="eager"
            decoding="async"
            className="w-16 h-20 sm:w-20 sm:h-24 object-cover rounded-[2px] shrink-0"
          />
          <div className="flex-1 flex flex-col gap-1.5 min-w-0">
            <h2 className="font-display-serif text-2xl font-medium text-chocolate truncate">
              {title}
            </h2>
            <div className="flex items-center justify-between gap-2">
              <span className="text-label-editorial text-cocoa tabular-nums">
                Weight: {weight} KG
              </span>
              <span className="font-display-serif text-xl sm:text-[22px] font-medium text-chocolate tabular-nums">
                {formatINR(total)}
              </span>
            </div>
          </div>
        </div>

        {/* Formatted Message Preview + Copy Affordance */}
        <div className="w-full text-left border border-gold/40 rounded-[2px] bg-cream/60 p-4">
          <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-gold/30">
            <span className="text-label-editorial text-cocoa">Message Preview</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-label-editorial text-wine hover:text-chocolate transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>Copy Text</span>
                </>
              )}
            </button>
          </div>
          <pre className="text-[12px] sm:text-[13px] leading-relaxed text-chocolate whitespace-pre-wrap font-body max-h-40 overflow-y-auto">
            {message}
          </pre>
        </div>

        <div className="w-full flex flex-col gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-wine text-on-wine px-8 py-3.5 rounded-[2px] border border-wine text-label-editorial transition-all duration-150 hover:bg-chocolate hover:border-chocolate active:scale-95"
          >
            <ExternalLink className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            <span>Continue to WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onReturnHome}
            className="w-full inline-flex items-center justify-center bg-transparent text-chocolate px-8 py-3.5 rounded-[2px] border border-cocoa text-label-editorial transition-colors hover:bg-chocolate hover:text-cream hover:border-chocolate cursor-pointer"
          >
            Return to Home
          </button>
        </div>
      </section>
    </main>
  );
}
