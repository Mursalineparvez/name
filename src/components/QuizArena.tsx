import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { AnimatePresence, motion } from 'motion/react';
import {
  Atom,
  Award,
  BookOpen,
  Calendar,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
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
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Timer,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import quizHeroImg from '../assets/images/quiz_arena_hero_1797846551221.jpg';
import {
  getLocalizedQuizQuestion,
  getShuffledQuestionOptions,
  QUIZ_QUESTIONS,
  type Discipline,
  type OlympiadCategory,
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
}: {
  percent: number;
  size?: number;
  stroke?: number;
  label: string;
  sublabel: string;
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
          className="text-muted"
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
          className="text-primary transition-all duration-300"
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

function QuizQuestionDiagram({ questionId }: { questionId: string }) {
  switch (questionId) {
    case 'bdjso25-chem-p4':
      return (
        <figure className="mt-4 max-w-md rounded-2xl border border-border bg-background/90 p-4">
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
        </figure>
      );

    case 'bdjso25-chem-j1':
      return (
        <figure className="mt-4 max-w-md rounded-2xl border border-border bg-background/90 p-4">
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
        </figure>
      );

    case 'bdjso25-chem-s2':
      return (
        <figure className="mt-4 max-w-md rounded-2xl border border-border bg-background/90 p-4">
          <svg viewBox="0 0 360 205" className="w-full h-auto" role="img" aria-label="P-V diagram showing isobaric expansion from A to B at 10 Pa and expansion to C">
            <text x="160" y="18" className="fill-foreground text-[12px] font-bold">P-V Diagram</text>
            <line x1="60" y1="28" x2="60" y2="165" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.4" />
            <line x1="60" y1="165" x2="330" y2="165" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.4" />
            {/* Grid */}
            <line x1="60" y1="52" x2="325" y2="52" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="60" y1="118" x2="325" y2="118" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="95" y1="28" x2="95" y2="165" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="205" y1="28" x2="205" y2="165" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            <line x1="285" y1="28" x2="285" y2="165" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
            {/* Curve A -> B -> C */}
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
        </figure>
      );

    case 'bdjso25-bio-j4':
      return (
        <figure className="mt-4 max-w-md rounded-2xl border border-border bg-background/90 p-4">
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
        </figure>
      );

    case 'bdjso25-bio-s4':
      return (
        <figure className="mt-4 max-w-lg rounded-2xl border border-border bg-background/90 p-4">
          <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Comparison diagram of a Eukaryotic cell with nucleus and mitochondria alongside a Prokaryotic cell with nucleoid, ribosomes, and flagellum">
            {/* Eukaryotic cell */}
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

            {/* Prokaryotic cell */}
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
        </figure>
      );

    case 'bdjso25-phy-p3':
      return (
        <figure className="mt-4 max-w-md rounded-2xl border border-border bg-background/90 p-4">
          <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Simple electrical circuit with battery, open switch, and light bulb">
            {/* Wires */}
            <polyline points="80,72 80,45 142,45" fill="none" stroke="currentColor" strokeWidth="2" />
            <polyline points="198,45 270,45 270,58" fill="none" stroke="currentColor" strokeWidth="2" />
            <polyline points="270,96 270,145 80,145 80,126" fill="none" stroke="currentColor" strokeWidth="2" />
            {/* Battery */}
            <rect x="64" y="72" width="32" height="54" rx="4" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
            <rect x="74" y="66" width="12" height="6" rx="1" fill="#475569" />
            <text x="102" y="84" className="fill-foreground text-[12px] font-bold">+</text>
            <text x="102" y="122" className="fill-foreground text-[12px] font-bold">−</text>
            <text x="104" y="104" className="fill-muted-foreground text-[11px] font-medium">Battery</text>
            {/* Open Switch */}
            <circle cx="145" cy="45" r="3.5" fill="#d97706" />
            <circle cx="195" cy="45" r="3.5" fill="#d97706" />
            <line x1="145" y1="45" x2="190" y2="26" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
            <text x="148" y="20" className="fill-muted-foreground text-[11px] font-semibold">Switch (Off)</text>
            {/* Bulb */}
            <circle cx="270" cy="64" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <path d="M 264 68 Q 270 54 276 68" fill="none" stroke="#92400e" strokeWidth="1.6" />
            <rect x="262" y="81" width="16" height="14" rx="2" fill="#94a3b8" stroke="#475569" strokeWidth="1.4" />
          </svg>
        </figure>
      );

    case 'bdjso25-phy-j4':
      return (
        <figure className="mt-4 max-w-md rounded-2xl border border-border bg-background/90 p-4">
          <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Pulley diagram with blocks P and Q on a horizontal table connected to hanging block R">
            {/* Table */}
            <polyline points="20,76 260,76 260,118" fill="none" stroke="currentColor" strokeWidth="2" />
            {/* Hatching */}
            <line x1="30" y1="76" x2="22" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="55" y1="76" x2="47" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="80" y1="76" x2="72" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="150" y1="76" x2="142" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="220" y1="76" x2="212" y2="86" stroke="currentColor" strokeOpacity="0.4" />
            {/* Blocks P and Q */}
            <rect x="44" y="46" width="44" height="30" fill="#e2e8f0" stroke="currentColor" strokeWidth="1.6" />
            <text x="61" y="66" className="fill-slate-900 text-[12px] font-bold">P</text>
            <rect x="148" y="46" width="44" height="30" fill="#e2e8f0" stroke="currentColor" strokeWidth="1.6" />
            <text x="165" y="66" className="fill-slate-900 text-[12px] font-bold">Q</text>
            {/* Strings & pulley */}
            <line x1="88" y1="61" x2="148" y2="61" stroke="currentColor" strokeWidth="1.6" />
            <text x="113" y="54" className="fill-muted-foreground text-[11px] font-semibold">A</text>
            <line x1="192" y1="61" x2="275" y2="61" stroke="currentColor" strokeWidth="1.6" />
            <text x="225" y="54" className="fill-muted-foreground text-[11px] font-semibold">B</text>
            <circle cx="275" cy="74" r="14" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <line x1="289" y1="74" x2="289" y2="122" stroke="currentColor" strokeWidth="1.6" />
            {/* Hanging block R */}
            <rect x="268" y="122" width="42" height="32" fill="#e2e8f0" stroke="currentColor" strokeWidth="1.6" />
            <text x="284" y="142" className="fill-slate-900 text-[12px] font-bold">R</text>
          </svg>
        </figure>
      );

    case 'bdjso25-phy-s3':
      return (
        <figure className="mt-4 max-w-md rounded-2xl border border-border bg-background/90 p-4">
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
        </figure>
      );

    case 'bdjso25-phy-s4':
      return (
        <figure className="mt-4 max-w-md rounded-2xl border border-border bg-background/90 p-4">
          <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label="Rolling disc of radius R on horizontal surface with point A at the top">
            <line x1="70" y1="142" x2="290" y2="142" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="180" cy="88" r="54" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="180" cy="88" r="3.5" fill="currentColor" />
            <line x1="180" y1="88" x2="128" y2="103" stroke="currentColor" strokeWidth="1.2" />
            <text x="148" y="115" className="fill-foreground text-[12px] italic font-bold">R</text>
            <circle cx="180" cy="34" r="4" fill="#dc2626" />
            <text x="176" y="24" className="fill-foreground text-[13px] italic font-bold">A</text>
            <circle cx="180" cy="142" r="3.5" fill="currentColor" />
            {/* Rotation arrow */}
            <path d="M 148 28 Q 118 42 110 74" fill="none" stroke="#0284c7" strokeWidth="1.6" />
            <polyline points="106,68 110,75 116,69" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          </svg>
        </figure>
      );

    default:
      return null;
  }
}

function CategoryLockedGuestNotice() {
  return (
    <div className="mt-6 rounded-3xl border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
              Category-Locked Quiz Rules
            </div>
            <h3 className="mt-1 font-display text-base font-bold text-foreground sm:text-lg">
              Register Above to Unlock Your Category Questions
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <li>
                • You will only see and answer questions from your registered category
                (<strong className="text-foreground">Primary</strong>,{' '}
                <strong className="text-foreground">Junior</strong>, or{' '}
                <strong className="text-foreground">Secondary</strong>) in your
                selected language.
              </li>
              <li>
                • Selecting an answer option{' '}
                <strong className="text-foreground">auto-submits immediately</strong>{' '}
                and locks that question permanently — answers cannot be changed or
                retaken.
              </li>
              <li>
                • Answer options are uniquely shuffled for every participant, and
                results are revealed once approved by Quiz Staff.
              </li>
            </ul>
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
  onOpenPortal,
}: {
  presetTrack?: QuizTrack;
  presetCategory?: LevelFilter;
  presetNonce?: number;
  onOpenPortal?: () => void;
}) {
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
  const [staffLanguagePreview, setStaffLanguagePreview] = useState<
    'auto' | QuestionLanguage
  >('auto');
  const [staffPreviewAnswers, setStaffPreviewAnswers] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<AccountModalTab>('profile');
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminModalTab, setAdminModalTab] = useState<QuizAdminTab>('settings');

  const sessionBumpedUids = useRef<Set<string>>(new Set());
  const appliedInitialCategoryRef = useRef(false);
  const authRequestIdRef = useRef(0);
  const participantUnsubRef = useRef<(() => void) | null>(null);
  const lastAttemptSyncUpdatedAtRef = useRef(0);
  const submittingQuestionIdRef = useRef<string | null>(null);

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
        setParticipant(null);
        setStaffPermissions(getPermissionsForRole(null));
        setAnsweredIds({});
        setAttemptCorrectMap({});
        setAttemptNotesMap({});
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
            setLevel(currentProfile.category);
            appliedInitialCategoryRef.current = true;
          }

          const attempts = await fetchMyQuizAttempts(user.uid);
          if (!isCurrent()) return;
          const map: Record<string, number> = {};
          const correctMap: Record<string, boolean> = {};
          const notesMap: Record<string, string> = {};
          for (const att of attempts) {
            map[att.questionId] = att.selectedIndex;
            correctMap[att.questionId] = att.isCorrect;
            if (att.moderatorNote) notesMap[att.questionId] = att.moderatorNote;
          }
          setAnsweredIds(map);
          setAttemptCorrectMap(correctMap);
          setAttemptNotesMap(notesMap);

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
                    for (const att of latestAttempts) {
                      nextAns[att.questionId] = att.selectedIndex;
                      nextCor[att.questionId] = att.isCorrect;
                      if (att.moderatorNote) {
                        nextNotes[att.questionId] = att.moderatorNote;
                      }
                    }
                    setAnsweredIds(nextAns);
                    setAttemptCorrectMap(nextCor);
                    setAttemptNotesMap(nextNotes);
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
    }
  }, [presetNonce, presetTrack, presetCategory]);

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
    !authUser || !participant
      ? 'Bangla'
      : isQuizStaff && staffLanguagePreview !== 'auto'
        ? staffLanguagePreview
        : participant.questionLanguage;

  useEffect(() => {
    if (isUnlocked) {
      void prefetchParticipationTelemetry();
    }
  }, [isUnlocked]);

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
  const isAnswered = selectedOption !== undefined;
  const isCorrect =
    isAnswered && activeQuestion !== null && isQuestionCorrect(activeQuestion);
  const isTimeExpired = mode === 'timed' && secondsLeft === 0;
  const isFilteredSetComplete =
    isUnlocked &&
    filteredQuestions.length > 0 &&
    filteredSolvedCount === filteredQuestions.length;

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

      if (isAnswered || isTimeExpired || isWindowLocked || savingAnswer) return;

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
      className="relative border-b border-border bg-background py-8 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* TOP OF QUIZ PAGE: Participant Profile, Overview, Published Result & Admin Remarks */}
        {!accountLoading && isUnlocked && participant && (
          <div className="mb-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Participant Profile Summary Card */}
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

                  {/* Participation Quick Metrics */}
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
                    {onOpenPortal && (
                      <button
                        type="button"
                        onClick={onOpenPortal}
                        className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground whitespace-nowrap"
                      >
                        <LayoutDashboard className="h-3.5 w-3.5" />
                        <span>My Portal</span>
                      </button>
                    )}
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
                          <span>Users</span>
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

              {/* Quiz Overview & Per-Quiz Breakdown Card */}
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
                        ? 'Click any quiz below to review your approved score, explanations, and staff feedback.'
                        : 'Answers are saved securely. Scores, right answers, and notes will be revealed after approval by Admin, Manager, or Moderator.'}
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
                    size={74}
                    stroke={6}
                    label={`${canRevealAnswers ? overallMastery : overallSolvedPct}%`}
                    sublabel={canRevealAnswers ? 'score' : 'saved'}
                  />
                </div>

                {/* Per-Quiz Score Grid */}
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
                            ? 'border-primary/60 bg-primary/8 ring-1 ring-primary/20'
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

                {/* Compact Subject Breakdown Bars */}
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
                        className="block w-full cursor-pointer text-left transition-opacity hover:opacity-85"
                      >
                        <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs">
                          <span className="inline-flex min-w-0 items-center gap-1 font-medium text-foreground">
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

            {/* Approved Result & Staff Notes Banner OR Pending Review Banner */}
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
                <span className="shrink-0 rounded-full border border-amber-500/40 bg-background/80 px-3 py-1 font-mono text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                  Pending Review
                </span>
              </div>
            ) : null}
          </div>
        )}

        {/* Quiz Schedule Window Banner (when admin sets Start/End dates) */}
        {(quizSettings.startsAt || quizSettings.endsAt) && (
          <div
            className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:px-5 ${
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

        {/* Editorial Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
          {/* Background photography on right with smooth contrast mask */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {!heroImgFailed && (
              <img
                src={quizHeroImg}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover object-right opacity-25 sm:opacity-35 dark:opacity-20 sm:dark:opacity-28"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-card via-card/95 to-card/50 sm:via-card/90 sm:to-card/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-card/30" />
          </div>

          <div className="relative z-10 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <SectionEyebrow number="ARENA" label="Interactive Practice" />
                <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
                  BdJSO Science{' '}
                  <span className="text-gradient">Quiz Arena</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Sharpen conceptual thinking across Physics, Chemistry, and
                  Biology with Weekly drills, Monthly mocks, and scheduled
                  Olympiad rounds.
                </p>
              </div>

              {mode === 'timed' && isUnlocked && (
                <div className="flex items-center gap-3 rounded-2xl border border-primary/35 bg-background/90 px-4 py-3 backdrop-blur-xs">
                  <Timer
                    className={`h-5 w-5 shrink-0 ${
                      secondsLeft <= 30 ? 'text-rose-500' : 'text-primary'
                    }`}
                  />
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      {quizSettings.durationMinutes}-Min Sprint
                    </div>
                    <div
                      className={`font-mono text-xl font-bold leading-none tabular-nums ${
                        secondsLeft <= 30 ? 'text-rose-500' : 'text-foreground'
                      }`}
                    >
                      {formatCountdown(secondsLeft)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Clean Unboxed KPI Row */}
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
            </div>
          </div>
        </div>

        {/* Track Selector: Weekly Quiz & Monthly Quiz */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {(['weekly', 'monthly'] as QuizTrack[]).map((trk) => {
            const active = track === trk;
            const meta = TRACK_META[trk];
            const subset = scopedQuestions.filter((q) => q.track === trk);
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
                onClick={() => setTrack(trk)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 sm:p-5 ${
                  active
                    ? 'border-primary/60 bg-card shadow-sm ring-1 ring-primary/20'
                    : 'border-border bg-card/70 hover:border-primary/35 hover:bg-card'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground group-hover:text-foreground'
                      }`}
                    >
                      <TrackIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-muted-foreground">
                        <span className={active ? 'font-semibold text-primary' : ''}>
                          {meta.schedule}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {isParticipantLockedToCategory && participant
                            ? `${participant.category} Track`
                            : '3 Categories'}
                        </span>
                      </div>
                      <div className="mt-0.5 font-display text-base font-bold text-foreground sm:text-lg">
                        {meta.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="font-mono text-sm font-bold text-foreground tabular-nums">
                      {isUnlocked || isQuizStaff
                        ? `${subset.length} Qs`
                        : 'Category-Locked'}
                    </div>
                    {isUnlocked && (
                      <div className="mt-0.5 font-mono text-[11px] text-primary tabular-nums">
                        {solvedCount} done
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      active ? 'bg-primary' : 'bg-primary/45'
                    }`}
                    style={{ width: `${isUnlocked ? pct : 0}%` }}
                  />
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
                      title={lvl === 'All' ? 'All 3 Categories' : `${lvl} (${CATEGORY_SUBTITLE[lvl]})`}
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
                          active ? 'text-primary-foreground/85' : 'text-muted-foreground'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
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

          {/* Study Mode vs 5-Min Sprint Toggle */}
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
        ) : !authUser || !participant || !hasCompleteProfile ? (
          <>
            <QuizAccountSetupCard
              user={authUser}
              existingRecord={participant}
              defaultCategory={fallbackDefaultCategory}
              onSignedIn={(signedUser) => {
                setAuthUser(signedUser);
              }}
              onSaved={(savedProfile, signedUser) => {
                const targetUid = signedUser?.uid ?? authUser?.uid ?? savedProfile.uid;
                if (signedUser) {
                  setAuthUser(signedUser);
                }
                sessionBumpedUids.current.add(savedProfile.uid);
                setAccountLoading(false);
                setParticipant(savedProfile);
                if (presetNonce === 0) {
                  setLevel(savedProfile.category);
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
              }}
            />
            <CategoryLockedGuestNotice />
          </>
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
          /* Full-Width Interactive Question Stage (Overview & Profile moved above) */
          <div className="mt-6 space-y-5">
            {/* Completion / Time-Expired Summary Banner */}
            {(isTimeExpired || isFilteredSetComplete) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-primary/35 bg-primary/8 p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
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
                    className="inline-flex min-h-[38px] cursor-pointer items-center rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/40 whitespace-nowrap"
                  >
                    Try {track === 'weekly' ? 'Monthly Quiz' : 'Weekly Quiz'}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Top Question Map & Sprint Clock Bar (Positioned Right Above Questions) */}
            {(filteredQuestions.length > 0 || mode === 'timed') && (
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
                {filteredQuestions.length > 0 && (
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-foreground">
                        Question Map
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                        {filteredSolvedCount}/{filteredQuestions.length}{' '}
                        {canRevealAnswers ? 'solved' : 'answered'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {filteredQuestions.map((item, idx) => {
                        const ans = answeredIds[item.id];
                        const isCur = idx === currentIndex;
                        const answered = ans !== undefined;
                        const gradedCorrect = isQuestionCorrect(item);
                        const right =
                          canRevealAnswers && answered && gradedCorrect;
                        const wrong =
                          canRevealAnswers && answered && !gradedCorrect;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCurrentIndex(idx)}
                            aria-label={`Jump to question ${idx + 1}${
                              right
                                ? ' (correct)'
                                : wrong
                                  ? ' (incorrect)'
                                  : answered
                                    ? ' (answered)'
                                    : ''
                            }`}
                            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors ${
                              isCur
                                ? 'border-primary bg-primary text-primary-foreground'
                                : right
                                  ? 'border-primary/40 bg-primary/12 text-primary'
                                  : wrong
                                    ? 'border-rose-500/40 bg-rose-500/12 text-rose-500'
                                    : answered
                                      ? 'border-primary/35 bg-primary/10 text-primary'
                                      : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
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

                {mode === 'timed' && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/35 bg-primary/6 px-3.5 py-2 sm:justify-end">
                    <div className="flex items-center gap-2">
                      <Clock
                        className={`h-4 w-4 ${
                          secondsLeft <= 30 ? 'text-rose-500' : 'text-primary'
                        }`}
                      />
                      <span
                        className={`font-mono text-base font-bold tabular-nums ${
                          secondsLeft <= 30 ? 'text-rose-500' : 'text-foreground'
                        }`}
                      >
                        {formatCountdown(secondsLeft)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTimerRunning((r) => !r)}
                      disabled={secondsLeft === 0}
                      className="inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground hover:border-primary/40 disabled:opacity-45"
                    >
                      {timerRunning ? (
                        <>
                          <Pause className="h-3 w-3" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" />
                          <span>Resume</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeQuestion ? (
              <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
                {/* Top Progress Hairline */}
                <div className="h-1 w-full bg-muted">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        ((currentIndex + 1) /
                          Math.max(1, filteredQuestions.length)) *
                          100,
                      )}%`,
                    }}
                  />
                </div>

                {/* Question Header Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-8">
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
                    <span>{activeQuestion.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeQuestion.yearTag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] font-semibold text-primary">
                      {effectiveLanguage}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                      Auto-Submit &amp; Locked on Select · Options Shuffled
                    </span>
                  </div>
                  <div className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                    Question{' '}
                    <span className="text-foreground">{currentIndex + 1}</span>{' '}
                    of {filteredQuestions.length}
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
                        <h2 className="max-w-3xl whitespace-pre-line font-display text-lg font-bold leading-snug text-foreground text-balance sm:text-[1.4rem] sm:leading-[1.4]">
                          {activeQuestion.prompt}
                        </h2>

                        <QuizQuestionDiagram questionId={activeQuestion.id} />

                        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                          {shuffledActiveOptions.map((entry, displayIdx) => {
                            const idx = entry.canonicalIndex;
                            const opt = entry.text;
                            const letter = String.fromCharCode(65 + displayIdx);
                            const isSelected = selectedOption === idx;
                            const isRightOption =
                              activeQuestion.correctIndex === idx;

                            let cardClasses =
                              'border-border bg-background/70 text-foreground hover:border-primary/50 hover:bg-accent/40';
                            let keycapClasses =
                              'border-border bg-card text-muted-foreground group-hover:border-primary/40 group-hover:text-primary';

                            if (isAnswered) {
                              if (canRevealAnswers) {
                                if (isRightOption) {
                                  cardClasses =
                                    'border-primary bg-primary/10 text-foreground font-semibold';
                                  keycapClasses =
                                    'border-primary bg-primary text-primary-foreground';
                                } else if (isSelected && !isRightOption) {
                                  cardClasses =
                                    'border-rose-500/75 bg-rose-500/10 text-foreground';
                                  keycapClasses =
                                    'border-rose-500 bg-rose-500 text-white';
                                } else {
                                  cardClasses =
                                    'border-border/50 bg-muted/35 text-muted-foreground';
                                  keycapClasses =
                                    'border-border/60 bg-muted text-muted-foreground';
                                }
                              } else {
                                // Results hidden until admin publishes: neutral submitted state
                                if (isSelected) {
                                  cardClasses =
                                    'border-primary/65 bg-primary/8 text-foreground font-semibold';
                                  keycapClasses =
                                    'border-primary bg-primary text-primary-foreground';
                                } else {
                                  cardClasses =
                                    'border-border/50 bg-muted/30 text-muted-foreground';
                                  keycapClasses =
                                    'border-border/60 bg-muted text-muted-foreground';
                                }
                              }
                            }

                            const disabledBtn =
                              isAnswered ||
                              isTimeExpired ||
                              isWindowLocked ||
                              savingAnswer;

                            return (
                              <button
                                key={`${activeQuestion.id}-${idx}`}
                                type="button"
                                disabled={disabledBtn}
                                onClick={() => void handleSelectOption(idx)}
                                className={`group flex min-h-[60px] items-start justify-between gap-3 rounded-2xl border p-4 text-left text-sm transition-all duration-150 ${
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

                                {isAnswered && canRevealAnswers && isRightOption && (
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
                                    Submitted · Locked
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Feedback Panel: Hidden Right Answer vs Revealed Explanation */}
                        {isAnswered && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className={`mt-6 rounded-2xl border p-5 ${
                              !canRevealAnswers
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
                                    {isCorrect ? (
                                      <>
                                        <Check className="h-4 w-4 text-primary" />
                                        <span className="text-primary">
                                          Correct Answer — Explanation
                                        </span>
                                      </>
                                    ) : (
                                      <>
                                        <X className="h-4 w-4 text-rose-500" />
                                        <span className="text-rose-600 dark:text-rose-400">
                                          Incorrect — Correct Option:{' '}
                                          {(() => {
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
                                          })()}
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
                                      Answer Saved
                                    </div>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                      Your answer is safely saved. Right answers,
                                      explanations, scores, and notes will be revealed once
                                      an Admin, Manager, or Moderator approves your result.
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
                        Keys: A–D to answer · ← → to navigate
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
        )}
      </div>

      {authUser && participant && (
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
              for (const att of attempts) {
                nextAns[att.questionId] = att.selectedIndex;
                nextCor[att.questionId] = att.isCorrect;
                if (att.moderatorNote) nextNotes[att.questionId] = att.moderatorNote;
              }
              setAnsweredIds(nextAns);
              setAttemptCorrectMap(nextCor);
              setAttemptNotesMap(nextNotes);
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
          builtInQuestionCount={QUIZ_QUESTIONS.length}
          onClose={() => setAdminModalOpen(false)}
          onOpenUsersTab={() => {
            setModalTab('admin');
            setModalOpen(true);
          }}
          onSettingsSaved={(saved) => setQuizSettings(saved)}
        />
      )}
    </section>
  );
}
