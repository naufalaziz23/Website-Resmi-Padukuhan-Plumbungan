'use client';

import { useEffect, useState } from 'react';
import { Lottie } from 'lottie-react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeartHandshake, Flame, Sprout, ShieldCheck, Landmark, Building2, Users } from 'lucide-react';

interface LottieBadgeProps {
  src: string;
  className?: string;
}

export function LottieIllustration({ src, className = 'w-20 h-20' }: LottieBadgeProps) {
  const [animationData, setAnimationData] = useState<object | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    fetch(src)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setAnimationData(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [src]);

  if (!animationData) {
    return (
      <div
        className={`${className} rounded-2xl bg-brand-green-light/70 flex items-center justify-center`}
        aria-hidden="true"
      >
        <div className="w-6 h-6 rounded-full bg-brand-green/20" />
      </div>
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <Lottie
        src={animationData as Record<string, unknown>}
        loop={!shouldReduceMotion}
        autoplay={!shouldReduceMotion}
        className="w-full h-full"
      />
    </div>
  );
}

export function VillageNatureDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Drifting subtle cloud top-left */}
      <svg
        className="absolute top-24 left-8 w-44 h-20 text-white/10 animate-drift-slow hidden md:block"
        viewBox="0 0 200 80"
        fill="currentColor"
      >
        <path d="M40 60h115a20 20 0 0 0 4-39.6A28 28 0 0 0 105 14a32 32 0 0 0-58 14A18 18 0 0 0 40 60Z" />
      </svg>

      {/* Drifting subtle cloud top-right */}
      <svg
        className="absolute top-32 right-12 w-52 h-24 text-white/10 animate-drift-slow hidden lg:block"
        style={{ animationDelay: '-5s' }}
        viewBox="0 0 220 90"
        fill="currentColor"
      >
        <path d="M45 68h125a22 22 0 0 0 5-43.4A30 30 0 0 0 116 16a34 34 0 0 0-62 15A20 20 0 0 0 45 68Z" />
      </svg>

      {/* Swaying leaves bottom-left */}
      <svg
        className="absolute -bottom-2 left-6 w-28 h-32 text-green-300/15 animate-sway-slow hidden sm:block"
        viewBox="0 0 120 140"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M60 138 C58 95, 62 55, 56 18" strokeLinecap="round" />
        <path d="M59 98 C35 88, 22 70, 26 54 C42 58, 54 74, 59 98 Z" fill="currentColor" />
        <path d="M58 68 C82 58, 96 42, 92 26 C76 30, 64 46, 58 68 Z" fill="currentColor" />
        <path d="M57 42 C40 34, 30 22, 34 10 C46 14, 54 26, 57 42 Z" fill="currentColor" />
      </svg>

      {/* Swaying leaves bottom-right */}
      <svg
        className="absolute -bottom-2 right-8 w-24 h-28 text-green-300/15 animate-sway-slow hidden sm:block"
        style={{ animationDelay: '-3s' }}
        viewBox="0 0 120 140"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M60 138 C62 96, 58 58, 64 22" strokeLinecap="round" />
        <path d="M61 95 C85 85, 98 68, 94 52 C78 56, 66 72, 61 95 Z" fill="currentColor" />
        <path d="M61 62 C38 52, 26 36, 30 22 C46 26, 56 42, 61 62 Z" fill="currentColor" />
      </svg>
    </div>
  );
}

export function StatisticsIllustration() {
  return (
    <div className="flex items-center gap-4">
      <LottieIllustration src="/animations/statistics.json" className="w-16 h-16 flex-shrink-0" />
      <svg
        className="w-16 h-16 text-brand-green animate-float-slow hidden sm:block"
        viewBox="0 0 80 80"
        fill="none"
      >
        <circle cx="28" cy="28" r="9" fill="#EAF4ED" stroke="#176B45" strokeWidth="2.5" />
        <path d="M14 54c0-7.7 6.3-14 14-14s14 6.3 14 14" stroke="#176B45" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="52" cy="31" r="7" fill="#EAF4ED" stroke="#2D8A5D" strokeWidth="2" />
        <path d="M42 54c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="#2D8A5D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function ServiceIllustration() {
  return (
    <div className="flex items-center gap-3">
      <LottieIllustration src="/animations/service.json" className="w-16 h-16 flex-shrink-0" />
    </div>
  );
}

export function CultureIllustration() {
  return (
    <svg
      className="w-20 h-20 text-brand-green animate-float-slow flex-shrink-0"
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      {/* Stylized Javanese Gunungan motif */}
      <path
        d="M50 8 C66 28, 82 50, 82 76 L50 88 L18 76 C18 50, 34 28, 50 8 Z"
        fill="#EAF4ED"
        stroke="#176B45"
        strokeWidth="2.5"
      />
      <path
        d="M50 22 C60 36, 70 52, 70 70 L50 78 L30 70 C30 52, 40 36, 50 22 Z"
        fill="#2D8A5D"
        opacity="0.18"
      />
      <line x1="50" y1="22" x2="50" y2="88" stroke="#176B45" strokeWidth="2" strokeLinecap="round" />
      <circle cx="50" cy="52" r="6" fill="#176B45" />
    </svg>
  );
}

export function UmkmIllustration() {
  return (
    <svg
      className="w-20 h-20 animate-float-slow flex-shrink-0"
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <rect x="18" y="42" width="64" height="42" rx="6" fill="#EAF4ED" stroke="#176B45" strokeWidth="2.5" />
      <path d="M12 42 L22 20 H78 L88 42" fill="#FFFFFF" stroke="#176B45" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 42 C12 48, 24 48, 24 42 C24 48, 37 48, 37 42 C37 48, 50 48, 50 42 C50 48, 63 48, 63 42 C63 48, 76 48, 76 42 C76 48, 88 48, 88 42" stroke="#2D8A5D" strokeWidth="2.5" />
      <rect x="38" y="56" width="24" height="28" rx="3" fill="#FFFFFF" stroke="#176B45" strokeWidth="2" />
      <circle cx="57" cy="70" r="2" fill="#176B45" />
    </svg>
  );
}

export function ContactIllustration() {
  return (
    <div className="flex items-center gap-3">
      <LottieIllustration src="/animations/community.json" className="w-16 h-16 flex-shrink-0" />
    </div>
  );
}

const LEMBAGA_ICON_MAP = {
  'Ketua PKK': HeartHandshake,
  'Ketua Karang Taruna': Flame,
  'Ketua Kelompok Tani': Sprout,
  'Ketua LPMP': Landmark,
  'Ketua Takmir Masjid': Building2,
  'Komandan Linmas': ShieldCheck,
} as const;

export function LembagaAnimatedAvatar({ role }: { role: string }) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = LEMBAGA_ICON_MAP[role as keyof typeof LEMBAGA_ICON_MAP] ?? Users;

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#E5EFE6] to-[#DCFCE7]">
      {!shouldReduceMotion && (
        <motion.div
          className="absolute inset-1.5 rounded-full border border-dashed border-[#166534]/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
      )}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -3, 0],
                scale: [1, 1.08, 1],
              }
        }
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative z-10 text-[#166534]"
      >
        <Icon className="w-7 h-7" strokeWidth={1.8} />
      </motion.div>
    </div>
  );
}
