import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { EDITORIAL_EASE } from './ScrollReveal';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
}

function calculateRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isFinished: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownTimer() {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(WEDDING_CONFIG.date.isoTarget)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining(calculateRemaining(WEDDING_CONFIG.date.isoTarget));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (remaining.isFinished) {
    return (
      <div className="mt-6 rounded-xl border border-[#E5D7D2] bg-[#FFFDFB] px-5 py-4 text-center">
        <p className="font-display text-2xl italic text-[#7A3543]">
          Today is our wedding day
        </p>
        <p className="mt-1 text-sm text-[#6B5458]">
          We are so joyful to celebrate with you.
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(remaining.days).padStart(2, '0') },
    { label: 'Hours', value: padTwo(remaining.hours) },
    { label: 'Minutes', value: padTwo(remaining.minutes) },
    { label: 'Seconds', value: padTwo(remaining.seconds) },
  ];

  return (
    <div className="mt-7 w-full max-w-sm mx-auto" aria-label="Countdown to wedding day">
      <p className="text-center text-xs font-medium tracking-[0.18em] text-[#6B5458] mb-3">
        Counting Down to the Ceremony
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {units.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.25 + index * 0.07,
              ease: EDITORIAL_EASE,
            }}
            className="flex flex-col items-center justify-center rounded-xl border border-[#E4D5CF] bg-[#FFFDFB] py-3 px-1.5"
          >
            <span className="font-display text-2xl sm:text-3xl font-medium leading-none text-[#332226] tabular-nums">
              {unit.value}
            </span>
            <span className="mt-1.5 text-[11px] font-medium tracking-[0.08em] text-[#7A5E63]">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
