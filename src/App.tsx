import { Heart } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import {
  BotanicalSprigDivider,
  BotanicalWatercolorAccent,
  CurvedWaveOverlay,
  ResilientWeddingPhoto,
} from './components/BotanicalMotifs';
import { CountdownTimer } from './components/CountdownTimer';
import { DayProgramTimeline } from './components/DayProgramTimeline';
import { DressCodeAndContacts } from './components/DressCodeAndContacts';
import { GlidingCardSection, ScrollProgressBar, ScrollReveal } from './components/ScrollReveal';
import { VenuesShowcase } from './components/VenuesShowcase';
import { WeddingCalendar } from './components/WeddingCalendar';
import { WEDDING_CONFIG } from './data/weddingConfig';

export default function App() {
  const { couple, date, images, welcome, closingNote } = WEDDING_CONFIG;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-[100dvh] bg-[#FAF5F2] text-[#3A2C2E] paper-grain">
        {/* Compact Sticky Top Bar with subtle champagne-gold scroll progress hairline */}
        <header className="sticky top-0 z-40 border-b border-[#E8DCD7]/80 bg-[#FAF5F2]/90 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8">
            <a
              href="#top"
              className="font-display text-xl sm:text-2xl font-medium tracking-[0.12em] text-[#3A2C2E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C646B]"
            >
              {couple.monogram}
            </a>

            <nav
              aria-label="Invitation sections"
              className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm font-medium text-[#5C4B4E]"
            >
              <a
                href="#calendar"
                className="hover:text-[#8C646B] transition-colors whitespace-nowrap shrink-0"
              >
                Calendar
              </a>
              <a
                href="#program"
                className="hover:text-[#8C646B] transition-colors whitespace-nowrap shrink-0"
              >
                Program
              </a>
              <a
                href="#venues"
                className="hover:text-[#8C646B] transition-colors whitespace-nowrap shrink-0"
              >
                Venues
              </a>
              <a
                href="#details"
                className="hover:text-[#8C646B] transition-colors whitespace-nowrap shrink-0"
              >
                Dress Code
              </a>
            </nav>
          </div>
          <ScrollProgressBar />
        </header>

        <main>
          {/* HERO SECTION — Mobile edge-to-edge editorial flow & Desktop balanced 2-column spread */}
          <GlidingCardSection
            isFirstCard
            ariaLabel="Wedding invitation cover"
            className="overflow-hidden bg-[#FAF5F2]"
          >
            <div className="mx-auto max-w-6xl lg:px-8 lg:py-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12 items-stretch">
                {/* Couple Portrait with curved gold wave cutout */}
                <ScrollReveal
                  immediate
                  y={14}
                  scale={0.985}
                  duration={0.8}
                  className="relative lg:col-span-6"
                >
                  <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[640px] w-full overflow-hidden lg:rounded-3xl bg-[#EDE2DD]">
                    <ResilientWeddingPhoto
                      src={images.heroPortrait}
                      alt={`${couple.partnerOne} and ${couple.partnerTwo} wedding portrait`}
                      fallbackTitle={`${couple.partnerOne} & ${couple.partnerTwo}`}
                      loading="eager"
                      className="h-full w-full object-cover object-top"
                    />

                    {/* Subtle top scrim on mobile for quiet "Our Wedding" label */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#2A1F21]/45 to-transparent lg:hidden"
                    />
                    <p className="absolute top-5 inset-x-0 text-center text-xs font-medium tracking-[0.26em] text-white/95 lg:hidden">
                      Our Wedding
                    </p>

                    {/* Organic curved champagne-gold wave bottom transition */}
                    <div className="absolute inset-x-0 -bottom-px lg:hidden">
                      <CurvedWaveOverlay fillColor="#FAF5F2" variant="arch" />
                    </div>
                  </div>

                  {/* Overlapping watercolor floral sprig along the hero edge */}
                  <BotanicalWatercolorAccent className="hidden sm:block absolute -bottom-10 -right-8 lg:-bottom-12 lg:-left-10 lg:right-auto w-36 sm:w-44 lg:w-48 -rotate-12 z-10" />
                </ScrollReveal>

                {/* Names, Wedding Date & Live Countdown */}
                <div className="relative lg:col-span-6 flex flex-col items-center justify-center px-5 pt-3 pb-14 sm:px-8 lg:px-6 lg:py-10 text-center">
                  {/* Mobile watercolor sprig nestled near curve */}
                  <BotanicalWatercolorAccent className="sm:hidden absolute -top-14 -right-6 w-32 rotate-6 opacity-80" />

                  <ScrollReveal immediate delay={0.08} y={16} className="w-full max-w-md">
                    <p className="hidden lg:block text-xs font-medium tracking-[0.24em] text-[#8C646B]">
                      Our Wedding
                    </p>

                    <div className="mt-2 lg:mt-4">
                      <h1 className="font-display text-[2.75rem] sm:text-6xl font-normal tracking-[0.06em] text-[#3A2C2E] leading-[1.06] [text-wrap:balance]">
                        <span className="block">{couple.partnerOne}</span>
                        <span className="my-2.5 flex items-center justify-center gap-4">
                          <span
                            aria-hidden="true"
                            className="h-px w-14 sm:w-20 bg-[#C5A276]/75"
                          />
                          <span className="font-display text-3xl sm:text-4xl italic font-normal text-[#8C646B] tracking-normal leading-none">
                            and
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px w-14 sm:w-20 bg-[#C5A276]/75"
                          />
                        </span>
                        <span className="block">{couple.partnerTwo}</span>
                      </h1>

                      <p className="mt-6 font-display text-2xl sm:text-3xl font-medium tracking-[0.16em] text-[#5C4B4E] tabular-nums">
                        {date.formattedDots}
                      </p>

                      <p className="mt-2 text-xs sm:text-sm text-[#7D6569]">
                        {date.formattedFull} · {date.ceremonyStart}
                      </p>

                      <p className="mt-5 font-display text-xl sm:text-2xl italic text-[#6B585B]">
                        {couple.tagline}
                      </p>
                    </div>
                  </ScrollReveal>

                  {/* Live Countdown to 29 Dec 2026 */}
                  <CountdownTimer />
                </div>
              </div>
            </div>
          </GlidingCardSection>

          {/* WELCOME LETTER & RINGS BOUQUET SECTION */}
          <GlidingCardSection
            id="story"
            ariaLabelledBy="welcome-heading"
            className="py-14 sm:py-20 px-5 sm:px-8 bg-[#F4EAE6] rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#E6D7D1] shadow-[0_-12px_32px_-22px_rgba(58,44,46,0.16)]"
          >
            <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
              {/* Hands & Rings Editorial Photograph */}
              <ScrollReveal
                scale={0.98}
                className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-[#E6D9D4] bg-[#FFFDFB]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <ResilientWeddingPhoto
                    src={images.ringsBouquet}
                    alt="Couple holding hands over an ivory and dusty blush wedding bouquet showing gold wedding rings"
                    fallbackTitle="Forever Begins"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 -bottom-px">
                    <CurvedWaveOverlay fillColor="#FFFDFB" variant="swoop" />
                  </div>
                </div>
                <div className="px-6 pb-5 pt-1 text-center">
                  <p className="text-xs tracking-[0.16em] text-[#7D6569]">
                    Meadowbrook · Winter Celebration
                  </p>
                </div>
              </ScrollReveal>

              {/* Dear Family & Friends Letter */}
              <ScrollReveal delay={0.12} className="lg:col-span-6 text-center lg:text-left relative">
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C646B]">
                  With Joy &amp; Gratitude
                </p>
                <h2
                  id="welcome-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-wide text-[#3A2C2E] [text-wrap:balance]"
                >
                  {welcome.heading}
                </h2>
                <BotanicalSprigDivider className="mt-3 lg:justify-start" />

                <p className="mt-5 text-base leading-[1.75] text-[#544346]">
                  {welcome.body}
                </p>

                <div className="mt-6 flex items-center justify-center lg:justify-start gap-3 text-sm text-[#7D6569]">
                  <Heart
                    className="h-4 w-4 text-[#C5A276]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>Church Ceremony &amp; Lakeside Reception</span>
                </div>
              </ScrollReveal>
            </div>
          </GlidingCardSection>

          {/* DECEMBER 2026 CALENDAR SHOWING 29 DEC 2026 */}
          <WeddingCalendar />

          {/* ORDER OF THE DAY TIMELINE */}
          <DayProgramTimeline />

          {/* CHURCH VENUE & RECEPTION VENUE */}
          <VenuesShowcase />

          {/* DRESS CODE PALETTE */}
          <DressCodeAndContacts />
        </main>

        {/* WARM CLOSING FOOTER */}
        <footer className="invitation-card-snap relative overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#E8DCD7] bg-[#FAF5F2] shadow-[0_-12px_32px_-22px_rgba(58,44,46,0.14)] py-14 sm:py-16 px-5 sm:px-8 text-center">
          <BotanicalWatercolorAccent className="hidden sm:block absolute -bottom-10 -left-10 w-44 rotate-12 opacity-75" />
          <BotanicalWatercolorAccent className="hidden sm:block absolute -bottom-10 -right-10 w-44 -scale-x-100 -rotate-12 opacity-75" />

          <ScrollReveal className="relative z-10 mx-auto max-w-xl">
            <p className="font-display text-2xl sm:text-3xl italic text-[#8C646B] leading-snug [text-wrap:balance]">
              {closingNote}
            </p>

            <div className="mt-5 flex items-center justify-center">
              <Heart
                className="h-5 w-5 fill-[#8C646B] text-[#8C646B]"
                aria-hidden="true"
              />
            </div>

            <p className="mt-4 font-display text-xl tracking-[0.12em] text-[#3A2C2E]">
              {couple.partnerOne} &amp; {couple.partnerTwo}
            </p>
            <p className="mt-1 text-xs tracking-[0.16em] text-[#7D6569] tabular-nums">
              {date.formattedFull}
            </p>
          </ScrollReveal>
        </footer>
      </div>
    </MotionConfig>
  );
}
