import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Calendar,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Dna,
  Eye,
  EyeOff,
  FlaskConical,
  Languages,
  LayoutDashboard,
  Loader2,
  Lock,
  MessageSquareText,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  UserCheck,
  Users,
  X,
  Zap,
} from 'lucide-react';
import quizHeroImg from '../assets/images/quiz_arena_hero_1797846551221.jpg';
import {
  getLocalizedQuizQuestion,
  getShuffledQuestionOptions,
  QUIZ_QUESTIONS,
  type Discipline,
  type OlympiadCategory,
  type PageRoute,
  type QuestionLanguage,
  type QuizQuestion,
  type QuizTrack,
} from '../data/bdjsoData';
import {
  captureParticipationTelemetry,
  prefetchParticipationTelemetry,
} from '../lib/clientTelemetry';
import {
  DEFAULT_QUIZ_SETTINGS,
  fetchMyQuizAttempts,
  fetchMyQuizParticipant,
  getPermissionsForRole,
  getQuizWindowState,
  getUserPermissions,
  hasCompleteQuizParticipantProfile,
  recordMyQuizAttempt,
  recordQuizLoginBump,
  resetMyQuizAttempts,
  subscribeAuthState,
  subscribeCustomQuizQuestions,
  subscribeMyQuizParticipant,
  subscribeQuizSettings,
  type CustomQuizQuestionRecord,
  type QuizAttemptRecord,
  type QuizParticipantRecord,
  type QuizReviewStatus,
  type QuizSettingsRecord,
  type StaffPermissions,
} from '../lib/firebase';
import { SectionEyebrow } from './MotionPrimitives';
import {
  ParticipantAvatarBox,
  QuizAccountModal,
  QuizAccountSetupCard,
  type AccountModalTab,
} from './QuizAccountPanel';
import { QuizAdminModal, type QuizAdminTab } from './QuizAdminModal';
import { UserPortalSection } from './UserPortalSection';

type SubjectFilter = 'All' | Discipline;
type LevelFilter = 'All' | OlympiadCategory;
type ArenaMode = 'practice' | 'timed';

const DISCIPLINES: Discipline[] = ['Physics', 'Chemistry', 'Biology'];
const QUIZ_TRACKS: QuizTrack[] = ['weekly', 'monthly'];
const QUIZ_CATEGORIES: OlympiadCategory[] = ['Primary', 'Junior', 'Secondary'];

const TRACK_META: Record<
  QuizTrack,
  { title: string; subtitle: string; schedule: string }
> = {
  weekly: {
    title: 'Weekly Quiz',
    subtitle: 'Friday concept drills across Primary, Junior & Secondary levels.',
    schedule: 'Weekly Track',
  },
  monthly: {
    title: 'Monthly Quiz',
    subtitle: 'Deeper multi-concept Olympiad mocks mirroring national rounds.',
    schedule: 'Monthly Track',
  },
};

const CATEGORY_SUBTITLE: Record<OlympiadCategory, string> = {
  Primary: 'Class 3–5',
  Junior: 'Class 6–8',
  Secondary: 'Class 9–11 & SSC',
};

const DISCIPLINE_META: Record<
  Discipline,
  { icon: typeof Atom; color: string; bar: string; softBg: string }
> = {
  Physics: {
    icon: Atom,
    color: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500',
    softBg: 'bg-sky-500/10 border-sky-500/25',
  },
  Chemistry: {
    icon: FlaskConical,
    color: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
    softBg: 'bg-amber-500/10 border-amber-500/25',
  },
  Biology: {
    icon: Dna,
    color: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
    softBg: 'bg-emerald-500/10 border-emerald-500/25',
  },
};

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function CircularProgressRing({
  percent,
  size = 84,
  stroke = 7,
  label,
  sublabel,
  accentClass = 'text-primary',
}: {
  percent: number;
  size?: number;
  stroke?: number;
  label: string;
  sublabel: string;
  accentClass?: string;
}) {
  const safe = Math.max(0, Math.min(100, percent));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-muted/80"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${accentClass} transition-all duration-500`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-base font-bold leading-none text-foreground tabular-nums">
          {label}
        </span>
        <span className="mt-1 text-[10px] font-medium text-muted-foreground">
          {sublabel}
        </span>
      </div>
    </div>
  );
}

function HeroSciArtwork() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="pointer-events-none h-full w-full select-none text-primary/35 dark:text-primary/30"
      aria-hidden="true"
    >
      {/* Coordinate calibration marks */}
      <line x1="20" y1="220" x2="395" y2="220" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 5" />
      <line x1="280" y1="18" x2="280" y2="245" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 5" />

      {/* Orbital laboratory paths */}
      <g transform="translate(280 128)">
        <circle r="86" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.1" />
        <circle r="58" fill="none" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.1" strokeDasharray="6 4" />
        <ellipse rx="108" ry="38" transform="rotate(-24)" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <ellipse rx="108" ry="38" transform="rotate(34)" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
        <circle r="12" className="fill-primary/20 stroke-primary/60" strokeWidth="1.5" />
        <circle r="4.5" className="fill-secondary" />
        <circle cx="-68" cy="-42" r="4" className="fill-sky-500/80" />
        <circle cx="80" cy="28" r="4" className="fill-amber-500/80" />
        <circle cx="-22" cy="54" r="3.5" className="fill-emerald-500/85" />
      </g>

      {/* Sine wave trace */}
      <path
        d="M 24 202 Q 62 162, 100 202 T 176 202 T 252 202"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <circle cx="100" cy="202" r="3" fill="currentColor" fillOpacity="0.45" />
      <circle cx="176" cy="202" r="3" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

const DIAGRAM_PLATES: Record<string, { fig: string; title: string }> = {
  'bdjso25-chem-p4': { fig: 'FIG. 01', title: 'Atomic Nucleus & Electron Shells' },
  'bdjso25-chem-j1': { fig: 'FIG. 02', title: 'Reaction Kinetics & Equilibrium Curve' },
  'bdjso25-chem-s2': { fig: 'FIG. 03', title: 'Thermodynamic P–V Process Path' },
  'bdjso25-bio-j4': { fig: 'FIG. 04', title: 'Monohybrid Genetic Cross (Tt × Tt)' },
  'bdjso25-bio-s4': { fig: 'FIG. 05', title: 'Eukaryotic vs Prokaryotic Cellular Plan' },
  'bdjso25-phy-p3': { fig: 'FIG. 06', title: 'DC Circuit with Open Switch' },
  'bdjso25-phy-j4': { fig: 'FIG. 07', title: 'Frictionless Pulley & Mass System' },
  'bdjso25-phy-s3': { fig: 'FIG. 08', title: 'Position–Time Kinematics Comparison' },
  'bdjso25-phy-s4': { fig: 'FIG. 09', title: 'Rolling Disc Trajectory Geometry' },
};

function DiagramPlateFrame({
  questionId,
  children,
}: {
  questionId: string;
  children: React.ReactNode;
}) {
  const meta = DIAGRAM_PLATES[questionId];
  return (
    <figure className="mt-5 max-w-lg overflow-hidden rounded-2xl border border-border bg-background/95 shadow-xs">
      <div className="flex items-center justify-between border-b border-border/80 bg-muted/45 px-3.5 py-2 font-mono text-[10px] font-semibold tracking-wider text-muted-foreground">
        <span className="text-primary">{meta?.fig ?? 'FIG.'}</span>
        <span className="truncate">{meta?.title ?? 'Scientific Reference Plate'}</span>
      </div>
      <div className="relative bg-grid p-4 sm:p-5">{children}</div>
    </figure>
  );
}

function QuizQuestionDiagram({ questionId }: { questionId: string }) {
  switch (questionId) {
    case 'bdjso25-chem-p4':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 360 190" className="w-full h-auto" role="img" aria-label="Diagram of an atom showing protons and neutrons in the central nucleus and electrons in orbits">
            <circle cx="170" cy="95" r="76" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="170" cy="95" r="46" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
            {/* Nucleus */}
            <circle cx="163" cy="90" r="10" fill="#6366f1" />
            <circle cx="178" cy="88" r="10" fill="#22c55e" />
            <circle cx="172" cy="102" r="10" fill="#6366f1" />
            <circle cx="160" cy="102" r="9" fill="#94a3b8" />
            {/* Electrons */}
            <circle cx="170" cy="49" r="4.5" fill="#dc2626" />
            <circle cx="170" cy="141" r="4.5" fill="#dc2626" />
            <circle cx="94" cy="95" r="4.5" fill="#dc2626" />
            {/* Labels & leader lines */}
            <line x1="178" y1="88" x2="255" y2="28" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
            <text x="260" y="30" className="fill-foreground text-[12px] font-semibold">Proton</text>
            <line x1="176" y1="103" x2="255" y2="162" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
            <text x="260" y="166" className="fill-foreground text-[12px] font-semibold">Neutron</text>
            <line x1="94" y1="95" x2="55" y2="62" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
            <text x="14" y="56" className="fill-foreground text-[12px] font-semibold">Electron</text>
            <text x="12" y="138" className="fill-muted-foreground text-[12px] font-bold">Nucleus</text>
          </svg>
        </DiagramPlateFrame>
      );

    case 'bdjso25-chem-j1':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 360 190" className="w-full h-auto" role="img" aria-label="Reaction rate versus time graph showing forward curve A, reverse curve B, and equilibrium point C">
            <line x1="56" y1="20" x2="56" y2="152" stroke="currentColor" strokeWidth="1.5" />
            <line x1="46" y1="144" x2="328" y2="144" stroke="currentColor" strokeWidth="1.5" />
            <polyline points="52,26 56,19 60,26" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <polyline points="321,140 328,144 321,148" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M 60 32 Q 130 78 215 86 L 315 86" fill="none" stroke="#0284c7" strokeWidth="2.2" />
            <path d="M 56 144 Q 130 96 215 86" fill="none" stroke="#16a34a" strokeWidth="2.2" />
            <circle cx="215" cy="86" r="3.5" fill="#dc2626" />
            <text x="98" y="50" className="fill-foreground text-[12px] font-bold">A</text>
            <text x="118" y="126" className="fill-foreground text-[12px] font-bold">B</text>
            <text x="211" y="76" className="fill-rose-600 text-[12px] font-bold">C</text>
            <text x="255" y="76" className="fill-foreground text-[12px] font-bold">D</text>
            <text x="295" y="76" className="fill-foreground text-[12px] font-bold">E</text>
            <text x="175" y="168" className="fill-muted-foreground text-[11px] font-medium">Time</text>
            <text x="16" y="135" transform="rotate(-90 16 135)" className="fill-muted-foreground text-[11px] font-medium">Rate of reaction</text>
          </svg>
        </DiagramPlateFrame>
      );

    case 'bdjso25-chem-s2':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 360 205" className="w-full h-auto" role="img" aria-label="P-V diagram showing isobaric expansion from A to B at 10 Pa and expansion to C">
            <text x="160" y="18" className="fill-foreground text-[12px] font-bold">P-V Diagram</text>
            <line x1="60" y1="28" x2="60" y2="165" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="60" y1="165" x2="330" y2="165" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="60" y1="52" x2="325" y2="52" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="60" y1="118" x2="325" y2="118" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="95" y1="28" x2="95" y2="165" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="205" y1="28" x2="205" y2="165" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="285" y1="28" x2="285" y2="165" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <polyline points="95,52 205,52 285,118" fill="none" stroke="#0f172a" strokeWidth="2.2" className="dark:stroke-sky-400" />
            <circle cx="95" cy="52" r="4" fill="#16a34a" />
            <circle cx="205" cy="52" r="4" fill="#16a34a" />
            <circle cx="285" cy="118" r="4" fill="#16a34a" />
            <text x="90" y="42" className="fill-foreground text-[12px] font-bold">A</text>
            <text x="200" y="42" className="fill-foreground text-[12px] font-bold">B</text>
            <text x="292" y="114" className="fill-foreground text-[12px] font-bold">C</text>
            <text x="36" y="56" className="fill-muted-foreground text-[11px]">10</text>
            <text x="42" y="122" className="fill-muted-foreground text-[11px]">4</text>
            <text x="42" y="168" className="fill-muted-foreground text-[11px]">0</text>
            <text x="91" y="180" className="fill-muted-foreground text-[11px]">2</text>
            <text x="201" y="180" className="fill-muted-foreground text-[11px]">8</text>
            <text x="278" y="180" className="fill-muted-foreground text-[11px]">12</text>
            <text x="165" y="196" className="fill-muted-foreground text-[11px] font-medium">Volume (m³)</text>
            <text x="20" y="125" transform="rotate(-90 20 125)" className="fill-muted-foreground text-[11px] font-medium">Pressure (Pa)</text>
          </svg>
        </DiagramPlateFrame>
      );

    case 'bdjso25-bio-j4':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 360 165" className="w-full h-auto" role="img" aria-label="Genetic cross diagram showing Mother Tt and Father Tt separating into T and t gametes">
            <text x="64" y="22" className="fill-foreground text-[12px] font-bold">Mother</text>
            <rect x="46" y="30" width="76" height="32" rx="8" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.6" />
            <text x="74" y="50" className="fill-slate-900 text-[13px] font-bold">T t</text>
            <line x1="70" y1="68" x2="48" y2="105" stroke="currentColor" strokeWidth="1.8" />
            <line x1="98" y1="68" x2="120" y2="105" stroke="currentColor" strokeWidth="1.8" />
            <ellipse cx="44" cy="128" rx="22" ry="15" fill="#f9a8d4" stroke="#db2777" strokeWidth="1.4" />
            <text x="39" y="133" className="fill-slate-900 text-[13px] font-bold">T</text>
            <ellipse cx="124" cy="128" rx="22" ry="15" fill="#f9a8d4" stroke="#db2777" strokeWidth="1.4" />
            <text x="120" y="133" className="fill-slate-900 text-[13px] font-bold">t</text>

            <text x="250" y="22" className="fill-foreground text-[12px] font-bold">Father</text>
            <rect x="232" y="30" width="76" height="32" rx="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
            <text x="260" y="50" className="fill-slate-900 text-[13px] font-bold">T t</text>
            <line x1="256" y1="68" x2="234" y2="105" stroke="currentColor" strokeWidth="1.8" />
            <line x1="284" y1="68" x2="306" y2="105" stroke="currentColor" strokeWidth="1.8" />
            <ellipse cx="230" cy="128" rx="22" ry="15" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.4" />
            <text x="225" y="133" className="fill-slate-900 text-[13px] font-bold">T</text>
            <ellipse cx="310" cy="128" rx="22" ry="15" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.4" />
            <text x="306" y="133" className="fill-slate-900 text-[13px] font-bold">t</text>
          </svg>
        </DiagramPlateFrame>
      );

    case 'bdjso25-bio-s4':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Comparison diagram of a Eukaryotic cell with nucleus and mitochondria alongside a Prokaryotic cell with nucleoid, ribosomes, and flagellum">
            <text x="58" y="18" className="fill-foreground text-[11px] font-bold">Eukaryotic Cell</text>
            <circle cx="96" cy="95" r="56" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="90" cy="96" r="24" fill="#c7d2fe" stroke="#4f46e5" strokeWidth="1.6" />
            <circle cx="88" cy="96" r="9" fill="#4338ca" />
            <ellipse cx="122" cy="64" rx="11" ry="6" transform="rotate(-25 122 64)" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.2" />
            <circle cx="124" cy="122" r="2.2" fill="#0f766e" />
            <circle cx="64" cy="64" r="2.2" fill="#0f766e" />
            <circle cx="56" cy="118" r="2.2" fill="#0f766e" />
            <text x="12" y="42" className="fill-muted-foreground text-[10px] font-medium">Nucleus</text>
            <text x="115" y="42" className="fill-muted-foreground text-[10px] font-medium">Mitochondria</text>
            <text x="112" y="164" className="fill-muted-foreground text-[10px] font-medium">Ribosomes</text>

            <text x="242" y="18" className="fill-foreground text-[11px] font-bold">Prokaryotic Cell</text>
            <rect x="215" y="64" width="112" height="58" rx="28" fill="#dcfce7" stroke="#16a34a" strokeWidth="3" />
            <path d="M 245 92 Q 260 80 272 95 T 296 90" fill="none" stroke="#1d4ed8" strokeWidth="2.2" />
            <path d="M 327 92 C 345 78 360 108 380 86 C 392 75 402 92 412 85" fill="none" stroke="#334155" strokeWidth="2" />
            <circle cx="236" cy="82" r="2.2" fill="#0f766e" />
            <circle cx="304" cy="108" r="2.2" fill="#0f766e" />
            <circle cx="268" cy="110" r="2.2" fill="#0f766e" />
            <text x="220" y="52" className="fill-muted-foreground text-[10px] font-medium">Nucleoid</text>
            <text x="292" y="52" className="fill-muted-foreground text-[10px] font-medium">Capsule / Wall</text>
            <text x="348" y="118" className="fill-muted-foreground text-[10px] font-medium">Flagellum</text>
          </svg>
        </DiagramPlateFrame>
      );

    case 'bdjso25-phy-p3':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Simple electrical circuit with battery, open switch, and light bulb">
            <polyline points="80,72 80,45 142,45" fill="none" stroke="currentColor" strokeWidth="2" />
            <polyline points="198,45 270,45 270,58" fill="none" stroke="currentColor" strokeWidth="2" />
            <polyline points="270,96 270,145 80,145 80,126" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="64" y="72" width="32" height="54" rx="4" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
            <rect x="74" y="66" width="12" height="6" rx="1" fill="#475569" />
            <text x="102" y="84" className="fill-foreground text-[12px] font-bold">+</text>
            <text x="102" y="122" className="fill-foreground text-[12px] font-bold">−</text>
            <text x="104" y="104" className="fill-muted-foreground text-[11px] font-medium">Battery</text>
            <circle cx="145" cy="45" r="3.5" fill="#d97706" />
            <circle cx="195" cy="45" r="3.5" fill="#d97706" />
            <line x1="145" y1="45" x2="190" y2="26" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
            <text x="148" y="20" className="fill-muted-foreground text-[11px] font-semibold">Switch (Off)</text>
            <circle cx="270" cy="64" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <path d="M 264 68 Q 270 54 276 68" fill="none" stroke="#92400e" strokeWidth="1.6" />
            <rect x="262" y="81" width="16" height="14" rx="2" fill="#94a3b8" stroke="#475569" strokeWidth="1.4" />
          </svg>
        </DiagramPlateFrame>
      );

    case 'bdjso25-phy-j4':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Pulley diagram with blocks P and Q on a horizontal table connected to hanging block R">
            <polyline points="20,76 260,76 260,118" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="30" y1="76" x2="22" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="55" y1="76" x2="47" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="80" y1="76" x2="72" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="150" y1="76" x2="142" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="220" y1="76" x2="212" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <rect x="44" y="46" width="44" height="30" fill="#e2e8f0" stroke="currentColor" strokeWidth="1.6" />
            <text x="61" y="66" className="fill-slate-900 text-[12px] font-bold">P</text>
            <rect x="148" y="46" width="44" height="30" fill="#e2e8f0" stroke="currentColor" strokeWidth="1.6" />
            <text x="165" y="66" className="fill-slate-900 text-[12px] font-bold">Q</text>
            <line x1="88" y1="61" x2="148" y2="61" stroke="currentColor" strokeWidth="1.6" />
            <text x="113" y="54" className="fill-muted-foreground text-[11px] font-semibold">A</text>
            <line x1="192" y1="61" x2="275" y2="61" stroke="currentColor" strokeWidth="1.6" />
            <text x="225" y="54" className="fill-muted-foreground text-[11px] font-semibold">B</text>
            <circle cx="275" cy="74" r="14" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <line x1="289" y1="74" x2="289" y2="122" stroke="currentColor" strokeWidth="1.6" />
            <rect x="268" y="122" width="42" height="32" fill="#e2e8f0" stroke="currentColor" strokeWidth="1.6" />
            <text x="284" y="142" className="fill-slate-900 text-[12px] font-bold">R</text>
          </svg>
        </DiagramPlateFrame>
      );

    case 'bdjso25-phy-s3':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 360 180" className="w-full h-auto" role="img" aria-label="Position-time graph showing rays Q and P starting from origin O, with Q steeper than P">
            <line x1="64" y1="22" x2="64" y2="146" stroke="currentColor" strokeWidth="1.6" />
            <line x1="64" y1="146" x2="310" y2="146" stroke="currentColor" strokeWidth="1.6" />
            <polyline points="60,28 64,21 68,28" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <polyline points="304,142 311,146 304,150" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <line x1="64" y1="146" x2="255" y2="38" stroke="#0284c7" strokeWidth="2.2" />
            <line x1="64" y1="146" x2="265" y2="106" stroke="#16a34a" strokeWidth="2.2" />
            <text x="48" y="28" className="fill-foreground text-[12px] italic font-bold">x</text>
            <text x="314" y="150" className="fill-foreground text-[12px] italic font-bold">t</text>
            <text x="46" y="160" className="fill-muted-foreground text-[12px] font-bold">O</text>
            <text x="262" y="42" className="fill-foreground text-[13px] font-bold">Q</text>
            <text x="272" y="110" className="fill-foreground text-[13px] font-bold">P</text>
          </svg>
        </DiagramPlateFrame>
      );

    case 'bdjso25-phy-s4':
      return (
        <DiagramPlateFrame questionId={questionId}>
          <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Rolling disc of radius R on horizontal surface with point A at the top">
            <line x1="70" y1="142" x2="290" y2="142" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="180" cy="88" r="54" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="180" cy="88" r="3.5" fill="currentColor" />
            <line x1="180" y1="88" x2="128" y2="103" stroke="currentColor" strokeWidth="1.2" />
            <text x="148" y="115" className="fill-foreground text-[12px] italic font-bold">R</text>
            <circle cx="180" cy="34" r="4" fill="#dc2626" />
            <text x="176" y="24" className="fill-foreground text-[13px] italic font-bold">A</text>
            <circle cx="180" cy="142" r="3.5" fill="currentColor" />
            <path d="M 148 28 Q 118 42 110 74" fill="none" stroke="#0284c7" strokeWidth="1.6" />
            <polyline points="106,68 110,75 116,69" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          </svg>
        </DiagramPlateFrame>
      );

    default:
      return null;
  }
}

const GUEST_CATEGORY_SHOWCASE: {
  category: OlympiadCategory;
  title: string;
  classRange: string;
  icon: typeof Compass;
  focus: string;
  accent: string;
  surface: string;
}[] = [
  {
    category: 'Primary',
    title: 'Primary',
    classRange: 'Class 3–5',
    icon: Compass,
    focus:
      'Foundation Olympiad rounds covering Physics, Chemistry & Biology concepts with MCQ and written questions.',
    accent: 'text-sky-600 dark:text-sky-400',
    surface: 'border-sky-500/25 bg-sky-500/[0.06]',
  },
  {
    category: 'Junior',
    title: 'Junior',
    classRange: 'Class 6–8',
    icon: Target,
    focus:
      'Analytical intermediate rounds combining Physics, Chemistry & Biology with diagrams, MCQ and written tasks.',
    accent: 'text-amber-600 dark:text-amber-400',
    surface: 'border-amber-500/25 bg-amber-500/[0.06]',
  },
  {
    category: 'Secondary',
    title: 'Secondary / Special',
    classRange: 'Class 9–11 & SSC',
    icon: Award,
    focus:
      'Advanced national-style rounds featuring Physics, Chemistry & Biology problem solving, MCQ and written questions.',
    accent: 'text-emerald-600 dark:text-emerald-400',
    surface: 'border-emerald-500/25 bg-emerald-500/[0.06]',
  },
];

function CategoryLockedGuestNotice({
  questions,
  onParticipate,
  onLogin,
  onSelectCategory,
}: {
  questions: QuizQuestion[];
  onParticipate: (category?: OlympiadCategory) => void;
  onLogin: () => void;
  onSelectCategory?: (category: OlympiadCategory) => void;
}) {
  return (
    <div className="mt-8 space-y-6">
      {/* Three Olympiad Categories Preview (each with Physics, Chemistry & Biology) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {GUEST_CATEGORY_SHOWCASE.map((item) => {
          const Icon = item.icon;
          const catQuestions = questions.filter(
            (q) => q.category === item.category,
          );
          const phyCount = catQuestions.filter(
            (q) => q.discipline === 'Physics',
          ).length;
          const chemCount = catQuestions.filter(
            (q) => q.discipline === 'Chemistry',
          ).length;
          const bioCount = catQuestions.filter(
            (q) => q.discipline === 'Biology',
          ).length;

          return (
            <button
              key={item.category}
              type="button"
              onClick={() => {
                onSelectCategory?.(item.category);
                onParticipate(item.category);
              }}
              className="lift group flex cursor-pointer flex-col justify-between rounded-3xl border border-border bg-card p-6 text-left transition-colors hover:border-primary/45"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${item.surface} ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.classRange}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.focus}
                </p>

                {/* Physics, Chemistry & Biology Breakdown */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-sky-500/20 bg-sky-500/[0.05] px-2 py-2 text-center">
                    <div className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold text-sky-600 dark:text-sky-400">
                      <Atom className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Phy</span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-bold text-foreground tabular-nums">
                      {phyCount} Qs
                    </div>
                  </div>
                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] px-2 py-2 text-center">
                    <div className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                      <FlaskConical
                        className="h-3 w-3 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Chem</span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-bold text-foreground tabular-nums">
                      {chemCount} Qs
                    </div>
                  </div>
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] px-2 py-2 text-center">
                    <div className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <Dna className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Bio</span>
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-bold text-foreground tabular-nums">
                      {bioCount} Qs
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-3 font-mono text-[11px] text-muted-foreground">
                <span>
                  {catQuestions.length} Total Qs · BN / EN
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${item.accent} group-hover:underline`}
                >
                  <span>Participate</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Three-Step Olympiad Examination Protocol */}
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Olympiad Examination Protocol</span>
            </div>
            <h3 className="mt-1.5 font-display text-lg font-bold text-foreground text-balance sm:text-xl">
              How Your Category-Locked Quiz Session Works
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onLogin}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/45 hover:text-primary"
            >
              <span>Login / Forgot Password</span>
            </button>
            <button
              type="button"
              onClick={() => onParticipate()}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-95"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Participate in Quiz</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-mono text-xs font-bold text-primary">
              01
            </span>
            <div>
              <div className="text-sm font-bold text-foreground">
                Register Only When Joining
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Browse tracks freely. When you participate, sign in or register
                to open your personal profile with all your info saved.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-mono text-xs font-bold text-primary">
              02
            </span>
            <div>
              <div className="text-sm font-bold text-foreground">
                MCQ, Written &amp; Auto-Advance
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Options shuffle uniquely per student. Answering locks your
                response and smoothly moves to the next question automatically.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-mono text-xs font-bold text-primary">
              03
            </span>
            <div>
              <div className="text-sm font-bold text-foreground">
                Verified Score &amp; Staff Notes
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Full explanations, accuracy breakdown, and moderator feedback
                unlock as soon as Quiz Staff publish or approve results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuizArena({
  presetTrack = 'weekly',
  presetCategory = 'All',
  presetNonce = 0,
  openPortalNonce = 0,
  onOpenPortal,
  onNavigate,
}: {
  presetTrack?: QuizTrack;
  presetCategory?: LevelFilter;
  presetNonce?: number;
  openPortalNonce?: number;
  onOpenPortal?: () => void;
  onNavigate?: (route: PageRoute, sectionId?: string) => void;
}) {
  const [arenaTab, setArenaTab] = useState<'quiz' | 'portal'>('quiz');
  const [track, setTrack] = useState<QuizTrack>(presetTrack);
  const [subject, setSubject] = useState<SubjectFilter>('All');
  const [level, setLevel] = useState<LevelFilter>(presetCategory);
  const [mode, setMode] = useState<ArenaMode>('practice');
  const [quizSettings, setQuizSettings] = useState<QuizSettingsRecord>(
    DEFAULT_QUIZ_SETTINGS,
  );
  const [customQuestions, setCustomQuestions] = useState<
    CustomQuizQuestionRecord[]
  >([]);
  const timedSecondsTotal = Math.max(60, quizSettings.durationMinutes * 60);
  const [secondsLeft, setSecondsLeft] = useState(timedSecondsTotal);
  const [timerRunning, setTimerRunning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [participant, setParticipant] = useState<QuizParticipantRecord | null>(
    null,
  );
  const [staffPermissions, setStaffPermissions] = useState<StaffPermissions>(() =>
    getPermissionsForRole(null),
  );
  const [accountLoading, setAccountLoading] = useState(true);
  const [syncError, setSyncError] = useState('');
  const [savingAnswer, setSavingAnswer] = useState(false);
  const [answeredIds, setAnsweredIds] = useState<Record<string, number>>({});
  const [attemptCorrectMap, setAttemptCorrectMap] = useState<
    Record<string, boolean>
  >({});
  const [attemptNotesMap, setAttemptNotesMap] = useState<
    Record<string, string>
  >({});
  const [attemptWrittenMap, setAttemptWrittenMap] = useState<
    Record<string, string>
  >({});
  const [attemptReviewStatusMap, setAttemptReviewStatusMap] = useState<
    Record<string, QuizReviewStatus>
  >({});
  const [writtenDraft, setWrittenDraft] = useState('');
  const [staffLanguagePreview, setStaffLanguagePreview] = useState<
    'auto' | QuestionLanguage
  >('auto');
  const [staffPreviewAnswers, setStaffPreviewAnswers] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<AccountModalTab>('profile');
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminModalTab, setAdminModalTab] = useState<QuizAdminTab>('settings');
  const [authPromptOpen, setAuthPromptOpen] = useState(false);
  const [authPromptMode, setAuthPromptMode] = useState<'register' | 'login'>('register');
  const [authPromptTrack, setAuthPromptTrack] = useState<QuizTrack | null>(null);
  const [authPromptCategory, setAuthPromptCategory] = useState<OlympiadCategory | null>(null);

  const openAuthPrompt = useCallback(
    (
      nextMode: 'register' | 'login' = 'register',
      targetTrack?: QuizTrack,
      targetCategory?: OlympiadCategory,
    ) => {
      if (targetTrack) {
        setAuthPromptTrack(targetTrack);
        setTrack(targetTrack);
      } else {
        setAuthPromptTrack(null);
      }
      setAuthPromptCategory(targetCategory ?? null);
      setAuthPromptMode(nextMode);
      setAuthPromptOpen(true);
    },
    [],
  );

  const sessionBumpedUids = useRef<Set<string>>(new Set());
  const appliedInitialCategoryRef = useRef(false);
  const authRequestIdRef = useRef(0);
  const participantUnsubRef = useRef<(() => void) | null>(null);
  const lastAttemptSyncUpdatedAtRef = useRef(0);
  const submittingQuestionIdRef = useRef<string | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const justRegisteredRef = useRef(false);

  const cancelAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cancelAutoAdvance();
  }, [cancelAutoAdvance]);

  useEffect(() => {
    const unsubSettings = subscribeQuizSettings((next) => {
      setQuizSettings(next);
    });
    const unsubQuestions = subscribeCustomQuizQuestions((list) => {
      setCustomQuestions(list);
    });
    return () => {
      unsubSettings();
      unsubQuestions();
    };
  }, []);

  useEffect(() => {
    if (!quizSettings.startsAt && !quizSettings.endsAt) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, [quizSettings.startsAt, quizSettings.endsAt]);

  useEffect(() => {
    if (!timerRunning) {
      setSecondsLeft(timedSecondsTotal);
    }
  }, [timedSecondsTotal, timerRunning]);

  useEffect(() => {
    const unsub = subscribeAuthState((user) => {
      const reqId = authRequestIdRef.current + 1;
      authRequestIdRef.current = reqId;
      const isCurrent = () => authRequestIdRef.current === reqId;

      participantUnsubRef.current?.();
      participantUnsubRef.current = null;
      lastAttemptSyncUpdatedAtRef.current = 0;

      setAuthUser(user);
      if (!user) {
        setArenaTab('quiz');
        setParticipant(null);
        setStaffPermissions(getPermissionsForRole(null));
        setLevel('All');
        setStaffPreviewAnswers(false);
        setStaffLanguagePreview('auto');
        setAnsweredIds({});
        setAttemptCorrectMap({});
        setAttemptNotesMap({});
        setAttemptWrittenMap({});
        setAttemptReviewStatusMap({});
        setWrittenDraft('');
        setAccountLoading(false);
        setSyncError('');
        appliedInitialCategoryRef.current = false;
        return;
      }

      setAccountLoading(true);
      setSyncError('');

      Promise.all([fetchMyQuizParticipant(user), getUserPermissions(user)])
        .then(async ([profile, perms]) => {
          if (!isCurrent()) return;
          setStaffPermissions(perms);

          if (!profile) {
            setParticipant(null);
            setAnsweredIds({});
            setAttemptCorrectMap({});
            setAttemptNotesMap({});
            setAttemptWrittenMap({});
            setAttemptReviewStatusMap({});
            return;
          }

          let currentProfile = profile;
          if (
            profile.status === 'active' &&
            hasCompleteQuizParticipantProfile(profile) &&
            !sessionBumpedUids.current.has(user.uid)
          ) {
            sessionBumpedUids.current.add(user.uid);
            const bumped = await recordQuizLoginBump(
              user.uid,
              profile.loginCount,
            );
            if (isCurrent() && bumped) {
              currentProfile = bumped;
            }
          }

          if (!isCurrent()) return;
          setParticipant(currentProfile);
          lastAttemptSyncUpdatedAtRef.current = currentProfile.updatedAtMs;

          if (presetNonce === 0 && !appliedInitialCategoryRef.current) {
            setLevel(perms.isQuizStaff ? 'All' : currentProfile.category);
            appliedInitialCategoryRef.current = true;
          }

          const attempts = await fetchMyQuizAttempts(user.uid);
          if (!isCurrent()) return;
          const map: Record<string, number> = {};
          const correctMap: Record<string, boolean> = {};
          const notesMap: Record<string, string> = {};
          const writtenMap: Record<string, string> = {};
          const reviewMap: Record<string, QuizReviewStatus> = {};
          for (const att of attempts) {
            map[att.questionId] = att.selectedIndex;
            correctMap[att.questionId] = att.isCorrect;
            if (att.moderatorNote) notesMap[att.questionId] = att.moderatorNote;
            if (att.writtenAnswer) writtenMap[att.questionId] = att.writtenAnswer;
            if (att.reviewStatus) reviewMap[att.questionId] = att.reviewStatus;
          }
          setAnsweredIds(map);
          setAttemptCorrectMap(correctMap);
          setAttemptNotesMap(notesMap);
          setAttemptWrittenMap(writtenMap);
          setAttemptReviewStatusMap(reviewMap);

          participantUnsubRef.current = subscribeMyQuizParticipant(
            user.uid,
            (nextProfile) => {
              if (!isCurrent() || !nextProfile) return;
              setParticipant(nextProfile);
              if (
                nextProfile.updatedAtMs > lastAttemptSyncUpdatedAtRef.current
              ) {
                lastAttemptSyncUpdatedAtRef.current = nextProfile.updatedAtMs;
                void fetchMyQuizAttempts(user.uid)
                  .then((latestAttempts) => {
                    if (!isCurrent()) return;
                    const nextAns: Record<string, number> = {};
                    const nextCor: Record<string, boolean> = {};
                    const nextNotes: Record<string, string> = {};
                    const nextWritten: Record<string, string> = {};
                    const nextReview: Record<string, QuizReviewStatus> = {};
                    for (const att of latestAttempts) {
                      nextAns[att.questionId] = att.selectedIndex;
                      nextCor[att.questionId] = att.isCorrect;
                      if (att.moderatorNote) {
                        nextNotes[att.questionId] = att.moderatorNote;
                      }
                      if (att.writtenAnswer) {
                        nextWritten[att.questionId] = att.writtenAnswer;
                      }
                      if (att.reviewStatus) {
                        nextReview[att.questionId] = att.reviewStatus;
                      }
                    }
                    setAnsweredIds(nextAns);
                    setAttemptCorrectMap(nextCor);
                    setAttemptNotesMap(nextNotes);
                    setAttemptWrittenMap(nextWritten);
                    setAttemptReviewStatusMap(nextReview);
                  })
                  .catch(() => {
                    // Silent transient refresh failure
                  });
              }
            },
          );
        })
        .catch(() => {
          if (!isCurrent()) return;
          setSyncError(
            'Unable to verify your quiz account right now. Please refresh or try again.',
          );
        })
        .finally(() => {
          if (isCurrent()) setAccountLoading(false);
        });
    });

    return () => {
      authRequestIdRef.current += 1;
      participantUnsubRef.current?.();
      participantUnsubRef.current = null;
      unsub();
    };
  }, [presetNonce]);

  useEffect(() => {
    if (mode !== 'timed' || !timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, timerRunning, secondsLeft]);

  useEffect(() => {
    if (presetNonce > 0) {
      setTrack(presetTrack);
      setLevel(presetCategory);
      setSubject('All');
      setCurrentIndex(0);
      setArenaTab('quiz');
    }
  }, [presetNonce, presetTrack, presetCategory]);

  useEffect(() => {
    if (openPortalNonce > 0) {
      setArenaTab('portal');
    }
  }, [openPortalNonce]);

  const isQuizStaff = staffPermissions.isQuizStaff;
  const staffRoleLabel =
    staffPermissions.role === 'admin'
      ? 'Admin'
      : staffPermissions.role === 'manager'
        ? 'Manager'
        : staffPermissions.role === 'moderator'
          ? 'Moderator'
          : '';

  const isBlocked = participant?.status === 'blocked';
  const hasCompleteProfile = hasCompleteQuizParticipantProfile(participant);
  const isUnlocked = Boolean(
    authUser && participant && hasCompleteProfile && !isBlocked,
  );
  const isParticipantLockedToCategory = Boolean(
    !isQuizStaff && participant && hasCompleteProfile,
  );
  const effectiveLevel: LevelFilter =
    isParticipantLockedToCategory && participant
      ? participant.category
      : level;
  const effectiveLanguage: QuestionLanguage =
    !authUser
      ? 'Bangla'
      : isQuizStaff && staffLanguagePreview !== 'auto'
        ? staffLanguagePreview
        : participant?.questionLanguage ?? 'Bangla';

  useEffect(() => {
    cancelAutoAdvance();
  }, [currentIndex, track, subject, effectiveLevel, cancelAutoAdvance]);

  useEffect(() => {
    if (isUnlocked) {
      void prefetchParticipationTelemetry();
    }
  }, [isUnlocked]);

  useEffect(() => {
    if (authPromptOpen && isUnlocked && !accountLoading && !justRegisteredRef.current) {
      setAuthPromptOpen(false);
    }
  }, [authPromptOpen, isUnlocked, accountLoading]);

  useEffect(() => {
    if (!authPromptOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAuthPromptOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authPromptOpen]);

  const allQuestions = useMemo<QuizQuestion[]>(
    () => [...QUIZ_QUESTIONS, ...customQuestions],
    [customQuestions],
  );

  const scopedQuestions = useMemo<QuizQuestion[]>(() => {
    if (!isUnlocked && !isQuizStaff) {
      return [];
    }
    if (isParticipantLockedToCategory && participant) {
      return allQuestions.filter((q) => q.category === participant.category);
    }
    return allQuestions;
  }, [
    allQuestions,
    isParticipantLockedToCategory,
    isQuizStaff,
    isUnlocked,
    participant,
  ]);

  const trackQuestions = useMemo(
    () => scopedQuestions.filter((q) => q.track === track),
    [scopedQuestions, track],
  );

  const filteredQuestions = useMemo(() => {
    return trackQuestions
      .filter((q) => {
        const matchSubject = subject === 'All' || q.discipline === subject;
        const matchLevel =
          effectiveLevel === 'All' || q.category === effectiveLevel;
        return matchSubject && matchLevel;
      })
      .map((q) => getLocalizedQuizQuestion(q, effectiveLanguage));
  }, [trackQuestions, subject, effectiveLevel, effectiveLanguage]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [track, subject, effectiveLevel]);

  const isQuestionCorrect = useCallback(
    (q: QuizQuestion) => {
      if (answeredIds[q.id] === undefined) return false;
      if (attemptCorrectMap[q.id] !== undefined) {
        return attemptCorrectMap[q.id];
      }
      return answeredIds[q.id] === q.correctIndex;
    },
    [answeredIds, attemptCorrectMap],
  );

  const activeQuestion = filteredQuestions[currentIndex] ?? null;
  const totalAttempted = useMemo(
    () =>
      Object.keys(answeredIds).filter((id) =>
        scopedQuestions.some((item) => item.id === id),
      ).length,
    [answeredIds, scopedQuestions],
  );
  const totalCorrect = useMemo(() => {
    return scopedQuestions.reduce((acc, item) => {
      return isQuestionCorrect(item) ? acc + 1 : acc;
    }, 0);
  }, [scopedQuestions, isQuestionCorrect]);

  const overallAccuracy =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
  const overallMastery = Math.round(
    (totalCorrect / Math.max(1, scopedQuestions.length)) * 100,
  );
  const overallSolvedPct = Math.round(
    (totalAttempted / Math.max(1, scopedQuestions.length)) * 100,
  );

  const filteredSolvedCount = useMemo(
    () =>
      filteredQuestions.filter((item) => answeredIds[item.id] !== undefined)
        .length,
    [filteredQuestions, answeredIds],
  );
  const filteredCorrectCount = useMemo(
    () => filteredQuestions.filter((item) => isQuestionCorrect(item)).length,
    [filteredQuestions, isQuestionCorrect],
  );

  const disciplineStats = useMemo(() => {
    return DISCIPLINES.map((disc) => {
      const subset = trackQuestions.filter((q) => q.discipline === disc);
      const solved = subset.filter((q) => answeredIds[q.id] !== undefined).length;
      const correct = subset.filter((q) => isQuestionCorrect(q)).length;
      return { discipline: disc, total: subset.length, solved, correct };
    });
  }, [trackQuestions, answeredIds, isQuestionCorrect]);

  const quizSetStats = useMemo(() => {
    const sets: {
      key: string;
      track: QuizTrack;
      category: OlympiadCategory;
      total: number;
      attempted: number;
      correct: number;
      participated: boolean;
      scorePct: number;
      solvedPct: number;
    }[] = [];

    const categoriesToShow: OlympiadCategory[] =
      isParticipantLockedToCategory && participant
        ? [participant.category]
        : QUIZ_CATEGORIES;

    for (const trk of QUIZ_TRACKS) {
      for (const cat of categoriesToShow) {
        const subset = allQuestions.filter(
          (q) => q.track === trk && q.category === cat,
        );
        if (subset.length === 0) continue;
        const attempted = subset.filter(
          (q) => answeredIds[q.id] !== undefined,
        ).length;
        const correct = subset.filter((q) => isQuestionCorrect(q)).length;
        sets.push({
          key: `${trk}-${cat}`,
          track: trk,
          category: cat,
          total: subset.length,
          attempted,
          correct,
          participated: attempted > 0,
          scorePct: Math.round((correct / subset.length) * 100),
          solvedPct: Math.round((attempted / subset.length) * 100),
        });
      }
    }
    return sets;
  }, [
    allQuestions,
    answeredIds,
    isParticipantLockedToCategory,
    isQuestionCorrect,
    participant,
  ]);

  const participatedQuizCount = useMemo(
    () => quizSetStats.filter((item) => item.participated).length,
    [quizSetStats],
  );

  const windowState = useMemo(
    () => getQuizWindowState(quizSettings, nowMs),
    [quizSettings, nowMs],
  );
  const isWindowLocked = !isQuizStaff && windowState.status !== 'open';
  const isResultApprovedForUser = Boolean(
    quizSettings.resultsPublished || participant?.resultApproved,
  );
  const canRevealAnswers =
    isResultApprovedForUser || (isQuizStaff && staffPreviewAnswers);

  const shuffledActiveOptions = useMemo(() => {
    if (!activeQuestion) return [];
    const seed = authUser?.uid ?? 'guest';
    return getShuffledQuestionOptions(activeQuestion, seed);
  }, [activeQuestion, authUser?.uid]);

  const selectedOption = activeQuestion
    ? answeredIds[activeQuestion.id]
    : undefined;
  const isActiveWritten = activeQuestion?.questionType === 'written';
  const submittedWrittenAnswer = activeQuestion
    ? attemptWrittenMap[activeQuestion.id] ?? ''
    : '';
  const activeReviewStatus = activeQuestion
    ? attemptReviewStatusMap[activeQuestion.id]
    : undefined;
  const isActiveWrittenPending =
    isActiveWritten &&
    selectedOption !== undefined &&
    activeReviewStatus !== 'graded';
  const isAnswered = selectedOption !== undefined;
  const isCorrect =
    isAnswered && activeQuestion !== null && isQuestionCorrect(activeQuestion);
  const isTimeExpired = mode === 'timed' && secondsLeft === 0;
  const isFilteredSetComplete =
    isUnlocked &&
    filteredQuestions.length > 0 &&
    filteredSolvedCount === filteredQuestions.length;

  useEffect(() => {
    setWrittenDraft('');
  }, [activeQuestion?.id]);

  const handleSelectOption = useCallback(
    async (optionIdx: number) => {
      if (
        !activeQuestion ||
        isAnswered ||
        isTimeExpired ||
        isWindowLocked ||
        !isUnlocked ||
        !authUser ||
        !participant ||
        savingAnswer ||
        submittingQuestionIdRef.current === activeQuestion.id
      ) {
        return;
      }

      if (!isQuizStaff && activeQuestion.category !== participant.category) {
        return;
      }

      submittingQuestionIdRef.current = activeQuestion.id;

      if (mode === 'timed' && !timerRunning) {
        setTimerRunning(true);
      }

      const questionCorrect = optionIdx === activeQuestion.correctIndex;
      const prevAnswered = answeredIds;
      const prevCorrectMap = attemptCorrectMap;
      const nextAnswered = {
        ...prevAnswered,
        [activeQuestion.id]: optionIdx,
      };
      const nextCorrectMap = {
        ...prevCorrectMap,
        [activeQuestion.id]: questionCorrect,
      };
      const nextAttemptedCount = Object.keys(nextAnswered).length;
      const nextCorrectCount = Object.entries(nextAnswered).reduce(
        (acc, [qId, choice]) => {
          if (nextCorrectMap[qId] !== undefined) {
            return nextCorrectMap[qId] ? acc + 1 : acc;
          }
          const found = allQuestions.find((item) => item.id === qId);
          return found && found.correctIndex === choice ? acc + 1 : acc;
        },
        0,
      );

      setSyncError('');
      setSavingAnswer(true);
      setAnsweredIds(nextAnswered);
      setAttemptCorrectMap(nextCorrectMap);

      try {
        const telemetry = await captureParticipationTelemetry(750);
        await recordMyQuizAttempt({
          uid: authUser.uid,
          questionId: activeQuestion.id,
          track: activeQuestion.track,
          category: activeQuestion.category,
          selectedIndex: optionIdx,
          isCorrect: questionCorrect,
          nextTotalAttempted: nextAttemptedCount,
          nextTotalCorrect: nextCorrectCount,
          telemetry,
        });
        setParticipant((prev) =>
          prev
            ? {
                ...prev,
                totalAttempted: nextAttemptedCount,
                totalCorrect: nextCorrectCount,
                updatedAtMs: Date.now(),
              }
            : prev,
        );

        let nextIdx = -1;
        for (let i = currentIndex + 1; i < filteredQuestions.length; i += 1) {
          if (nextAnswered[filteredQuestions[i].id] === undefined) {
            nextIdx = i;
            break;
          }
        }
        if (nextIdx === -1 && currentIndex < filteredQuestions.length - 1) {
          nextIdx = currentIndex + 1;
        }
        if (nextIdx !== -1) {
          cancelAutoAdvance();
          const advanceDelay = canRevealAnswers ? 900 : 450;
          autoAdvanceTimerRef.current = window.setTimeout(() => {
            autoAdvanceTimerRef.current = null;
            setCurrentIndex(nextIdx);
          }, advanceDelay);
        }
      } catch {
        setAnsweredIds(prevAnswered);
        setAttemptCorrectMap(prevCorrectMap);
        setSyncError('Could not save your answer. Please try again.');
      } finally {
        submittingQuestionIdRef.current = null;
        setSavingAnswer(false);
      }
    },
    [
      activeQuestion,
      allQuestions,
      answeredIds,
      attemptCorrectMap,
      authUser,
      canRevealAnswers,
      cancelAutoAdvance,
      currentIndex,
      filteredQuestions,
      isAnswered,
      isQuizStaff,
      isTimeExpired,
      isUnlocked,
      isWindowLocked,
      mode,
      participant,
      savingAnswer,
      timerRunning,
    ],
  );

  const handleSubmitWrittenAnswer = useCallback(async () => {
    const cleanText = writtenDraft.trim().slice(0, 3000);
    if (
      !activeQuestion ||
      activeQuestion.questionType !== 'written' ||
      !cleanText ||
      isAnswered ||
      isTimeExpired ||
      isWindowLocked ||
      !isUnlocked ||
      !authUser ||
      !participant ||
      savingAnswer ||
      submittingQuestionIdRef.current === activeQuestion.id
    ) {
      return;
    }

    if (!isQuizStaff && activeQuestion.category !== participant.category) {
      return;
    }

    submittingQuestionIdRef.current = activeQuestion.id;

    if (mode === 'timed' && !timerRunning) {
      setTimerRunning(true);
    }

    const prevAnswered = answeredIds;
    const prevCorrectMap = attemptCorrectMap;
    const prevWrittenMap = attemptWrittenMap;
    const prevReviewMap = attemptReviewStatusMap;

    const nextAnswered = {
      ...prevAnswered,
      [activeQuestion.id]: 0,
    };
    const nextCorrectMap = {
      ...prevCorrectMap,
      [activeQuestion.id]: false,
    };
    const nextWrittenMap = {
      ...prevWrittenMap,
      [activeQuestion.id]: cleanText,
    };
    const nextReviewMap: Record<string, QuizReviewStatus> = {
      ...prevReviewMap,
      [activeQuestion.id]: 'pending',
    };

    const nextAttemptedCount = Object.keys(nextAnswered).length;
    const nextCorrectCount = Object.entries(nextAnswered).reduce(
      (acc, [qId, choice]) => {
        if (nextCorrectMap[qId] !== undefined) {
          return nextCorrectMap[qId] ? acc + 1 : acc;
        }
        const found = allQuestions.find((item) => item.id === qId);
        return found &&
          found.questionType !== 'written' &&
          found.correctIndex === choice
          ? acc + 1
          : acc;
      },
      0,
    );

    setSyncError('');
    setSavingAnswer(true);
    setAnsweredIds(nextAnswered);
    setAttemptCorrectMap(nextCorrectMap);
    setAttemptWrittenMap(nextWrittenMap);
    setAttemptReviewStatusMap(nextReviewMap);

    try {
      const telemetry = await captureParticipationTelemetry(750);
      await recordMyQuizAttempt({
        uid: authUser.uid,
        questionId: activeQuestion.id,
        track: activeQuestion.track,
        category: activeQuestion.category,
        selectedIndex: 0,
        questionType: 'written',
        writtenAnswer: cleanText,
        reviewStatus: 'pending',
        isCorrect: false,
        nextTotalAttempted: nextAttemptedCount,
        nextTotalCorrect: nextCorrectCount,
        telemetry,
      });
      setParticipant((prev) =>
        prev
          ? {
              ...prev,
              totalAttempted: nextAttemptedCount,
              totalCorrect: nextCorrectCount,
              updatedAtMs: Date.now(),
            }
          : prev,
      );
      setWrittenDraft('');

      let nextIdx = -1;
      for (let i = currentIndex + 1; i < filteredQuestions.length; i += 1) {
        if (nextAnswered[filteredQuestions[i].id] === undefined) {
          nextIdx = i;
          break;
        }
      }
      if (nextIdx === -1 && currentIndex < filteredQuestions.length - 1) {
        nextIdx = currentIndex + 1;
      }
      if (nextIdx !== -1) {
        cancelAutoAdvance();
        const advanceDelay = canRevealAnswers ? 900 : 450;
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          autoAdvanceTimerRef.current = null;
          setCurrentIndex(nextIdx);
        }, advanceDelay);
      }
    } catch {
      setAnsweredIds(prevAnswered);
      setAttemptCorrectMap(prevCorrectMap);
      setAttemptWrittenMap(prevWrittenMap);
      setAttemptReviewStatusMap(prevReviewMap);
      setSyncError('Could not save your written answer. Please try again.');
    } finally {
      submittingQuestionIdRef.current = null;
      setSavingAnswer(false);
    }
  }, [
    activeQuestion,
    allQuestions,
    answeredIds,
    attemptCorrectMap,
    attemptReviewStatusMap,
    attemptWrittenMap,
    authUser,
    canRevealAnswers,
    cancelAutoAdvance,
    currentIndex,
    filteredQuestions,
    isAnswered,
    isQuizStaff,
    isTimeExpired,
    isUnlocked,
    isWindowLocked,
    mode,
    participant,
    savingAnswer,
    timerRunning,
    writtenDraft,
  ]);

  // Keyboard shortcuts: A-D / 1-4 to select, ArrowLeft / ArrowRight to move
  useEffect(() => {
    if (!isUnlocked || modalOpen || adminModalOpen || !activeQuestion) return;

    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === 'arrowleft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
        return;
      }
      if (key === 'arrowright') {
        setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1));
        return;
      }

      if (
        isAnswered ||
        isActiveWritten ||
        isTimeExpired ||
        isWindowLocked ||
        savingAnswer
      ) {
        return;
      }

      const map: Record<string, number> = {
        a: 0,
        '1': 0,
        b: 1,
        '2': 1,
        c: 2,
        '3': 2,
        d: 3,
        '4': 3,
      };
      const displayIdx = map[key];
      const optEntry =
        displayIdx !== undefined ? shuffledActiveOptions[displayIdx] : undefined;
      if (optEntry) {
        e.preventDefault();
        void handleSelectOption(optEntry.canonicalIndex);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeQuestion,
    adminModalOpen,
    filteredQuestions.length,
    handleSelectOption,
    isActiveWritten,
    isAnswered,
    isTimeExpired,
    isUnlocked,
    isWindowLocked,
    modalOpen,
    savingAnswer,
    shuffledActiveOptions,
  ]);

  async function handleResetProgress() {
    if (!authUser || !participant || isBlocked || savingAnswer) return;
    const prevIds = Object.keys(answeredIds);
    setSyncError('');
    setSavingAnswer(true);
    setConfirmReset(false);
    try {
      await resetMyQuizAttempts(authUser.uid, prevIds);
      setAnsweredIds({});
      setAttemptCorrectMap({});
      setAttemptNotesMap({});
      setAttemptWrittenMap({});
      setAttemptReviewStatusMap({});
      setWrittenDraft('');
      setParticipant((prev) =>
        prev
          ? {
              ...prev,
              totalAttempted: 0,
              totalCorrect: 0,
              updatedAtMs: Date.now(),
            }
          : prev,
      );
      setCurrentIndex(0);
      setSecondsLeft(timedSecondsTotal);
      setTimerRunning(false);
    } catch {
      setSyncError('Could not reset quiz progress. Please try again.');
    } finally {
      setSavingAnswer(false);
    }
  }

  function handleSwitchMode(nextMode: ArenaMode) {
    setMode(nextMode);
    setSecondsLeft(timedSecondsTotal);
    setTimerRunning(nextMode === 'timed' && isUnlocked && !isWindowLocked);
  }

  const subjects: SubjectFilter[] = ['All', 'Physics', 'Chemistry', 'Biology'];
  const levels: LevelFilter[] = ['All', 'Primary', 'Junior', 'Secondary'];
  const fallbackDefaultCategory: OlympiadCategory =
    presetCategory === 'All' ? 'Junior' : presetCategory;
  const activeDisciplineMeta = activeQuestion
    ? DISCIPLINE_META[activeQuestion.discipline]
    : null;
  const ActiveDisciplineIcon = activeDisciplineMeta?.icon ?? Atom;

  return (
    <section
      id="quiz-arena"
      className="relative overflow-hidden border-b border-border bg-background py-8 sm:py-12 lg:py-14"
    >
      {/* Subtle architectural coordinate backdrop */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-grid opacity-55"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Quiz Schedule Window Banner (when admin sets Start/End dates) */}
        {(quizSettings.startsAt || quizSettings.endsAt) && (
          <div
            className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:px-5 ${
              windowState.status === 'open'
                ? 'border-emerald-500/35 bg-emerald-500/8 text-foreground'
                : windowState.status === 'upcoming'
                  ? 'border-amber-500/40 bg-amber-500/8 text-foreground'
                  : 'border-rose-500/35 bg-rose-500/8 text-foreground'
            }`}
          >
            <div className="flex items-center gap-2 font-semibold">
              <Clock className="h-4 w-4 shrink-0 text-primary" />
              <span>
                {windowState.status === 'open'
                  ? 'Quiz Window is Open'
                  : windowState.status === 'upcoming'
                    ? 'Quiz Has Not Started Yet'
                    : 'Quiz Submission Window Has Ended'}
              </span>
              {isQuizStaff && windowState.status !== 'open' && (
                <span className="font-mono text-[10px] font-bold uppercase text-primary">
                  ({staffRoleLabel || 'Staff'} Bypass Active)
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
              {windowState.startsAtMs !== null && (
                <span>
                  Starts: {new Date(windowState.startsAtMs).toLocaleString()}
                </span>
              )}
              {windowState.endsAtMs !== null && (
                <span>
                  Ends: {new Date(windowState.endsAtMs).toLocaleString()}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Architectural Hero Showcase */}
        <div className="glow-border relative overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
          {/* Photography + Lab Vector Overlay */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {!heroImgFailed && (
              <img
                src={quizHeroImg}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover object-right opacity-25 sm:opacity-35 dark:opacity-18 sm:dark:opacity-28"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-card via-card/95 to-card/55 sm:via-card/90 sm:to-card/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-transparent to-card/25" />
            <div className="hidden lg:block absolute right-6 top-2 bottom-2 w-[420px] opacity-85">
              <HeroSciArtwork />
            </div>
          </div>

          <div className="relative z-10 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <SectionEyebrow number="ARENA" label="Bangladesh Junior Science Olympiad" />
                <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
                  BdJSO Science{' '}
                  <span className="text-gradient">Quiz Arena</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Test analytical reasoning across Physics, Chemistry, and
                  Biology with Weekly drills, Monthly Olympiad mocks, and
                  diagram-driven rounds tailored to your division.
                </p>
              </div>

              {/* Live Sprint Dial OR Quick Arena Summary */}
              <div className="flex flex-wrap items-center gap-3">
                {mode === 'timed' && isUnlocked ? (
                  <div className="glass flex items-center gap-4 rounded-2xl px-4 py-3">
                    <CircularProgressRing
                      percent={Math.round(
                        (secondsLeft / Math.max(1, timedSecondsTotal)) * 100,
                      )}
                      size={56}
                      stroke={5}
                      label={formatCountdown(secondsLeft)}
                      sublabel="left"
                      accentClass={
                        secondsLeft <= 30 ? 'text-rose-500' : 'text-primary'
                      }
                    />
                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {quizSettings.durationMinutes}-Min Sprint
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-foreground">
                        {timerRunning ? 'Clock Running' : 'Clock Paused'}
                      </div>
                    </div>
                  </div>
                ) : !accountLoading && !isUnlocked && !isQuizStaff ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openAuthPrompt('login')}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-border bg-background/85 px-4 py-2 text-xs font-semibold text-foreground backdrop-blur-xs transition-colors hover:border-primary/45 hover:text-primary"
                    >
                      <span>Login / Forgot Password</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuthPrompt('register', track)}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-95"
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Participate Now</span>
                    </button>
                  </div>
                ) : (
                  <div className="hidden items-center gap-4 rounded-2xl border border-border/80 bg-background/75 px-4 py-3 backdrop-blur-xs sm:flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Active Track
                      </div>
                      <div className="text-sm font-bold text-foreground">
                        {TRACK_META[track].title}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Clean Unboxed Telemetry Strip */}
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border/80 pt-5 sm:flex sm:flex-wrap sm:items-center sm:gap-8">
              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  {isParticipantLockedToCategory && participant
                    ? `${participant.category} Bank`
                    : 'Question Bank'}
                </div>
                <div className="mt-0.5 font-mono text-lg font-bold text-foreground tabular-nums sm:text-xl">
                  {isUnlocked || isQuizStaff
                    ? scopedQuestions.length
                    : allQuestions.length}{' '}
                  <span className="text-xs font-medium text-muted-foreground">
                    Qs
                  </span>
                </div>
              </div>

              <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Submitted
                </div>
                <div className="mt-0.5 font-mono text-lg font-bold text-foreground tabular-nums sm:text-xl">
                  {totalAttempted}
                  <span className="text-sm font-medium text-muted-foreground">
                    /{scopedQuestions.length}
                  </span>
                </div>
              </div>

              <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

              {canRevealAnswers ? (
                <>
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Correct Answers
                    </div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-primary tabular-nums sm:text-xl">
                      {totalCorrect}
                    </div>
                  </div>

                  <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Accuracy
                    </div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-foreground tabular-nums sm:text-xl">
                      {totalAttempted > 0 ? `${overallAccuracy}%` : '—'}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Results
                    </div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-amber-600 dark:text-amber-400 sm:text-base">
                      {totalAttempted > 0 ? 'Saved · Pending' : 'Pending'}
                    </div>
                  </div>

                  <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Sprint Timer
                    </div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-foreground tabular-nums sm:text-xl">
                      {quizSettings.durationMinutes}{' '}
                      <span className="text-xs font-medium text-muted-foreground">
                        min
                      </span>
                    </div>
                  </div>
                </>
              )}

              <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Disciplines
                </div>
                <div className="mt-0.5 flex items-center gap-2 font-mono text-xs font-semibold text-foreground">
                  <span className="text-sky-600 dark:text-sky-400">Phy</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-600 dark:text-amber-400">Chem</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-600 dark:text-emerald-400">Bio</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Internal Quiz / Portal Switcher (keeps Personal Portal inside the Quiz page) */}
        {!accountLoading && isUnlocked && participant && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-2 shadow-xs">
            <div className="flex items-center gap-1" role="tablist" aria-label="Quiz page view">
              <button
                type="button"
                role="tab"
                aria-selected={arenaTab === 'quiz'}
                onClick={() => setArenaTab('quiz')}
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  arenaTab === 'quiz'
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                }`}
              >
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quiz Arena</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={arenaTab === 'portal'}
                onClick={() => setArenaTab('portal')}
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  arenaTab === 'portal'
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                }`}
              >
                <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>My Portal &amp; Profile</span>
              </button>
            </div>
            <div className="hidden items-center gap-2 px-3 font-mono text-[11px] text-muted-foreground sm:flex">
              <span className="font-bold text-primary">#{participant.username}</span>
              <span aria-hidden="true">·</span>
              <span>{participant.category}</span>
              <span aria-hidden="true">·</span>
              <span>{participant.questionLanguage}</span>
            </div>
          </div>
        )}

        {/* Embedded Personal Portal View inside Quiz Page */}
        {!accountLoading && isUnlocked && participant && arenaTab === 'portal' ? (
          <UserPortalSection
            embedded
            authUser={authUser}
            participant={participant}
            accountLoading={accountLoading}
            staffPermissions={staffPermissions}
            onBackToQuiz={() => setArenaTab('quiz')}
            onAuthUserChanged={(signed) => setAuthUser(signed)}
            onParticipantUpdated={(saved, signed) => {
              if (signed) {
                setAuthUser(signed);
              }
              setParticipant(saved);
              if (presetNonce === 0) {
                setLevel(isQuizStaff ? 'All' : saved.category);
              }
            }}
            onNavigate={(route, sectionId) => {
              if (route === 'quiz-arena') {
                setArenaTab('quiz');
                return;
              }
              onNavigate?.(route, sectionId);
            }}
          />
        ) : (
        <>
        {/* Staff-Only Quick Bar when Admin/Manager/Moderator has no participant profile yet */}
        {!accountLoading && isQuizStaff && (!isUnlocked || !participant) && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-3xl border border-primary/35 bg-card p-5 shadow-xs lg:flex-row lg:items-center">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{staffRoleLabel || 'Staff'} View</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>All Categories Unlocked (Primary · Junior · Secondary)</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Browse and review every category&apos;s questions below, toggle the answer key preview, or open the Quiz Manager.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStaffPreviewAnswers((v) => !v)}
                className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-[10px] font-bold transition-colors ${
                  staffPreviewAnswers
                    ? 'border-primary/45 bg-primary/10 text-primary'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {staffPreviewAnswers ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                <span>Answer Key: {staffPreviewAnswers ? 'ON' : 'OFF'}</span>
              </button>
              <div
                className="inline-flex items-center gap-0.5 rounded-xl border border-border bg-background p-0.5"
                role="group"
                aria-label="Staff question language preview"
              >
                {(['auto', 'Bangla', 'English'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStaffLanguagePreview(opt)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                      staffLanguagePreview === opt
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {opt === 'auto' ? 'Auto' : opt}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setModalTab('admin');
                  setModalOpen(true);
                }}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 whitespace-nowrap"
              >
                <Users className="h-3.5 w-3.5" />
                <span>All Participants</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAdminModalTab('questions');
                  setAdminModalOpen(true);
                }}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Manage Quiz</span>
              </button>
              {staffPermissions.isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setAdminModalTab('roles');
                    setAdminModalOpen(true);
                  }}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-rose-500/45 whitespace-nowrap"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-rose-500" />
                  <span>Roles</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Participant Identity Dock, Mastery Matrix & Published Results */}
        {!accountLoading && isUnlocked && participant && (
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Participant Identity & Actions Card */}
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-5 shadow-xs lg:col-span-4">
                <div>
                  <div className="flex items-center gap-3.5">
                    <ParticipantAvatarBox
                      avatarUrl={participant.avatarUrl}
                      name={participant.name}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-display text-base font-bold text-foreground">
                        {participant.name}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted-foreground">
                        <span className="font-semibold text-primary">
                          #{participant.username}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{participant.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{participant.questionLanguage}</span>
                        <span aria-hidden="true">·</span>
                        {staffRoleLabel ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
                            <ShieldCheck className="h-3 w-3" />
                            <span>{staffRoleLabel}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400">
                            <UserCheck className="h-3 w-3" />
                            <span>Participant</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quick Metrics Strip */}
                  <div className="mt-4 grid grid-cols-2 gap-3 border-y border-border py-3">
                    <div>
                      <div className="text-[11px] font-medium text-muted-foreground">
                        Quizzes Joined
                      </div>
                      <div className="mt-0.5 font-mono text-base font-bold text-foreground tabular-nums">
                        {participatedQuizCount}
                        <span className="text-xs font-medium text-muted-foreground">
                          /{quizSetStats.length}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-muted-foreground">
                        {canRevealAnswers ? 'Total Score' : 'Result Status'}
                      </div>
                      <div className="mt-0.5 font-mono text-base font-bold text-primary tabular-nums">
                        {canRevealAnswers ? (
                          <>
                            {totalCorrect}
                            <span className="text-xs font-medium text-muted-foreground">
                              /{scopedQuestions.length}
                            </span>
                          </>
                        ) : (
                          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                            {totalAttempted > 0 ? 'Saved · Pending' : 'Pending'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setArenaTab('portal');
                        onOpenPortal?.();
                      }}
                      className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground whitespace-nowrap"
                    >
                      <LayoutDashboard className="h-3.5 w-3.5" />
                      <span>My Portal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModalTab('profile');
                        setModalOpen(true);
                      }}
                      className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/45 whitespace-nowrap"
                    >
                      My Account
                    </button>
                    {isQuizStaff && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setAdminModalTab('settings');
                            setAdminModalOpen(true);
                          }}
                          className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap"
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5" />
                          <span>Manage Quiz</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setModalTab('admin');
                            setModalOpen(true);
                          }}
                          className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
                        >
                          <Users className="h-3.5 w-3.5" />
                          <span>All Participants</span>
                        </button>
                        {staffPermissions.isAdmin && (
                          <button
                            type="button"
                            onClick={() => {
                              setAdminModalTab('roles');
                              setAdminModalOpen(true);
                            }}
                            className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-rose-500/45 whitespace-nowrap"
                          >
                            <ShieldCheck className="h-3.5 w-3.5 text-rose-500" />
                            <span>Roles</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {isQuizStaff &&
                    (!confirmReset ? (
                      <button
                        type="button"
                        disabled={savingAnswer || totalAttempted === 0}
                        onClick={() => setConfirmReset(true)}
                        className="inline-flex min-h-[34px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-border bg-background/70 px-3 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-rose-500/40 hover:text-rose-500 disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset Staff Test Progress</span>
                      </button>
                    ) : (
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-1.5">
                        <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                          Clear test answers?
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => void handleResetProgress()}
                            className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-90"
                          >
                            Yes
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmReset(false)}
                            className="cursor-pointer rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground"
                          >
                            No
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Quiz Mastery & Set Switcher Card */}
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-5 shadow-xs lg:col-span-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span className="font-semibold uppercase tracking-wider text-primary">
                        Quiz Overview
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {participatedQuizCount} of {quizSetStats.length}{' '}
                        participated
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                        <Languages className="h-3 w-3 text-primary" />
                        <span>{effectiveLanguage}</span>
                      </span>
                      {isQuizStaff && !isResultApprovedForUser && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                            <EyeOff className="h-3 w-3" />
                            <span>Hidden from students</span>
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1 font-display text-base font-bold text-foreground sm:text-lg">
                      {canRevealAnswers
                        ? 'Approved Score & Mastery by Quiz'
                        : 'Participation Summary & Saved Answers'}
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {canRevealAnswers
                        ? 'Select any quiz tile below to inspect your approved score, explanations, and staff feedback.'
                        : 'Answers are saved securely. Scores, right answers, and notes unlock after approval by Admin, Manager, or Moderator.'}
                    </p>

                    {isQuizStaff && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setStaffPreviewAnswers((v) => !v)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                            staffPreviewAnswers
                              ? 'border-primary/45 bg-primary/10 text-primary'
                              : 'border-border bg-background text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {staffPreviewAnswers ? (
                            <Eye className="h-3 w-3" />
                          ) : (
                            <EyeOff className="h-3 w-3" />
                          )}
                          <span>
                            Answer Key Preview: {staffPreviewAnswers ? 'ON' : 'OFF'}
                          </span>
                        </button>

                        <div
                          className="inline-flex items-center gap-0.5 rounded-lg border border-border bg-background p-0.5"
                          role="group"
                          aria-label="Staff question language preview"
                        >
                          {(['auto', 'Bangla', 'English'] as const).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setStaffLanguagePreview(opt)}
                              className={`cursor-pointer rounded-md px-2 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                                staffLanguagePreview === opt
                                  ? 'bg-primary text-primary-foreground'
                                  : 'text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {opt === 'auto' ? 'Auto Lang' : opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <CircularProgressRing
                    percent={canRevealAnswers ? overallMastery : overallSolvedPct}
                    size={76}
                    stroke={6}
                    label={`${canRevealAnswers ? overallMastery : overallSolvedPct}%`}
                    sublabel={canRevealAnswers ? 'score' : 'saved'}
                  />
                </div>

                {/* Per-Quiz Score Tiles */}
                <div
                  className={`grid gap-2 ${
                    quizSetStats.length <= 2
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                  }`}
                >
                  {quizSetStats.map((item) => {
                    const isActiveSet =
                      track === item.track && effectiveLevel === item.category;
                    const progressVal = canRevealAnswers
                      ? item.scorePct
                      : item.solvedPct;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          setTrack(item.track);
                          if (!isParticipantLockedToCategory) {
                            setLevel(item.category);
                          }
                          setSubject('All');
                        }}
                        className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-all duration-150 ${
                          isActiveSet
                            ? 'border-primary/65 bg-primary/8 ring-1 ring-primary/25'
                            : item.participated
                              ? 'border-border bg-background/80 hover:border-primary/40'
                              : 'border-border/80 bg-muted/30 hover:border-primary/35 hover:bg-background/70'
                        }`}
                      >
                        <div>
                          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {item.track === 'weekly' ? 'Weekly' : 'Monthly'}
                          </div>
                          <div className="mt-0.5 text-xs font-bold text-foreground">
                            {item.category}
                          </div>
                        </div>

                        <div className="mt-3">
                          <div className="flex items-baseline justify-between gap-1">
                            <span
                              className={`font-mono text-sm font-bold tabular-nums ${
                                item.participated
                                  ? 'text-primary'
                                  : 'text-muted-foreground'
                              }`}
                            >
                              {canRevealAnswers
                                ? `${item.correct}/${item.total}`
                                : `${item.attempted}/${item.total}`}
                            </span>
                            <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                              {item.participated
                                ? canRevealAnswers
                                  ? `${item.scorePct}%`
                                  : 'Saved'
                                : '—'}
                            </span>
                          </div>
                          <div className="mt-1 text-[10px] text-muted-foreground">
                            {item.participated
                              ? canRevealAnswers
                                ? `${item.attempted}/${item.total} solved`
                                : 'Pending approval'
                              : 'Not started'}
                          </div>
                          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-muted">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                item.participated ? 'bg-primary' : 'bg-transparent'
                              }`}
                              style={{ width: `${progressVal}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Discipline Mastery Tracks */}
                <div className="grid grid-cols-3 gap-3 border-t border-border pt-3.5 sm:gap-5">
                  {disciplineStats.map((item) => {
                    const meta = DISCIPLINE_META[item.discipline];
                    const Icon = meta.icon;
                    const pct = Math.round(
                      (item.solved / Math.max(1, item.total)) * 100,
                    );
                    const isActiveSub = subject === item.discipline;
                    return (
                      <button
                        key={item.discipline}
                        type="button"
                        onClick={() =>
                          setSubject(isActiveSub ? 'All' : item.discipline)
                        }
                        className={`block w-full cursor-pointer rounded-xl px-2 py-1.5 text-left transition-colors ${
                          isActiveSub ? 'bg-muted/70' : 'hover:bg-muted/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs">
                          <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-foreground">
                            <Icon className={`h-3.5 w-3.5 shrink-0 ${meta.color}`} />
                            <span className="truncate">{item.discipline}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-muted-foreground tabular-nums sm:text-[11px]">
                            {canRevealAnswers
                              ? `${item.correct}/${item.total}`
                              : `${item.solved}/${item.total}`}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${meta.bar}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Approved Result & Staff Notes OR Pending Review Callout */}
            {isResultApprovedForUser ? (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div
                  className={`rounded-2xl border border-emerald-500/40 bg-emerald-500/8 p-4 sm:p-5 ${
                    participant.adminRemark ? '' : 'md:col-span-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      <Eye className="h-3.5 w-3.5" />
                      <span>
                        {participant.resultApproved
                          ? 'Result Approved & Revealed'
                          : 'Official Results Published'}
                      </span>
                    </div>
                    {(participant.resultApprovedAt || quizSettings.publishedAt) && (
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {new Date(
                          participant.resultApprovedAt || quizSettings.publishedAt,
                        ).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                    <span className="font-display text-lg font-bold text-foreground sm:text-xl">
                      Score: {totalCorrect}/{scopedQuestions.length} ({overallMastery}%)
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      Accuracy: {totalAttempted > 0 ? `${overallAccuracy}%` : '—'} ·{' '}
                      {participatedQuizCount} quiz
                      {participatedQuizCount === 1 ? '' : 'zes'} joined
                      {participant.resultApprovedByEmail
                        ? ` · Approved by ${participant.resultApprovedByEmail}`
                        : ''}
                    </span>
                  </div>
                  {quizSettings.adminComment && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/25 bg-background/80 px-3.5 py-2.5 text-xs text-foreground">
                      <MessageSquareText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                          Official Notice (মন্তব্য):{' '}
                        </span>
                        <span className="whitespace-pre-wrap leading-relaxed">
                          {quizSettings.adminComment}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {participant.adminRemark && (
                  <div className="rounded-2xl border border-primary/35 bg-primary/8 p-4 sm:p-5">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                      <MessageSquareText className="h-3.5 w-3.5" />
                      <span>Staff Approval Note (মন্তব্য)</span>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm font-medium leading-relaxed text-foreground">
                      {participant.adminRemark}
                    </p>
                  </div>
                )}
              </div>
            ) : totalAttempted > 0 ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/8 px-4 py-3.5 text-xs sm:px-5">
                <div className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <div className="font-semibold text-foreground">
                      Answers Saved ({totalAttempted}/{scopedQuestions.length}) — Waiting
                      for Staff Approval
                    </div>
                    <p className="mt-0.5 text-muted-foreground">
                      All submitted answers are safely saved. Correct answers,
                      explanations, scores, and remarks will appear here once an Admin,
                      Manager, or Moderator approves your result.
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  Pending Review
                </span>
              </div>
            ) : null}
          </div>
        )}

        {/* Sculptural Track Selector: Weekly Sprint vs Monthly Olympiad Mock */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(['weekly', 'monthly'] as QuizTrack[]).map((trk) => {
            const active = track === trk;
            const meta = TRACK_META[trk];
            const subset =
              isUnlocked || isQuizStaff
                ? scopedQuestions.filter((q) => q.track === trk)
                : allQuestions.filter((q) => q.track === trk);
            const solvedCount = subset.filter(
              (q) => answeredIds[q.id] !== undefined,
            ).length;
            const pct = Math.round(
              (solvedCount / Math.max(1, subset.length)) * 100,
            );
            const TrackIcon = trk === 'weekly' ? Calendar : CalendarDays;

            return (
              <button
                key={trk}
                type="button"
                onClick={() => {
                  setTrack(trk);
                  if (!accountLoading && !isUnlocked && !isQuizStaff) {
                    openAuthPrompt('register', trk);
                  }
                }}
                className={`lift group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-5 text-left sm:p-6 ${
                  active
                    ? 'border-primary/65 bg-card ring-1 ring-primary/20'
                    : 'border-border bg-card/80 hover:bg-card'
                }`}
              >
                {/* Decorative track geometry in corner */}
                <svg
                  viewBox="0 0 120 80"
                  className={`pointer-events-none absolute -right-2 -top-2 h-24 w-32 transition-opacity ${
                    active
                      ? 'text-primary/20 opacity-100'
                      : 'text-muted-foreground/15 opacity-60 group-hover:opacity-100'
                  }`}
                  aria-hidden="true"
                >
                  {trk === 'weekly' ? (
                    <path
                      d="M 10 55 Q 35 15, 60 45 T 110 30"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  ) : (
                    <>
                      <circle cx="88" cy="24" r="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="88" cy="24" r="20" fill="none" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1.5" />
                    </>
                  )}
                </svg>

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground shadow-xs'
                          : 'bg-muted text-muted-foreground group-hover:text-foreground'
                      }`}
                    >
                      <TrackIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                        <span className={active ? 'font-bold text-primary' : ''}>
                          {meta.schedule}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {isParticipantLockedToCategory && participant
                            ? `${participant.category} Track`
                            : '3 Categories'}
                        </span>
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-foreground">
                        {meta.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="font-mono text-sm font-bold text-foreground tabular-nums">
                      {`${subset.length} Qs`}
                    </div>
                    {isUnlocked ? (
                      <div className="mt-0.5 font-mono text-[11px] font-semibold text-primary tabular-nums">
                        {solvedCount} done
                      </div>
                    ) : (
                      <div className="mt-0.5 font-mono text-[10px] font-semibold text-primary">
                        Click to join
                      </div>
                    )}
                  </div>
                </div>

                <div className="relative mt-5 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        active ? 'bg-primary' : 'bg-primary/45'
                      }`}
                      style={{ width: `${isUnlocked ? pct : 0}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-primary tabular-nums">
                    {isUnlocked ? `${pct}%` : 'Participate →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Filter & Mode Rail (Shown only after unlocking or for Quiz Staff) */}
        {(isUnlocked || isQuizStaff) && (
          <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-3 sm:p-3.5 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              {/* Category Selector (Locked to participant's registered category for non-staff) */}
              {isParticipantLockedToCategory && participant ? (
                <div className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-primary/35 bg-primary/8 px-3.5 py-1.5 text-xs">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="font-semibold text-foreground">
                    {participant.category}
                  </span>
                  <span className="text-muted-foreground">·</span>
                  <span className="font-mono text-[11px] font-semibold text-primary">
                    {participant.questionLanguage}
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="flex flex-wrap items-center gap-1 rounded-xl bg-muted/70 p-1"
                    role="group"
                    aria-label="Filter by category"
                  >
                    {levels.map((lvl) => {
                      const count =
                        lvl === 'All'
                          ? trackQuestions.length
                          : trackQuestions.filter((q) => q.category === lvl).length;
                      const active = level === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          title={
                            lvl === 'All'
                              ? 'All 3 Categories'
                              : `${lvl} (${CATEGORY_SUBTITLE[lvl]})`
                          }
                          onClick={() => setLevel(lvl)}
                          className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-primary font-semibold text-primary-foreground shadow-xs'
                              : 'font-medium text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          <span>{lvl === 'All' ? 'All Levels' : lvl}</span>
                          <span
                            className={`font-mono text-[10px] tabular-nums ${
                              active
                                ? 'text-primary-foreground/85'
                                : 'text-muted-foreground'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {isQuizStaff && (
                    <span className="hidden items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-primary xl:inline-flex">
                      <ShieldCheck className="h-3 w-3" />
                      <span>{staffRoleLabel || 'Staff'} · All Categories</span>
                    </span>
                  )}
                </div>
              )}

              {/* Subject Selector */}
              <div
                className="flex flex-wrap items-center gap-1 rounded-xl bg-muted/70 p-1"
                role="group"
                aria-label="Filter by subject"
              >
                {subjects.map((sub) => {
                  const active = subject === sub;
                  const SubIcon =
                    sub === 'All' ? null : DISCIPLINE_META[sub].icon;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSubject(sub)}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-card font-semibold text-foreground shadow-xs ring-1 ring-border'
                          : 'font-medium text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {SubIcon && (
                        <SubIcon
                          className={`h-3.5 w-3.5 ${
                            active ? DISCIPLINE_META[sub as Discipline].color : ''
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span>{sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Study Mode vs Timed Sprint Toggle */}
            <div
              className="flex items-center gap-1 self-start rounded-xl bg-muted/70 p-1 lg:self-auto"
              role="group"
              aria-label="Quiz mode"
            >
              <button
                type="button"
                onClick={() => handleSwitchMode('practice')}
                className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'practice'
                    ? 'bg-card font-semibold text-foreground shadow-xs ring-1 ring-border'
                    : 'font-medium text-muted-foreground hover:text-foreground'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>Study Mode</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('timed')}
                className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'timed'
                    ? 'bg-primary font-semibold text-primary-foreground shadow-xs'
                    : 'font-medium text-muted-foreground hover:text-foreground'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{quizSettings.durationMinutes}-Min Sprint</span>
              </button>
            </div>
          </div>
        )}

        {syncError && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
          >
            {syncError}
          </div>
        )}

        {/* Main Content Gate */}
        {accountLoading ? (
          <div className="mt-6 flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-card p-10 text-sm text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span>Checking your BdJSO Quiz Participant account...</span>
          </div>
        ) : !isQuizStaff && (!authUser || !participant || !hasCompleteProfile) ? (
          <CategoryLockedGuestNotice
            questions={allQuestions}
            onParticipate={(cat) => openAuthPrompt('register', track, cat)}
            onLogin={() => openAuthPrompt('login', track)}
            onSelectCategory={(cat) => setLevel(cat)}
          />
        ) : isBlocked ? (
          <div className="mt-6 rounded-3xl border border-rose-500/35 bg-card p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/12 text-rose-500">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-foreground">
              Quiz Account Blocked
            </h3>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Your participant account (#{participant.username}) is currently
              blocked by an administrator. Contact the BdJSO coordination team or
              inspect your account status below.
            </p>
            <button
              type="button"
              onClick={() => {
                setModalTab('profile');
                setModalOpen(true);
              }}
              className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-xl border border-border bg-background px-5 py-2 text-xs font-semibold text-foreground hover:border-primary/40"
            >
              View Account Details
            </button>
          </div>
        ) : (
          /* Two-Zone Olympiad Examination Workbench */
          <div className="mt-6 space-y-5">
            {/* Completion / Time-Expired Summary Banner */}
            {(isTimeExpired || isFilteredSetComplete) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="glow-border flex flex-col justify-between gap-4 rounded-3xl border border-primary/35 bg-primary/8 p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xs">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                      {isTimeExpired ? 'Sprint Finished' : 'Set Completed'}
                    </div>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-foreground">
                      {canRevealAnswers
                        ? isTimeExpired
                          ? `Time is up — ${totalCorrect} correct of ${totalAttempted} solved`
                          : `You finished all ${filteredQuestions.length} questions (${filteredCorrectCount} correct)`
                        : isTimeExpired
                          ? `Time is up — ${totalAttempted} answer${totalAttempted === 1 ? '' : 's'} submitted`
                          : `All ${filteredQuestions.length} answers saved`}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {canRevealAnswers
                        ? 'Review explanations below, switch to another track, or reset to practice again.'
                        : 'All your answers are safely saved. Right answers, explanations, scores, and staff remarks will appear after approval by Admin, Manager, or Moderator.'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setTrack(track === 'weekly' ? 'monthly' : 'weekly')}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/40 whitespace-nowrap"
                  >
                    <span>Try {track === 'weekly' ? 'Monthly Quiz' : 'Weekly Quiz'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              {/* LEFT ZONE (8 cols): Focal Question Examination Plate */}
              <div className="lg:col-span-8">
                {activeQuestion ? (
                  <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
                    {/* Top Progress Hairline */}
                    <div className="h-1.5 w-full bg-muted">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
                        style={{
                          width: `${Math.round(
                            ((currentIndex + 1) /
                              Math.max(1, filteredQuestions.length)) *
                              100,
                          )}%`,
                        }}
                      />
                    </div>

                    {/* Examination Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/25 px-5 py-4 sm:px-8">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${
                            activeDisciplineMeta?.color ?? 'text-primary'
                          }`}
                        >
                          <ActiveDisciplineIcon className="h-4 w-4" aria-hidden="true" />
                          <span>{activeQuestion.discipline}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-foreground">
                          {activeQuestion.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeQuestion.yearTag}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px] font-semibold text-primary">
                          {effectiveLanguage}
                        </span>
                        <span aria-hidden="true" className="hidden sm:inline">
                          ·
                        </span>
                        <span
                          className={`hidden font-mono text-[10px] font-semibold sm:inline-flex sm:items-center sm:gap-1 ${
                            isActiveWritten
                              ? 'rounded-md bg-amber-500/15 px-1.5 py-0.5 text-amber-700 dark:text-amber-300'
                              : 'text-muted-foreground'
                          }`}
                        >
                          {isActiveWritten ? (
                            <>
                              <PenLine className="h-3 w-3" />
                              <span>Written · লিখিত</span>
                            </>
                          ) : (
                            <span>Auto-Submit &amp; Shuffled</span>
                          )}
                        </span>
                      </div>
                      <div className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                        Question{' '}
                        <span className="text-sm font-bold text-foreground">
                          {String(currentIndex + 1).padStart(2, '0')}
                        </span>{' '}
                        / {String(filteredQuestions.length).padStart(2, '0')}
                      </div>
                    </div>

                    {/* Animated Question Body */}
                    <div className="p-5 sm:p-8">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeQuestion.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <h2 className="max-w-3xl whitespace-pre-line font-display text-lg font-bold leading-snug text-foreground text-balance sm:text-[1.42rem] sm:leading-[1.42]">
                            {activeQuestion.prompt}
                          </h2>

                          <QuizQuestionDiagram questionId={activeQuestion.id} />

                          {isActiveWritten ? (
                            <div className="mt-6 space-y-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
                                  <PenLine className="h-3.5 w-3.5" />
                                  <span>
                                    {effectiveLanguage === 'Bangla'
                                      ? 'লিখিত উত্তর (Written Answer)'
                                      : 'Written Answer Response'}
                                  </span>
                                </span>
                                {!isAnswered && (
                                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                                    {writtenDraft.length} / 3000
                                  </span>
                                )}
                              </div>

                              {isAnswered ? (
                                <div className="rounded-2xl border border-primary/35 bg-primary/5 p-4">
                                  <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                                    <span>
                                      {effectiveLanguage === 'Bangla'
                                        ? 'আপনার জমাকৃত উত্তর (Locked)'
                                        : 'Your Submitted Answer (Locked)'}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                      <Lock className="h-3 w-3" />
                                      <span>Saved</span>
                                    </span>
                                  </div>
                                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                                    {submittedWrittenAnswer || '—'}
                                  </p>
                                </div>
                              ) : (
                                <div className="space-y-3">
                                  <textarea
                                    rows={6}
                                    maxLength={3000}
                                    disabled={
                                      !isUnlocked ||
                                      isTimeExpired ||
                                      isWindowLocked ||
                                      savingAnswer
                                    }
                                    value={writtenDraft}
                                    onChange={(e) =>
                                      setWrittenDraft(e.target.value)
                                    }
                                    placeholder={
                                      effectiveLanguage === 'Bangla'
                                        ? 'এখানে তোমার লিখিত উত্তর লিখো (প্রয়োজনে সূত্র ও সমাধানের ধাপসহ)...'
                                        : 'Type your written answer here (include equations and steps if applicable)...'
                                    }
                                    className="w-full rounded-2xl border border-border bg-background/85 px-4 py-3 text-sm leading-relaxed text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                                  />
                                  <div className="flex flex-wrap items-center justify-between gap-3">
                                    <p className="text-[11px] text-muted-foreground">
                                      {effectiveLanguage === 'Bangla'
                                        ? 'একবার Submit করলে উত্তর লক হয়ে যাবে এবং Admin/Manager/Moderator যাচাই করে মার্কস দেবেন।'
                                        : 'Submitting locks your answer for review by Admin, Manager, or Moderator.'}
                                    </p>
                                    <button
                                      type="button"
                                      disabled={
                                        !isUnlocked ||
                                        isTimeExpired ||
                                        isWindowLocked ||
                                        savingAnswer ||
                                        writtenDraft.trim().length === 0
                                      }
                                      onClick={() =>
                                        void handleSubmitWrittenAnswer()
                                      }
                                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                      {savingAnswer ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                      ) : (
                                        <Send className="h-3.5 w-3.5" />
                                      )}
                                      <span>
                                        {savingAnswer
                                          ? 'Saving...'
                                          : 'Submit Written Answer'}
                                      </span>
                                    </button>
                                  </div>
                                </div>
                              )}

                              {isQuizStaff &&
                                staffPreviewAnswers &&
                                !isAnswered &&
                                activeQuestion.modelAnswer && (
                                  <div className="rounded-2xl border border-emerald-500/45 bg-emerald-500/8 p-4 text-xs">
                                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                                      Staff Preview · Model Answer
                                    </div>
                                    <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                                      {activeQuestion.modelAnswer}
                                    </p>
                                  </div>
                                )}
                            </div>
                          ) : (
                          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                            {shuffledActiveOptions.map((entry, displayIdx) => {
                              const idx = entry.canonicalIndex;
                              const opt = entry.text;
                              const letter = String.fromCharCode(65 + displayIdx);
                              const isSelected = selectedOption === idx;
                              const isRightOption =
                                activeQuestion.correctIndex === idx;

                              let cardClasses =
                                'border-border bg-background/75 text-foreground hover:-translate-y-0.5 hover:border-primary/55 hover:bg-accent/45 hover:shadow-xs';
                              let keycapClasses =
                                'border-border bg-card text-muted-foreground group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:text-primary';

                              const showStaffKey =
                                isQuizStaff && staffPreviewAnswers && !isAnswered;

                              if (isAnswered) {
                                if (canRevealAnswers) {
                                  if (isRightOption) {
                                    cardClasses =
                                      'border-primary bg-primary/10 text-foreground font-semibold ring-1 ring-primary/25';
                                    keycapClasses =
                                      'border-primary bg-primary text-primary-foreground';
                                  } else if (isSelected && !isRightOption) {
                                    cardClasses =
                                      'border-rose-500/75 bg-rose-500/10 text-foreground';
                                    keycapClasses =
                                      'border-rose-500 bg-rose-500 text-white';
                                  } else {
                                    cardClasses =
                                      'border-border/50 bg-muted/30 text-muted-foreground opacity-75';
                                    keycapClasses =
                                      'border-border/60 bg-muted text-muted-foreground';
                                  }
                                } else {
                                  if (isSelected) {
                                    cardClasses =
                                      'border-primary/70 bg-primary/8 text-foreground font-semibold ring-1 ring-primary/20';
                                    keycapClasses =
                                      'border-primary bg-primary text-primary-foreground';
                                  } else {
                                    cardClasses =
                                      'border-border/50 bg-muted/25 text-muted-foreground opacity-75';
                                    keycapClasses =
                                      'border-border/60 bg-muted text-muted-foreground';
                                  }
                                }
                              } else if (showStaffKey && isRightOption) {
                                cardClasses =
                                  'border-emerald-500/60 bg-emerald-500/10 text-foreground font-semibold ring-1 ring-emerald-500/20';
                                keycapClasses =
                                  'border-emerald-600 bg-emerald-600 text-white';
                              }

                              const disabledBtn =
                                isAnswered ||
                                isTimeExpired ||
                                isWindowLocked ||
                                !isUnlocked ||
                                savingAnswer;

                              return (
                                <button
                                  key={`${activeQuestion.id}-${idx}`}
                                  type="button"
                                  disabled={disabledBtn}
                                  onClick={() => void handleSelectOption(idx)}
                                  className={`group flex min-h-[64px] items-start justify-between gap-3 rounded-2xl border p-4 text-left text-sm transition-all duration-150 ${
                                    disabledBtn
                                      ? 'cursor-default'
                                      : 'cursor-pointer active:scale-[0.99]'
                                  } ${cardClasses}`}
                                >
                                  <span className="flex items-start gap-3">
                                    <span
                                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors ${keycapClasses}`}
                                    >
                                      {letter}
                                    </span>
                                    <span className="pt-0.5 leading-snug">{opt}</span>
                                  </span>

                                  {((isAnswered && canRevealAnswers) || showStaffKey) &&
                                    isRightOption && (
                                      <Check
                                        className="mt-1 h-4 w-4 shrink-0 text-primary"
                                        aria-label="Correct option"
                                      />
                                    )}
                                  {isAnswered &&
                                    canRevealAnswers &&
                                    isSelected &&
                                    !isRightOption && (
                                      <X
                                        className="mt-1 h-4 w-4 shrink-0 text-rose-500"
                                        aria-label="Incorrect option"
                                      />
                                    )}
                                  {isAnswered && !canRevealAnswers && isSelected && (
                                    <span className="mt-1 shrink-0 font-mono text-[10px] font-semibold uppercase text-primary">
                                      Saved
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                          )}

                          {/* Feedback Panel: Hidden Right Answer vs Revealed Explanation */}
                          {isAnswered && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2 }}
                              className={`mt-6 rounded-2xl border p-5 ${
                                !canRevealAnswers || isActiveWrittenPending
                                  ? 'border-border bg-muted/40'
                                  : isCorrect
                                    ? 'border-primary/35 bg-primary/8'
                                    : 'border-rose-500/35 bg-rose-500/8'
                              }`}
                            >
                              {canRevealAnswers ? (
                                <>
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
                                      {isActiveWrittenPending ? (
                                        <>
                                          <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                                          <span className="text-amber-700 dark:text-amber-300">
                                            Written Answer Pending Staff Review
                                          </span>
                                        </>
                                      ) : isCorrect ? (
                                        <>
                                          <Check className="h-4 w-4 text-primary" />
                                          <span className="text-primary">
                                            {isActiveWritten
                                              ? 'Marked Correct — Reference Answer'
                                              : 'Correct Answer — Explanation'}
                                          </span>
                                        </>
                                      ) : (
                                        <>
                                          <X className="h-4 w-4 text-rose-500" />
                                          <span className="text-rose-600 dark:text-rose-400">
                                            {isActiveWritten
                                              ? 'Marked Wrong — Reference Answer'
                                              : `Incorrect — Correct Option: ${(() => {
                                                  const rightDisplayIdx =
                                                    shuffledActiveOptions.findIndex(
                                                      (entry) =>
                                                        entry.canonicalIndex ===
                                                        activeQuestion.correctIndex,
                                                    );
                                                  return String.fromCharCode(
                                                    65 +
                                                      (rightDisplayIdx >= 0
                                                        ? rightDisplayIdx
                                                        : activeQuestion.correctIndex),
                                                  );
                                                })()}`}
                                          </span>
                                        </>
                                      )}
                                      {isQuizStaff && !quizSettings.resultsPublished && (
                                        <span className="font-mono text-[10px] font-semibold uppercase text-amber-600 dark:text-amber-400">
                                          ({staffRoleLabel || 'Staff'} Preview Only)
                                        </span>
                                      )}
                                    </div>
                                    {currentIndex < filteredQuestions.length - 1 && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setCurrentIndex((i) =>
                                            Math.min(
                                              filteredQuestions.length - 1,
                                              i + 1,
                                            ),
                                          )
                                        }
                                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
                                      >
                                        <span>Continue</span>
                                        <ChevronRight className="h-3.5 w-3.5" />
                                      </button>
                                    )}
                                  </div>
                                  {isActiveWritten && activeQuestion.modelAnswer && (
                                    <div className="mt-3 rounded-xl border border-emerald-500/30 bg-background/80 px-3.5 py-2.5">
                                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                                        Model / Reference Answer
                                      </div>
                                      <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                                        {activeQuestion.modelAnswer}
                                      </p>
                                    </div>
                                  )}
                                  {activeQuestion.explanation && (
                                    <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                                      {activeQuestion.explanation}
                                    </p>
                                  )}
                                  {attemptNotesMap[activeQuestion.id] && (
                                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-primary/25 bg-background/75 px-3.5 py-2 text-xs text-foreground">
                                      <MessageSquareText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                                      <div>
                                        <span className="font-semibold text-primary">
                                          Staff / Moderator Note:{' '}
                                        </span>
                                        <span>{attemptNotesMap[activeQuestion.id]}</span>
                                      </div>
                                    </div>
                                  )}
                                </>
                              ) : (
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                  <div className="flex items-start gap-2.5">
                                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                    <div>
                                      <div className="text-sm font-bold text-foreground">
                                        Answer Saved &amp; Locked
                                      </div>
                                      <p className="mt-0.5 text-xs text-muted-foreground">
                                        Your answer is safely saved. Right answers,
                                        explanations, scores, and notes will be
                                        revealed once an Admin, Manager, or Moderator
                                        approves your result.
                                      </p>
                                    </div>
                                  </div>
                                  {currentIndex < filteredQuestions.length - 1 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setCurrentIndex((i) =>
                                          Math.min(
                                            filteredQuestions.length - 1,
                                            i + 1,
                                          ),
                                        )
                                      }
                                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
                                    >
                                      <span>Continue</span>
                                      <ChevronRight className="h-3.5 w-3.5" />
                                    </button>
                                  )}
                                </div>
                              )}
                            </motion.div>
                          )}
                        </motion.div>
                      </AnimatePresence>

                      {/* Footer Controls */}
                      <div className="mt-7 flex items-center justify-between gap-3 border-t border-border pt-5">
                        <button
                          type="button"
                          disabled={currentIndex === 0}
                          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/45 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          <span>Previous</span>
                        </button>

                        <span className="hidden font-mono text-[11px] text-muted-foreground md:inline">
                          {isActiveWritten
                            ? 'Written response · Submit to lock'
                            : 'Keys: A–D to select · ← → to move'}
                        </span>

                        <button
                          type="button"
                          disabled={currentIndex >= filteredQuestions.length - 1}
                          onClick={() =>
                            setCurrentIndex((i) =>
                              Math.min(filteredQuestions.length - 1, i + 1),
                            )
                          }
                          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                        >
                          <span>Next Question</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-3xl border border-border bg-card p-10 text-center">
                    <p className="text-sm text-muted-foreground">
                      No practice questions match this filter combination.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubject('All');
                        if (!isParticipantLockedToCategory) {
                          setLevel('All');
                        }
                      }}
                      className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground"
                    >
                      Show All Questions
                    </button>
                  </div>
                )}
              </div>

              {/* RIGHT ZONE (4 cols): Sticky Question Map & Sprint Telemetry Deck */}
              {(filteredQuestions.length > 0 || mode === 'timed') && (
                <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
                  {/* Question Map Matrix Card */}
                  {filteredQuestions.length > 0 && (
                    <div className="rounded-3xl border border-border bg-card p-5 shadow-xs">
                      <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5">
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span className="font-display text-sm font-bold text-foreground">
                            Question Map
                          </span>
                        </div>
                        <span className="font-mono text-xs font-bold text-primary tabular-nums">
                          {filteredSolvedCount}/{filteredQuestions.length}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
                        {filteredQuestions.map((item, idx) => {
                          const ans = answeredIds[item.id];
                          const isCur = idx === currentIndex;
                          const answered = ans !== undefined;
                          const itemWritten = item.questionType === 'written';
                          const itemPending =
                            itemWritten &&
                            answered &&
                            attemptReviewStatusMap[item.id] !== 'graded';
                          const gradedCorrect = isQuestionCorrect(item);
                          const right =
                            canRevealAnswers &&
                            answered &&
                            !itemPending &&
                            gradedCorrect;
                          const wrong =
                            canRevealAnswers &&
                            answered &&
                            !itemPending &&
                            !gradedCorrect;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setCurrentIndex(idx)}
                              aria-label={`Jump to question ${idx + 1}${
                                itemWritten ? ' (written)' : ''
                              }${
                                right
                                  ? ' (correct)'
                                  : wrong
                                    ? ' (incorrect)'
                                    : itemPending
                                      ? ' (pending review)'
                                      : answered
                                        ? ' (answered)'
                                        : ''
                              }`}
                              className={`relative inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border font-mono text-xs font-bold tabular-nums transition-all ${
                                isCur
                                  ? 'border-primary bg-primary text-primary-foreground shadow-xs ring-2 ring-primary/25'
                                  : itemPending
                                    ? 'border-amber-500/45 bg-amber-500/12 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300'
                                    : right
                                      ? 'border-primary/45 bg-primary/12 text-primary hover:bg-primary/20'
                                      : wrong
                                        ? 'border-rose-500/45 bg-rose-500/12 text-rose-500 hover:bg-rose-500/20'
                                        : answered
                                          ? 'border-primary/35 bg-primary/10 text-primary hover:bg-primary/18'
                                          : 'border-border bg-background text-muted-foreground hover:border-primary/45 hover:text-foreground'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                              {itemWritten && (
                                <span
                                  aria-hidden="true"
                                  className={`absolute top-1 right-1 h-1.5 w-1.5 rounded-full ${
                                    isCur ? 'bg-primary-foreground' : 'bg-amber-500'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Map Legend */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/80 pt-3.5 text-[11px] text-muted-foreground">
                        {canRevealAnswers ? (
                          <>
                            <span className="inline-flex items-center gap-1">
                              <Check className="h-3 w-3 text-primary" />
                              <span>Correct</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <X className="h-3 w-3 text-rose-500" />
                              <span>Wrong</span>
                            </span>
                          </>
                        ) : (
                          <span className="inline-flex items-center gap-1">
                            <Check className="h-3 w-3 text-primary" />
                            <span>Answered</span>
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2.5 w-2.5 rounded-sm border border-border bg-background" />
                          <span>Pending</span>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Sprint Clock Control Deck */}
                  <div className="rounded-3xl border border-border bg-card p-5 shadow-xs">
                    {mode === 'timed' ? (
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <CircularProgressRing
                            percent={Math.round(
                              (secondsLeft / Math.max(1, timedSecondsTotal)) *
                                100,
                            )}
                            size={60}
                            stroke={5}
                            label={formatCountdown(secondsLeft)}
                            sublabel="left"
                            accentClass={
                              secondsLeft <= 30
                                ? 'text-rose-500'
                                : 'text-primary'
                            }
                          />
                          <div>
                            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                              Sprint Clock
                            </div>
                            <div className="mt-0.5 text-xs font-semibold text-foreground">
                              {secondsLeft === 0
                                ? 'Time Expired'
                                : timerRunning
                                  ? 'Countdown Active'
                                  : 'Timer Paused'}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setTimerRunning((r) => !r)}
                          disabled={secondsLeft === 0}
                          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground hover:border-primary/45 disabled:opacity-45"
                        >
                          {timerRunning ? (
                            <>
                              <Pause className="h-3.5 w-3.5" />
                              <span>Pause</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" />
                              <span>Resume</span>
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Zap className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-foreground">
                              Try {quizSettings.durationMinutes}-Min Sprint
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              Simulate Olympiad time pressure
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSwitchMode('timed')}
                          className="inline-flex min-h-[36px] cursor-pointer items-center rounded-xl border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground whitespace-nowrap"
                        >
                          Start
                        </button>
                      </div>
                    )}
                  </div>
                </aside>
              )}
            </div>
          </div>
        )}
        </>
        )}
      </div>

      {authUser && (participant || isQuizStaff) && (
        <QuizAccountModal
          open={modalOpen}
          initialTab={modalTab}
          user={authUser}
          participant={participant}
          isAdmin={isQuizStaff}
          staffPermissions={staffPermissions}
          allQuestions={allQuestions}
          resultsPublished={quizSettings.resultsPublished}
          adminGlobalComment={quizSettings.adminComment}
          onClose={() => setModalOpen(false)}
          onParticipantUpdated={(updated) => setParticipant(updated)}
          onTargetAttemptsChanged={(
            uid: string,
            attempts: QuizAttemptRecord[],
            nextRecord: QuizParticipantRecord,
          ) => {
            if (uid === authUser.uid) {
              setParticipant(nextRecord);
              const nextAns: Record<string, number> = {};
              const nextCor: Record<string, boolean> = {};
              const nextNotes: Record<string, string> = {};
              const nextWritten: Record<string, string> = {};
              const nextReview: Record<string, QuizReviewStatus> = {};
              for (const att of attempts) {
                nextAns[att.questionId] = att.selectedIndex;
                nextCor[att.questionId] = att.isCorrect;
                if (att.moderatorNote) nextNotes[att.questionId] = att.moderatorNote;
                if (att.writtenAnswer) nextWritten[att.questionId] = att.writtenAnswer;
                if (att.reviewStatus) nextReview[att.questionId] = att.reviewStatus;
              }
              setAnsweredIds(nextAns);
              setAttemptCorrectMap(nextCor);
              setAttemptNotesMap(nextNotes);
              setAttemptWrittenMap(nextWritten);
              setAttemptReviewStatusMap(nextReview);
            }
          }}
        />
      )}

      {authUser && isQuizStaff && (
        <QuizAdminModal
          open={adminModalOpen}
          initialTab={adminModalTab}
          adminUser={authUser}
          permissions={staffPermissions}
          settings={quizSettings}
          customQuestions={customQuestions}
          builtInQuestions={QUIZ_QUESTIONS}
          builtInQuestionCount={QUIZ_QUESTIONS.length}
          onClose={() => setAdminModalOpen(false)}
          onOpenUsersTab={() => {
            setModalTab('admin');
            setModalOpen(true);
          }}
          onSettingsSaved={(saved) => setQuizSettings(saved)}
        />
      )}
      {authPromptOpen && !isQuizStaff && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quiz Registration and Login"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setAuthPromptOpen(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <QuizAccountSetupCard
              inModal
              initialMode={authPromptMode}
              contextBanner={
                authPromptTrack
                  ? `Sign in or register to participate in the ${TRACK_META[authPromptTrack].title}. After registering, your personal profile will open automatically with all your saved details.`
                  : 'Sign in or register to participate in BdJSO quizzes. After registering, your personal profile will open automatically with all your saved details.'
              }
              user={authUser}
              existingRecord={participant}
              defaultCategory={authPromptCategory ?? fallbackDefaultCategory}
              onClose={() => setAuthPromptOpen(false)}
              onSignedIn={(signedUser) => {
                setAuthUser(signedUser);
              }}
              onSaved={(savedProfile, signedUser) => {
                const wasComplete = hasCompleteQuizParticipantProfile(participant);
                const targetUid = signedUser?.uid ?? authUser?.uid ?? savedProfile.uid;
                if (signedUser) {
                  setAuthUser(signedUser);
                }
                sessionBumpedUids.current.add(savedProfile.uid);
                setAccountLoading(false);
                setParticipant(savedProfile);
                if (presetNonce === 0) {
                  setLevel(isQuizStaff ? 'All' : savedProfile.category);
                }
                if (targetUid && !participantUnsubRef.current) {
                  participantUnsubRef.current = subscribeMyQuizParticipant(
                    targetUid,
                    (nextProfile) => {
                      if (nextProfile) {
                        setParticipant(nextProfile);
                      }
                    },
                  );
                }
                justRegisteredRef.current = !wasComplete;
                setAuthPromptOpen(false);
                if (!wasComplete) {
                  setArenaTab('portal');
                  onOpenPortal?.();
                }
                window.setTimeout(() => {
                  justRegisteredRef.current = false;
                }, 400);
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
