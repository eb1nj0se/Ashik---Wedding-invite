import { CalendarPlus, ExternalLink, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { downloadWeddingIcs, getGoogleCalendarUrl } from '../utils/calendarAndMaps';
import { BotanicalSprigDivider } from './BotanicalMotifs';
import { EDITORIAL_EASE, GlidingCardSection, ScrollReveal } from './ScrollReveal';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function buildDecember2026Cells(): Array<number | null> {
  const year = WEDDING_CONFIG.date.year;
  const monthIndex = WEDDING_CONFIG.date.monthIndex; // 11 = December
  const firstWeekday = new Date(year, monthIndex, 1).getDay(); // 2 = Tuesday
  const totalDays = new Date(year, monthIndex + 1, 0).getDate(); // 31

  const cells: Array<number | null> = [];
  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= totalDays; day += 1) {
    cells.push(day);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

export function WeddingCalendar() {
  const cells = buildDecember2026Cells();
  const weddingDay = WEDDING_CONFIG.date.day; // 29

  return (
    <GlidingCardSection
      id="calendar"
      ariaLabelledBy="calendar-heading"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#FAF5F2] rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#EADED9]/90 shadow-[0_-12px_32px_-22px_rgba(58,44,46,0.16)]"
    >
      <div className="mx-auto max-w-4xl">
        <ScrollReveal className="text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-[#8C646B]">
            Save the Date
          </p>
          <h2
            id="calendar-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-wide text-[#3A2C2E] [text-wrap:balance]"
          >
            December 2026
          </h2>
          <BotanicalSprigDivider className="mt-3" />
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Calendar Sheet */}
          <ScrollReveal
            delay={0.08}
            scale={0.98}
            className="lg:col-span-7 rounded-2xl border border-[#E6D9D4] bg-[#FFFDFB] p-5 sm:p-7"
          >
            <div className="flex items-baseline justify-between pb-4 border-b border-[#EFE4E0]">
              <span className="font-display text-2xl font-medium text-[#3A2C2E]">
                December
              </span>
              <span className="text-sm font-medium text-[#7D6569] tabular-nums">
                2026
              </span>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((weekday) => (
                <div
                  key={weekday}
                  className="py-1.5 text-[11px] sm:text-xs font-medium tracking-wide text-[#8A7377]"
                >
                  {weekday}
                </div>
              ))}

              {cells.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="h-10 sm:h-11" />;
                }

                const isWeddingDay = day === weddingDay;

                return (
                  <div
                    key={day}
                    className="flex items-center justify-center h-10 sm:h-11"
                  >
                    {isWeddingDay ? (
                      <motion.div
                        initial={{ scale: 0.78, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.25,
                          ease: EDITORIAL_EASE,
                        }}
                        aria-label="Tuesday, December 29, 2026 — Wedding Day"
                        className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#8C646B] text-white ring-2 ring-[#C5A276]/70 ring-offset-2 ring-offset-[#FFFDFB]"
                      >
                        <span className="text-sm font-semibold tabular-nums leading-none">
                          {day}
                        </span>
                        <Heart
                          aria-hidden="true"
                          className="absolute -top-1.5 -right-1 w-3.5 h-3.5 fill-[#C5A276] text-[#C5A276]"
                        />
                      </motion.div>
                    ) : (
                      <span className="text-sm text-[#4A3B3D] tabular-nums">
                        {day}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-[#EFE4E0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B585B]">
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8C646B]" aria-hidden="true" />
                <span>29 Dec 2026 · Wedding Celebration</span>
              </span>
              <span className="tabular-nums">2:30 PM – 11:00 PM</span>
            </div>
          </ScrollReveal>

          {/* Date Summary & iOS / Google Calendar Actions */}
          <ScrollReveal
            delay={0.16}
            className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <p className="font-display text-3xl sm:text-4xl italic text-[#8C646B] leading-snug">
              Tuesday, the 29th of December
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C4B4E]">
              Our ceremony begins promptly at{' '}
              <span className="font-medium text-[#3A2C2E] tabular-nums">2:30 PM</span> at
              St. Catherine’s Historic Chapel, followed by an evening reception at Villa
              Aurelia Lakeside Pavilion.
            </p>

            <div className="mt-6 w-full space-y-3 border-t border-[#E8DCD7] pt-5 text-sm text-[#5C4B4E]">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#7D6569]">Church Ceremony</span>
                <span className="font-medium text-[#3A2C2E] tabular-nums">2:30 PM</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#7D6569]">Cocktail Hour</span>
                <span className="font-medium text-[#3A2C2E] tabular-nums">4:15 PM</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#7D6569]">Grand Reception</span>
                <span className="font-medium text-[#3A2C2E] tabular-nums">5:30 PM</span>
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full">
              <button
                type="button"
                onClick={downloadWeddingIcs}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#8C646B] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#734E55] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C646B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Add to iOS Calendar</span>
              </button>
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#D4C1BA] bg-[#FFFDFB] px-5 py-2.5 text-sm font-medium text-[#3A2C2E] transition-colors duration-150 hover:border-[#8C646B] hover:text-[#8C646B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C646B] whitespace-nowrap shrink-0"
              >
                <span>Google Calendar</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </GlidingCardSection>
  );
}
