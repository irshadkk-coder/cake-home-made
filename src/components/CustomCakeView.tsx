import { FormEvent, useState } from 'react';
import { Upload, X } from 'lucide-react';
import {
  CAKES,
  cakeSrcSet,
  DELIVERY_WINDOWS,
  EDITORIAL_IMAGES,
  formatINR,
  WEIGHT_OPTIONS,
} from '../data/cakes';
import { CakeShape, CustomCakeRequest, WeightOption } from '../types';
import { SafeImage } from './SafeImage';

interface CustomCakeViewProps {
  initialRequest: CustomCakeRequest | null;
  onSubmit: (request: CustomCakeRequest) => void;
}

const SHAPES: CakeShape[] = ['Round', 'Square', 'Heart', 'Custom Shape'];

const getMinDateString = () => {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toISOString().split('T')[0];
};

export function CustomCakeView({ initialRequest, onSubmit }: CustomCakeViewProps) {
  const defaultCake = CAKES[2]; // Chocolate
  const [customerName, setCustomerName] = useState(initialRequest?.customerName ?? '');
  const [phoneNumber, setPhoneNumber] = useState(initialRequest?.phoneNumber ?? '');
  const [flavourId, setFlavourId] = useState(initialRequest?.flavourId ?? defaultCake.id);
  const [weight, setWeight] = useState<WeightOption>(initialRequest?.weight ?? 1);
  const [shape, setShape] = useState<CakeShape>(initialRequest?.shape ?? 'Round');
  const [designDescription, setDesignDescription] = useState(
    initialRequest?.designDescription ?? ''
  );
  const [requiredDate, setRequiredDate] = useState(
    initialRequest?.requiredDate ?? getMinDateString()
  );
  const [deliveryWindow, setDeliveryWindow] = useState<string>(
    initialRequest?.deliveryWindow ?? DELIVERY_WINDOWS[0]
  );
  const [specialMessage, setSpecialMessage] = useState(initialRequest?.specialMessage ?? '');
  const [referenceImageName, setReferenceImageName] = useState<string | null>(
    initialRequest?.referenceImageName ?? null
  );
  const [referenceImageDataUrl, setReferenceImageDataUrl] = useState<string | null>(
    initialRequest?.referenceImageDataUrl ?? null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedCake = CAKES.find((c) => c.id === flavourId) ?? defaultCake;

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Please choose an image smaller than 10 MB.');
      return;
    }
    setErrorMsg(null);
    setReferenceImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferenceImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Please enter your name so our pastry chef can address you.');
      return;
    }
    if (!phoneNumber.trim() || phoneNumber.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please provide a valid phone number for WhatsApp confirmation.');
      return;
    }
    if (!requiredDate) {
      setErrorMsg('Please select your required celebration date.');
      return;
    }
    setErrorMsg(null);
    onSubmit({
      customerName: customerName.trim(),
      phoneNumber: phoneNumber.trim(),
      flavourId: selectedCake.id,
      flavourName: selectedCake.name,
      pricePerKg: selectedCake.pricePerKg,
      weight,
      shape,
      designDescription: designDescription.trim(),
      requiredDate,
      deliveryWindow,
      specialMessage: specialMessage.trim(),
      referenceImageName,
      referenceImageDataUrl,
    });
  };

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-16 py-10 md:py-16 anim-page">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Editorial Inspiration Column */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <span className="text-label-editorial text-cocoa">Made Just For You</span>
          <h1 className="text-section-fluid text-chocolate text-balance">
            Your Vision. Our Creation.
          </h1>
          <div className="w-16 h-px bg-gold" />
          <p className="text-[15px] md:text-base leading-[1.65] text-cocoa">
            Share your celebration details, preferred flavour, and inspiration. Our pastry chef
            will review your brief and confirm availability on WhatsApp.
          </p>
          <p className="lg:hidden text-[13px] text-cocoa">
            Step 01 of 02 · Custom Request Brief
          </p>

          <div className="hidden lg:block border border-gold/60 p-4 rounded-t-full mt-2">
            <div className="overflow-hidden rounded-t-full bg-blush">
              <SafeImage
                src={EDITORIAL_IMAGES.customCelebration}
                srcSet={cakeSrcSet(EDITORIAL_IMAGES.customCelebration)}
                alt="Spanish Delight almond praline cake crowned with spun caramel sugar"
                fallbackLabel="Spanish Delight"
                width={896}
                height={1200}
                sizes="360px"
                loading="lazy"
                decoding="async"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Structured 10-Field Form */}
        <div className="lg:col-span-8 bg-white border border-gold/50 rounded-[2px] p-6 md:p-12">
          {/* Step Progress Indicator */}
          <div className="hidden sm:flex items-center justify-between gap-4 border-b border-gold/50 pb-5 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-label-editorial text-wine whitespace-nowrap">
                01. Guest &amp; Flavour
              </span>
              <span className="w-6 h-px bg-gold" aria-hidden="true" />
              <span className="text-label-editorial text-cocoa whitespace-nowrap">
                02. Design &amp; Schedule
              </span>
              <span className="w-6 h-px bg-gold" aria-hidden="true" />
              <span className="text-label-editorial text-cocoa whitespace-nowrap">03. Review</span>
            </div>
            <span className="text-[13px] text-cocoa whitespace-nowrap">Minimum 48h notice</span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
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
                <span className="text-label-editorial text-chocolate">Cake Flavour</span>
                <select
                  value={flavourId}
                  onChange={(e) => setFlavourId(e.target.value)}
                  className="w-full bg-white text-chocolate border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
                >
                  {CAKES.map((cake) => (
                    <option key={cake.id} value={cake.id}>
                      {cake.name} ({formatINR(cake.pricePerKg)} / KG)
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex flex-col gap-2">
                <span className="text-label-editorial text-chocolate">Preferred Weight</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {WEIGHT_OPTIONS.map((w) => {
                    const isActive = w === weight;
                    return (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWeight(w)}
                        className={`py-3 rounded-[2px] border text-label-editorial whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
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
              </div>
            </div>

            {/* Cake Shape */}
            <div className="flex flex-col gap-2">
              <span className="text-label-editorial text-chocolate">Cake Shape</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SHAPES.map((s) => {
                  const isActive = s === shape;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShape(s)}
                      className={`py-3 px-2 rounded-[2px] border text-label-editorial whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'border-wine bg-wine text-on-wine'
                          : 'border-cocoa text-chocolate hover:border-chocolate hover:bg-cream'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-label-editorial text-chocolate">Design Description</span>
              <textarea
                rows={3}
                value={designDescription}
                onChange={(e) => setDesignDescription(e.target.value)}
                placeholder="Describe your colour palette, floral accents, tier count, or aesthetic..."
                className="w-full bg-white text-chocolate placeholder:text-cocoa/60 border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-label-editorial text-chocolate">Required Date</span>
                <input
                  type="date"
                  value={requiredDate}
                  min={getMinDateString()}
                  onChange={(e) => setRequiredDate(e.target.value)}
                  required
                  className="w-full bg-white text-chocolate border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] tabular-nums focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-label-editorial text-chocolate">
                  Preferred Delivery Time
                </span>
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
              <span className="text-label-editorial text-chocolate">
                Special Message (On Cake)
              </span>
              <input
                type="text"
                value={specialMessage}
                onChange={(e) => setSpecialMessage(e.target.value)}
                placeholder="e.g. Happy 30th Birthday, Aarav"
                className="w-full bg-white text-chocolate placeholder:text-cocoa/60 border border-cocoa/60 rounded-[2px] px-4 py-3 text-[15px] focus:border-wine focus:ring-1 focus:ring-wine focus:outline-none"
              />
            </label>

            {/* Reference Image Upload */}
            <div className="flex flex-col gap-2">
              <span className="text-label-editorial text-chocolate">Reference Image Upload</span>
              {referenceImageDataUrl && referenceImageName ? (
                <div className="flex items-center justify-between gap-4 border border-gold/60 rounded-[2px] bg-cream/60 p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={referenceImageDataUrl}
                      alt="Uploaded inspiration preview"
                      className="w-16 h-16 object-cover rounded-[2px] shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[14px] text-chocolate block truncate">
                        {referenceImageName}
                      </span>
                      <span className="text-[12px] text-cocoa">
                        Attached for your reference
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceImageName(null);
                      setReferenceImageDataUrl(null);
                    }}
                    aria-label="Remove uploaded image"
                    className="p-2 rounded-[2px] border border-cocoa/40 text-chocolate hover:bg-chocolate hover:text-cream transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-between gap-4 border border-dashed border-cocoa/70 rounded-[2px] bg-cream/50 px-5 py-4 cursor-pointer hover:border-wine transition-colors">
                  <div className="flex items-center gap-3">
                    <Upload className="w-5 h-5 text-wine shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <span className="text-[15px] text-chocolate block">
                        Upload inspiration photograph or sketch
                      </span>
                      <span className="text-[13px] text-cocoa">JPG or PNG up to 10 MB</span>
                    </div>
                  </div>
                  <span className="hidden sm:inline text-label-editorial text-wine border-b border-wine pb-0.5 shrink-0">
                    Browse File
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileChange(e.target.files?.[0])}
                  />
                </label>
              )}
            </div>

            <div className="pt-6 border-t border-gold/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] text-cocoa tabular-nums">
                  Est. base: {formatINR(selectedCake.pricePerKg * weight)} for {weight} KG
                </span>
                <span className="text-[12px] text-cocoa">
                  No payment required until design &amp; quote are confirmed.
                </span>
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto shrink-0 whitespace-nowrap bg-wine text-on-wine px-8 py-3.5 rounded-[2px] border border-wine text-label-editorial cursor-pointer transition-all duration-150 hover:bg-chocolate hover:border-chocolate active:scale-95"
              >
                Send Custom Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
