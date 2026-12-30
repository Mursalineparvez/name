import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Crown,
  ExternalLink,
  FileText,
  GraduationCap,
  Heart,
  Link2,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Star,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import {
  BDJSO_FAQS,
  IJSO_YEAR_HISTORY,
  LEADERSHIP_SPOTLIGHT,
  MENTORS_TABS,
  GALLERY_PHOTOS,
  type PageRoute,
} from '../data/bdjsoData';
import {
  CORE_TEAM_ORDER,
  EXEC_COVER_PHOTOS,
  EXEC_GROUP_LABELS,
  EXEC_GROUP_ORDER,
  EXEC_YEARS,
  EXECUTIVE_PEOPLE,
  GOLDEN_MEMORY_PHOTOS,
  findExecutiveBySlug,
  getExecutiveProfileHash,
  getLocalAvatarSvg,
  mergeExecutivesWithOverrides,
  syncDynamicExecutives,
  type ExecutiveGroup,
  type ExecutiveHistoryEntry,
  type ExecutivePerson,
} from '../data/executivesData';
import {
  approvedRecordToExecutivePerson,
  fetchApprovedExecutiveMembers,
} from '../lib/firebase';
import {
  TeamJoinAndAdminModal,
  type TeamModalTab,
} from './TeamJoinAndAdminModal';
import { BILINGUAL_FAQS, OFFICIAL_PORTAL_LINKS } from '../data/siteArchivesData';
import {
  GuccImage,
  SelectItem,
  WriteText,
} from './GuccStage';
import { FadeInUp, SectionEyebrow } from './MotionPrimitives';

function getExecutiveRoleIcon(role: string) {
  const lower = role.toLowerCase();
  if (lower.includes('president')) {
    return <Crown className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('coordinator')) {
    return <Compass className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('team leader') || lower.includes('core team')) {
    return <Star className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('volunteer')) {
    return <Heart className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('moderator')) {
    return <GraduationCap className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('general secretary') || lower.includes('secretary')) {
    return <FileText className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('treasurer')) {
    return <Wallet className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('advisor')) {
    return <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('technical') || lower.includes('portal')) {
    return <Code2 className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('organizing') || lower.includes('event')) {
    return <Calendar className="h-5 w-5 shrink-0 text-primary" />;
  }
  return <UserCheck className="h-5 w-5 shrink-0 text-primary" />;
}

function getGroupSectionIcon(group: ExecutiveGroup) {
  if (group === 'coordinators') {
    return <Compass className="h-6 w-6 text-primary" />;
  }
  if (group === 'core_team') {
    return <Star className="h-6 w-6 text-primary" />;
  }
  return <Heart className="h-6 w-6 text-primary" />;
}

function getTimelineGroupStyles(group: ExecutiveGroup) {
  if (group === 'coordinators') {
    return {
      dot: 'border-primary bg-primary',
      accentText: 'text-primary',
    };
  }
  if (group === 'core_team') {
    return {
      dot: 'border-amber-500 bg-amber-500',
      accentText: 'text-amber-600 dark:text-amber-400',
    };
  }
  return {
    dot: 'border-violet-500 bg-violet-500',
    accentText: 'text-violet-600 dark:text-violet-400',
  };
}

export function LeadershipAndMentorsSection({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [activeMentorId, setActiveMentorId] = useState(MENTORS_TABS[0].id);

  const activeMentor =
    MENTORS_TABS.find((m) => m.id === activeMentorId) ?? MENTORS_TABS[0];
  const execMatch = EXECUTIVE_PEOPLE.find((p) => p.id === activeMentor.execId);
  const mentorPhotoSrc = execMatch?.photo || activeMentor.imageUrl;
  const mentorFallbackSrc = execMatch
    ? getLocalAvatarSvg(execMatch.name, execMatch.avatarSeed)
    : activeMentor.fallbackImage;

  return (
    <>
      {/* SECTION 03: LEADERSHIP (GUCC Orbiting Dashed Circle + Portrait Frame + Giant Quote + WriteText) */}
      <section className="relative overflow-hidden border-b border-border bg-background py-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <SectionEyebrow number="03" label="Leadership" />

          <div className="mt-5 grid grid-cols-12 items-center gap-3 sm:mt-10 sm:gap-10 lg:gap-14">
            {/* Orbital Frame + Portrait wrapped in GUCC SelectItem */}
            <div className="relative col-span-5 flex justify-center">
              <div className="relative w-full max-w-[160px] sm:max-w-[320px] lg:max-w-[380px]">
                {/* Spinning 40s Dashed Orbital Circle with Orbiting Dot */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-primary/35 animate-[spin_40s_linear_infinite] sm:-inset-6"
                >
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_10px_hsl(var(--secondary))] sm:-top-1.5 sm:h-3 sm:w-3 sm:shadow-[0_0_12px_hsl(var(--secondary))]" />
                </div>

                <SelectItem>
                  <div className="relative rounded-2xl bg-gradient-to-br from-primary/50 via-border to-secondary/40 p-[1.5px] shadow-xl sm:rounded-[2rem] sm:p-[2px] sm:shadow-2xl">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(1rem-1.5px)] bg-card sm:rounded-[calc(2rem-2px)]">
                      <GuccImage
                        src={LEADERSHIP_SPOTLIGHT.imageUrl}
                        fallbackSrc={LEADERSHIP_SPOTLIGHT.fallbackImage}
                        alt={LEADERSHIP_SPOTLIGHT.name}
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2 text-white sm:bottom-5 sm:left-5 sm:right-5">
                        <span className="inline-block max-w-full truncate rounded-full bg-primary/90 px-1.5 py-0.5 font-mono text-[6px] font-semibold uppercase tracking-wide text-primary-foreground sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-wider">
                          IJSO Country Coordinator
                        </span>
                        <h3 className="mt-1 font-display text-[10px] font-bold leading-tight min-[390px]:text-[11px] sm:mt-2 sm:text-xl">
                          {LEADERSHIP_SPOTLIGHT.name}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 text-[7px] leading-tight text-white/80 min-[390px]:text-[7.5px] sm:line-clamp-none sm:text-xs">
                          {LEADERSHIP_SPOTLIGHT.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </SelectItem>

                {/* Floating Glass Overlay Pill */}
                <div className="glass glow-border absolute -bottom-5 -right-2 hidden rounded-2xl px-4 py-3 md:block">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-primary">
                    Global Track Record
                  </div>
                  <div className="font-display text-sm font-bold text-foreground">
                    48 Medals · 2015–2026
                  </div>
                </div>
              </div>
            </div>

            {/* Giant Gradient Quote & WriteText Context */}
            <FadeInUp delay={0.1} className="col-span-7 min-w-0">
              <div
                aria-hidden="true"
                className="font-display text-3xl font-black leading-none text-gradient select-none sm:text-7xl lg:text-8xl"
              >
                “
              </div>
              <blockquote className="-mt-1.5 font-display text-[10px] font-bold leading-snug tracking-tight text-foreground min-[390px]:text-[11px] sm:-mt-4 sm:text-2xl lg:text-3xl">
                <WriteText text={LEADERSHIP_SPOTLIGHT.quote} msPerChar={16} />
              </blockquote>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 sm:mt-8 sm:gap-4 sm:pt-6">
                <div className="min-w-0">
                  <div className="font-display text-[10px] font-bold leading-tight text-foreground min-[390px]:text-[11px] sm:text-lg">
                    {LEADERSHIP_SPOTLIGHT.name}
                  </div>
                  <div className="mt-0.5 text-[7.5px] leading-tight text-muted-foreground min-[390px]:text-[8px] sm:text-sm">
                    {LEADERSHIP_SPOTLIGHT.role} ·{' '}
                    {LEADERSHIP_SPOTLIGHT.organization}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('executives')}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[8.5px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs"
                >
                  <span className="sm:hidden">Committee</span>
                  <span className="hidden sm:inline">
                    Explore Academic Committee
                  </span>
                  <ArrowRight className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                </button>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* SECTION 04: SECRETARIAT (GUCC Vertical Tab Switcher + Spotlight Card across all viewports) */}
      <section className="relative border-b border-border bg-muted/35 py-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:gap-4 md:flex-row md:items-end">
            <div>
              <SectionEyebrow number="04" label="Secretariat" />
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:mt-4 sm:text-5xl">
                Guided by{' '}
                <span className="text-gradient">SPSB leadership</span>
              </h2>
            </div>
            <p className="max-w-md text-[11px] leading-snug text-muted-foreground sm:text-sm sm:leading-relaxed">
              <WriteText
                text="Meet the educators, scientists, and organizers steering the Bangladesh Junior Science Olympiad across Bangladesh."
                msPerChar={20}
              />
            </p>
          </div>

          <div className="mt-5 grid grid-cols-[106px_1fr] items-start gap-2 min-[390px]:grid-cols-[118px_1fr] sm:mt-12 sm:grid-cols-[220px_1fr] sm:gap-5 lg:grid-cols-[340px_1fr] lg:gap-8">
            {/* Vertical Selector Tabs on all viewports */}
            <div
              role="tablist"
              aria-label="BdJSO Secretariat"
              className="flex min-w-0 flex-col gap-1.5 sm:gap-2.5 lg:gap-3"
            >
              {MENTORS_TABS.map((mentor) => {
                const active = mentor.id === activeMentor.id;
                return (
                  <button
                    key={mentor.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveMentorId(mentor.id)}
                    className={`group flex w-full min-w-0 cursor-pointer items-center justify-between gap-1 rounded-xl border p-2 text-left transition-all active:scale-[0.98] min-[390px]:p-2.5 sm:gap-2.5 sm:rounded-2xl sm:p-3.5 lg:p-4 ${
                      active
                        ? 'glass glow-border border-primary/50 shadow-sm sm:shadow-md'
                        : 'border-border bg-card/70 hover:border-primary/30 hover:bg-card'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`truncate font-display text-[9px] font-bold leading-tight min-[390px]:text-[10px] sm:text-sm lg:text-base ${
                          active ? 'text-primary' : 'text-foreground'
                        }`}
                      >
                        {mentor.name}
                      </div>
                      <div className="mt-0.5 truncate text-[7px] leading-tight text-muted-foreground min-[390px]:text-[7.5px] sm:text-[11px] lg:text-xs">
                        {mentor.role}
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-2.5 w-2.5 shrink-0 transition-transform sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4 ${
                        active
                          ? 'translate-x-0.5 text-primary'
                          : 'text-muted-foreground opacity-50 group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Secretariat Spotlight Panel */}
            <SelectItem key={activeMentor.id} immediate className="min-w-0">
              <div className="glass glow-border grid grid-cols-12 items-center gap-2 rounded-2xl p-2 min-[390px]:gap-2.5 min-[390px]:p-2.5 sm:gap-5 sm:rounded-3xl sm:p-5 lg:gap-7 lg:rounded-[2rem] lg:p-8">
                <div className="col-span-5 overflow-hidden rounded-lg border border-border bg-muted/20 sm:rounded-2xl">
                  <GuccImage
                    src={mentorPhotoSrc}
                    fallbackSrc={mentorFallbackSrc}
                    alt={activeMentor.name}
                    wrapperClassName="aspect-[4/5] w-full"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="col-span-7 min-w-0">
                  <span className="block font-mono text-[6px] font-semibold uppercase leading-tight tracking-wider text-primary min-[390px]:text-[6.5px] sm:text-[9.5px] sm:tracking-[0.14em] lg:text-[11px] lg:tracking-[0.16em]">
                    {activeMentor.affiliation}
                  </span>
                  <h3 className="mt-1 font-display text-[11px] font-bold leading-tight text-foreground min-[390px]:text-xs sm:mt-2 sm:text-xl lg:text-3xl">
                    {activeMentor.name}
                  </h3>
                  <p className="mt-0.5 text-[7.5px] font-medium leading-tight text-secondary min-[390px]:text-[8px] sm:mt-1 sm:text-xs lg:text-sm">
                    {activeMentor.role}
                  </p>

                  <blockquote className="mt-1.5 border-t border-border/70 pt-1.5 text-[7.5px] leading-snug text-muted-foreground min-[390px]:text-[8px] sm:mt-3.5 sm:pt-3 sm:text-xs sm:leading-relaxed lg:mt-5 lg:pt-4 lg:text-base">
                    “{activeMentor.message}”
                  </blockquote>

                  <div className="mt-2 flex flex-wrap gap-1 min-[390px]:gap-1.5 sm:mt-5 sm:gap-2.5 lg:mt-7 lg:gap-3">
                    {execMatch && (
                      <a
                        href={getExecutiveProfileHash(execMatch)}
                        className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-primary px-2 py-1 text-[7.5px] font-semibold text-primary-foreground transition-colors hover:opacity-90 min-[390px]:text-[8px] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-[11px] lg:gap-2 lg:px-5 lg:py-2.5 lg:text-xs"
                      >
                        <Link2 className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3 lg:h-3.5 lg:w-3.5" />
                        <span className="sm:hidden">Profile</span>
                        <span className="hidden sm:inline">
                          Open {activeMentor.name.split(' ')[0]}’s Profile
                        </span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onNavigate('executives')}
                      className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-border bg-card px-2 py-1 text-[7.5px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary min-[390px]:text-[8px] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-[11px] lg:gap-2 lg:px-5 lg:py-2.5 lg:text-xs"
                    >
                      <Users className="h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3 lg:h-3.5 lg:w-3.5" />
                      <span className="sm:hidden">Directory</span>
                      <span className="hidden sm:inline">
                        Full Executive Directory
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </SelectItem>
          </div>

          {/* GUCC Forced Dark Surface Callout Banner ("Meet the BdJSO Executives") */}
          <div className="dark dark-surface relative mt-10 overflow-hidden rounded-3xl border border-border bg-card p-6 text-foreground shadow-2xl sm:mt-14 sm:rounded-[2rem] sm:p-12">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
            <div
              aria-hidden="true"
              className="animate-aurora pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/25 blur-[90px]"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
                  Core Organizers · Mentors · Volunteers
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-4xl">
                  Meet the BdJSO Executives
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  Academic coordinators, SPSB program leads, and 64-district
                  student volunteers uniting science education nationwide.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('executives')}
                className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <span>View Executive Panels</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* SECTION 08: FAQ (GUCC Sticky Left Column + 25 Bilingual Official FAQs + Category & Language Filter) */
const FAQ_CATEGORIES = [
  'All',
  'General Questions',
  'Registration Related',
  'Login & Technical',
  'Results',
] as const;

export function FaqSection({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [faqCategory, setFaqCategory] =
    useState<(typeof FAQ_CATEGORIES)[number]>('All');
  const [faqLang, setFaqLang] = useState<'both' | 'en' | 'bn'>('both');

  const visibleFaqs = useMemo(() => {
    const base = BILINGUAL_FAQS.length
      ? BILINGUAL_FAQS
      : BDJSO_FAQS.map((f) => ({
          id: f.id,
          categoryEn: 'General Questions',
          categoryBn: 'সাধারণ প্রশ্ন',
          questionEn: f.question,
          questionBn: '',
          answerEn: f.answer,
          answerBn: '',
        }));
    if (faqCategory === 'All') return base;
    return base.filter((f) => f.categoryEn === faqCategory);
  }, [faqCategory]);

  return (
    <section
      id="faq"
      className="relative border-b border-border bg-background py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <SectionEyebrow number="08" label="FAQ" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Frequently asked{' '}
              <span className="text-gradient">questions</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              <WriteText
                text="All 25 official bilingual FAQs covering eligibility, free registration, username & password recovery, and result lookup."
                msPerChar={18}
              />
            </p>

            {/* Category Filters */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCategory(cat)}
                  className={`min-h-[36px] cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    faqCategory === cat
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Language Mode Toggle */}
            <div className="mt-4 inline-flex items-center gap-1 rounded-full border border-border bg-card p-1">
              {(
                [
                  { id: 'both', label: 'EN + বাংলা' },
                  { id: 'en', label: 'English' },
                  { id: 'bn', label: 'বাংলা' },
                ] as const
              ).map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setFaqLang(lang.id)}
                  className={`min-h-[34px] cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    faqLang === lang.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            {/* Official bdjso.org / online.bdjso.org Portal Quick Actions */}
            <div className="mt-6 rounded-2xl border border-border bg-card p-4">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                Official Portal Quick Access
              </div>
              <div className="mt-2.5 grid gap-2">
                {OFFICIAL_PORTAL_LINKS.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/25 px-3 py-2 text-xs transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-foreground">
                        {lnk.label}
                      </div>
                      <div className="truncate text-[11px] text-muted-foreground">
                        {lnk.note}
                      </div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-primary" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <span>Still have questions? Contact Secretariat</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-3.5 lg:col-span-7">
            {visibleFaqs.map((faq) => {
              const showEn = faqLang !== 'bn' && Boolean(faq.questionEn);
              const showBn = faqLang !== 'en' && Boolean(faq.questionBn);
              return (
                <details
                  key={faq.id}
                  className="group glass lift rounded-2xl border border-border p-4 transition-colors open:border-primary/40 open:bg-card sm:p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[15px] font-bold text-foreground sm:text-base [&::-webkit-details-marker]:hidden">
                    <div className="space-y-1">
                      <span className="inline-block font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                        {faq.categoryEn}
                      </span>
                      {showEn && <div className="leading-snug">{faq.questionEn}</div>}
                      {showBn && (
                        <div className="text-sm font-semibold leading-snug text-foreground/85">
                          {faq.questionBn}
                        </div>
                      )}
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-muted/60 text-primary transition-transform duration-300 group-open:rotate-45">
                      <span className="text-lg leading-none">+</span>
                    </span>
                  </summary>
                  <div className="mt-3.5 space-y-2 border-t border-border/70 pt-3.5 text-sm leading-relaxed text-muted-foreground">
                    {faqLang !== 'bn' && faq.answerEn && <p>{faq.answerEn}</p>}
                    {faqLang !== 'en' && faq.answerBn && (
                      <p className="text-foreground/80">{faq.answerBn}</p>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 09: GALLERY (GUCC 4-Column aspect-[4/3] Hover Zoom + GuccImage Load + Click Lightbox) */
export function MomentsGallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="relative border-b border-border bg-muted/35 py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="09" label="Moments" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Frames from{' '}
              <span className="text-gradient">BdJSO &amp; IJSO</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            <WriteText
              text="Authentic moments captured across School Olympiads, National Rounds at IUBAT, National Camps, and IJSO delegations."
              msPerChar={20}
            />
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <SelectItem key={photo.id}>
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group lift relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card text-left"
              >
                <GuccImage
                  src={photo.url}
                  fallbackSrc={photo.fallbackUrl}
                  alt={photo.caption}
                  wrapperClassName="aspect-[4/3] w-full"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-3.5">
                  <p className="line-clamp-2 text-xs font-medium leading-snug text-foreground">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </SelectItem>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && GALLERY_PHOTOS[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-card p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo preview"
              className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-primary"
            >
              <X className="h-4 w-4" />
            </button>
            <GuccImage
              src={GALLERY_PHOTOS[lightboxIdx].url}
              fallbackSrc={GALLERY_PHOTOS[lightboxIdx].fallbackUrl}
              alt={GALLERY_PHOTOS[lightboxIdx].caption}
              wrapperClassName="rounded-2xl bg-black"
              className="max-h-[75vh] w-full object-contain"
            />
            <p className="px-3 py-3 text-sm font-medium text-foreground">
              {GALLERY_PHOTOS[lightboxIdx].caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

/* GUCC EXECUTIVES PAGE: PageHero + Rotating Cover + Year Tabs + Wing Filter + Search + SelectItem Cards + Profile Modal + Golden Memory */
export function CommunityAndCommittee({
  showProofAndNotices = false,
  onOpenRegister: _onOpenRegister,
  onNavigate,
}: {
  showProofAndNotices?: boolean;
  onOpenRegister?: () => void;
  onNavigate?: (route: PageRoute) => void;
}) {
  const [selectedYear, setSelectedYear] = useState<number>(EXEC_YEARS[0]);
  const selectedYearRef = useRef(selectedYear);
  selectedYearRef.current = selectedYear;
  const [wingTab, setWingTab] = useState<'all' | ExecutiveGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMember, setSelectedMember] = useState<{
    person: ExecutivePerson;
    entry: ExecutiveHistoryEntry;
  } | null>(null);
  const [showMedalTable, setShowMedalTable] = useState(false);
  const [coverIdx, setCoverIdx] = useState(0);
  const [memoryLightboxSrc, setMemoryLightboxSrc] = useState<string | null>(null);
  const [dynamicExecutives, setDynamicExecutives] = useState<ExecutivePerson[]>([]);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [teamModalTab, setTeamModalTab] = useState<TeamModalTab>('apply');

  const refreshDynamicExecutives = useCallback(async () => {
    try {
      const rows = await fetchApprovedExecutiveMembers();
      const people = rows.map(approvedRecordToExecutivePerson);
      syncDynamicExecutives(people);
      setDynamicExecutives(people);
    } catch (err) {
      console.error('Could not load approved executive members:', err);
    }
  }, []);

  useEffect(() => {
    if (showProofAndNotices) return;
    void refreshDynamicExecutives();
  }, [showProofAndNotices, refreshDynamicExecutives]);

  function openExecutiveProfile(
    person: ExecutivePerson,
    entry: ExecutiveHistoryEntry,
  ) {
    setSelectedMember({ person, entry });
    const nextHash = getExecutiveProfileHash(person);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }

  function closeExecutiveProfile() {
    setSelectedMember(null);
    if (window.location.hash.startsWith('#executives/')) {
      window.location.hash = '#executives';
    }
  }

  useEffect(() => {
    if (showProofAndNotices) return;

    function syncMemberFromHash() {
      const hash = window.location.hash;
      if (hash.startsWith('#executives/')) {
        const slug = decodeURIComponent(hash.slice('#executives/'.length));
        const person = findExecutiveBySlug(slug);
        if (person && person.history.length > 0) {
          const activeYear = selectedYearRef.current;
          const matchedEntry =
            person.history.find((h) => h.year === activeYear) ??
            person.history[0];
          setSelectedMember({ person, entry: matchedEntry });
          if (matchedEntry.year !== activeYear) {
            setSelectedYear(matchedEntry.year);
          }
          return;
        }
      }
      setSelectedMember(null);
    }

    syncMemberFromHash();
    window.addEventListener('hashchange', syncMemberFromHash);
    return () => window.removeEventListener('hashchange', syncMemberFromHash);
  }, [showProofAndNotices, dynamicExecutives]);

  useEffect(() => {
    if (showProofAndNotices) return;
    const timer = window.setInterval(() => {
      setCoverIdx((prev) => (prev + 1) % EXEC_COVER_PHOTOS.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [showProofAndNotices]);

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (memoryLightboxSrc) {
          setMemoryLightboxSrc(null);
        } else if (selectedMember) {
          closeExecutiveProfile();
        }
      }
    }
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [memoryLightboxSrc, selectedMember]);

  const allExecutivePeople = useMemo(
    () => mergeExecutivesWithOverrides(dynamicExecutives),
    [dynamicExecutives],
  );

  const sections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const groupsToShow =
      wingTab === 'all' ? EXEC_GROUP_ORDER : ([wingTab] as ExecutiveGroup[]);

    return groupsToShow
      .map((group) => {
        const items = allExecutivePeople
          .map((person) => {
            const entry = person.history.find(
              (h) => h.year === selectedYear && h.group === group,
            );
            return entry ? { person, entry } : null;
          })
          .filter((x): x is { person: ExecutivePerson; entry: ExecutiveHistoryEntry } => {
            if (!x) return false;
            if (!q) return true;
            const haystack = [
              x.person.name,
              x.entry.role,
              x.person.institution,
              x.person.department,
              x.person.location,
              EXEC_GROUP_LABELS[x.entry.group],
            ]
              .filter(Boolean)
              .join(' ')
              .toLowerCase();
            return haystack.includes(q);
          });

        const orderMap = group === 'core_team' ? CORE_TEAM_ORDER : null;
        if (orderMap && orderMap[selectedYear]) {
          const order = orderMap[selectedYear];
          items.sort((a, b) => {
            const ia = order.indexOf(a.person.id);
            const ib = order.indexOf(b.person.id);
            return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
          });
        } else if (group === 'volunteers') {
          items.sort((a, b) => a.person.name.localeCompare(b.person.name));
        }

        return { group, label: EXEC_GROUP_LABELS[group], items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [allExecutivePeople, searchQuery, selectedYear, wingTab]);

  const totalMembersInView = useMemo(
    () => sections.reduce((sum, sec) => sum + sec.items.length, 0),
    [sections],
  );

  if (showProofAndNotices && onNavigate) {
    return <LeadershipAndMentorsSection onNavigate={onNavigate} />;
  }

  function renderExecutiveCard(
    person: ExecutivePerson,
    entry: ExecutiveHistoryEntry,
    idx: number,
  ) {
    const localFallback = getLocalAvatarSvg(person.name, person.avatarSeed);
    const displaySrc = person.photo || localFallback;
    const profileHash = getExecutiveProfileHash(person);
    const emailHref = person.email
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(person.email)}`
      : 'mailto:info@bdjso.org';

    return (
      <SelectItem
        key={`${selectedYear}-${wingTab}-${person.id}-${entry.group}`}
        immediate={idx < 3 && !searchQuery.trim()}
      >
        <div className="group relative h-full w-full min-w-0">
          <a
            href={profileHash}
            aria-label={`Open ${person.name} profile (${profileHash})`}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                openExecutiveProfile(person, entry);
              }
            }}
            className="relative flex h-full min-h-[7.5rem] w-full min-w-0 cursor-pointer flex-col justify-center overflow-hidden rounded-xl border border-border bg-card py-3.5 text-card-foreground shadow-sm transition-all duration-300 hover:border-primary/45 hover:shadow-xl sm:min-h-[8.5rem] sm:py-4"
          >
            {/* Clear, crisp right-aligned portrait with zero fog/gradient overlay */}
            <div className="relative flex min-w-0 w-full flex-1 items-center justify-between gap-3 px-3.5 sm:gap-4 sm:px-5">
              {/* Left Text Block */}
              <div className="relative z-10 min-w-0 flex-1">
                <div className="flex items-start gap-2 text-[15px] font-semibold leading-snug text-foreground sm:items-center sm:text-lg">
                  <span className="mt-0.5 shrink-0 sm:mt-0">
                    {getExecutiveRoleIcon(entry.role)}
                  </span>
                  <span className="line-clamp-2 break-words overflow-hidden text-ellipsis transition-colors group-hover:text-primary">
                    {person.name}
                  </span>
                </div>
                <p
                  title={entry.role}
                  className="mt-1 line-clamp-2 break-words overflow-hidden text-ellipsis text-xs text-muted-foreground sm:text-sm"
                >
                  {entry.role}
                </p>
                {person.institution && (
                  <p className="mt-1 line-clamp-2 break-words text-[11.5px] leading-snug text-muted-foreground/75 sm:truncate sm:text-xs">
                    {person.institution}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-2 lg:hidden">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                    View Profile <ArrowRight className="h-2.5 w-2.5" />
                  </span>
                </div>
              </div>

              {/* Right Portrait Frame */}
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border/70 bg-muted/20 shadow-sm ring-1 ring-primary/15 transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24 sm:rounded-2xl md:h-28 md:w-28">
                <GuccImage
                  src={displaySrc}
                  fallbackSrc={localFallback}
                  alt={`${person.name} — ${entry.role}`}
                  loading="lazy"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </a>

          {/* GUCC Floating Hover Action Pill (Desktop hover) */}
          <div className="absolute -bottom-2 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-border/60 bg-card/95 px-3 py-1.5 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 focus-within:opacity-100 group-hover:scale-105 group-hover:opacity-100 lg:flex">
            <a
              href={emailHref}
              target={person.email ? '_blank' : undefined}
              rel={person.email ? 'noopener noreferrer' : undefined}
              onClick={(e) => e.stopPropagation()}
              title={person.email ? `Email ${person.email}` : `Contact Secretariat about ${person.name}`}
              aria-label={`Email ${person.name}`}
              className="rounded-full p-1.5 text-muted-foreground transition-all hover:scale-110 hover:bg-accent hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <a
              href={profileHash}
              onClick={(e) => {
                e.stopPropagation();
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  openExecutiveProfile(person, entry);
                }
              }}
              className="cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-primary/10"
            >
              Profile
            </a>
          </div>
        </div>
      </SelectItem>
    );
  }

  let runningCardIndex = 0;

  return (
    <div className="overflow-x-clip bg-background pb-24 lg:pb-20">
      {/* GUCC PageHero Section */}
      <section className="relative overflow-hidden border-b border-border bg-background pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-14 lg:pb-14">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none absolute right-0 top-10 h-64 w-64 rounded-full bg-secondary/15 blur-[120px]"
        />
        <span
          aria-hidden="true"
          className="night-only shooting-star right-[12%] top-[18%]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header Title Block (Top) */}
          <div className="max-w-4xl">
            <h1 className="animate-rise font-display text-3xl font-bold leading-[1.08] tracking-tight text-foreground text-balance [animation-delay:0.05s] sm:text-5xl lg:text-6xl">
              The Executive Team{' '}
              <span className="text-gradient tabular-nums">{selectedYear}</span>
            </h1>

            <p className="animate-rise mt-4 max-w-3xl text-base leading-relaxed text-foreground/75 [animation-delay:0.2s] md:text-lg">
              <WriteText
                key={`desc-${selectedYear}`}
                text="Secretariat, Organizing Secretary, and the Volunteers & Mentors who make it happen."
                immediate
              />
            </p>
          </div>

          {/* Large Full-Width Rotating Official Cover Banner — Full Uncropped Picture */}
          <div className="animate-rise mt-8 [animation-delay:0.25s]">
            <div className="glass glow-border overflow-hidden rounded-2xl shadow-2xl sm:rounded-3xl">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setMemoryLightboxSrc(EXEC_COVER_PHOTOS[coverIdx])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setMemoryLightboxSrc(EXEC_COVER_PHOTOS[coverIdx]);
                  }
                }}
                aria-label="Open full-size Team SPSB & BdJSO group photo"
                className="flex w-full cursor-zoom-in items-center justify-center overflow-hidden bg-muted/30 dark:bg-neutral-950/60"
              >
                <GuccImage
                  src={EXEC_COVER_PHOTOS[coverIdx]}
                  alt={`Team BdJSO & SPSB Group Photo ${coverIdx + 1}`}
                  wrapperClassName="w-full"
                  className="mx-auto block h-auto max-h-[380px] w-full object-contain sm:max-h-[480px] lg:max-h-[580px]"
                />
              </div>

              <div className="flex flex-col justify-between gap-2.5 border-t border-border/80 bg-card/90 px-4 py-3 sm:flex-row sm:items-center sm:px-6 sm:py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-semibold tracking-tight text-foreground sm:text-base">
                    Team SPSB &amp; BdJSO
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    ({coverIdx + 1} / {EXEC_COVER_PHOTOS.length})
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <div className="flex items-center gap-1.5">
                    {EXEC_COVER_PHOTOS.map((url, idx) => (
                      <button
                        key={url}
                        type="button"
                        onClick={() => setCoverIdx(idx)}
                        aria-label={`Show cover photo ${idx + 1}`}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                          idx === coverIdx
                            ? 'w-7 bg-primary'
                            : 'w-2 bg-border hover:bg-primary/50'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setCoverIdx(
                          (prev) =>
                            (prev - 1 + EXEC_COVER_PHOTOS.length) %
                            EXEC_COVER_PHOTOS.length,
                        )
                      }
                      aria-label="Previous team cover photo"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary active:scale-95 sm:h-8 sm:w-8"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCoverIdx(
                          (prev) => (prev + 1) % EXEC_COVER_PHOTOS.length,
                        )
                      }
                      aria-label="Next team cover photo"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary active:scale-95 sm:h-8 sm:w-8"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* GUCC Glass Year Selector Pill Bar (2026 down to 2015) */}
          <div className="animate-rise mt-8 flex flex-wrap items-center justify-between gap-4 [animation-delay:0.3s]">
            <div className="glass max-w-full overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
              <div
                role="tablist"
                aria-label="Select executive year"
                className="inline-flex min-w-max items-center gap-1 rounded-full bg-transparent p-0"
              >
                {EXEC_YEARS.map((yr) => {
                  const active = yr === selectedYear;
                  return (
                    <button
                      key={yr}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedYear(yr)}
                      className={`inline-flex h-9 cursor-pointer items-center justify-center rounded-full px-3.5 font-mono text-sm whitespace-nowrap tabular-nums transition-all sm:px-4 ${
                        active
                          ? 'bg-gradient-to-r from-brand-400 to-aurora-400 font-semibold text-slate-950 shadow-[0_0_20px_-4px] shadow-brand-400/70'
                          : 'text-foreground/70 hover:text-foreground'
                      }`}
                    >
                      {yr}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => {
                  setTeamModalTab('apply');
                  setTeamModalOpen(true);
                }}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90 sm:gap-2 sm:px-5"
              >
                <UserPlus className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Join BdJSO Team</span>
                <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 sm:inline" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setTeamModalTab('admin');
                  setTeamModalOpen(true);
                }}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border bg-card/90 px-4 py-2.5 text-xs font-semibold text-foreground shadow-sm transition-all hover:border-primary/45 hover:text-primary"
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span>Admin Review</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Executive Sections Container */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 md:py-12 lg:px-8">
        {/* Wing Sub-Tabs + Search Filter */}
        <div className="mb-8 flex flex-col items-stretch justify-between gap-3 sm:mb-10 sm:gap-4 lg:flex-row lg:items-center">
          <div className="w-full max-w-full overflow-x-auto pb-1 [scrollbar-width:none] lg:w-auto lg:pb-0">
            <div
              role="tablist"
              aria-label="Filter executive groups"
              className="inline-flex min-w-max h-10 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground"
            >
              {(
                [
                  { id: 'all', label: 'All Groups' },
                  { id: 'coordinators', label: EXEC_GROUP_LABELS.coordinators },
                  { id: 'core_team', label: EXEC_GROUP_LABELS.core_team },
                  { id: 'volunteers', label: EXEC_GROUP_LABELS.volunteers },
                ] as const
              ).map((tab) => {
                const active = wingTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setWingTab(tab.id)}
                    className={`inline-flex h-8 cursor-pointer items-center justify-center rounded-md px-3.5 text-sm font-medium whitespace-nowrap transition-all ${
                      active
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex w-full items-center gap-3 sm:w-auto">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Filter ${selectedYear} roster...`}
                aria-label={`Search ${selectedYear} executive members`}
                className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <span className="hidden shrink-0 font-mono text-xs text-muted-foreground tabular-nums sm:inline">
              {totalMembersInView} shown
            </span>
          </div>
        </div>

        {sections.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card py-16 text-center text-muted-foreground">
            <p>
              No matching records found for {selectedYear}
              {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}.
            </p>
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 cursor-pointer rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-foreground hover:border-primary/40"
              >
                Clear search filter
              </button>
            )}
          </div>
        ) : (
          sections.map((sec) => (
            <section key={`${selectedYear}-${sec.group}`} className="mb-10 sm:mb-14">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 sm:mb-6">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground sm:gap-2.5 sm:text-2xl">
                  {getGroupSectionIcon(sec.group)}
                  <span>{sec.label}</span>
                </h2>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {selectedYear} · {sec.items.length} member
                  {sec.items.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                {sec.items.map(({ person, entry }) => {
                  const currentIdx = runningCardIndex++;
                  return renderExecutiveCard(person, entry, currentIdx);
                })}
              </div>
            </section>
          ))
        )}

        {/* Our Golden Memory — Seamless Marquee Gallery */}
        <section className="mt-14 overflow-hidden rounded-3xl border border-border bg-card/60 py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 px-6 sm:px-8">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                Archive Reel
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-foreground">
                Our Golden Memory
              </h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {GOLDEN_MEMORY_PHOTOS.length} moments · Click any photo to expand
            </span>
          </div>

          <div
            className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
          >
            <div className="animate-marquee flex w-max items-center gap-3">
              {[...GOLDEN_MEMORY_PHOTOS, ...GOLDEN_MEMORY_PHOTOS].map(
                (src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => setMemoryLightboxSrc(src)}
                    className="group relative h-44 w-64 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-border bg-muted sm:h-52 sm:w-80"
                    aria-label="Open Golden Memory photo preview"
                  >
                    <GuccImage
                      src={src}
                      alt="BdJSO & SPSB Golden Memory"
                      loading="lazy"
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                ),
              )}
            </div>
          </div>
        </section>

        {/* Collapsible 2015–2025 IJSO Medal Roll */}
        <div className="mt-10 rounded-2xl border border-border bg-card p-4 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 sm:items-center">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Bangladesh at IJSO (2026–2015 · 48 Medals)
                </h2>
                <p className="text-xs text-muted-foreground">
                  15 Silver &amp; 33 Bronze international medals stewarded by the
                  SPSB &amp; BdJSO committee
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowMedalTable((s) => !s)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-foreground hover:border-primary/40"
            >
              <span>{showMedalTable ? 'Hide Medal Roll' : 'View Medal Roll'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  showMedalTable ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {showMedalTable && (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border font-mono text-xs uppercase text-muted-foreground">
                    <th className="py-3 pr-4">Year</th>
                    <th className="py-3 pr-4">Host Country</th>
                    <th className="py-3 pr-4">Silver</th>
                    <th className="py-3 pr-4">Bronze</th>
                    <th className="py-3">Milestone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {IJSO_YEAR_HISTORY.map((row) => (
                    <tr key={row.year} className="hover:bg-muted/40">
                      <td className="py-3 pr-4 font-mono font-bold text-primary tabular-nums">
                        {row.year}
                      </td>
                      <td className="py-3 pr-4 font-medium text-foreground">
                        {row.host}
                      </td>
                      <td className="py-3 pr-4 font-mono font-semibold text-foreground tabular-nums">
                        {row.pending ? '—' : row.silver}
                      </td>
                      <td className="py-3 pr-4 font-mono font-semibold text-secondary tabular-nums">
                        {row.pending ? '—' : row.bronze}
                      </td>
                      <td className="py-3 text-xs text-muted-foreground">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Executive Profile Modal with Complete Details & Multi-Year History */}
      {selectedMember && (() => {
        const { person, entry } = selectedMember;
        const localFallback = getLocalAvatarSvg(person.name, person.avatarSeed);
        const modalSrc = person.photo || localFallback;
        const instText = [person.institution, person.department]
          .filter(Boolean)
          .join(' — ');
        const gmailHref = person.email
          ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(person.email)}`
          : null;

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="exec-modal-name"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 pb-16 backdrop-blur-sm sm:p-4"
            onClick={closeExecutiveProfile}
          >
            <div
              className="glass glow-border max-h-[84dvh] w-full max-w-lg overflow-y-auto rounded-3xl bg-card p-5 sm:max-h-[88vh] sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-border bg-muted shadow-sm sm:h-24 sm:w-24">
                    <GuccImage
                      src={modalSrc}
                      fallbackSrc={localFallback}
                      alt={person.name}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3
                      id="exec-modal-name"
                      className="font-display text-xl font-bold text-foreground"
                    >
                      {person.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-primary">
                      {entry.role} · {EXEC_GROUP_LABELS[entry.group]} ({entry.year})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeExecutiveProfile}
                  aria-label="Close executive profile"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Member Profile Info Cards */}
              {(instText || person.maskedPhone || person.email || person.location) && (
                <dl className="mt-5 space-y-2.5 text-sm">
                  {instText && (
                    <div className="flex items-start gap-3 rounded-xl border border-border/80 bg-background/60 px-3.5 py-2.5">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div className="min-w-0">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {person.isOrganization ? 'Organization' : 'Institution'}
                        </dt>
                        <dd className="break-words font-medium text-foreground">
                          {instText}
                        </dd>
                      </div>
                    </div>
                  )}

                  {person.maskedPhone && (
                    <div className="flex items-start gap-3 rounded-xl border border-border/80 bg-background/60 px-3.5 py-2.5">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      <div className="min-w-0">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Phone
                        </dt>
                        <dd className="font-mono font-medium text-foreground tabular-nums">
                          {person.maskedPhone}
                        </dd>
                      </div>
                    </div>
                  )}

                  {person.email && gmailHref && (
                    <div className="flex items-start gap-3 rounded-xl border border-border/80 bg-background/60 px-3.5 py-2.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                      <div className="min-w-0">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Email
                        </dt>
                        <dd className="break-all">
                          <a
                            href={gmailHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-primary/50 underline-offset-2 hover:text-primary"
                          >
                            <span>{person.email}</span>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        </dd>
                      </div>
                    </div>
                  )}

                  {person.location && (
                    <div className="flex items-start gap-3 rounded-xl border border-border/80 bg-background/60 px-3.5 py-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                      <div className="min-w-0">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Location
                        </dt>
                        <dd className="break-words font-medium text-foreground">
                          {person.location}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>
              )}

              {/* Full Multi-Year History Timeline */}
              <div className="mt-6 border-t border-border pt-5">
                <h4 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground tabular-nums">
                  Full history — {person.history.length} year
                  {person.history.length === 1 ? '' : 's'}
                </h4>

                <div className="relative space-y-3.5 pl-6 before:absolute before:bottom-1 before:left-2 before:top-1 before:w-0.5 before:bg-border">
                  {person.history.map((h) => {
                    const styles = getTimelineGroupStyles(h.group);
                    const isCurrent = h.year === entry.year && h.group === entry.group;
                    return (
                      <div
                        key={`${h.year}-${h.group}-${h.role}`}
                        className="relative"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[21px] top-1.5 h-3 w-3 rounded-full border-2 ring-4 ring-card ${
                            isCurrent
                              ? styles.dot
                              : 'border-primary/60 bg-card'
                          }`}
                        />
                        <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
                          <span
                            className={`font-mono font-bold tabular-nums ${styles.accentText}`}
                          >
                            {h.year}
                          </span>
                          <span aria-hidden="true" className="text-muted-foreground">
                            ·
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                            {EXEC_GROUP_LABELS[h.group]}
                          </span>
                        </div>
                        <p className="mt-0.5 font-display text-sm font-semibold text-foreground">
                          {h.role}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex justify-end border-t border-border pt-4">
                <a
                  href={gmailHref ?? 'mailto:info@bdjso.org'}
                  target={gmailHref ? '_blank' : undefined}
                  rel={gmailHref ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{person.email ? `Email ${person.name.split(' ')[0]}` : 'Contact Secretariat Desk'}</span>
                </a>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Golden Memory Lightbox Modal */}
      {memoryLightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Golden Memory Photo Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setMemoryLightboxSrc(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-card p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMemoryLightboxSrc(null)}
              aria-label="Close photo preview"
              className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-primary"
            >
              <X className="h-4 w-4" />
            </button>
            <GuccImage
              src={memoryLightboxSrc}
              alt="BdJSO & SPSB Golden Memory"
              wrapperClassName="rounded-2xl bg-black"
              className="max-h-[78vh] w-full object-contain"
            />
          </div>
        </div>
      )}
      <TeamJoinAndAdminModal
        open={teamModalOpen}
        initialTab={teamModalTab}
        defaultYear={selectedYear}
        onClose={() => setTeamModalOpen(false)}
        onExecutiveRosterUpdated={refreshDynamicExecutives}
      />
    </div>
  );
}
