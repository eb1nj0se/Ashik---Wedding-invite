import { MailOpen, Music } from 'lucide-react';
import { motion } from 'motion/react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { BotanicalSprigDivider, BotanicalWatercolorAccent } from './BotanicalMotifs';
import { EDITORIAL_EASE } from './ScrollReveal';

interface InvitationCoverProps {
  onOpenWithMusic: () => void;
  onOpenSilent: () => void;
}

export function InvitationCover({
  onOpenWithMusic,
  onOpenSilent,
}: InvitationCoverProps) {
  const { couple, date } = WEDDING_CONFIG;

  return (
    <motion.div
      key="invitation-envelope-cover"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -28, scale: 1.015 }}
      transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
      role="dialog"
      aria-modal="true"
      aria-label={`Open Dr. ${couple.partnerOne} and Dr. ${couple.partnerTwo} wedding invitation`}
      className="fixed inset-0 z-50 flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#FBF7F2] px-5 py-8 paper-grain"
    >
      {/* Soft watercolor corner botanicals */}
      <BotanicalWatercolorAccent className="absolute -top-12 -left-12 w-48 sm:w-64 rotate-12 opacity-75" />
      <BotanicalWatercolorAccent className="absolute -bottom-14 -right-12 w-48 sm:w-64 -scale-x-100 -rotate-12 opacity-75" />

      {/* Invitation Letter Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-[#DFCFC9] bg-[#FFFDFB]/95 px-7 py-10 sm:px-10 sm:py-12 text-center shadow-[0_24px_60px_-28px_rgba(122,53,67,0.22)]"
      >
        {/* Delicate inner champagne hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#C5A276]/35"
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Maroon & Champagne Wax Monogram Seal */}
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#7A3543] text-[#FFFDFB] ring-4 ring-[#C5A276]/35 shadow-sm">
            <span className="font-display text-lg font-medium tracking-[0.12em]">
              {couple.monogram}
            </span>
          </div>

          <p className="mt-6 text-xs font-medium tracking-[0.24em] text-[#7A3543]">
            Wedding Invitation
          </p>

          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-normal tracking-[0.05em] text-[#332226] leading-[1.08]">
            <span className="block">Dr. {couple.partnerOne}</span>
            <span className="my-1.5 flex items-center justify-center gap-3.5">
              <span aria-hidden="true" className="h-px w-10 bg-[#C5A276]/80" />
              <span className="font-display text-2xl italic text-[#7A3543]">and</span>
              <span aria-hidden="true" className="h-px w-10 bg-[#C5A276]/80" />
            </span>
            <span className="block">Dr. {couple.partnerTwo}</span>
          </h1>

          <BotanicalSprigDivider className="mt-4" />

          <p className="mt-4 font-display text-xl sm:text-2xl tracking-[0.14em] text-[#553D42] tabular-nums">
            {date.formattedDots}
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#755C61]">
            Pudukkad, Thrissur · {date.ceremonyStart}
          </p>

          {/* Primary Open Invitation Button (Unlocks music on iOS/mobile tap) */}
          <button
            type="button"
            onClick={onOpenWithMusic}
            className="mt-8 min-h-[48px] w-full max-w-[260px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#7A3543] px-6 py-3 text-sm font-medium text-white transition-all duration-150 hover:bg-[#612733] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A3543] shadow-[0_10px_24px_-10px_rgba(122,53,67,0.55)] cursor-pointer"
          >
            <MailOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Open Invitation</span>
          </button>

          <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#7A5E63]">
            <Music className="h-3 w-3 text-[#C5A276]" aria-hidden="true" />
            <span>Plays Canon in D on open</span>
          </p>

          <button
            type="button"
            onClick={onOpenSilent}
            className="mt-4 min-h-[40px] px-3 text-xs font-medium text-[#7B6166] underline-offset-4 hover:text-[#332226] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A3543] cursor-pointer"
          >
            Open without music
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
