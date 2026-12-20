import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  Eye,
  Sparkles,
} from 'lucide-react';
import {
  BDJSO_MEDIA,
  type PageRoute,
} from '../data/bdjsoData';
import {
  SPSB_ECOSYSTEM_PROGRAMS,
  SPSB_OFFICIAL_LINKS,
} from '../data/ijsoChronicleData';
import { ABOUT_LEGACY_TIMELINE } from '../data/siteArchivesData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { RoadToOlympiadSection } from './RoadToOlympiadSection';
import {
  FadeInUp,
  OdometerValue,
  SectionEyebrow,
  WordRotateHeading,
} from './MotionPrimitives';

type AboutTabId = 'mission' | 'vision' | 'excellence';

const ABOUT_TABS: {
  id: AboutTabId;
  label: string;
  icon: typeof Compass;
  heading: string;
  body: string;
  highlights: string[];
}[] = [
  {
    id: 'mission',
    label: 'Our mission',
    icon: Compass,
    heading: 'Discovering curiosity beyond textbook memorization',
    body: 'Launched in 2015 by SPSB and Bangladesh Freedom Foundation (BFF), BdJSO cultivates scientific inquiry among students aged under 16 across Bangla Medium, English Version, English Medium, and madrasah institutions—with 100% free registration.',
    highlights: [
      'Free Nationwide Participation across all 64 districts',
      'Equal opportunity in Bangla & English question formats',
      'Focus on "Why?" and "How?" scientific reasoning',
    ],
  },
  {
    id: 'vision',
    label: 'Our vision',
    icon: Eye,
    heading: 'Putting young Bangladeshi scientists on the world podium',
    body: 'Through Regional Rounds, the National Olympiad at IUBAT, National Science Camp, and intensive wet-lab Selection Camps, BdJSO builds a collaborative community of young researchers representing Bangladesh at the annual IJSO.',
    highlights: [
      '48 international IJSO medals won since 2015 (15 Silver, 33 Bronze)',
      'Full 6-member medal sweeps in 2016, 2018, 2021, 2023 & 2025',
      'Alumni mentorship network connecting past medalists to newcomers',
    ],
  },
  {
    id: 'excellence',
    label: 'Excellence',
    icon: Sparkles,
    heading: 'Holistic theoretical & experimental assessment',
    body: 'Unlike single-test competitions, the BdJSO National & Selection Camps continuously evaluate students on analytical physics, organic and physical chemistry, cellular biology, laboratory accuracy, and collaborative teamwork.',
    highlights: [
      'Hands-on optics, titration, and microscopy lab training',
      'Holistic multi-day continuous camp evaluation',
      'Preparation for 23rd IJSO 2026 in Sofia, Bulgaria (Dec 2–9)',
    ],
  },
];

export function OlympiadPathway({
  onNavigate,
}: {
  onNavigate?: (route: PageRoute) => void;
}) {
  const [activeAboutTab, setActiveAboutTab] = useState<AboutTabId>('mission');
  const [eligGrade, setEligGrade] = useState<'primary' | 'junior' | 'secondary' | 'ssc'>('junior');
  const [eligBirth, setEligBirth] = useState<'on_or_after_2011' | 'before_2011'>('on_or_after_2011');
  const [eligMedium, setEligMedium] = useState<'Bangla Medium' | 'English Version' | 'English Medium' | 'Madrasah'>('Bangla Medium');

  const assignedCategory =
    eligGrade === 'primary'
      ? 'Primary Category (Class 3–5)'
      : eligGrade === 'junior'
        ? 'Junior Category (Class 6–8)'
        : 'Secondary Category (Class 9–11 & SSC 2026)';

  const ijsoEligible = eligBirth === 'on_or_after_2011';

  const currentTab =
    ABOUT_TABS.find((t) => t.id === activeAboutTab) ?? ABOUT_TABS[0];

  return (
    <>
      {/* SECTION 01: ABOUT US (GUCC Split + Glass Glow Tabs + Road to BdJSO) */}
      <section
        id="about"
        className="relative overflow-hidden border-b border-border bg-background py-12 sm:py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6">
              <SectionEyebrow number="01" label="About us" />

              <WordRotateHeading
                words={['Question.', 'Experiment.', 'Lead.', 'Together.']}
                gradientFromIndex={2}
                className="mt-5 text-foreground"
              />

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                <WriteText
                  text="The Bangladesh Junior Science Olympiad (BdJSO) is the national scientific competition selecting Bangladesh’s six-member squad for the International Junior Science Olympiad (IJSO)."
                  msPerChar={18}
                />
              </p>

              {/* Interactive Pill Tabs + Glass Glow-Border Content Panel */}
              <div className="mt-8">
                <div
                  role="tablist"
                  aria-label="About BdJSO pillars"
                  className="flex w-full gap-1 rounded-full border border-border bg-card p-1 sm:inline-flex sm:w-auto sm:gap-1.5 sm:p-1.5"
                >
                  {ABOUT_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = tab.id === activeAboutTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveAboutTab(tab.id)}
                        className={`inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-[11px] font-semibold whitespace-nowrap transition-all sm:flex-none sm:gap-2 sm:px-4 sm:text-xs ${
                          active
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="glass glow-border mt-4 rounded-2xl p-5 sm:mt-5 sm:rounded-3xl sm:p-7">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {currentTab.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {currentTab.body}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-border/70 pt-4">
                    {currentTab.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs font-medium text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Real BdJSO Photo (GuccImage reveal + SelectItem) + 8-Step Road to BdJSO */}
            <FadeInUp className="lg:col-span-6">
              <SelectItem>
                <div className="glass glow-border overflow-hidden rounded-[2rem] p-3">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                    <GuccImage
                      src={BDJSO_MEDIA.aboutPhoto}
                      fallbackSrc={BDJSO_MEDIA.fallbackHall}
                      alt="Young science students participating in BdJSO Olympiad"
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white sm:bottom-4 sm:left-4 sm:right-4">
                      <div className="min-w-0">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-secondary sm:text-[10px] sm:tracking-[0.2em]">
                          Established 2015 · SPSB &amp; BFF
                        </span>
                        <p className="font-display text-sm font-bold leading-snug sm:text-base">
                          9-Stage Road to IJSO
                        </p>
                      </div>
                      {onNavigate && (
                        <button
                          type="button"
                          onClick={() => onNavigate('preparation')}
                          className="min-h-[36px] shrink-0 cursor-pointer rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-primary"
                        >
                          Syllabus
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Clean Snapshot Strip + Jump CTA to Full Interactive Roadmap */}
                  <div className="mt-3 p-2 sm:mt-4 sm:p-3">
                    <div className="grid grid-cols-3 gap-3 border-b border-border/70 pb-4 text-center">
                      <div>
                        <div className="font-display text-lg font-extrabold tabular-nums text-primary sm:text-xl">
                          9
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Stages
                        </div>
                      </div>
                      <div className="border-x border-border/70 px-2">
                        <div className="font-display text-lg font-extrabold tabular-nums text-foreground sm:text-xl">
                          ৳0
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Entry Fee
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-lg font-extrabold tabular-nums text-secondary sm:text-xl">
                          3
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Core Sciences
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Physics, Chemistry &amp; Biology — free nationwide pathway from school rounds to the international IJSO stage.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          document
                            .getElementById('road-to-olympiad')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
                      >
                        <span>Explore Roadmap</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </SelectItem>
            </FadeInUp>
          </div>

          {/* FULL-WIDTH INTERACTIVE ROAD TO OLYMPIAD (Official bdjso.org 9-Stage Journey) */}
          <RoadToOlympiadSection onNavigate={onNavigate} />

          {/* Interactive Category & IJSO Eligibility Checker (from bdjso.org Statutes & FAQ) */}
          <div className="mt-12 rounded-3xl border border-border bg-card p-5 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Interactive Tool · bdjso.org Statutes
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-foreground">
                  Check Your Category &amp; IJSO Eligibility
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Select your current class, birth date rule, and school medium to confirm your division across all 64 districts.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      1. Academic Class
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: 'primary', label: 'Class 3–5' },
                          { id: 'junior', label: 'Class 6–8' },
                          { id: 'secondary', label: 'Class 9–11' },
                          { id: 'ssc', label: 'SSC 2026' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setEligGrade(opt.id)}
                          className={`min-h-[34px] cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                            eligGrade === opt.id
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      2. Date of Birth
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEligBirth('on_or_after_2011')}
                        className={`min-h-[34px] cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                          eligBirth === 'on_or_after_2011'
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        Jan 1, 2011 or later
                      </button>
                      <button
                        type="button"
                        onClick={() => setEligBirth('before_2011')}
                        className={`min-h-[34px] cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                          eligBirth === 'before_2011'
                            ? 'border-secondary bg-secondary text-secondary-foreground'
                            : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        Before Jan 1, 2011
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      3. Institution Stream
                    </div>
                    <select
                      aria-label="Select institution medium"
                      value={eligMedium}
                      onChange={(e) =>
                        setEligMedium(
                          e.target.value as
                            | 'Bangla Medium'
                            | 'English Version'
                            | 'English Medium'
                            | 'Madrasah',
                        )
                      }
                      className="mt-2 h-9 w-full rounded-full border border-input bg-background px-3 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="Bangla Medium">Bangla Medium</option>
                      <option value="English Version">English Version</option>
                      <option value="English Medium">English Medium</option>
                      <option value="Madrasah">Madrasah</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="glass glow-border rounded-2xl p-5 lg:col-span-5">
                <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                    Eligibility Summary · {eligMedium}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-secondary">
                    Fee: ৳0 (Free)
                  </span>
                </div>

                <div className="mt-3">
                  <div className="font-display text-lg font-bold text-foreground">
                    {assignedCategory}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {ijsoEligible
                      ? 'Eligible for Regional/Online Round, National Round at IUBAT, National Science Camp, AND final 6-member Team Bangladesh selection for the 23rd IJSO in Sofia.'
                      : eligGrade === 'secondary' || eligGrade === 'ssc'
                        ? 'Eligible to compete and win awards in BdJSO Regional & National Rounds! Per international IJSO age rules (under-16), only students born on/after Jan 1, 2011 may join the 6-member Sofia squad.'
                        : 'Eligible to compete in BdJSO Regional & National Rounds! Note: international IJSO squad spots require birth on or after Jan 1, 2011.'}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {onNavigate && (
                    <>
                      <button
                        type="button"
                        onClick={() => onNavigate('preparation')}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                      >
                        <span>Open Study Roadmap</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('quiz-arena')}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary"
                      >
                        <span>Try Quiz Arena</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* BdJSO Official Legacy Timeline (2015–2026) from bdjso.org/about */}
          <div className="mt-14 border-t border-border/80 pt-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Our Legacy · 2015–2026
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                  A Decade of Global Science Recognition
                </h3>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('ijso')}
                  className="cursor-pointer rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  Explore 48 IJSO Medals →
                </button>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ABOUT_LEGACY_TIMELINE.map((milestone) => (
                <div
                  key={milestone.year}
                  className="lift rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex items-baseline justify-between gap-3 border-b border-border/60 pb-2.5">
                    <span className="font-mono text-sm font-bold tabular-nums text-primary">
                      {milestone.year}
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      {milestone.title}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Gateway to Global Science Excellence & Grassroots Outreach (from bdjso.org/about/) */}
            <div className="glass glow-border mt-8 grid gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Gateway to Global Science Excellence
                </span>
                <h4 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
                  From Local Classrooms to the Global Stage
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  In addition to national competitions, BdJSO conducts science
                  workshops, school olympiads, teacher training programs, and
                  science club outreach across all 64 districts in partnership
                  with SPSB, Bangladesh Freedom Foundation (BFF), universities,
                  and local science clubs.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
                <div className="rounded-2xl border border-border bg-card/85 p-4">
                  <div className="font-mono text-[11px] font-bold uppercase text-primary">
                    Joint Organizers
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Society for the Popularization of Science, Bangladesh (SPSB)
                    &amp; Bangladesh Freedom Foundation (BFF).
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card/85 p-4">
                  <div className="font-mono text-[11px] font-bold uppercase text-secondary">
                    Outreach &amp; Teachers
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Empowering rural schools, madrasahs, science teachers, and
                    youth science clubs through conceptual hands-on sessions.
                  </p>
                </div>
              </div>
            </div>

            {/* SPSB (SPSBZone) × BdJSO Nationwide Science Ecosystem */}
            <div className="mt-10">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    SPSBZone × BdJSO · Founded Dec 25, 2001
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                    Flagship Science Initiatives Beyond the Olympiad
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SPSB_OFFICIAL_LINKS.slice(0, 2).map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <span>{link.handle}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {SPSB_ECOSYSTEM_PROGRAMS.map((prog) => (
                  <SelectItem key={prog.id}>
                    <div className="lift flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2.5">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                            {prog.tag}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {prog.founded}
                          </span>
                        </div>
                        <h4 className="mt-3.5 font-display text-lg font-bold text-foreground">
                          {prog.title}
                        </h4>
                        <p className="font-mono text-[11px] text-secondary">
                          {prog.titleBn}
                        </p>
                        <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                          {prog.summary}
                        </p>
                        <ul className="mt-3 space-y-1.5 border-t border-border/60 pt-3">
                          {prog.highlights.map((hl) => (
                            <li
                              key={hl}
                              className="flex items-start gap-2 text-[11.5px] text-foreground"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
                        <a
                          href={prog.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                        >
                          <span>{prog.sourceLabel}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        {onNavigate && (
                          <button
                            type="button"
                            onClick={() => onNavigate(prog.targetRoute)}
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-primary hover:underline"
                          >
                            <span>{prog.ctaLabel}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: BDJSO IN NUMBERS (GUCC Asymmetric 4-col Bento + Odometer + Corner Brackets + SelectItem) */}
      <section
        id="impact"
        className="relative overflow-hidden border-b border-border bg-muted/35 py-12 sm:py-20 lg:py-28"
      >
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow number="02" label="Impact" />
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                BdJSO in <span className="text-gradient">numbers</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              <WriteText
                text="Cumulative milestones across all 12 editions of the Bangladesh Junior Science Olympiad (2015–2026) and the International JSO."
                msPerChar={18}
              />
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {/* Primary 2x2 Spotlight Tile with Corner Brackets + Scan Sweep */}
            <div className="md:col-span-2 lg:row-span-2">
              <SelectItem>
                <div className="glass glow-border lift relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-9">
                  <div
                    aria-hidden="true"
                    className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-primary/10 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l-2 border-t-2 border-primary"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r-2 border-t-2 border-primary"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b-2 border-l-2 border-secondary"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b-2 border-r-2 border-secondary"
                  />

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                      ALL-TIME · 2015–2026
                    </span>
                    <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-primary">
                      Free &amp; Nationwide
                    </span>
                  </div>

                  <div className="my-8">
                    <OdometerValue
                      value="50,000+"
                      className="text-5xl font-extrabold tracking-tight text-foreground sm:text-7xl"
                    />
                    <p className="mt-3 font-display text-xl font-bold text-primary">
                      Total Students Engaged
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                      Students across Bangla Medium, English Version, English
                      Medium, and madrasahs nationwide across all 12 editions of
                      BdJSO.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-6 border-t border-border/70 pt-5 text-xs">
                    <div>
                      <span className="font-mono text-muted-foreground">
                        DISTRICT REACH
                      </span>
                      <div className="mt-0.5 font-display text-base font-bold text-foreground">
                        64 Districts
                      </div>
                    </div>
                    <div>
                      <span className="font-mono text-muted-foreground">
                        TOTAL EDITIONS
                      </span>
                      <div className="mt-0.5 font-display text-base font-bold text-foreground">
                        12 Editions
                      </div>
                    </div>
                  </div>
                </div>
              </SelectItem>
            </div>

            {/* Metric 2: 300+ Mentors & Volunteers */}
            <SelectItem>
              <div className="lift flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Community Backbone
                  </span>
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div className="my-4">
                  <OdometerValue
                    value="300+"
                    className="text-4xl font-extrabold text-primary sm:text-5xl"
                  />
                  <h3 className="mt-2 font-display text-base font-bold text-foreground">
                    Mentors &amp; Volunteers
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  University organizers, academic mentors, and volunteers
                  guiding students across all 64 districts.
                </p>
              </div>
            </SelectItem>

            {/* Metric 3: 700+ Alumni */}
            <SelectItem>
              <div className="lift flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Alumni Impact
                  </span>
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                </div>
                <div className="my-4">
                  <OdometerValue
                    value="700+"
                    className="text-4xl font-extrabold text-foreground sm:text-5xl"
                  />
                  <h3 className="mt-2 font-display text-base font-bold text-foreground">
                    BdJSO Alumni Network
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Teaching, researching, and building careers at leading
                  institutions and universities home and abroad.
                </p>
              </div>
            </SelectItem>

            {/* Metric 4: IJSO Total Participants & Medal Winners */}
            <SelectItem>
              <div className="lift flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    IJSO Delegation
                  </span>
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                </div>
                <div className="my-4">
                  <div className="flex items-end gap-4">
                    <div>
                      <OdometerValue
                        value="60"
                        className="text-3xl font-extrabold text-foreground sm:text-4xl"
                      />
                      <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Participants
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mb-4 h-7 w-px bg-border"
                    />
                    <div>
                      <OdometerValue
                        value="48"
                        className="text-3xl font-extrabold text-secondary sm:text-4xl"
                      />
                      <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-secondary">
                        Medalists
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-foreground">
                    IJSO Participants &amp; Medalists
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  60 Team Bangladesh delegates across 10 IJSO appearances, with 48
                  medal winners (15 Silver &amp; 33 Bronze).
                </p>
              </div>
            </SelectItem>

            {/* Metric 5: Global Excellence — 80% IJSO Podium Rate */}
            <SelectItem>
              <div className="lift flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Global Excellence
                  </span>
                  <span className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div className="my-4">
                  <OdometerValue
                    value="80%"
                    className="text-4xl font-extrabold text-primary sm:text-5xl"
                  />
                  <h3 className="mt-2 font-display text-base font-bold text-foreground">
                    IJSO Podium Rate
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  4 in 5 Bangladeshi delegates medal globally — highlighted by 6
                  full 6-for-6 team sweeps.
                </p>
              </div>
            </SelectItem>
          </div>
        </div>
      </section>
    </>
  );
}
