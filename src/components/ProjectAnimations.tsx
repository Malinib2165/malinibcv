import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface ProjectAnimationProps {
  projectId: number;
  expanded?: boolean;
}

export function ProjectAnimation({ projectId, expanded = false }: ProjectAnimationProps) {
  const reduced = Boolean(useReducedMotion());

  const renderGraphic = (): ReactNode => {
    switch (projectId) {
      case 1:
        // Student Attendance Management System: Face-scan frame + check badge
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect
              x="72"
              y="18"
              width="76"
              height="74"
              rx="14"
              className="fill-zinc-900/5 stroke-zinc-400 dark:fill-white/5 dark:stroke-zinc-600"
              strokeWidth="1.5"
            />
            <circle
              cx="110"
              cy="46"
              r="14"
              className="fill-none stroke-[#E50914]"
              strokeWidth="2"
            />
            <path
              d="M89 76C93 66 127 66 131 76"
              className="fill-none stroke-zinc-600 dark:stroke-zinc-300"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <motion.line
              x1="78"
              x2="142"
              y1="26"
              y2="26"
              stroke="#E50914"
              strokeWidth="2"
              strokeLinecap="round"
              animate={reduced ? undefined : { y1: [26, 82, 26], y2: [26, 82, 26] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        );
      case 2:
        // Civic Complaint Sorter: Routing lanes + High/Low priority pulses
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect
              x="28"
              y="42"
              width="42"
              height="26"
              rx="6"
              className="fill-zinc-200 dark:fill-[#262626]"
            />
            <path
              d="M70 55H106M106 55L142 32M106 55L142 78"
              className="fill-none stroke-zinc-400 dark:stroke-zinc-600"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <motion.circle
              cx="162"
              cy="32"
              r="11"
              fill="#E50914"
              animate={reduced ? undefined : { scale: [1, 1.18, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle
              cx="162"
              cy="78"
              r="11"
              className="fill-zinc-400 dark:fill-zinc-600"
            />
            <motion.circle
              r="4"
              fill="#E50914"
              animate={reduced ? undefined : { cx: [70, 106, 142], cy: [55, 55, 32] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        );
      case 3:
        // GenArt: Style brush & layered art frames
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect
              x="54"
              y="22"
              width="66"
              height="66"
              rx="10"
              className="fill-zinc-200 dark:fill-[#242424]"
            />
            <motion.rect
              x="100"
              y="22"
              width="66"
              height="66"
              rx="10"
              className="fill-[#E50914]/15 stroke-[#E50914]"
              strokeWidth="2"
              animate={reduced ? undefined : { x: [96, 106, 96] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="80" cy="48" r="8" className="fill-zinc-500 dark:fill-zinc-400" />
            <circle cx="136" cy="54" r="10" fill="#E50914" />
          </svg>
        );
      case 4:
        // Felix – Mood-Based Game Recommendation: Gamepad + mood pulse
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <motion.rect
              x="58"
              y="32"
              width="104"
              height="48"
              rx="22"
              className="fill-zinc-200 stroke-zinc-400 dark:fill-[#262626] dark:stroke-zinc-600"
              strokeWidth="1.75"
              animate={reduced ? undefined : { y: [32, 28, 32] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path d="M84 48V64M76 56H92" stroke="#E50914" strokeWidth="3" strokeLinecap="round" />
            <circle cx="136" cy="51" r="4" fill="#E50914" />
            <circle cx="145" cy="59" r="4" className="fill-zinc-500 dark:fill-zinc-300" />
          </svg>
        );
      case 5:
        // Firewall – Unauthorized Access Detection: Shield + radar ping
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <motion.circle
              cx="110"
              cy="55"
              r="34"
              className="fill-none stroke-[#E50914]/40"
              strokeWidth="1.5"
              animate={reduced ? undefined : { r: [24, 42, 24], opacity: [0.8, 0.1, 0.8] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path
              d="M110 22L138 33V54C138 71 126 82 110 88C94 82 82 71 82 54V33L110 22Z"
              className="fill-[#E50914]/15 stroke-[#E50914]"
              strokeWidth="2"
            />
            <path d="M110 42V58M110 66V67" stroke="#E50914" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 6:
        // CertiShield – Certificate Verification: Document + seal check
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect
              x="64"
              y="20"
              width="92"
              height="70"
              rx="8"
              className="fill-zinc-100 stroke-zinc-300 dark:fill-[#242424] dark:stroke-zinc-600"
              strokeWidth="1.5"
            />
            <line x1="80" y1="38" x2="128" y2="38" className="stroke-zinc-400" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="50" x2="118" y2="50" className="stroke-zinc-400" strokeWidth="2.5" strokeLinecap="round" />
            <motion.circle
              cx="138"
              cy="68"
              r="14"
              fill="#E50914"
              animate={reduced ? undefined : { scale: [1, 1.1, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path d="M132 68L136 72L145 63" stroke="white" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 7:
        // Tiny Link: Compressing chain nodes
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <motion.rect
              x="44"
              y="43"
              width="58"
              height="24"
              rx="12"
              className="fill-none stroke-zinc-500 dark:stroke-zinc-400"
              strokeWidth="3"
              animate={reduced ? undefined : { x: [44, 56, 44] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.rect
              x="118"
              y="43"
              width="58"
              height="24"
              rx="12"
              className="fill-none stroke-[#E50914]"
              strokeWidth="3"
              animate={reduced ? undefined : { x: [118, 106, 118] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        );
      case 8:
        // Sleep Quality Predictor: Smooth sleep waveform + crescent
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <motion.path
              d="M28 66C52 38 78 38 102 66C126 92 152 92 192 52"
              fill="none"
              stroke="#E50914"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={reduced ? undefined : { pathLength: [0.35, 1, 0.35] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="164" cy="34" r="10" className="fill-zinc-300 dark:fill-zinc-600" />
          </svg>
        );
      case 9:
        // Color Detection: Overlapping color spectrum swatches
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <motion.circle
              cx="88"
              cy="55"
              r="22"
              fill="#E50914"
              fillOpacity="0.82"
              animate={reduced ? undefined : { cx: [88, 94, 88] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="114"
              cy="55"
              r="22"
              fill="#f59e0b"
              fillOpacity="0.72"
              animate={reduced ? undefined : { cy: [55, 49, 55] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="134"
              cy="55"
              r="22"
              fill="#10b981"
              fillOpacity="0.65"
              animate={reduced ? undefined : { cx: [134, 128, 134] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        );
      case 10:
        // Air Doodle: Mid-air glowing stroke curve + cursor point
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <motion.path
              d="M42 74C64 26 98 26 112 58C124 84 152 82 178 34"
              fill="none"
              stroke="#E50914"
              strokeWidth="3"
              strokeLinecap="round"
              animate={reduced ? undefined : { pathLength: [0.15, 1, 0.15] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="178"
              cy="34"
              r="6"
              fill="#E50914"
              animate={reduced ? undefined : { scale: [1, 1.35, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        );
      case 11:
        // Personal Expense Tracker: Animated bar chart + coin badge
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect x="58" y="60" width="16" height="28" rx="4" className="fill-zinc-400 dark:fill-zinc-600" />
            <rect x="86" y="46" width="16" height="42" rx="4" className="fill-zinc-500 dark:fill-zinc-500" />
            <motion.rect
              x="114"
              y="30"
              width="16"
              height="58"
              rx="4"
              fill="#E50914"
              animate={reduced ? undefined : { height: [44, 60, 44], y: [44, 28, 44] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="158" cy="40" r="12" className="fill-amber-400/90" />
          </svg>
        );
      case 12:
        // Birthday Greeting Application: Cake + glowing candle flame
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect
              x="68"
              y="54"
              width="84"
              height="32"
              rx="8"
              className="fill-zinc-200 stroke-zinc-400 dark:fill-[#262626] dark:stroke-zinc-600"
              strokeWidth="1.5"
            />
            <line x1="110" y1="36" x2="110" y2="54" stroke="#E50914" strokeWidth="4" strokeLinecap="round" />
            <motion.ellipse
              cx="110"
              cy="28"
              rx="5"
              ry="7"
              fill="#E50914"
              animate={reduced ? undefined : { scaleY: [1, 1.25, 0.95, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        );
      case 13:
        // Online Product Store: Bag silhouette + cart grid
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <motion.path
              d="M78 40H142L148 86H72L78 40Z"
              className="fill-[#E50914]/15 stroke-[#E50914]"
              strokeWidth="2"
              strokeLinejoin="round"
              animate={reduced ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path
              d="M94 40V32C94 24 126 24 126 32V40"
              fill="none"
              className="stroke-zinc-600 dark:stroke-zinc-300"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        );
      case 14:
        // Product Analyser: Price comparison cards + best-price highlight
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect x="44" y="28" width="38" height="54" rx="6" className="fill-zinc-200 dark:fill-[#262626]" />
            <motion.rect
              x="91"
              y="22"
              width="38"
              height="64"
              rx="6"
              className="fill-[#E50914]/20 stroke-[#E50914]"
              strokeWidth="2"
              animate={reduced ? undefined : { y: [22, 18, 22] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="138" y="34" width="38" height="48" rx="6" className="fill-zinc-200 dark:fill-[#262626]" />
          </svg>
        );
      case 15:
        // AI-Powered Intrusion Detection System: Network nodes + alert packet
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <line x1="60" y1="34" x2="110" y2="56" className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.5" />
            <line x1="60" y1="78" x2="110" y2="56" className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.5" />
            <line x1="110" y1="56" x2="162" y2="56" stroke="#E50914" strokeWidth="2" />
            <circle cx="60" cy="34" r="7" className="fill-zinc-400 dark:fill-zinc-500" />
            <circle cx="60" cy="78" r="7" className="fill-zinc-400 dark:fill-zinc-500" />
            <circle cx="110" cy="56" r="10" fill="#E50914" />
            <motion.circle
              cx="162"
              cy="56"
              r="8"
              className="fill-none stroke-[#E50914]"
              strokeWidth="2"
              animate={reduced ? undefined : { scale: [1, 1.5, 1], opacity: [1, 0.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        );
      case 16:
        // AI Image Detector: Pixel grid + scanner lens
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect x="64" y="22" width="92" height="66" rx="8" className="fill-zinc-200 dark:fill-[#262626]" />
            <motion.circle
              cx="110"
              cy="55"
              r="20"
              className="fill-none stroke-[#E50914]"
              strokeWidth="2.5"
              animate={reduced ? undefined : { cx: [92, 128, 92] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <line x1="126" y1="70" x2="144" y2="84" stroke="#E50914" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 17:
        // Age and Gender Detector: Facial landmarks + bounding corners
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <path
              d="M78 36V26H88M132 26H142V36M78 74V84H88M132 84H142V74"
              fill="none"
              stroke="#E50914"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.circle
              cx="110"
              cy="55"
              r="18"
              className="fill-none stroke-zinc-500 dark:stroke-zinc-300"
              strokeWidth="1.75"
              animate={reduced ? undefined : { scale: [0.96, 1.05, 0.96] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="104" cy="51" r="2" fill="#E50914" />
            <circle cx="116" cy="51" r="2" fill="#E50914" />
          </svg>
        );
      default:
        // Flowzy (18): DFD / CFD / Flowchart connected blocks
        return (
          <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
            <rect x="40" y="42" width="38" height="24" rx="5" className="fill-zinc-300 dark:fill-zinc-600" />
            <motion.polygon
              points="110,28 134,54 110,80 86,54"
              className="fill-[#E50914]/20 stroke-[#E50914]"
              strokeWidth="2"
              animate={reduced ? undefined : { scale: [1, 1.08, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <rect x="144" y="42" width="38" height="24" rx="5" fill="#E50914" />
            <line x1="78" y1="54" x2="86" y2="54" className="stroke-zinc-400" strokeWidth="2" />
            <line x1="134" y1="54" x2="144" y2="54" stroke="#E50914" strokeWidth="2" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-100/80 dark:border-white/10 dark:bg-[#141414] ${
        expanded ? 'h-48 sm:h-56' : 'h-32'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(229,9,20,0.08),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(229,9,20,0.16),transparent_70%)]"
      />
      {renderGraphic()}
    </div>
  );
}
