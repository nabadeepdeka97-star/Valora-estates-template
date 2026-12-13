import { useState } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';
import { HERO_IMAGE } from '../data/estates';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[82vh] w-full items-end overflow-hidden bg-[#141518]"
    >
      {/* Full-bleed Oceanfront Infinity Pool Villa */}
      {!imgError ? (
        <img
          src={HERO_IMAGE}
          alt="Valora Estates oceanfront infinity pool villa at golden hour overlooking the Arabian Sea"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#2C2822] via-[#1C1A17] to-[#0D0E11]" />
      )}

      {/* Measured contrast scrim ensuring strong readability on all viewports */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D0E11]/90 via-[#0D0E11]/45 to-[#0D0E11]/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0D0E11]/75 via-[#0D0E11]/25 to-transparent"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] uppercase text-[#E4CFA1]">
            Alibaug · Goa · South Mumbai
          </p>

          <h1
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-tight text-[#FAF9F6]"
            style={{ textWrap: 'balance' }}
          >
            Private Coastal Villas &amp; Architectural Sanctuaries
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#E7E3DA]">
            Curated beachfront estates across Alibaug, Goa, and South Mumbai — designed for quiet
            seclusion, enduring stone craftsmanship, and direct sea horizons.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#villas"
              className="inline-flex items-center gap-2.5 bg-[#B89B5E] hover:bg-[#C8AD72] text-[#0D0E11] px-7 py-3.5 text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6]"
            >
              Explore Estates
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#emi-calculator"
              className="inline-flex items-center gap-2.5 border border-[#FAF9F6]/50 bg-[#0D0E11]/35 hover:bg-[#FAF9F6]/12 backdrop-blur-sm text-[#FAF9F6] px-7 py-3.5 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8AD72]"
            >
              <Calculator className="h-4 w-4 text-[#E4CFA1]" />
              Calculate Home Loan
            </a>
          </div>
        </div>

        {/* Quiet horizontal portfolio line */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#FAF9F6]/20 pt-7 text-[#FAF9F6]">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums">6</p>
            <p className="mt-0.5 text-xs text-[#D5CFC2]">Private Coastal Estates</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums">₹6.8–₹22.5 Cr</p>
            <p className="mt-0.5 text-xs text-[#D5CFC2]">Guide Price Range</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums">24,000</p>
            <p className="mt-0.5 text-xs text-[#D5CFC2]">Largest Plot in sq. ft.</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-medium tabular-nums">100%</p>
            <p className="mt-0.5 text-xs text-[#D5CFC2]">RERA Registered Titles</p>
          </div>
        </div>
      </div>
    </section>
  );
}
