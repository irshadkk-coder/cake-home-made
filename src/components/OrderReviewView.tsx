import { Edit3, MessageCircle } from 'lucide-react';
import { CAKES, cakeSrcSet, EDITORIAL_IMAGES, formatINR } from '../data/cakes';
import { OrderDraft } from '../types';
import { SafeImage } from './SafeImage';

interface OrderReviewViewProps {
  draft: OrderDraft;
  onEditOrder: () => void;
  onConfirmWhatsApp: () => void;
}

const formatDisplayDate = (isoDate: string): string => {
  if (!isoDate) return 'To be confirmed';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export function OrderReviewView({
  draft,
  onEditOrder,
  onConfirmWhatsApp,
}: OrderReviewViewProps) {
  const isSignature = draft.kind === 'signature';
  const cakeTitle = isSignature ? draft.cake.name : `${draft.request.flavourName} (Custom)`;
  const weight = isSignature ? draft.weight : draft.request.weight;
  const pricePerKg = isSignature ? draft.cake.pricePerKg : draft.request.pricePerKg;
  const total = pricePerKg * weight;
  const imgSrc = isSignature
    ? draft.cake.img
    : draft.request.referenceImageDataUrl ||
      CAKES.find((c) => c.id === draft.request.flavourId)?.img ||
      EDITORIAL_IMAGES.customCelebration;

  return (
    <main className="flex-1 max-w-6xl mx-auto w-full px-6 md:px-16 py-10 md:py-16 anim-page">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gold/50 pb-6 mb-10 md:mb-12">
        <div>
          <span className="text-label-editorial text-cocoa block mb-2">
            Step 02 of 02 · Final Check
          </span>
          <h1 className="text-section-fluid text-chocolate">Review Your Order.</h1>
        </div>
        <button
          type="button"
          onClick={onEditOrder}
          className="hidden sm:inline-flex items-center gap-2 text-label-editorial text-wine border-b border-wine pb-0.5 hover:text-chocolate hover:border-chocolate transition-colors cursor-pointer"
        >
          <Edit3 className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          <span>Edit Order</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left: Selected Cake Summary */}
        <section className="lg:col-span-5 bg-white border border-gold/50 rounded-[2px] p-6 md:p-8 flex flex-col gap-5">
          <div className="overflow-hidden rounded-[2px] bg-blush/40">
            <SafeImage
              src={imgSrc}
              srcSet={cakeSrcSet(imgSrc)}
              alt={cakeTitle}
              fallbackLabel={cakeTitle}
              width={896}
              height={1200}
              sizes="(max-width: 1023px) calc(100vw - 96px), 410px"
              loading="eager"
              decoding="async"
              className="w-full h-[220px] sm:h-[300px] object-cover"
            />
          </div>

          <div className="flex items-baseline justify-between gap-3 border-b border-gold/40 pb-3">
            <h2 className="text-cake-title text-chocolate">{cakeTitle}</h2>
            <span className="text-label-editorial text-wine tabular-nums whitespace-nowrap">
              {weight} KG
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-[15px]">
              <span className="text-cocoa">Base Price per KG</span>
              <span className="text-chocolate tabular-nums">{formatINR(pricePerKg)}</span>
            </div>
            <div className="flex items-center justify-between text-[15px]">
              <span className="text-cocoa">Selected Weight</span>
              <span className="text-chocolate tabular-nums">{weight} KG</span>
            </div>
            {!isSignature && (
              <div className="flex items-center justify-between text-[15px]">
                <span className="text-cocoa">Cake Shape</span>
                <span className="text-chocolate">{draft.request.shape}</span>
              </div>
            )}
            <div className="border-t border-gold/50 pt-4 mt-1 flex items-baseline justify-between gap-2">
              <span className="text-label-editorial text-chocolate">
                {isSignature ? 'Total Price' : 'Estimated Base Total'}
              </span>
              <span className="font-display-serif text-3xl md:text-4xl text-chocolate tabular-nums">
                {formatINR(total)}
              </span>
            </div>
            {!isSignature && (
              <p className="text-[12px] text-cocoa">
                Final quote will be confirmed on WhatsApp once your custom design brief is reviewed.
              </p>
            )}
          </div>
        </section>

        {/* Right: Delivery & Guest Details */}
        <section className="lg:col-span-7 bg-white border border-gold/50 rounded-[2px] p-6 md:p-10 flex flex-col gap-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gold/40 pb-4">
            <h2 className="text-cake-title text-chocolate">
              {isSignature ? 'Delivery & Guest Details' : 'Custom Request Details'}
            </h2>
            <span className="text-[13px] text-cocoa">Ready to send via WhatsApp</span>
          </div>

          {isSignature ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">Customer Name</span>
                <p className="text-[15px] md:text-base text-chocolate">
                  {draft.delivery.customerName}
                </p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">Phone Number</span>
                <p className="text-[15px] md:text-base text-chocolate tabular-nums">
                  {draft.delivery.phoneNumber}
                </p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">Delivery Date</span>
                <p className="text-[15px] md:text-base text-chocolate">
                  {formatDisplayDate(draft.delivery.deliveryDate)}
                </p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">
                  Delivery Window
                </span>
                <p className="text-[15px] md:text-base text-chocolate">
                  {draft.delivery.deliveryWindow}
                </p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-label-editorial text-cocoa block mb-1.5">
                  Delivery Address
                </span>
                <p className="text-[15px] md:text-base text-chocolate">
                  {draft.delivery.deliveryAddress}
                </p>
              </div>
              {draft.delivery.specialInstructions && (
                <div className="sm:col-span-2">
                  <span className="text-label-editorial text-cocoa block mb-1.5">
                    Special Instructions
                  </span>
                  <p className="text-[15px] md:text-base text-cocoa italic">
                    &ldquo;{draft.delivery.specialInstructions}&rdquo;
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">Customer Name</span>
                <p className="text-[15px] md:text-base text-chocolate">
                  {draft.request.customerName}
                </p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">Phone Number</span>
                <p className="text-[15px] md:text-base text-chocolate tabular-nums">
                  {draft.request.phoneNumber}
                </p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">Required Date</span>
                <p className="text-[15px] md:text-base text-chocolate">
                  {formatDisplayDate(draft.request.requiredDate)}
                </p>
              </div>
              <div>
                <span className="text-label-editorial text-cocoa block mb-1.5">
                  Preferred Delivery Time
                </span>
                <p className="text-[15px] md:text-base text-chocolate">
                  {draft.request.deliveryWindow}
                </p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-label-editorial text-cocoa block mb-1.5">
                  Design Description
                </span>
                <p className="text-[15px] md:text-base text-chocolate">
                  {draft.request.designDescription || 'To be discussed with our pastry chef.'}
                </p>
              </div>
              {draft.request.specialMessage && (
                <div className="sm:col-span-2">
                  <span className="text-label-editorial text-cocoa block mb-1.5">
                    Message on Cake
                  </span>
                  <p className="text-[15px] md:text-base text-cocoa italic">
                    &ldquo;{draft.request.specialMessage}&rdquo;
                  </p>
                </div>
              )}
              {draft.request.referenceImageName && (
                <div className="sm:col-span-2">
                  <span className="text-label-editorial text-cocoa block mb-1.5">
                    Reference Image
                  </span>
                  <p className="text-[14px] text-chocolate">
                    {draft.request.referenceImageName} (remember to attach in WhatsApp chat)
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="border-t border-gold/50 pt-6 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onEditOrder}
              className="px-7 py-3.5 rounded-[2px] border border-cocoa text-chocolate text-label-editorial whitespace-nowrap hover:bg-chocolate hover:text-cream hover:border-chocolate transition-colors cursor-pointer"
            >
              Edit Order
            </button>
            <button
              type="button"
              onClick={onConfirmWhatsApp}
              className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 bg-wine text-cream px-8 py-3.5 rounded-[2px] border border-wine text-label-editorial cursor-pointer transition-all duration-150 hover:bg-chocolate hover:border-chocolate active:scale-95"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span>Confirm on WhatsApp</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
