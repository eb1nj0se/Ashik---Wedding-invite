import { useState } from 'react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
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
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#F5ECE6] rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#E6D7D1] shadow-[0_-12px_32px_-22px_rgba(51,34,38,0.14)]"
    >
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-[#7A3543]">
            Where We Gather
          </p>
          <h2
            id="venues-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-wide text-[#332226] [text-wrap:balance]"
          >
            Church &amp; Reception Venues
          </h2>
          <BotanicalSprigDivider className="mt-3" />
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-[#5E494D] leading-relaxed">
            Our church ceremony and evening reception are both hosted in Pudukkad,
            Thrissur. Tap below to open direct Google Maps directions to either venue.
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
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A3543] ${
                    active
                      ? 'bg-[#7A3543] text-white'
                      : 'text-[#5C474B] hover:text-[#332226]'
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
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE4DF]">
                  <ResilientWeddingPhoto
                    src={venue.imageUrl}
                    alt={venue.imageAlt}
                    fallbackTitle={venue.name}
                    className={`h-full w-full object-cover ${venue.imagePositionClass ?? 'object-center'} transition-transform duration-700 ease-out hover:scale-[1.03]`}
                  />
                  <div className="absolute inset-x-0 -bottom-px">
                    <CurvedWaveOverlay
                      fillColor="#FFFDFB"
                      variant={venue.id === 'church' ? 'gentle' : 'swoop'}
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-6 pb-7 pt-2 sm:px-7">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#7A3543]">
                    <span>{venue.category}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-medium text-[#332226] leading-tight">
                    {venue.name}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#7A5E63] tabular-nums">
                    {venue.timeRange}
                  </p>

                  <div className="mt-4 flex items-start gap-2.5 text-sm text-[#4A363A]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7A3543]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[#332226]">{venue.address}</p>
                      <p className="text-[#6B5458]">{venue.cityRegion}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#5C474B]">
                    {venue.note}
                  </p>

                  <p className="mt-3 pt-3 border-t border-[#F0E6E2] text-xs leading-relaxed text-[#6E565B]">
                    {venue.parkingDetail}
                  </p>

                  <div className="mt-6 pt-1 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={getMapDirectionsUrl(venue.mapQuery, venue.mapUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#7A3543] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#612733] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A3543] whitespace-nowrap shrink-0"
                    >
                      <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>View on Map</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyAddress(venue)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#D8C7C1] bg-transparent px-4 py-2.5 text-sm font-medium text-[#332226] transition-colors duration-150 hover:border-[#7A3543] hover:text-[#7A3543] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A3543] whitespace-nowrap shrink-0 cursor-pointer"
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
      </div>
    </GlidingCardSection>
  );
}
