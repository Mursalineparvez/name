import { useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import {
  ROAD_TO_BDJSO_STEPS,
  type PageRoute,
  type RoadToBdjsoStep,
} from '../data/bdjsoData';
import { motion } from 'motion/react';

const PHASE_LABEL_BN: Record<RoadToBdjsoStep['phase'], string> = {
  Access: 'নিবন্ধন',
  Screening: 'বাছাই পর্ব',
  National: 'জাতীয় পর্ব',
  Training: 'ক্যাম্প ও মূল্যায়ন',
  Global: 'বিশ্বমঞ্চ',
};

const FUNNEL_MILESTONES = [
  { label: 'Online & Activation School Reg.', value: '11,000+', widthPct: 100, stepIndex: 0 },
  { label: 'Online Screening (All Registrants)', value: 'Nationwide', widthPct: 86, stepIndex: 1 },
  { label: 'Regional · Combined Online · School', value: '3 Tracks', widthPct: 68, stepIndex: 2 },
  { label: 'National Round Qualifiers', value: '~400', widthPct: 50, stepIndex: 3 },
  { label: 'National & Selection Campers', value: '~40–50', widthPct: 30, stepIndex: 4 },
  { label: 'Team Bangladesh for IJSO', value: '6', widthPct: 14, stepIndex: 7 },
];

export function RoadToOlympiadSection({
  onNavigate,
}: {
  onNavigate?: (route: PageRoute) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = ROAD_TO_BDJSO_STEPS[selectedIdx] ?? ROAD_TO_BDJSO_STEPS[0];
  const progressPct = (selectedIdx / (ROAD_TO_BDJSO_STEPS.length - 1)) * 100;

  const isExternalTarget = /^https?:\/\//i.test(current.actionTarget);

  function handleRailKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedIdx((prev) => (prev + 1) % ROAD_TO_BDJSO_STEPS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedIdx(
        (prev) =>
          (prev - 1 + ROAD_TO_BDJSO_STEPS.length) % ROAD_TO_BDJSO_STEPS.length,
      );
    }
  }

  return (
    <div id="road-to-olympiad" className="mt-14 border-t border-border/80 pt-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Road to Olympiad · Official bdjso.org Pathway
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            From Your Classroom to the{' '}
            <span className="text-gradient">IJSO World Stage</span>
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            অনলাইন ও অ্যাক্টিভেশন স্কুলে অফলাইন নিবন্ধন থেকে শুরু করে সবার জন্য অনলাইন বাছাই,
            আঞ্চলিক/সমন্বিত অনলাইন/স্কুল অলিম্পিয়াড, জাতীয় পর্ব (নির্ধারিত ভেন্যু), ক্যাম্প ও
            আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াড (IJSO) — সম্পূর্ণ ৯-ধাপের নির্বাচনী রোডম্যাপ।
          </p>
        </div>

        <a
          href="https://bdjso.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start rounded-full border border-border bg-card px-4 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary lg:self-auto"
        >
          <span>bdjso.org Official Guide</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Interactive 8-Step Horizontal Stepper Rail */}
      <div className="mt-8 overflow-x-auto pb-2">
        <div
          role="tablist"
          aria-label="Road to Olympiad stages"
          onKeyDown={handleRailKeyDown}
          className="relative min-w-[860px] pt-1"
        >
          {/* Base & Active Connecting Hairline Track */}
          <div
            aria-hidden="true"
            className="absolute left-6 right-6 top-[23px] h-0.5 bg-border"
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-6 right-6 top-[23px] h-0.5 origin-left bg-gradient-to-r from-primary to-secondary"
            initial={false}
            animate={{ scaleX: progressPct / 100 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="relative grid grid-cols-9 gap-1.5">
            {ROAD_TO_BDJSO_STEPS.map((st, idx) => {
              const active = idx === selectedIdx;
              const completed = idx < selectedIdx;
              return (
                <button
                  key={st.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIdx(idx)}
                  className="group flex cursor-pointer flex-col items-center rounded-xl px-1.5 py-1 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-bold tabular-nums transition-all ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_0_4px_hsl(var(--primary)/0.18)]'
                        : completed
                          ? 'border-primary/60 bg-primary/15 text-primary'
                          : 'border-border bg-card text-muted-foreground group-hover:border-primary/40 group-hover:text-foreground'
                    }`}
                  >
                    {st.step}
                  </span>
                  <span
                    className={`mt-2 line-clamp-2 text-[10.5px] font-semibold leading-tight transition-colors ${
                      active
                        ? 'text-foreground'
                        : 'text-muted-foreground group-hover:text-foreground'
                    }`}
                  >
                    {st.title
                      .replace(' (Online & Activation Schools Offline)', '')
                      .replace(' (For All Registrants)', '')
                      .replace('Combined Online & Remote School Olympiads', 'Online & School')
                      .replace('International Junior Science Olympiad (IJSO)', 'IJSO Global')}
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] text-muted-foreground/80">
                    {PHASE_LABEL_BN[st.phase]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Stage Spotlight Split + Selection Funnel */}
      <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-12">
        {/* Left: Detailed Stage Narrative */}
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-semibold text-primary">
              <span>
                Stage {current.step} of {String(ROAD_TO_BDJSO_STEPS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span>
                {current.phase} ({PHASE_LABEL_BN[current.phase]})
              </span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span className="text-foreground">{current.funnelMetric}</span>
            </div>

            <h4 className="mt-3 font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              {current.title}
            </h4>
            <p className="mt-1 text-sm font-medium text-primary">
              {current.titleBn}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                {current.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {current.venue}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {current.description}
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-border/70 py-4 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Exam &amp; Stage Format
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-foreground">
                  {current.format}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Eligible Categories
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-foreground">
                  {current.categories}
                </dd>
              </div>
            </dl>

            <ul className="mt-5 space-y-2.5">
              {current.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stage Action + Prev/Next Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
            <div className="flex items-center gap-2">
              {isExternalTarget ? (
                <a
                  href={current.actionTarget}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <span>{current.actionLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate?.(current.actionTarget as PageRoute)
                  }
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <span>{current.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx(
                    (prev) =>
                      (prev - 1 + ROAD_TO_BDJSO_STEPS.length) %
                      ROAD_TO_BDJSO_STEPS.length,
                  )
                }
                aria-label="Previous stage"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx(
                    (prev) => (prev + 1) % ROAD_TO_BDJSO_STEPS.length,
                  )
                }
                aria-label="Next stage"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right: Visual Selection Funnel + Exam Weighting */}
        <div className="flex flex-col justify-between rounded-3xl border border-border bg-muted/45 p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-baseline justify-between gap-2 border-b border-border pb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Selection Funnel · Annual Pathway
              </span>
              <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                ৳0 Free Entry
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              {FUNNEL_MILESTONES.map((row) => {
                const isCurrentRow = row.stepIndex === selectedIdx;
                return (
                  <button
                    key={row.label}
                    type="button"
                    onClick={() => setSelectedIdx(row.stepIndex)}
                    className="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                  >
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span
                        className={`font-medium transition-colors ${
                          isCurrentRow
                            ? 'font-bold text-primary'
                            : 'text-foreground group-hover:text-primary'
                        }`}
                      >
                        {row.label}
                      </span>
                      <span className="font-mono font-bold tabular-nums text-foreground">
                        {row.value}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-background border border-border/70">
                      <motion.div
                        initial={false}
                        animate={{ width: `${row.widthPct}%` }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${
                          isCurrentRow
                            ? 'bg-gradient-to-r from-primary to-secondary'
                            : 'bg-primary/45 group-hover:bg-primary/70'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* IJSO International Exam Split */}
          <div className="mt-7 border-t border-border pt-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Official IJSO Scoring Breakdown
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-border bg-card px-2 py-3">
                <div className="font-display text-lg font-extrabold tabular-nums text-foreground">
                  30%
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                  MCQ Round
                </div>
              </div>
              <div className="rounded-xl border border-border bg-card px-2 py-3">
                <div className="font-display text-lg font-extrabold tabular-nums text-foreground">
                  30%
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                  Theory Exam
                </div>
              </div>
              <div className="rounded-xl border border-border bg-card px-2 py-3">
                <div className="font-display text-lg font-extrabold tabular-nums text-primary">
                  40%
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                  Wet-Lab Exp.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All 9 Stages At-a-Glance Overview Grid (Balanced 3x3 Desktop Layout) */}
      <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {ROAD_TO_BDJSO_STEPS.map((st, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                document
                  .getElementById('road-to-olympiad')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              }}
              className={`group flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                active
                  ? 'border-primary bg-primary/6 shadow-sm'
                  : 'border-border bg-card hover:border-primary/45'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span
                    className={`font-bold tabular-nums ${
                      active ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    Step {st.step}
                  </span>
                  <span className="text-muted-foreground">
                    {PHASE_LABEL_BN[st.phase]}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-sm font-bold leading-snug text-foreground">
                  {st.title}
                </h4>
                <p className="mt-1 text-[11px] font-medium text-primary">
                  {st.titleBn}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2.5 font-mono text-[10px] text-muted-foreground">
                <span className="truncate pr-2">{st.date}</span>
                <span className="shrink-0 font-semibold text-foreground tabular-nums">
                  →
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
