import { useState } from 'react';
import { motion } from 'motion/react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BotanicalSprigDivider } from './BotanicalMotifs';
import { EDITORIAL_EASE, GlidingCardSection, ScrollReveal } from './ScrollReveal';

export function DressCodeAndContacts() {
  const [selectedSwatchIndex, setSelectedSwatchIndex] = useState<number>(2);
  const selectedSwatch = WEDDING_CONFIG.dressCode.swatches[selectedSwatchIndex];

  return (
    <GlidingCardSection
      id="details"
      ariaLabelledBy="details-heading"
      className="py-16 sm:py-20 px-5 sm:px-8 bg-[#F4EAE6] rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#E6D7D1] shadow-[0_-12px_32px_-22px_rgba(58,44,46,0.16)]"
    >
      <div className="mx-auto max-w-2xl text-center">
        <ScrollReveal>
          <p className="text-xs font-medium tracking-[0.2em] text-[#8C646B]">
            Attire &amp; Palette
          </p>
          <h2
            id="details-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-wide text-[#3A2C2E]"
          >
            Dress Code
          </h2>
          <BotanicalSprigDivider className="mt-3" />

          <p className="mt-4 text-sm font-medium text-[#3A2C2E]">
            {WEDDING_CONFIG.dressCode.attire}
          </p>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#5C4B4E] max-w-md mx-auto">
            {WEDDING_CONFIG.dressCode.note}
          </p>
        </ScrollReveal>

        <div
          role="radiogroup"
          aria-label="Wedding color palette inspiration"
          className="mt-7 flex items-center justify-center gap-3.5 sm:gap-4"
        >
          {WEDDING_CONFIG.dressCode.swatches.map((swatch, index) => {
            const isSelected = index === selectedSwatchIndex;
            return (
              <motion.button
                key={swatch.name}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={swatch.name}
                initial={{ opacity: 0, scale: 0.75, y: 12 }}
                whileInView={{ opacity: 1, scale: isSelected ? 1.1 : 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + index * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={{ scale: isSelected ? 1.1 : 1.07 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedSwatchIndex(index)}
                className={`h-11 w-11 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C646B] cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-[#C5A276] ring-offset-2 ring-offset-[#F4EAE6]'
                    : ''
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>

        <ScrollReveal delay={0.18}>
          <motion.div
            key={selectedSwatch.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="mt-5 rounded-xl border border-[#E5D7D2] bg-[#FFFDFB] px-5 py-3.5 max-w-md mx-auto"
          >
            <p className="text-sm font-medium text-[#3A2C2E]">
              {selectedSwatch.name}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#6B585B]">
              {selectedSwatch.suggestion}
            </p>
          </motion.div>
        </ScrollReveal>
      </div>
    </GlidingCardSection>
  );
}
