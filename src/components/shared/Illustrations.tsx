import type { SVGProps } from 'react';
import type { SessionType } from '@/types';

type IllustrationProps = SVGProps<SVGSVGElement> & { className?: string };

const wrapper = (
  size: number,
  children: React.ReactNode,
  props: IllustrationProps,
) => (
  <svg
    {...props}
    viewBox={`0 0 ${size} ${size}`}
    role="img"
    aria-hidden={props['aria-label'] ? undefined : true}
  >
    {children}
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Activity illustrations — used in SessionCard tiles                */
/* ------------------------------------------------------------------ */

export function RehabIllustration(props: IllustrationProps) {
  return wrapper(
    48,
    <>
      <defs>
        <linearGradient id="rehab-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8f8ec" />
          <stop offset="100%" stopColor="#c9efd2" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#rehab-bg)" />
      {/* Leg with bent knee and a healing "ring" */}
      <path
        d="M19 11h5a2 2 0 0 1 2 2v8l5 6a2 2 0 0 1-.3 2.7l-3.7 3a2 2 0 0 1-2.7-.3l-5-6V13a2 2 0 0 1 2-2Z"
        fill="#34c759"
        opacity="0.18"
      />
      <path
        d="M21 13h3v9l5 6-3 2.5-5-6V13Z"
        fill="none"
        stroke="#1a8b3f"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="24.5" cy="22" r="2.4" fill="#34c759" />
      <circle cx="24.5" cy="22" r="4" fill="none" stroke="#1a8b3f" strokeWidth="1.2" opacity="0.5" />
    </>,
    props,
  );
}

export function GymUpperIllustration(props: IllustrationProps) {
  return wrapper(
    48,
    <>
      <defs>
        <linearGradient id="upper-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0d9" />
          <stop offset="100%" stopColor="#ffe1bf" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#upper-bg)" />
      {/* Dumbbell */}
      <rect x="6" y="22" width="3.5" height="10" rx="1" fill="#7a4514" />
      <rect x="38.5" y="22" width="3.5" height="10" rx="1" fill="#7a4514" />
      <rect x="9.5" y="19" width="3" height="16" rx="1" fill="#ff9500" />
      <rect x="35.5" y="19" width="3" height="16" rx="1" fill="#ff9500" />
      <rect x="12.5" y="25" width="23" height="4" rx="1.5" fill="#7a4514" />
      <line x1="14.5" y1="27" x2="33.5" y2="27" stroke="#ffd29a" strokeWidth="0.8" />
    </>,
    props,
  );
}

export function GymLowerIllustration(props: IllustrationProps) {
  return wrapper(
    48,
    <>
      <defs>
        <linearGradient id="lower-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e3f0ff" />
          <stop offset="100%" stopColor="#c5dfff" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#lower-bg)" />
      {/* Barbell on shoulders + squatting figure */}
      <line x1="9" y1="14" x2="39" y2="14" stroke="#1f3b5b" strokeWidth="2" strokeLinecap="round" />
      <rect x="6" y="11" width="3" height="6" rx="1" fill="#1f3b5b" />
      <rect x="39" y="11" width="3" height="6" rx="1" fill="#1f3b5b" />
      <circle cx="24" cy="19" r="3" fill="#30b0c7" />
      <path
        d="M21 22v4l-3 5h3l3-4 3 4h3l-3-5v-4"
        fill="none"
        stroke="#1f3b5b"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="14" y1="38" x2="34" y2="38" stroke="#1f3b5b" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </>,
    props,
  );
}

export function JoggingIllustration(props: IllustrationProps) {
  return wrapper(
    48,
    <>
      <defs>
        <linearGradient id="jog-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8f8ec" />
          <stop offset="100%" stopColor="#cdf0d6" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#jog-bg)" />
      {/* Running figure */}
      <circle cx="29" cy="11" r="3" fill="#1a8b3f" />
      <path
        d="M29 14c-2 1-4 4-4 6l-4 1 1 3 5-1 2-2 1 5 4 5-2 2-5-5-1-3-3 4-5-1 1 3 6 0 4-3"
        fill="none"
        stroke="#1a8b3f"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 36h22" stroke="#1a8b3f" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
      {/* speed lines */}
      <path d="M9 18h5M8 22h4M9 26h3" stroke="#1a8b3f" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
    </>,
    props,
  );
}

export function CyclingIllustration(props: IllustrationProps) {
  return wrapper(
    48,
    <>
      <defs>
        <linearGradient id="cyc-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f6fa" />
          <stop offset="100%" stopColor="#bfeaf3" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#cyc-bg)" />
      {/* Bicycle */}
      <circle cx="13" cy="33" r="7" fill="none" stroke="#0e6e7e" strokeWidth="2" />
      <circle cx="35" cy="33" r="7" fill="none" stroke="#0e6e7e" strokeWidth="2" />
      <circle cx="13" cy="33" r="1.5" fill="#0e6e7e" />
      <circle cx="35" cy="33" r="1.5" fill="#0e6e7e" />
      <path
        d="M13 33 21 18h10l4 15M21 18l5 15M31 18h4"
        fill="none"
        stroke="#30b0c7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="26" cy="33" r="2" fill="#ff9500" />
    </>,
    props,
  );
}

export function FootballIllustration(props: IllustrationProps) {
  return wrapper(
    48,
    <>
      <defs>
        <radialGradient id="fb-bg" cx="0.3" cy="0.3" r="0.9">
          <stop offset="0%" stopColor="#e8f8ec" />
          <stop offset="100%" stopColor="#bbe6c7" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#fb-bg)" />
      {/* Soccer ball */}
      <circle cx="24" cy="24" r="12" fill="#ffffff" stroke="#1a8b3f" strokeWidth="1.6" />
      <polygon
        points="24,16 30,20 28,27 20,27 18,20"
        fill="#1c1c1e"
      />
      <path
        d="M24 16l-6-3M24 16l6-3M30 20l5-1M18 20l-5-1M28 27l4 4M20 27l-4 4"
        stroke="#1a8b3f"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
    </>,
    props,
  );
}

export const ACTIVITY_ILLUSTRATIONS: Record<
  SessionType,
  (p: IllustrationProps) => JSX.Element
> = {
  rehab: RehabIllustration,
  gym_upper: GymUpperIllustration,
  gym_lower: GymLowerIllustration,
  jogging: JoggingIllustration,
  cycling: CyclingIllustration,
  football: FootballIllustration,
};

/* ------------------------------------------------------------------ */
/*  Hero illustration — used at the top of the Dashboard              */
/* ------------------------------------------------------------------ */

export function DashboardHero(props: IllustrationProps) {
  return (
    <svg
      {...props}
      viewBox="0 0 320 120"
      role="img"
      aria-hidden={props['aria-label'] ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34c759" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#30b0c7" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="hero-mountain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34c759" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#1a8b3f" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="hero-mountain2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#30b0c7" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0e6e7e" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="320" height="120" rx="20" fill="url(#hero-bg)" />
      {/* Sun */}
      <circle cx="248" cy="42" r="16" fill="#ff9500" opacity="0.85" />
      <circle cx="248" cy="42" r="22" fill="#ff9500" opacity="0.18" />
      {/* Back mountain */}
      <path
        d="M0 90 L60 50 L120 80 L180 35 L260 85 L320 60 L320 120 L0 120 Z"
        fill="url(#hero-mountain2)"
        opacity="0.55"
      />
      {/* Front mountain */}
      <path
        d="M0 105 L40 75 L90 95 L150 60 L210 95 L270 78 L320 100 L320 120 L0 120 Z"
        fill="url(#hero-mountain)"
      />
      {/* Path */}
      <path
        d="M0 118 Q80 108 160 112 T320 110"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        opacity="0.55"
        fill="none"
      />
      {/* Runner silhouette */}
      <g transform="translate(140 78)">
        <circle cx="0" cy="-8" r="3" fill="#ffffff" />
        <path
          d="M-4 0 L0 -4 L3 2 L1 8 L5 12 M0 -4 L4 0 L8 -2 M-3 4 L-6 10"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Phase illustrations — shown alongside rehab progress              */
/* ------------------------------------------------------------------ */

export function PhaseIllustration({
  phaseId,
  className,
}: {
  phaseId: string;
  className?: string;
}) {
  const Comp = PHASE_ILLUSTRATIONS[phaseId] ?? PhaseAcute;
  return <Comp className={className} />;
}

const PhaseAcute = (props: IllustrationProps) =>
  wrapper(
    64,
    <>
      <defs>
        <linearGradient id="ph-acute" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0d9" />
          <stop offset="100%" stopColor="#ffd29a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#ph-acute)" />
      {/* Knee with bandage */}
      <path
        d="M24 16h6a3 3 0 0 1 3 3v12l8 10a3 3 0 0 1-.4 4l-5 4a3 3 0 0 1-4-.4l-8-10V19a3 3 0 0 1 3-3Z"
        fill="#ffffff"
      />
      <path d="M22 30h16M21 34h18M22 38h17" stroke="#ff9500" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="29" cy="24" r="2.5" fill="#ff3b30" opacity="0.9" />
      <circle cx="29" cy="24" r="4.5" fill="#ff3b30" opacity="0.2" />
    </>,
    props,
  );

const PhaseEarlyStrength = (props: IllustrationProps) =>
  wrapper(
    64,
    <>
      <defs>
        <linearGradient id="ph-es" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e3f0ff" />
          <stop offset="100%" stopColor="#bcd6fa" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#ph-es)" />
      {/* Walking figure */}
      <circle cx="32" cy="16" r="4" fill="#1f3b5b" />
      <path
        d="M32 20v10l-6 8 4 4 5-7 4 7 4-3-5-9V20"
        fill="none"
        stroke="#1f3b5b"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 50h32" stroke="#1f3b5b" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
    </>,
    props,
  );

const PhaseNeuro = (props: IllustrationProps) =>
  wrapper(
    64,
    <>
      <defs>
        <linearGradient id="ph-neuro" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8f8ec" />
          <stop offset="100%" stopColor="#bee6c8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#ph-neuro)" />
      {/* Single-leg balance */}
      <circle cx="32" cy="14" r="3.5" fill="#1a8b3f" />
      <path
        d="M32 17.5l-5 8 5 6v9M32 25.5l5-3M27 25l-3 4"
        fill="none"
        stroke="#1a8b3f"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="50" rx="14" ry="2" fill="#1a8b3f" opacity="0.25" />
      <path
        d="M22 44a10 6 0 0 1 20 0"
        fill="none"
        stroke="#1a8b3f"
        strokeWidth="1.4"
        strokeDasharray="2 2"
        opacity="0.5"
      />
    </>,
    props,
  );

const PhaseSport = (props: IllustrationProps) =>
  wrapper(
    64,
    <>
      <defs>
        <linearGradient id="ph-sport" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0d9" />
          <stop offset="100%" stopColor="#ffc78a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#ph-sport)" />
      {/* Sprinting figure */}
      <circle cx="35" cy="14" r="3.5" fill="#7a4514" />
      <path
        d="M35 18l-7 4 4 6 8-3M32 28l-2 8-6 4M40 25l4 8 6 0M28 22l-6-2"
        fill="none"
        stroke="#7a4514"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 34h6M8 40h5M10 46h4" stroke="#ff9500" strokeWidth="1.8" strokeLinecap="round" />
    </>,
    props,
  );

const PhaseRTP = (props: IllustrationProps) =>
  wrapper(
    64,
    <>
      <defs>
        <linearGradient id="ph-rtp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8f8ec" />
          <stop offset="100%" stopColor="#a9e0b8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#ph-rtp)" />
      {/* Trophy */}
      <path
        d="M22 14h20v6a8 8 0 0 1-16 0v-6Z"
        fill="#ff9500"
      />
      <path d="M18 16h4v4a4 4 0 0 1-4-4ZM46 16h-4v4a4 4 0 0 0 4-4Z" fill="#ff9500" />
      <rect x="28" y="32" width="8" height="6" fill="#7a4514" />
      <rect x="22" y="38" width="20" height="4" rx="1" fill="#7a4514" />
      <path d="M28 22l2 4 4-1-2 4 3 3-4 0-1 4-2-4-4 0 3-3-2-4 4 1 2-4Z" fill="#ffffff" opacity="0.6" />
    </>,
    props,
  );

const PHASE_ILLUSTRATIONS: Record<string, (p: IllustrationProps) => JSX.Element> = {
  acute: PhaseAcute,
  early_strength: PhaseEarlyStrength,
  neuro: PhaseNeuro,
  sport: PhaseSport,
  rtp: PhaseRTP,
};

/* ------------------------------------------------------------------ */
/*  Macro illustrations — used in the Nutrition card                  */
/* ------------------------------------------------------------------ */

export function CaloriesGlyph(props: IllustrationProps) {
  return wrapper(
    24,
    <>
      <path
        d="M12 3c1.5 3 4 4 4 8a4 4 0 1 1-8 0c0-2 1-3 1-5 1 1 2 1 3-3Z"
        fill="#ff9500"
      />
      <path
        d="M12 9c.8 1.5 2 2 2 4a2 2 0 1 1-4 0c0-1 .5-1.5.5-2.5.5.5 1 .5 1.5-1.5Z"
        fill="#fff3e0"
        opacity="0.85"
      />
    </>,
    props,
  );
}

export function ProteinGlyph(props: IllustrationProps) {
  return wrapper(
    24,
    <>
      {/* Drumstick */}
      <path
        d="M14 4a5 5 0 1 1-3 8.6L8 16l1 1-2 2-1-1 1-1-3-3 3-3 1 1 1-2 1.6-3a5 5 0 0 1 3.4-3Z"
        fill="#34c759"
      />
      <path
        d="M11 12.6 8 16l1 1-2 2-1-1 1-1-3-3 3-3 1 1 1-2"
        fill="#1a8b3f"
        opacity="0.55"
      />
    </>,
    props,
  );
}

export function CarbsGlyph(props: IllustrationProps) {
  return wrapper(
    24,
    <>
      {/* Bread loaf */}
      <path
        d="M4 13a4 4 0 0 1 3-4 4 4 0 0 1 4-2 4 4 0 0 1 4 2 4 4 0 0 1 3 4l-1 6H5l-1-6Z"
        fill="#ff9500"
      />
      <path d="M8 13c0 2 1 3 0 5M12 12v6M16 13c0 2-1 3 0 5" stroke="#7a4514" strokeWidth="0.9" strokeLinecap="round" />
    </>,
    props,
  );
}

export function FatGlyph(props: IllustrationProps) {
  return wrapper(
    24,
    <>
      {/* Avocado */}
      <ellipse cx="12" cy="13" rx="6" ry="8" fill="#34c759" />
      <ellipse cx="12" cy="13" rx="4" ry="5.6" fill="#e8f8ec" />
      <circle cx="12" cy="13" r="2.2" fill="#7a4514" />
    </>,
    props,
  );
}

/* ------------------------------------------------------------------ */
/*  Empty state illustration                                           */
/* ------------------------------------------------------------------ */

export function EmptyClipboardIllustration(props: IllustrationProps) {
  return wrapper(
    96,
    <>
      <defs>
        <linearGradient id="emp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2f2f7" />
          <stop offset="100%" stopColor="#e5e5ea" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="24" fill="url(#emp-bg)" />
      {/* Clipboard */}
      <rect x="28" y="22" width="40" height="54" rx="6" fill="#ffffff" stroke="#c7c7cc" strokeWidth="1.5" />
      <rect x="38" y="18" width="20" height="10" rx="3" fill="#34c759" />
      <rect x="42" y="20" width="12" height="6" rx="2" fill="#ffffff" opacity="0.45" />
      <path d="M34 40h28M34 48h28M34 56h20" stroke="#c7c7cc" strokeWidth="1.6" strokeLinecap="round" />
      {/* Sparkle */}
      <path
        d="M72 60l1.5 4 4 1.5-4 1.5L72 71l-1.5-4-4-1.5 4-1.5L72 60Z"
        fill="#34c759"
        opacity="0.6"
      />
    </>,
    props,
  );
}
