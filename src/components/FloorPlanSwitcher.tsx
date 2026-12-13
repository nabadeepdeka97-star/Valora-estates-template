import { useState } from 'react';
import { Calculator, MessageCircle, Compass } from 'lucide-react';
import { FLOOR_PLANS, buildWhatsAppUrl } from '../data/estates';

interface FloorPlanSwitcherProps {
  onEstimateEmi: (priceCr: number) => void;
}

function ArchitecturalBlueprint({ planId }: { planId: string }) {
  // Crisp minimalist architectural schematic tailored to each configuration
  if (planId === '3bhk-garden') {
    return (
      <svg
        viewBox="0 0 640 420"
        className="w-full h-auto"
        role="img"
        aria-label="3 BHK Garden Villa architectural floor plan blueprint"
      >
        {/* Outer plot boundary */}
        <rect
          x="24"
          y="24"
          width="592"
          height="372"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeDasharray="6 4"
        />
        {/* Main Pavilion */}
        <rect
          x="74"
          y="64"
          width="330"
          height="240"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        {/* Living & Dining */}
        <rect
          x="74"
          y="64"
          width="200"
          height="130"
          fill="currentColor"
          fillOpacity="0.04"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <text x="174" y="122" textAnchor="middle" className="fill-current text-[12px] font-medium">
          Living &amp; Dining
        </text>
        <text x="174" y="140" textAnchor="middle" className="fill-current opacity-60 text-[10px]">
          34 × 20 ft
        </text>

        {/* Kitchen */}
        <rect
          x="274"
          y="64"
          width="130"
          height="130"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <text x="339" y="122" textAnchor="middle" className="fill-current text-[12px] font-medium">
          Kitchen
        </text>
        <text x="339" y="140" textAnchor="middle" className="fill-current opacity-60 text-[10px]">
          18 × 14 ft
        </text>

        {/* Central Courtyard */}
        <rect
          x="204"
          y="194"
          width="110"
          height="110"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="#B89B5E"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="259" y="246" textAnchor="middle" fill="#B89B5E" className="text-[11px] font-medium">
          Palm Court
        </text>
        <text x="259" y="262" textAnchor="middle" fill="#B89B5E" opacity="0.8" className="text-[10px]">
          20 × 18 ft
        </text>

        {/* Master Suite */}
        <rect
          x="74"
          y="194"
          width="130"
          height="110"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <text x="139" y="246" textAnchor="middle" className="fill-current text-[11px] font-medium">
          Master Suite
        </text>
        <text x="139" y="262" textAnchor="middle" className="fill-current opacity-60 text-[10px]">
          22 × 18 ft
        </text>

        {/* Guest Suites */}
        <rect
          x="314"
          y="194"
          width="90"
          height="55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <text x="359" y="225" textAnchor="middle" className="fill-current text-[10px] font-medium">
          Suite 2
        </text>
        <rect
          x="314"
          y="249"
          width="90"
          height="55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <text x="359" y="280" textAnchor="middle" className="fill-current text-[10px] font-medium">
          Suite 3
        </text>

        {/* Timber Deck & Private Pool */}
        <rect
          x="420"
          y="64"
          width="146"
          height="284"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect
          x="456"
          y="92"
          width="82"
          height="226"
          fill="#B89B5E"
          fillOpacity="0.16"
          stroke="#B89B5E"
          strokeWidth="1.5"
        />
        <text x="497" y="200" textAnchor="middle" fill="#B89B5E" className="text-[11px] font-medium">
          14m Pool
        </text>
        <text x="497" y="218" textAnchor="middle" fill="#B89B5E" opacity="0.85" className="text-[10px]">
          Timber Deck
        </text>

        {/* Entry Verandah & Parking */}
        <rect
          x="74"
          y="322"
          width="190"
          height="52"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <text x="169" y="352" textAnchor="middle" className="fill-current opacity-70 text-[11px]">
          2-Bay Covered Arrival
        </text>

        {/* Scale & North label */}
        <text x="44" y="48" className="fill-current opacity-55 text-[10px] tracking-widest">
          PLOT 12,000 SQ. FT. · GROUND LEVEL
        </text>
      </svg>
    );
  }

  if (planId === '4bhk-infinity') {
    return (
      <svg
        viewBox="0 0 640 420"
        className="w-full h-auto"
        role="img"
        aria-label="4 BHK Infinity Pool Villa architectural floor plan blueprint"
      >
        {/* Plot Boundary */}
        <rect
          x="24"
          y="24"
          width="592"
          height="372"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeDasharray="6 4"
        />
        {/* Double-height Salon */}
        <rect
          x="64"
          y="64"
          width="270"
          height="146"
          fill="currentColor"
          fillOpacity="0.04"
          stroke="currentColor"
          strokeWidth="2"
        />
        <text x="199" y="130" textAnchor="middle" className="fill-current text-[12px] font-medium">
          Double-Height Living Salon
        </text>
        <text x="199" y="148" textAnchor="middle" className="fill-current opacity-60 text-[10px]">
          42 × 24 ft · 16 ft Ceiling
        </text>

        {/* Gourmet Kitchen & Dining */}
        <rect
          x="334"
          y="64"
          width="150"
          height="146"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <text x="409" y="130" textAnchor="middle" className="fill-current text-[11px] font-medium">
          Chef Kitchen
        </text>
        <text x="409" y="148" textAnchor="middle" className="fill-current opacity-60 text-[10px]">
          22 × 15 ft
        </text>

        {/* Sea-Facing Infinity Pool */}
        <rect
          x="64"
          y="228"
          width="420"
          height="100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect
          x="84"
          y="244"
          width="276"
          height="68"
          fill="#B89B5E"
          fillOpacity="0.16"
          stroke="#B89B5E"
          strokeWidth="1.6"
        />
        <text x="222" y="275" textAnchor="middle" fill="#B89B5E" className="text-[12px] font-medium">
          18m Infinity Edge Pool
        </text>
        <text x="222" y="292" textAnchor="middle" fill="#B89B5E" opacity="0.85" className="text-[10px]">
          Travertine Deck · 2,200 sq. ft.
        </text>

        {/* Sunken Lounge */}
        <rect
          x="376"
          y="244"
          width="90"
          height="68"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="#B89B5E"
          strokeWidth="1.2"
          strokeDasharray="4 2"
        />
        <text x="421" y="275" textAnchor="middle" fill="#B89B5E" className="text-[10px] font-medium">
          Sunken
        </text>
        <text x="421" y="290" textAnchor="middle" fill="#B89B5E" className="text-[10px] font-medium">
          Lounge
        </text>

        {/* Upper Wing Indicator */}
        <rect
          x="500"
          y="64"
          width="82"
          height="264"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line x1="500" y1="152" x2="582" y2="152" stroke="currentColor" strokeOpacity="0.5" />
        <line x1="500" y1="240" x2="582" y2="240" stroke="currentColor" strokeOpacity="0.5" />
        <text x="541" y="106" textAnchor="middle" className="fill-current text-[10px] font-medium">
          Master
        </text>
        <text x="541" y="121" textAnchor="middle" className="fill-current opacity-60 text-[9px]">
          Wing
        </text>
        <text x="541" y="196" textAnchor="middle" className="fill-current text-[10px] font-medium">
          Suite 2 &amp; 3
        </text>
        <text x="541" y="286" textAnchor="middle" className="fill-current text-[10px] font-medium">
          Suite 4
        </text>

        {/* Driveway */}
        <rect
          x="64"
          y="344"
          width="240"
          height="36"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.5"
        />
        <text x="184" y="366" textAnchor="middle" className="fill-current opacity-70 text-[10px]">
          4-Car Shaded Portico · EV Ready
        </text>

        <text x="44" y="48" className="fill-current opacity-55 text-[10px] tracking-widest">
          PLOT 18,500 SQ. FT. · TWO-LEVEL SANCTUARY
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 420"
      className="w-full h-auto"
      role="img"
      aria-label="5 BHK Oceanfront Estate architectural floor plan blueprint"
    >
      {/* Plot Boundary */}
      <rect
        x="24"
        y="24"
        width="592"
        height="372"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeDasharray="6 4"
      />
      {/* West Grand Pavilion */}
      <rect
        x="52"
        y="64"
        width="256"
        height="138"
        fill="currentColor"
        fillOpacity="0.04"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text x="180" y="126" textAnchor="middle" className="fill-current text-[12px] font-medium">
        Grand Ocean Pavilion
      </text>
      <text x="180" y="144" textAnchor="middle" className="fill-current opacity-60 text-[10px]">
        50 × 28 ft · 18 ft Teak Soffit
      </text>

      {/* Primary Horizon Suite */}
      <rect
        x="324"
        y="64"
        width="136"
        height="138"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <text x="392" y="126" textAnchor="middle" className="fill-current text-[11px] font-medium">
        Horizon Suite
      </text>
      <text x="392" y="144" textAnchor="middle" className="fill-current opacity-60 text-[10px]">
        30 × 22 ft
      </text>

      {/* Private Wellness Spa & Cinema */}
      <rect
        x="476"
        y="64"
        width="112"
        height="138"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <text x="532" y="126" textAnchor="middle" className="fill-current text-[11px] font-medium">
        Spa &amp; Cinema
      </text>
      <text x="532" y="144" textAnchor="middle" className="fill-current opacity-60 text-[10px]">
        28 × 18 ft
      </text>

      {/* Infinity Lap Pool */}
      <rect
        x="52"
        y="222"
        width="390"
        height="88"
        fill="#B89B5E"
        fillOpacity="0.16"
        stroke="#B89B5E"
        strokeWidth="1.8"
      />
      <text x="247" y="262" textAnchor="middle" fill="#B89B5E" className="text-[12px] font-medium">
        22m Heated Infinity Lap Pool
      </text>
      <text x="247" y="280" textAnchor="middle" fill="#B89B5E" opacity="0.85" className="text-[10px]">
        Unobstructed 180° Arabian Sea Horizon
      </text>

      {/* Sunken Fire-Lounge */}
      <rect
        x="458"
        y="222"
        width="130"
        height="88"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="#B89B5E"
        strokeWidth="1.5"
        strokeDasharray="4 2"
      />
      <text x="523" y="262" textAnchor="middle" fill="#B89B5E" className="text-[11px] font-medium">
        Fire-Lounge
      </text>
      <text x="523" y="280" textAnchor="middle" fill="#B89B5E" opacity="0.85" className="text-[10px]">
        26 × 22 ft
      </text>

      {/* Detached Guest Casita & Parking */}
      <rect
        x="52"
        y="328"
        width="260"
        height="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <text x="182" y="356" textAnchor="middle" className="fill-current text-[11px] font-medium">
        Detached Guest Casita · Suites 2–5
      </text>
      <rect
        x="328"
        y="328"
        width="260"
        height="48"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.5"
      />
      <text x="458" y="356" textAnchor="middle" className="fill-current opacity-70 text-[10px]">
        6-Bay Arrival Pavilion &amp; Staff Wing
      </text>

      <text x="44" y="48" className="fill-current opacity-55 text-[10px] tracking-widest">
        PLOT 21,500–24,000 SQ. FT. · FLAGSHIP COMPOUND
      </text>
    </svg>
  );
}

export default function FloorPlanSwitcher({ onEstimateEmi }: FloorPlanSwitcherProps) {
  const [activeId, setActiveId] = useState(FLOOR_PLANS[1].id);
  const plan = FLOOR_PLANS.find((p) => p.id === activeId) ?? FLOOR_PLANS[0];

  const brochureUrl = buildWhatsAppUrl(
    `Hello Valora Estates, please send me the detailed CAD floor plan and brochure for the ${plan.title} (starting at ${plan.startingPrice}).`
  );

  return (
    <section
      id="floor-plans"
      className="border-y border-[#E5E1D8] dark:border-[#24272E] bg-[#F3F1EC]/65 dark:bg-[#111318]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9E8248] dark:text-[#C8AD72]">
            02. Architectural Layouts
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1A1A1A] dark:text-[#F5F3EE]"
            style={{ textWrap: 'balance' }}
          >
            Interactive Floor Plan Switcher
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A5751] dark:text-[#A3A098]">
            Compare spatial proportions, indoor-outdoor decks, and structural volumes across our three signature villa typologies.
          </p>
        </div>

        {/* Layout Tabs */}
        <div
          role="tablist"
          aria-label="Villa floor plan typologies"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#DFDBD1] dark:border-[#262930]"
        >
          {FLOOR_PLANS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`relative px-5 py-3.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B5E] ${
                  isActive
                    ? 'text-[#1A1A1A] dark:text-[#F5F3EE]'
                    : 'text-[#6A655C] dark:text-[#989389] hover:text-[#1A1A1A] dark:hover:text-[#F5F3EE]'
                }`}
              >
                {item.tabLabel}
                {isActive && (
                  <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#B89B5E] dark:bg-[#C8AD72]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Plan Panel */}
        <div
          key={plan.id}
          role="tabpanel"
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch animate-valora-in"
        >
          {/* Blueprint Canvas */}
          <div className="lg:col-span-7 flex flex-col justify-between border border-[#DFDBD1] dark:border-[#282B33] bg-[#FAF9F6] dark:bg-[#15171C] p-6 sm:p-8 text-[#1A1A1A] dark:text-[#E7E3DA]">
            <div className="flex items-center justify-between border-b border-[#EFECE5] dark:border-[#23262E] pb-4 text-xs text-[#6A655C] dark:text-[#9D988E]">
              <span>Schematic Architectural Footprint</span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-[#B89B5E] dark:text-[#C8AD72]" />
                {plan.orientation}
              </span>
            </div>

            <div className="my-6">
              <ArchitecturalBlueprint planId={plan.id} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-[#EFECE5] dark:border-[#23262E] pt-5 text-xs">
              {plan.zones.map((zone) => (
                <div key={zone.name}>
                  <p className="font-medium text-[#1A1A1A] dark:text-[#F5F3EE]">{zone.name}</p>
                  <p className="mt-0.5 text-[#6A655C] dark:text-[#9D988E] tabular-nums">
                    {zone.dimensions}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural Specs Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-3xl font-medium text-[#1A1A1A] dark:text-[#F5F3EE]">
                {plan.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5751] dark:text-[#A3A098]">
                {plan.subtitle}
              </p>

              {/* Key Quantitative Specs */}
              <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[#DFDBD1] dark:border-[#262930] py-6">
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Carpet Area</p>
                  <p className="mt-1 font-display text-2xl font-medium text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                    {plan.carpetArea}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Outdoor Deck</p>
                  <p className="mt-1 font-display text-2xl font-medium text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                    {plan.outdoorDeck}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Plot Footprint</p>
                  <p className="mt-1 text-sm font-semibold text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                    {plan.plotSize}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Ceiling Height</p>
                  <p className="mt-1 text-sm font-semibold text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                    {plan.ceilingHeight}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Pool Specification</p>
                  <p className="mt-1 text-sm font-semibold text-[#1A1A1A] dark:text-[#F5F3EE]">
                    {plan.poolLength}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Private Parking</p>
                  <p className="mt-1 text-sm font-semibold text-[#1A1A1A] dark:text-[#F5F3EE]">
                    {plan.parking}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#5A5751] dark:text-[#A3A098]">
                {plan.summary}
              </p>
            </div>

            {/* Starting Price & Actions */}
            <div className="mt-8 border-t border-[#DFDBD1] dark:border-[#262930] pt-6">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[#6A655C] dark:text-[#9D988E]">Starting Guide Price</span>
                <span className="font-display text-3xl font-semibold text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                  {plan.startingPrice}
                </span>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href={brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 bg-[#B89B5E] hover:bg-[#9E8248] dark:bg-[#C8AD72] dark:hover:bg-[#D5BD86] text-[#FAF9F6] dark:text-[#0D0E11] px-5 py-3 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Request CAD Dossier
                </a>
                <button
                  type="button"
                  onClick={() => onEstimateEmi(plan.startingPriceCr)}
                  className="flex flex-1 items-center justify-center gap-2 border border-[#1A1A1A] dark:border-[#3A3E48] px-5 py-3 text-xs font-semibold tracking-wide text-[#1A1A1A] dark:text-[#F5F3EE] hover:bg-[#1A1A1A] hover:text-[#FAF9F6] dark:hover:bg-[#23262E] whitespace-nowrap transition-colors cursor-pointer"
                >
                  <Calculator className="h-4 w-4" />
                  Plan Financing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
