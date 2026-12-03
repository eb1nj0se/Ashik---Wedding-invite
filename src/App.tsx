import { useEffect, useState } from 'react';
import { Heart, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import {
  BotanicalSprigDivider,
  BotanicalWatercolorAccent,
  CurvedWaveOverlay,
  ResilientWeddingPhoto,
} from './components/BotanicalMotifs';
import { CountdownTimer } from './components/CountdownTimer';
import { InvitationCover } from './components/InvitationCover';
import { GlidingCardSection, ScrollProgressBar, ScrollReveal } from './components/ScrollReveal';
import { VenuesShowcase } from './components/VenuesShowcase';
import { WeddingCalendar } from './components/WeddingCalendar';
import { WEDDING_CONFIG } from './data/weddingConfig';
import { weddingMusic } from './utils/weddingMusic';

export default function App() {
  const { couple, date, images, welcome, closingNote } = WEDDING_CONFIG;
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    const unsubscribe = weddingMusic.subscribe(setIsMusicPlaying);
    return () => {
      unsubscribe();
      weddingMusic.pause();
    };
  }, []);

  useEffect(() => {
    // Lock background scrolling while the invitation cover letter is closed
    if (!isEnvelopeOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
    return undefined;
  }, [isEnvelopeOpen]);

  function handleOpenWithMusic() {
    weddingMusic.play();
    setIsEnvelopeOpen(true);
  }

  function handleOpenSilent() {
    weddingMusic.pause();
    setIsEnvelopeOpen(true);
  }

  function handleToggleMusic() {
    weddingMusic.toggle();
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Invitation Letter Cover with Open Button to trigger music cleanly on iOS & Mobile */}
      <AnimatePresence>
        {!isEnvelopeOpen && (
          <InvitationCover
            onOpenWithMusic={handleOpenWithMusic}
            onOpenSilent={handleOpenSilent}
          />
        )}
      </AnimatePresence>

      <div id="top" className="min-h-[100dvh] bg-[#FBF7F2] text-[#332226] paper-grain">
        {/* Compact Sticky Top Bar with subtle champagne-maroon scroll progress hairline */}
        <header className="sticky top-0 z-40 border-b border-[#E8DCD7]/85 bg-[#FBF7F2]/92 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8">
            <a
              href="#top"
              className="font-display text-xl sm:text-2xl font-medium tracking-[0.12em] text-[#332226] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A3543]"
            >
              {couple.monogram}
            </a>

            <nav
              aria-label="Invitation sections"
              className="flex items-center gap-5 sm:gap-8 text-xs sm:text-sm font-medium text-[#5C474B]"
            >
              <a
                href="#story"
                className="hover:text-[#7A3543] transition-colors whitespace-nowrap shrink-0"
              >
                Invitation
              </a>
              <a
                href="#calendar"
                className="hover:text-[#7A3543] transition-colors whitespace-nowrap shrink-0"
              >
                Calendar
              </a>
              <a
                href="#venues"
                className="hover:text-[#7A3543] transition-colors whitespace-nowrap shrink-0"
              >
                Venues
              </a>
            </nav>

            <button
              type="button"
              onClick={handleToggleMusic}
              aria-label={isMusicPlaying ? 'Pause wedding music' : 'Play wedding music'}
              aria-pressed={isMusicPlaying}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DECBC5] bg-[#FFFDFB] px-3 text-xs font-medium text-[#7A3543] transition-colors duration-150 hover:border-[#7A3543] hover:bg-[#F5ECE6] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A3543]"
            >
              {isMusicPlaying ? (
                <>
                  <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Music On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Music Off</span>
                </>
              )}
            </button>
          </div>
          <ScrollProgressBar />
        </header>

        <main>
          {/* HERO SECTION — Mobile edge-to-edge editorial flow & Desktop balanced 2-column spread */}
          <GlidingCardSection
            isFirstCard
            ariaLabel="Wedding invitation cover"
            className="overflow-hidden bg-[#FBF7F2]"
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
                      alt={`${couple.partnerOne} and ${couple.partnerTwo} smiling together outdoors`}
                      fallbackTitle={`${couple.partnerOne} & ${couple.partnerTwo}`}
                      loading="eager"
                      className="h-full w-full object-cover object-[50%_20%]"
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
                      <CurvedWaveOverlay fillColor="#FBF7F2" variant="arch" />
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
                    <p className="hidden lg:block text-xs font-medium tracking-[0.24em] text-[#7A3543]">
                      Our Wedding
                    </p>

                    <div className="mt-2 lg:mt-4">
                      <h1 className="font-display text-[2.75rem] sm:text-6xl font-normal tracking-[0.06em] text-[#332226] leading-[1.06] [text-wrap:balance]">
                        <span className="block">{couple.partnerOne}</span>
                        <span className="my-2.5 flex items-center justify-center gap-4">
                          <span
                            aria-hidden="true"
                            className="h-px w-14 sm:w-20 bg-[#C5A276]/75"
                          />
                          <span className="font-display text-3xl sm:text-4xl italic font-normal text-[#7A3543] tracking-normal leading-none">
                            and
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px w-14 sm:w-20 bg-[#C5A276]/75"
                          />
                        </span>
                        <span className="block">{couple.partnerTwo}</span>
                      </h1>

                      <p className="mt-6 font-display text-2xl sm:text-3xl font-medium tracking-[0.16em] text-[#5C474B] tabular-nums">
                        {date.formattedDots}
                      </p>

                      <p className="mt-2 text-xs sm:text-sm text-[#7A5E63]">
                        {date.formattedFull} · {date.ceremonyStart}
                      </p>

                      <p className="mt-5 font-display text-xl sm:text-2xl italic text-[#6B5458]">
                        {couple.tagline}
                      </p>
                    </div>
                  </ScrollReveal>

                  {/* Live Countdown to 29 Dec 2026 at 3:00 PM */}
                  <CountdownTimer />
                </div>
              </div>
            </div>
          </GlidingCardSection>

          {/* WELCOME LETTER & RINGS BOUQUET SECTION */}
          <GlidingCardSection
            id="story"
            ariaLabelledBy="welcome-heading"
            className="py-14 sm:py-20 px-5 sm:px-8 bg-[#F5ECE6] rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#E6D7D1] shadow-[0_-12px_32px_-22px_rgba(51,34,38,0.14)]"
          >
            <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
              {/* Couple Hands Close-Up Editorial Photograph */}
              <ScrollReveal
                scale={0.98}
                className="lg:col-span-5 max-w-md mx-auto w-full relative overflow-hidden rounded-2xl border border-[#E6D9D4] bg-[#FFFDFB]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <ResilientWeddingPhoto
                    src={images.ringsBouquet}
                    alt={`${couple.partnerOne} and ${couple.partnerTwo} holding hands`}
                    fallbackTitle="Forever Begins"
                    className="h-full w-full object-cover object-[50%_55%]"
                  />
                  <div className="absolute inset-x-0 -bottom-px">
                    <CurvedWaveOverlay fillColor="#FFFDFB" variant="swoop" />
                  </div>
                </div>
                <div className="px-6 pb-5 pt-1 text-center">
                  <p className="text-xs tracking-[0.16em] text-[#7A5E63]">
                    Pudukkad, Thrissur · Kerala
                  </p>
                </div>
              </ScrollReveal>

              {/* Dear Family & Friends Letter */}
              <ScrollReveal delay={0.12} className="lg:col-span-7 text-center lg:text-left relative">
                <p className="text-xs font-medium tracking-[0.2em] text-[#7A3543]">
                  With Joy &amp; Gratitude
                </p>
                <h2
                  id="welcome-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-wide text-[#332226] [text-wrap:balance]"
                >
                  {welcome.heading}
                </h2>
                <BotanicalSprigDivider className="mt-3 lg:justify-start" />

                <p className="mt-5 text-base leading-[1.75] text-[#544044]">
                  {welcome.body}
                </p>

                <div className="mt-6 flex items-center justify-center lg:justify-start gap-3 text-sm text-[#7A5E63]">
                  <Heart
                    className="h-4 w-4 text-[#C5A276]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>St. Antony’s Church &amp; The Theatre by CG</span>
                </div>
              </ScrollReveal>
            </div>
          </GlidingCardSection>

          {/* DECEMBER 2026 CALENDAR SHOWING 29 DEC 2026 */}
          <WeddingCalendar />

          {/* CHURCH VENUE & RECEPTION VENUE */}
          <VenuesShowcase />
        </main>

        {/* WARM CLOSING FOOTER */}
        <footer className="invitation-card-snap relative overflow-hidden rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#E8DCD7] bg-[#FBF7F2] shadow-[0_-12px_32px_-22px_rgba(51,34,38,0.14)] py-14 sm:py-16 px-5 sm:px-8 text-center">
          <BotanicalWatercolorAccent className="hidden sm:block absolute -bottom-10 -left-10 w-44 rotate-12 opacity-75" />
          <BotanicalWatercolorAccent className="hidden sm:block absolute -bottom-10 -right-10 w-44 -scale-x-100 -rotate-12 opacity-75" />

          <ScrollReveal className="relative z-10 mx-auto max-w-xl">
            <p className="font-display text-2xl sm:text-3xl italic text-[#7A3543] leading-snug [text-wrap:balance]">
              {closingNote}
            </p>

            <div className="mt-5 flex items-center justify-center">
              <Heart
                className="h-5 w-5 fill-[#7A3543] text-[#7A3543]"
                aria-hidden="true"
              />
            </div>

            <p className="mt-4 font-display text-xl tracking-[0.12em] text-[#332226]">
              {couple.partnerOne} &amp; {couple.partnerTwo}
            </p>
            <p className="mt-1 text-xs tracking-[0.16em] text-[#7A5E63] tabular-nums">
              {date.formattedFull} · Pudukkad, Thrissur
            </p>
          </ScrollReveal>
        </footer>
      </div>
    </MotionConfig>
  );
}
