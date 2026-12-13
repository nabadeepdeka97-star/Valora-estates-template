import { useState, useEffect, type FormEvent } from 'react';
import { MessageCircle, Check, Copy, Calendar, Ticket } from 'lucide-react';
import { ESTATES, buildWhatsAppUrl } from '../data/estates';

interface VipPassGeneratorProps {
  preselectedVilla: string;
}

const VIP_CODE = 'VAL-2027';

function formatReadableDate(dateStr: string): string {
  if (!dateStr) return 'Flexible Date';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return date.toISOString().split('T')[0];
}

export default function VipPassGenerator({ preselectedVilla }: VipPassGeneratorProps) {
  const [guestName, setGuestName] = useState('');
  const [selectedVilla, setSelectedVilla] = useState(preselectedVilla || ESTATES[0].name);
  const [preferredDate, setPreferredDate] = useState(getDefaultDate());
  const [generated, setGenerated] = useState(false);
  const [nameError, setNameError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedVilla) {
      setSelectedVilla(preselectedVilla);
    }
  }, [preselectedVilla]);

  const estateObj = ESTATES.find((e) => e.name === selectedVilla) ?? ESTATES[0];
  const displayName = guestName.trim() || 'Private Guest';
  const displayDate = formatReadableDate(preferredDate);

  const handleGenerate = (e: FormEvent) => {
    e.preventDefault();
    if (guestName.trim().length < 2) {
      setNameError('Please enter your full name to issue a personalised pass.');
      return;
    }
    setNameError('');
    setGenerated(true);
  };

  const whatsappMessage = `Hello Valora Estates Concierge, I would like to confirm my Valora VIP Viewing Pass.\n\nPass Code: ${VIP_CODE}\nGuest Name: ${displayName}\nSelected Villa: ${estateObj.name} (${estateObj.location})\nPreferred Date: ${displayDate}\n\nPlease share private arrival & chauffeur details.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleCopy = async () => {
    const text = `Valora VIP Viewing Pass | Code: ${VIP_CODE} | Guest: ${displayName} | Villa: ${estateObj.name}, ${estateObj.location} | Date: ${displayDate}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="vip-pass"
      className="border-t border-[#E5E1D8] dark:border-[#24272E] bg-[#F3F1EC]/65 dark:bg-[#111318]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Form */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9E8248] dark:text-[#C8AD72]">
              04. Private Appointment
            </p>
            <h2
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1A1A1A] dark:text-[#F5F3EE]"
              style={{ textWrap: 'balance' }}
            >
              Instant VIP Viewing Pass
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A5751] dark:text-[#A3A098]">
              Generate your personalised digital access pass for a discreet, architect-led private tour via speedboat or chauffeur transfer.
            </p>

            <form onSubmit={handleGenerate} className="mt-8 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="vip-guest-name"
                  className="block text-xs font-medium tracking-wide text-[#4D4942] dark:text-[#B9B5AC] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="vip-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (nameError) setNameError('');
                  }}
                  placeholder="e.g., Arjun Deshmukh"
                  className="w-full border border-[#D8D3C8] dark:border-[#2C3039] bg-[#FFFFFF] dark:bg-[#161920] px-4 py-3 text-sm text-[#1A1A1A] dark:text-[#F5F3EE] placeholder:text-[#969188] focus:border-[#B89B5E] focus:outline-none focus:ring-1 focus:ring-[#B89B5E]"
                />
                {nameError && (
                  <p className="mt-1.5 text-xs text-[#9E2A2B] dark:text-[#E5989B]" role="alert">
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="vip-villa"
                  className="block text-xs font-medium tracking-wide text-[#4D4942] dark:text-[#B9B5AC] mb-2"
                >
                  Selected Villa
                </label>
                <select
                  id="vip-villa"
                  value={selectedVilla}
                  onChange={(e) => setSelectedVilla(e.target.value)}
                  className="w-full border border-[#D8D3C8] dark:border-[#2C3039] bg-[#FFFFFF] dark:bg-[#161920] px-4 py-3 text-sm text-[#1A1A1A] dark:text-[#F5F3EE] focus:border-[#B89B5E] focus:outline-none focus:ring-1 focus:ring-[#B89B5E]"
                >
                  {ESTATES.map((estate) => (
                    <option key={estate.id} value={estate.name}>
                      {estate.name} — {estate.location} ({estate.priceLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vip-date"
                  className="block text-xs font-medium tracking-wide text-[#4D4942] dark:text-[#B9B5AC] mb-2"
                >
                  Preferred Viewing Date
                </label>
                <div className="relative">
                  <input
                    id="vip-date"
                    type="date"
                    value={preferredDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border border-[#D8D3C8] dark:border-[#2C3039] bg-[#FFFFFF] dark:bg-[#161920] px-4 py-3 text-sm text-[#1A1A1A] dark:text-[#F5F3EE] focus:border-[#B89B5E] focus:outline-none focus:ring-1 focus:ring-[#B89B5E] tabular-nums"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#302E2B] dark:bg-[#C8AD72] dark:hover:bg-[#D5BD86] text-[#FAF9F6] dark:text-[#0D0E11] py-3.5 px-6 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
              >
                <Ticket className="h-4 w-4" />
                {generated ? 'Update VIP Viewing Pass' : 'Generate VIP Viewing Pass'}
              </button>
            </form>
          </div>

          {/* Right: Digital Luxury Pass Card */}
          <div className="lg:col-span-7 flex flex-col items-stretch">
            <div className="relative overflow-hidden border border-[#B89B5E]/55 bg-[#15171C] text-[#FAF9F6] shadow-xl">
              {/* Top gold hairline */}
              <div className="h-1 w-full bg-gradient-to-r from-[#9E8248] via-[#E4CFA1] to-[#9E8248]" />

              <div className="p-7 sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#FAF9F6]/15 pb-6">
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-medium tracking-tight">
                      Valora <span className="text-[#C8AD72]">Estates</span>
                    </p>
                    <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#C9C4B8]">
                      VIP Private Viewing Pass
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#A8A397]">
                      Access Code
                    </p>
                    <p className="mt-0.5 font-mono text-xl sm:text-2xl font-semibold tracking-wider text-[#E4CFA1] tabular-nums">
                      {VIP_CODE}
                    </p>
                  </div>
                </div>

                {/* Guest & Estate Metadata */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-[#A8A397]">Honoured Guest</p>
                    <p className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#FAF9F6]">
                      {displayName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A8A397]">Private Residence</p>
                    <p className="mt-1 font-display text-2xl font-medium text-[#FAF9F6]">
                      {estateObj.name}
                    </p>
                    <p className="text-xs text-[#C8AD72]">
                      {estateObj.microMarket}, {estateObj.location}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#FAF9F6]/12 pt-6 text-sm">
                  <div>
                    <p className="text-xs text-[#A8A397]">Preferred Date</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 font-medium tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-[#C8AD72]" />
                      {displayDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A8A397]">Configuration</p>
                    <p className="mt-1 font-medium">{estateObj.configuration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#A8A397]">Hospitality</p>
                    <p className="mt-1 font-medium">Chauffeur / Jetty Meet</p>
                  </div>
                </div>

                {/* Minimal Barcode & Confirmation Status */}
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-dashed border-[#FAF9F6]/20 pt-6">
                  {/* Decorative architectural barcode */}
                  <div className="flex items-center gap-4">
                    <svg
                      viewBox="0 0 120 34"
                      className="h-8 w-28 text-[#E4CFA1]/80 shrink-0"
                      aria-hidden="true"
                    >
                      {[2, 6, 9, 14, 18, 21, 26, 30, 35, 38, 43, 47, 52, 55, 61, 66, 70, 74, 79, 83, 88, 92, 97, 102, 106, 111, 116].map(
                        (x, i) => (
                          <rect
                            key={x}
                            x={x}
                            y="2"
                            width={i % 3 === 0 ? 2.6 : 1.2}
                            height="30"
                            fill="currentColor"
                          />
                        )
                      )}
                    </svg>
                    <span className="text-[11px] text-[#B8B3A7]">
                      {generated
                        ? 'Pass issued · Ready to confirm on WhatsApp'
                        : 'Live preview · Enter your name to issue'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E4CFA1] hover:text-[#FAF9F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Pass Copied' : 'Copy Pass Details'}
                  </button>
                </div>

                {/* Primary 1-Click WhatsApp Confirmation */}
                <div className="mt-7">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 bg-[#B89B5E] hover:bg-[#C8AD72] text-[#0D0E11] py-3.5 px-6 text-xs font-semibold tracking-wide transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirm Pass on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
