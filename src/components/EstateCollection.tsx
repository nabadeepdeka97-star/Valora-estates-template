import { useState, useMemo } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  ESTATES,
  type Estate,
  type LocationFilter,
  type PropertyTypeFilter,
} from '../data/estates';

interface EstateCollectionProps {
  onSelectEstate: (estate: Estate) => void;
}

const LOCATIONS: LocationFilter[] = ['All', 'Alibaug', 'Goa', 'Mumbai'];
const PROPERTY_TYPES: PropertyTypeFilter[] = [
  'All',
  'Beachfront Villa',
  'Hilltop Estate',
  'Sky Residence',
];

function EstateCardImage({ estate }: { estate: Estate }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#ECE8DF] dark:bg-[#191C22] p-6 text-center">
        <span className="font-display text-2xl text-[#1A1A1A] dark:text-[#F5F3EE]">
          {estate.name}
        </span>
        <span className="mt-1 text-xs text-[#6B665D] dark:text-[#9D988E]">
          {estate.microMarket}, {estate.location}
        </span>
      </div>
    );
  }

  return (
    <img
      src={estate.image}
      alt={`${estate.name} — ${estate.type} in ${estate.microMarket}, ${estate.location}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export default function EstateCollection({ onSelectEstate }: EstateCollectionProps) {
  const [location, setLocation] = useState<LocationFilter>('All');
  const [propertyType, setPropertyType] = useState<PropertyTypeFilter>('All');

  const filteredEstates = useMemo(() => {
    return ESTATES.filter((estate) => {
      const matchesLocation = location === 'All' || estate.location === location;
      const matchesType = propertyType === 'All' || estate.type === propertyType;
      return matchesLocation && matchesType;
    });
  }, [location, propertyType]);

  const hasFilters = location !== 'All' || propertyType !== 'All';

  return (
    <section
      id="villas"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9E8248] dark:text-[#C8AD72]">
            01. Featured Collection
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1A1A1A] dark:text-[#F5F3EE]"
            style={{ textWrap: 'balance' }}
          >
            Curated Residences by the Sea
          </h2>
        </div>

        <p className="text-sm text-[#5A5751] dark:text-[#A3A098] tabular-nums">
          Showing <strong className="font-semibold text-[#1A1A1A] dark:text-[#F5F3EE]">{filteredEstates.length}</strong> of {ESTATES.length} estates
        </p>
      </div>

      {/* Live Estate Filter Bar */}
      <div className="mt-10 flex flex-col gap-5 border-y border-[#E5E1D8] dark:border-[#24272E] py-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Location Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-medium text-[#6A655C] dark:text-[#9D988E]">
            Location:
          </span>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by location">
            {LOCATIONS.map((loc) => {
              const active = location === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocation(loc)}
                  aria-pressed={active}
                  className={`px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B5E] ${
                    active
                      ? 'bg-[#1A1A1A] text-[#FAF9F6] dark:bg-[#C8AD72] dark:text-[#0D0E11]'
                      : 'bg-transparent text-[#4D4942] dark:text-[#B9B5AC] hover:bg-[#EFECE5] dark:hover:bg-[#191C22]'
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>
        </div>

        {/* Property Type Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-medium text-[#6A655C] dark:text-[#9D988E]">
            Type:
          </span>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by property type">
            {PROPERTY_TYPES.map((type) => {
              const active = propertyType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setPropertyType(type)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B5E] ${
                    active
                      ? 'border border-[#B89B5E] text-[#1A1A1A] dark:text-[#F5F3EE] bg-[#B89B5E]/12 dark:bg-[#C8AD72]/15'
                      : 'border border-[#E5E1D8] dark:border-[#282B33] text-[#4D4942] dark:text-[#B9B5AC] hover:border-[#B89B5E]/60'
                  }`}
                >
                  {type === 'All' ? 'All Types' : type}
                </button>
              );
            })}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setLocation('All');
                setPropertyType('All');
              }}
              className="ml-1 inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#9E8248] dark:text-[#C8AD72] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Estates Grid */}
      {filteredEstates.length === 0 ? (
        <div className="mt-12 border border-[#E5E1D8] dark:border-[#24272E] bg-[#F5F3EE]/60 dark:bg-[#15171C] px-6 py-16 text-center">
          <p className="font-display text-2xl text-[#1A1A1A] dark:text-[#F5F3EE]">
            No residences match that combination
          </p>
          <p className="mt-2 text-sm text-[#5A5751] dark:text-[#A3A098]">
            Try broadening your location or property type filter to view available coastal estates.
          </p>
          <button
            type="button"
            onClick={() => {
              setLocation('All');
              setPropertyType('All');
            }}
            className="mt-6 inline-flex items-center gap-2 bg-[#B89B5E] dark:bg-[#C8AD72] text-[#FAF9F6] dark:text-[#0D0E11] px-6 py-2.5 text-xs font-semibold tracking-wide cursor-pointer"
          >
            Show All 6 Estates
          </button>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filteredEstates.map((estate) => (
            <article
              key={estate.id}
              className="group flex flex-col border border-[#E5E1D8] dark:border-[#24272E] bg-[#FFFFFF] dark:bg-[#14161B] transition-colors duration-200 hover:border-[#B89B5E]/60 dark:hover:border-[#C8AD72]/50"
            >
              {/* Photo Container */}
              <button
                type="button"
                onClick={() => onSelectEstate(estate)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE8DF] dark:bg-[#1B1E25] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B5E]"
              >
                <EstateCardImage estate={estate} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E11]/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </button>

              {/* Editorial Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#6A655C] dark:text-[#9D988E]">
                  <span>{estate.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{estate.type}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-medium text-[#1A1A1A] dark:text-[#F5F3EE]">
                  {estate.name}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-[#5A5751] dark:text-[#A3A098] line-clamp-2">
                  {estate.tagline}
                </p>

                {/* Specs Hairline Grid */}
                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#EFECE5] dark:border-[#22252C] pt-4 text-xs">
                  <div>
                    <p className="text-[#6A655C] dark:text-[#9D988E]">Plot / Usable</p>
                    <p className="mt-0.5 font-medium text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                      {estate.plotAreaSqFt.toLocaleString('en-IN')} sq. ft.
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6A655C] dark:text-[#9D988E]">Carpet Area</p>
                    <p className="mt-0.5 font-medium text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                      {estate.carpetAreaSqFt.toLocaleString('en-IN')} sq. ft.
                    </p>
                  </div>
                </div>

                {/* Price + CTA */}
                <div className="mt-auto pt-5">
                  <div className="flex items-end justify-between border-t border-[#EFECE5] dark:border-[#22252C] pt-4">
                    <div>
                      <p className="text-xs text-[#6A655C] dark:text-[#9D988E]">Guide Price</p>
                      <p className="font-display text-2xl font-semibold text-[#1A1A1A] dark:text-[#F5F3EE] tabular-nums">
                        {estate.priceLabel}
                      </p>
                    </div>
                    <p className="text-xs text-[#9E8248] dark:text-[#C8AD72] font-medium">
                      {estate.status}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectEstate(estate)}
                    className="mt-4 flex w-full items-center justify-center gap-2 border border-[#1A1A1A] dark:border-[#C8AD72]/70 bg-transparent py-3 text-xs font-semibold tracking-wide text-[#1A1A1A] dark:text-[#F5F3EE] transition-colors hover:bg-[#1A1A1A] hover:text-[#FAF9F6] dark:hover:bg-[#C8AD72] dark:hover:text-[#0D0E11] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89B5E]"
                  >
                    View Estate Details
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
