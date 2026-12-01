import { Clock, Heart, Music, Sparkles, Utensils, Wine } from 'lucide-react';
import { motion } from 'motion/react';
import { WEDDING_CONFIG, type ScheduleItem } from '../data/weddingConfig';
import { BotanicalSprigDivider } from './BotanicalMotifs';
import { EDITORIAL_EASE, GlidingCardSection, ScrollReveal } from './ScrollReveal';

function TimelineIcon({ type }: { type: ScheduleItem['icon'] }) {
  const iconProps = { className: 'w-5 h-5 text-white', strokeWidth: 1.6, 'aria-hidden': true as const };

  switch (type) {
    case 'arrival':
      return <Clock {...iconProps} />;
    case 'rings':
      return <Heart {...iconProps} />;
    case 'toast':
      return <Wine {...iconProps} />;
    case 'dinner':
      return <Utensils {...iconProps} />;
    case 'music':
      return <Music {...iconProps} />;
    case 'sparkler':
      return <Sparkles {...iconProps} />;
  }
}

export function DayProgramTimeline() {
  return (
    <GlidingCardSection
      id="program"
      ariaLabelledBy="program-heading"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#F4EAE6] rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#E6D7D1] shadow-[0_-12px_32px_-22px_rgba(58,44,46,0.16)]"
    >
      <div className="mx-auto max-w-3xl">
        <ScrollReveal className="text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-[#8C646B]">
            29 December 2026
          </p>
          <h2
            id="program-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-wide text-[#3A2C2E] [text-wrap:balance]"
          >
            Order of the Day
          </h2>
          <BotanicalSprigDivider className="mt-3" />
        </ScrollReveal>

        <ol className="relative mt-11 max-w-xl mx-auto">
          {/* Continuous champagne-gold connector line drawing smoothly downwards */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="absolute left-6 sm:left-7 top-6 bottom-6 w-px origin-top bg-[#C5A276]/60"
          />

          <div className="space-y-7 sm:space-y-8">
            {WEDDING_CONFIG.schedule.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.06, 0.25),
                  ease: EDITORIAL_EASE,
                }}
                className="relative flex items-start gap-5 sm:gap-7"
              >
                <div className="relative z-10 flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#8C646B] ring-4 ring-[#F7EFEA]">
                  <TimelineIcon type={item.icon} />
                </div>

                <div className="pt-0.5 flex-1">
                  <p className="text-sm font-semibold tracking-wide text-[#8C646B] tabular-nums">
                    {item.time}
                  </p>
                  <h3 className="mt-0.5 font-display text-2xl font-medium text-[#3A2C2E] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#625053]">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </div>
        </ol>
      </div>
    </GlidingCardSection>
  );
}
