import { useEffect } from 'react';
import { X, Check, MessageCircle, Calculator, Ticket, MapPin } from 'lucide-react';
import { type Estate, buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../data/estates';

interface EstateModalProps {
  estate: Estate | null;
  onClose: () => void;
  onOpenEmi: (priceCr: number) => void;
  onRequestVipPass: (estateName: string) => void;
}

export default function EstateModal({
  estate,
  onClose,
  onOpenEmi,
  onRequestVipPass,
}: EstateModalProps) {
  useEffect(() => {
    if (!estate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [estate, onClose]);

  if (!estate) return null;

  const whatsappMessage = `Hello Valora Estates, I would like to inquire about ${estate.name} (${estate.configuration}, ${estate.location}) listed at ${estate.priceLabel}. Please share the private dossier and viewing availability.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="estate-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close estate details"
        onClick={onClose}
        className="absolute inset-0 bg-[#0D0E11]/75 backdrop-blur-sm cursor-pointer"
      />

      {/* Modal Panel */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#E5E1D8] dark:border-[#2B2E36] bg-[#FAF9F6] dark:bg-[#14161B] text-[#1A1A1A] dark:text-[#F5F3EE] shadow-2xl animate-valora-in">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center bg-[#0D0E11]/70 text-[#FAF9F6] hover:bg-[#B89B5E] hover:text-[#0D0E11] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] max-h-[380px] w-full overflow-hidden bg-[#ECE8DF] dark:bg-[#1C1F26]">
          <img
            src={estate.image}
            alt={estate.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E11]/85 via-[#0D0E11]/25 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 text-[#FAF9F6]">
            <div>
              <p className="flex items-center gap-1.5 text-xs tracking-wide text-[#E4CFA1]">
                <MapPin className="h-3.5 w-3.5" />
                {estate.microMarket}, {estate.location}
                <span aria-hidden="true">·</span>
                {estate.type}
              </p>
              <h2
                id="estate-modal-title"
                className="mt-1 font-display text-3xl sm:text-4xl font-medium"
              >
                {estate.name}
              </h2>
            </div>
            <div className="sm:text-right">
              <p className="text-xs text-[#D5CFC2]">Guide Price</p>
              <p className="font-display text-3xl font-semibold tabular-nums">
                {estate.priceLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 lg:p-10">
          {/* Quick Specs Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-b border-[#E5E1D8] dark:border-[#24272E] pb-7">
            {estate.highlights.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">{item.label}</p>
                <p className="mt-1 text-sm font-semibold text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h3 className="font-display text-2xl font-medium text-[#1A1A1A] dark:text-[#F5F3EE]">
                Architectural Overview
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4D4942] dark:text-[#B9B5AC]">
                {estate.description}
              </p>

              <h3 className="mt-8 font-display text-2xl font-medium text-[#1A1A1A] dark:text-[#F5F3EE]">
                Included Amenities
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#4D4942] dark:text-[#B9B5AC]">
                {estate.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B89B5E] dark:text-[#C8AD72]" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar Meta */}
            <div className="border border-[#E5E1D8] dark:border-[#24272E] bg-[#F3F1EC]/70 dark:bg-[#191C22] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Configuration</p>
                  <p className="mt-0.5 font-medium">{estate.configuration}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Lead Architect</p>
                  <p className="mt-0.5 font-medium">{estate.architect}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">RERA Registration</p>
                  <p className="mt-0.5 font-medium tabular-nums">{estate.reraId}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Private Desk</p>
                  <p className="mt-0.5 font-medium tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 bg-[#B89B5E] hover:bg-[#9E8248] dark:bg-[#C8AD72] dark:hover:bg-[#D5BD86] text-[#FAF9F6] dark:text-[#0D0E11] py-3 px-4 text-xs font-semibold tracking-wide transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Inquire on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => onRequestVipPass(estate.name)}
                  className="flex w-full items-center justify-center gap-2 border border-[#1A1A1A] dark:border-[#3A3E48] py-3 px-4 text-xs font-semibold tracking-wide hover:bg-[#1A1A1A] hover:text-[#FAF9F6] dark:hover:bg-[#23262E] transition-colors cursor-pointer"
                >
                  <Ticket className="h-4 w-4" />
                  Generate VIP Viewing Pass
                </button>

                <button
                  type="button"
                  onClick={() => onOpenEmi(estate.priceCr)}
                  className="flex w-full items-center justify-center gap-2 py-2.5 text-xs font-medium text-[#9E8248] dark:text-[#C8AD72] hover:underline cursor-pointer"
                >
                  <Calculator className="h-3.5 w-3.5" />
                  Estimate EMI for {estate.priceLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
