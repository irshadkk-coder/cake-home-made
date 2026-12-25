import { FormEvent, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { cakeSrcSet, DELIVERY_WINDOWS, formatINR } from '../data/cakes';
import { Cake, DeliveryDetails, WeightOption } from '../types';
import { SafeImage } from './SafeImage';

interface DeliveryDetailsViewProps {
  cake: Cake;
  weight: WeightOption;
  initialDelivery: DeliveryDetails | null;
  onBack: () => void;
  onSubmit: (delivery: DeliveryDetails) => void;
}

const getDefaultDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

export function DeliveryDetailsView({
  cake,
  weight,
  initialDelivery,
  onBack,
  onSubmit,
}: DeliveryDetailsViewProps) {
  const [customerName, setCustomerName] = useState(initialDelivery?.customerName ?? '');
  const [phoneNumber, setPhoneNumber] = useState(initialDelivery?.phoneNumber ?? '');
  const [deliveryDate, setDeliveryDate] = useState(
    initialDelivery?.deliveryDate ?? getDefaultDate()
  );
  const [deliveryWindow, setDeliveryWindow] = useState<string>(
    initialDelivery?.deliveryWindow ?? DELIVERY_WINDOWS[2]
  );
  const [deliveryAddress, setDeliveryAddress] = useState(initialDelivery?.deliveryAddress ?? '');
  const [specialInstructions, setSpecialInstructions] = useState(
    initialDelivery?.specialInstructions ?? ''
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const total = cake.pricePerKg * weight;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Please enter the recipient or customer name.');
      return;
    }
    if (!phoneNumber.trim() || phoneNumber.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone number for WhatsApp confirmation.');
      return;
    }
    if (!deliveryDate) {
      setErrorMsg('Please select a delivery date.');
      return;
    }
    if (!deliveryAddress.trim()) {
      setErrorMsg('Please enter your delivery address or write "Atelier Pickup".');
      return;
    }
    setErrorMsg(null);
    onSubmit({
      customerName: customerName.trim(),
      phoneNumber: phoneNumber.trim(),
      deliveryDate,
      deliveryWindow,
      deliveryAddress: deliveryAddress.trim(),
      specialInstructions: specialInstructions.trim(),
    });
  };

  return (
    <main className="flex-1 max-w-6xl mx-auto w-full px-6 md:px-16 py-10 md:py-16 anim-page">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gold/50 pb-6 mb-10 md:mb-12">
        <div>
          <span className="text-label-editorial text-cocoa block mb-2">
            Step 01 of 02 · Guest &amp; Delivery
          </span>
          <h1 className="text-section-fluid text-chocolate">Delivery Details.</h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-label-editorial text-wine border-b border-wine pb-0.5 self-start sm:self-auto hover:text-chocolate hover:border-chocolate transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          <span>Change Cake or Weight</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Selected Cake Summary */}
        <aside className="lg:col-span-5 bg-white border border-gold/50 rounded-[2px] p-6 md:p-8 flex flex-col gap-5">
          <div className="overflow-hidden rounded-[2px] bg-blush/40">
            <SafeImage
              src={cake.img}
              srcSet={cakeSrcSet(cake.img)}
              alt={cake.name}
              fallbackLabel={cake.name}
              width={896}
              height={1200}
              sizes="(max-width: 1023px) calc(100vw - 96px), 410px"
              loading="eager"
              decoding="async"
              className="w-full h-[240px] sm:h-[300px] object-cover"
            />
          </div>
          <div className="flex items-baseline justify-between gap-3 border-b border-gold/40 pb-3">
            <h2 className="text-cake-title text-chocolate">{cake.name}</h2>
            <span className="text-label-editorial text-wine tabular-nums whitespace-nowrap">
              {weight} KG
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-[15px]">
              <span className="text-cocoa">Base Price per KG</span>
              <span className="text-chocolate tabular-nums">{formatINR(cake.pricePerKg)}</span>
            </div>
            <div className="flex items-center justify-between text-[15px]">
              <span className="text-cocoa">Selected Weight</span>
              <span className="text-chocolate tabular-nums">{weight} KG</span>
            </div>
            <div className="border-t border-gold/50 pt-3 mt-1 flex items-baseline justify-between">
              <span className="text-label-editorial text-chocolate">Total Price</span>
              <span className="font-display-serif text-3xl md:text-4xl text-chocolate tabular-nums">
                {formatINR(total)}
              </span>
            </div>
          </div>
        </aside>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white border border-gold/50 rounded-[2px] p-6 md:p-10 flex flex-col gap-6"
        >
          {errorMsg && (
            <div
              role="alert"
              className="border border-wine/40 bg-blush/50 text-chocolate rounded-[2px] px-4 py-3 text-[14px]"
            >
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-label-editorial text-chocolate">Customer Name</span>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your full name"
                required
                className="w-full bg-white text-chocolate placeholder:text-cocoa/60 border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-label-editorial text-chocolate">Phone Number</span>
              <input
                type="tel"
                inputMode="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+91 98765 43210"
                required
                className="w-full bg-white text-chocolate placeholder:text-cocoa/60 border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] tabular-nums focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-label-editorial text-chocolate">Delivery Date</span>
              <input
                type="date"
                value={deliveryDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDeliveryDate(e.target.value)}
                required
                className="w-full bg-white text-chocolate border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] tabular-nums focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-label-editorial text-chocolate">Delivery Window</span>
              <select
                value={deliveryWindow}
                onChange={(e) => setDeliveryWindow(e.target.value)}
                className="w-full bg-white text-chocolate border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
              >
                {DELIVERY_WINDOWS.map((win) => (
                  <option key={win} value={win}>
                    {win}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-label-editorial text-chocolate">Delivery Address</span>
            <textarea
              rows={2}
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="House / Apt, Street, Landmark (or write 'Atelier Pickup')"
              required
              className="w-full bg-white text-chocolate placeholder:text-cocoa/60 border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-label-editorial text-chocolate">
              Special Instructions (Optional)
            </span>
            <textarea
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Please write 'Happy Anniversary' in gold chocolate script on the plaque."
              className="w-full bg-white text-chocolate placeholder:text-cocoa/60 border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
            />
          </label>

          <div className="border-t border-gold/50 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-[13px] text-cocoa">
              You will review everything before sending on WhatsApp.
            </span>
            <button
              type="submit"
              className="w-full sm:w-auto shrink-0 whitespace-nowrap bg-wine text-on-wine px-8 py-3.5 rounded-[2px] border border-wine text-label-editorial cursor-pointer transition-all duration-150 hover:bg-chocolate hover:border-chocolate active:scale-95"
            >
              Review Order
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
