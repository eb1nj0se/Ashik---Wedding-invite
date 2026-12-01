import { useState } from 'react';
import { Car, Check, Copy, MapPin, Navigation } from 'lucide-react';
import { motion } from 'motion/react';
import { WEDDING_CONFIG, type VenueInfo } from '../data/weddingConfig';
import { getMapDirectionsUrl } from '../utils/calendarAndMaps';
import {
  BotanicalSprigDivider,
  CurvedWaveOverlay,
  ResilientWeddingPhoto,
} from './BotanicalMotifs';
import { EDITORIAL_EASE, GlidingCardSection, ScrollReveal } from './ScrollReveal';

type VenueFilter = 'all' | 'church' | 'reception';

export function VenuesShowcase() {
  const [filter, setFilter] = useState<VenueFilter>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleVenues: VenueInfo[] =
    filter === 'all'
      ? WEDDING_CONFIG.venues
      : WEDDING_CONFIG.venues.filter((venue) => venue.id === filter);

  async function handleCopyAddress(venue: VenueInfo) {
    const fullAddress = `${venue.name}, ${venue.address}, ${venue.cityRegion}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedId(venue.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === venue.id ? null : current));
      }, 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullAddress;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(venue.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === venue.id ? null : current));
      }, 2200);
    }
  }

  return (
    <GlidingCardSection
      id="venues"
      ariaLabelledBy="venues-heading"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#FAF5F2] rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#EADED9]/90 shadow-[0_-12px_32px_-22px_rgba(58,44,46,0.16)]"
    >
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-[#8C646B]">
            Where We Gather
          </p>
          <h2
            id="venues-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-wide text-[#3A2C2E] [text-wrap:balance]"
          >
            Church &amp; Reception Venues
          </h2>
          <BotanicalSprigDivider className="mt-3" />
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-[#625053] leading-relaxed">
            Our ceremony and evening reception take place just twelve minutes apart in
            Meadowbrook. Explore each location and open turn-by-turn directions below.
          </p>

          {/* Interactive venue filter control */}
          <div
            role="tablist"
            aria-label="Filter wedding venues"
            className="mt-7 inline-flex items-center gap-1 rounded-full border border-[#E5D7D2] bg-[#FFFDFB] p-1"
          >
            {(
              [
                { id: 'all', label: 'All Venues' },
                { id: 'church', label: 'Church Venue' },
                { id: 'reception', label: 'Reception' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C646B] ${
                    active
                      ? 'bg-[#8C646B] text-white'
                      : 'text-[#5C4B4E] hover:text-[#3A2C2E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Venue Cards */}
        <div
          className={`mt-10 grid gap-8 ${
            visibleVenues.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {visibleVenues.map((venue, index) => {
            const isCopied = copiedId === venue.id;

            return (
              <motion.article
                key={`${filter}-${venue.id}`}
                initial={{ opacity: 0, y: 24, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                  ease: EDITORIAL_EASE,
                }}
                className="invitation-card-snap flex flex-col overflow-hidden rounded-2xl border border-[#E6D9D4] bg-[#FFFDFB]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE4DF]">
                  <ResilientWeddingPhoto
                    src={venue.imageUrl}
                    alt={venue.imageAlt}
                    fallbackTitle={venue.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 -bottom-px">
                    <CurvedWaveOverlay
                      fillColor="#FFFDFB"
                      variant={venue.id === 'church' ? 'gentle' : 'swoop'}
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-6 pb-7 pt-2 sm:px-7">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#8C646B]">
                    <span>{venue.category}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-medium text-[#3A2C2E] leading-tight">
                    {venue.name}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#7D6569] tabular-nums">
                    {venue.timeRange}
                  </p>

                  <div className="mt-4 flex items-start gap-2.5 text-sm text-[#4A3B3D]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8C646B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#3A2C2E]">{venue.address}</p>
                      <p className="text-[#6B585B]">{venue.cityRegion}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#5C4B4E]">
                    {venue.note}
                  </p>

                  <p className="mt-3 pt-3 border-t border-[#F0E6E2] text-xs leading-relaxed text-[#6E5B5E]">
                    {venue.parkingDetail}
                  </p>

                  <div className="mt-6 pt-1 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={getMapDirectionsUrl(venue.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#8C646B] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#734E55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C646B] whitespace-nowrap shrink-0"
                    >
                      <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>View on Map</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyAddress(venue)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#D8C7C1] bg-transparent px-4 py-2.5 text-sm font-medium text-[#3A2C2E] transition-colors duration-150 hover:border-[#8C646B] hover:text-[#8C646B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C646B] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4 text-[#6A7058] shrink-0" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Venue Travel & Logistics Bar */}
        <ScrollReveal
          delay={0.1}
          className="mt-8 rounded-2xl border border-[#E6D9D4] bg-[#F6ECE8]/70 px-6 py-5 sm:px-8"
        >
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#3A2C2E]">
            <Car className="h-4 w-4 text-[#8C646B] shrink-0" aria-hidden="true" />
            <span>Getting Between Church &amp; Reception</span>
          </div>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 text-xs sm:text-sm text-[#5C4B4E] leading-relaxed">
            <p>{WEDDING_CONFIG.travelSummary.distance}</p>
            <p>{WEDDING_CONFIG.travelSummary.shuttle}</p>
            <p>{WEDDING_CONFIG.travelSummary.parking}</p>
          </div>
        </ScrollReveal>
      </div>
    </GlidingCardSection>
  );
}
