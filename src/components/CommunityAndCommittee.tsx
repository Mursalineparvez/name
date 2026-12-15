import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronDown,
  ChevronRight,
  Code2,
  Crown,
  FileText,
  GraduationCap,
  Mail,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  BDJSO_FAQS,
  BDJSO_MEDIA,
  COMMITTEE_MEMBERS,
  GALLERY_PHOTOS,
  IJSO_YEAR_HISTORY,
  LEADERSHIP_SPOTLIGHT,
  MENTORS_TABS,
  type CommitteeMember,
  type PageRoute,
} from '../data/bdjsoData';
import {
  GuccImage,
  SelectItem,
  WriteText,
} from './GuccStage';
import { FadeInUp, SectionEyebrow } from './MotionPrimitives';

const EXEC_YEARS = [
  '2026',
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
  '2019',
  '2018',
  '2016',
];

function isMemberActiveInYear(yearRange: string, targetYear: string): boolean {
  const parts = yearRange.split(/[–-]/).map((s) => Number.parseInt(s.trim(), 10));
  const target = Number.parseInt(targetYear, 10);
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return target >= parts[0] && target <= parts[1];
  }
  return yearRange.includes(targetYear);
}

function getExecutiveRoleIcon(role: string) {
  const lower = role.toLowerCase();
  if (lower.includes('president')) {
    return <Crown className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('general secretary') || lower.includes('secretary')) {
    return <FileText className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('advisor') || lower.includes('coordinator')) {
    return <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('technical') || lower.includes('portal')) {
    return <Code2 className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('organizing') || lower.includes('event')) {
    return <Calendar className="h-5 w-5 shrink-0 text-primary" />;
  }
  if (lower.includes('volunteer')) {
    return <UserCheck className="h-5 w-5 shrink-0 text-primary" />;
  }
  return <Users className="h-5 w-5 shrink-0 text-primary" />;
}

function getExecutiveAccentPhoto(id: string): string | null {
  if (id === 'lead-farseem') return BDJSO_MEDIA.ijsoTeamPhoto;
  if (id === 'coord-munir-hasan') return BDJSO_MEDIA.aboutPhoto;
  if (id === 'lead-mahmud-mim') return BDJSO_MEDIA.campPhoto;
  if (id === 'lead-rezaul') return BDJSO_MEDIA.schoolOlympiadPhoto;
  if (id === 'lead-mursaline') return BDJSO_MEDIA.teamGroupPhoto;
  return null;
}

export function LeadershipAndMentorsSection({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [activeMentorId, setActiveMentorId] = useState(MENTORS_TABS[0].id);

  const activeMentor =
    MENTORS_TABS.find((m) => m.id === activeMentorId) ?? MENTORS_TABS[0];

  return (
    <>
      {/* SECTION 03: LEADERSHIP (GUCC Orbiting Dashed Circle + Portrait Frame + Giant Quote + WriteText) */}
      <section className="relative overflow-hidden border-b border-border bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionEyebrow number="03" label="Leadership" />

          <div className="mt-10 grid items-center gap-14 lg:grid-cols-12">
            {/* Orbital Frame + Portrait wrapped in GUCC SelectItem */}
            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-[380px]">
                {/* Spinning 40s Dashed Orbital Circle with Orbiting Dot */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full border border-dashed border-primary/35 animate-[spin_40s_linear_infinite]"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_12px_hsl(var(--secondary))]" />
                </div>

                <SelectItem>
                  <div className="relative rounded-[2rem] bg-gradient-to-br from-primary/50 via-border to-secondary/40 p-[2px] shadow-2xl">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-2px)] bg-card">
                      <GuccImage
                        src={LEADERSHIP_SPOTLIGHT.imageUrl}
                        fallbackSrc={LEADERSHIP_SPOTLIGHT.fallbackImage}
                        alt={LEADERSHIP_SPOTLIGHT.name}
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <span className="inline-block rounded-full bg-primary/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                          IJSO Country Coordinator
                        </span>
                        <h3 className="mt-2 font-display text-xl font-bold">
                          {LEADERSHIP_SPOTLIGHT.name}
                        </h3>
                        <p className="text-xs text-white/80">
                          {LEADERSHIP_SPOTLIGHT.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </SelectItem>

                {/* Floating Glass Overlay Pill */}
                <div className="glass glow-border absolute -bottom-5 -right-2 hidden rounded-2xl px-4 py-3 sm:block">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-primary">
                    Global Track Record
                  </div>
                  <div className="font-display text-sm font-bold text-foreground">
                    45 Medals · 2015–2025
                  </div>
                </div>
              </div>
            </div>

            {/* Giant Gradient Quote & WriteText Context */}
            <FadeInUp delay={0.1} className="lg:col-span-7">
              <div
                aria-hidden="true"
                className="font-display text-7xl font-black leading-none text-gradient select-none sm:text-8xl"
              >
                “
              </div>
              <blockquote className="-mt-4 font-display text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl">
                <WriteText text={LEADERSHIP_SPOTLIGHT.quote} msPerChar={16} />
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <div>
                  <div className="font-display text-lg font-bold text-foreground">
                    {LEADERSHIP_SPOTLIGHT.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {LEADERSHIP_SPOTLIGHT.role} ·{' '}
                    {LEADERSHIP_SPOTLIGHT.organization}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('executives')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <span>Explore Academic Committee</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* SECTION 04: MENTORS (GUCC lg:grid-cols-[340px_1fr] Vertical Tab Switcher) */}
      <section className="relative border-b border-border bg-muted/35 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionEyebrow number="04" label="Mentors" />
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Guided by{' '}
                <span className="text-gradient">SPSB leadership</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              <WriteText
                text="Meet the educators, scientists, and organizers steering the Bangladesh Junior Science Olympiad across Bangladesh."
                msPerChar={20}
              />
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[340px_1fr]">
            {/* Vertical Selector Tabs */}
            <div
              role="tablist"
              aria-label="BdJSO Mentors"
              className="flex flex-col gap-2.5"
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
                    className={`group flex cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'glass glow-border border-primary/50 shadow-md'
                        : 'border-border bg-card/70 hover:border-primary/30 hover:bg-card'
                    }`}
                  >
                    <div>
                      <div
                        className={`font-display text-base font-bold ${
                          active ? 'text-primary' : 'text-foreground'
                        }`}
                      >
                        {mentor.name}
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        {mentor.role}
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        active
                          ? 'translate-x-0.5 text-primary'
                          : 'text-muted-foreground opacity-50 group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Mentor Spotlight Panel */}
            <SelectItem key={activeMentor.id} immediate>
              <div className="glass glow-border grid items-center gap-7 rounded-[2rem] p-6 sm:grid-cols-12 sm:p-8">
                <div className="overflow-hidden rounded-2xl border border-border sm:col-span-5">
                  <GuccImage
                    src={activeMentor.imageUrl}
                    fallbackSrc={activeMentor.fallbackImage}
                    alt={activeMentor.name}
                    wrapperClassName="aspect-[4/3] sm:aspect-[4/5] w-full"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="sm:col-span-7">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {activeMentor.affiliation}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {activeMentor.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-secondary">
                    {activeMentor.role}
                  </p>

                  <blockquote className="mt-6 border-l-2 border-primary pl-4 text-base leading-relaxed text-muted-foreground">
                    “{activeMentor.message}”
                  </blockquote>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('executives')}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:opacity-90"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>Full Executive Directory</span>
                    </button>
                  </div>
                </div>
              </div>
            </SelectItem>
          </div>

          {/* GUCC Forced Dark Surface Callout Banner ("Meet the BdJSO Executives") */}
          <div className="dark dark-surface relative mt-14 overflow-hidden rounded-[2rem] border border-border bg-card p-8 text-foreground shadow-2xl sm:p-12">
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
                className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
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

/* SECTION 08: FAQ (GUCC Sticky Left Column + Rotating '+' Accordion) */
export function FaqSection({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <section
      id="faq"
      className="relative border-b border-border bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <SectionEyebrow number="08" label="FAQ" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Frequently asked{' '}
              <span className="text-gradient">questions</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              <WriteText
                text="Eligibility rules, free registration details, same-email student accounts, and the 2026 competition schedule straight from the official BdJSO Secretariat FAQ."
                msPerChar={18}
              />
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <span>Still have questions? Contact Secretariat</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3.5 lg:col-span-7">
            {BDJSO_FAQS.map((faq) => (
              <details
                key={faq.id}
                className="group glass lift rounded-2xl border border-border p-5 transition-colors open:border-primary/40 open:bg-card"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-foreground [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted/60 text-primary transition-transform duration-300 group-open:rotate-45">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-3.5 border-t border-border/70 pt-3.5 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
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
      className="relative border-b border-border bg-muted/35 py-20 lg:py-28"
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

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

/* GUCC 100% IDENTICAL EXECUTIVES PAGE: PageHero + Year Selector Pills + Wing Tabs + SelectItem Cursor-Revealed Executive Cards */
export function CommunityAndCommittee({
  showProofAndNotices = false,
  onOpenRegister,
  onNavigate,
}: {
  showProofAndNotices?: boolean;
  onOpenRegister?: () => void;
  onNavigate?: (route: PageRoute) => void;
}) {
  const [selectedYear, setSelectedYear] = useState('2026');
  const [wingTab, setWingTab] = useState<'all' | 'coordinators' | 'core_team' | 'volunteers'>('all');
  const [selectedMember, setSelectedMember] = useState<CommitteeMember | null>(null);
  const [showMedalTable, setShowMedalTable] = useState(false);

  if (showProofAndNotices && onNavigate) {
    return <LeadershipAndMentorsSection onNavigate={onNavigate} />;
  }

  const membersForYear = COMMITTEE_MEMBERS.filter((m) =>
    isMemberActiveInYear(m.year, selectedYear),
  );

  const filteredByWing = membersForYear.filter((m) =>
    wingTab === 'all' ? true : m.panel === wingTab,
  );

  const advisorsList = filteredByWing.filter((m) => m.panel === 'coordinators');
  const studentExecutivesList = filteredByWing.filter((m) => m.panel !== 'coordinators');

  function renderExecutiveCard(member: CommitteeMember, idx: number) {
    const portraitPhoto = getExecutiveAccentPhoto(member.id);
    return (
      <SelectItem
        key={`${selectedYear}-${wingTab}-${member.id}`}
        immediate={idx < 3}
      >
        <div className="relative group h-full">
          <div
            role="button"
            tabIndex={0}
            onClick={() => setSelectedMember(member)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedMember(member);
              }
            }}
            className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border border-border py-6 shadow-sm overflow-hidden min-h-[7.5rem] h-full relative cursor-pointer transition-all duration-300 hover:border-primary/45 hover:shadow-xl"
          >
            {/* Right-aligned subtle portrait / monogram silhouette matching GUCC */}
            <div className="relative flex flex-1 items-center">
              <div className="pointer-events-none absolute -right-5 -top-4 h-36 w-36 opacity-90 transition-transform duration-300 group-hover:translate-y-1 group-hover:scale-105">
                {portraitPhoto ? (
                  <div className="relative h-full w-full overflow-hidden rounded-full border border-border/40 bg-muted/30">
                    <GuccImage
                      src={portraitPhoto}
                      fallbackSrc={BDJSO_MEDIA.fallbackLab}
                      alt={`${member.name} — ${member.role}`}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-card via-card/35 to-transparent" />
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-primary/15 via-muted/40 to-secondary/15 ring-1 ring-border/40">
                    <span className="font-display text-3xl font-extrabold tracking-tight text-primary/45">
                      {member.initials}
                    </span>
                  </div>
                )}
              </div>

              {/* Left Text Block */}
              <div className="relative z-10 max-w-[calc(100%-86px)] px-6 pr-3">
                <div className="flex items-center gap-2 text-lg font-semibold leading-snug text-foreground">
                  {getExecutiveRoleIcon(member.role)}
                  <span className="line-clamp-2 overflow-hidden text-ellipsis transition-colors group-hover:text-primary">
                    {member.name}
                  </span>
                </div>
                <div
                  title={member.role}
                  className="mt-1 line-clamp-2 overflow-hidden text-ellipsis text-sm text-muted-foreground"
                >
                  {member.role}
                </div>
              </div>
            </div>
          </div>

          {/* GUCC Exact Floating Hover Action Pill */}
          <div className="absolute -bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border/60 bg-card/95 px-3 py-1.5 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 focus-within:opacity-100">
            <a
              href="mailto:info@bdjso.org"
              onClick={(e) => e.stopPropagation()}
              title={`Email ${member.name}`}
              aria-label={`Email ${member.name}`}
              className="rounded-full p-1.5 text-muted-foreground transition-all hover:scale-110 hover:bg-accent hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMember(member);
              }}
              className="cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-primary/10"
            >
              Profile
            </button>
          </div>
        </div>
      </SelectItem>
    );
  }

  return (
    <div className="bg-background pb-20">
      {/* GUCC PageHero Section */}
      <section className="relative overflow-hidden border-b border-border bg-background pt-10 pb-14 lg:pt-14 lg:pb-16">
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
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1 font-mono text-xs uppercase tracking-[0.15em] text-foreground/60">
              <li className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onNavigate?.('home')}
                  className="cursor-pointer py-1 transition-colors hover:text-foreground"
                >
                  Home
                </button>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </li>
              <li className="flex items-center gap-1">
                <span>Executives</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </li>
              <li className="font-medium text-secondary">{selectedYear}</li>
            </ol>
          </nav>

          {/* Animated Eyebrow + Display H1 + WriteText Description */}
          <p className="animate-rise inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.25em] text-secondary">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground/10 text-secondary ring-1 ring-foreground/15">
              <Users className="h-3.5 w-3.5" />
            </span>
            <span>Committee {selectedYear}</span>
          </p>

          <h1 className="animate-rise mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground text-balance [animation-delay:0.1s] sm:text-5xl lg:text-6xl">
            BdJSO Executives{' '}
            <span className="text-gradient">{selectedYear}</span>
          </h1>

          <p className="animate-rise mt-5 max-w-2xl text-base leading-relaxed text-foreground/75 [animation-delay:0.2s] md:text-lg">
            <WriteText
              key={`desc-${selectedYear}`}
              text={`The ${selectedYear} executive committee of the Bangladesh Junior Science Olympiad — SPSB coordinators, academic mentors, and volunteer leads across Bangladesh.`}
              immediate
            />
          </p>

          {/* GUCC Glass Year Selector Pill Bar */}
          <div className="animate-rise mt-8 flex flex-wrap items-center justify-between gap-4 [animation-delay:0.3s]">
            <div className="glass max-w-full overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
              <div
                role="tablist"
                aria-label="Select committee year"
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
                      className={`inline-flex h-9 cursor-pointer items-center justify-center rounded-full px-4 font-mono text-sm whitespace-nowrap transition-all ${
                        active
                          ? 'bg-gradient-to-r from-brand-400 to-aurora-400 font-semibold text-slate-950 shadow-[0_0_20px_-4px] shadow-brand-400/70'
                          : 'text-foreground/70 hover:text-foreground'
                      }`}
                    >
                      <span className="hidden md:inline">{yr}</span>
                      <span className="md:hidden">{yr.slice(-2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {onOpenRegister && (
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
              >
                <span>Join BdJSO {selectedYear}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Executive Sections Container */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        {/* Centered Wing Sub-Tabs Matching GUCC 'GUCC / CSS' Tabs */}
        <div className="mb-10 flex justify-center">
          <div className="max-w-full overflow-x-auto [scrollbar-width:none]">
            <div
              role="tablist"
              aria-label="Filter committee wings"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground"
            >
              {(
                [
                  { id: 'all', label: 'All Wings' },
                  { id: 'coordinators', label: 'SPSB & Advisory' },
                  { id: 'core_team', label: 'Core Team' },
                  { id: 'volunteers', label: 'Volunteer Corps' },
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
        </div>

        {filteredByWing.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            No committee members listed under this filter for {selectedYear}.
          </p>
        ) : (
          <>
            {/* Section 1: Coordinators & Advisors (Matches GUCC Faculty Advisors Section) */}
            {advisorsList.length > 0 && (
              <section className="mb-14">
                <h2 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-foreground">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  <span>Coordinators &amp; Advisors</span>
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {advisorsList.map((member, idx) =>
                    renderExecutiveCard(member, idx),
                  )}
                </div>
              </section>
            )}

            {/* Section 2: Core Team & Volunteers (Matches GUCC Student Executives Section) */}
            {studentExecutivesList.length > 0 && (
              <section className="mb-14">
                <h2 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-foreground">
                  <Users className="h-6 w-6 text-primary" />
                  <span>Core Team &amp; Volunteers</span>
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {studentExecutivesList.map((member, idx) =>
                    renderExecutiveCard(member, advisorsList.length + idx),
                  )}
                </div>
              </section>
            )}
          </>
        )}

        {/* Collapsible 2015–2025 IJSO Medal Roll */}
        <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Bangladesh at IJSO (2015–2025 · 45 Medals)
                </h2>
                <p className="text-xs text-muted-foreground">
                  15 Silver &amp; 30 Bronze international medals stewarded by the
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
                      <td className="py-3 pr-4 font-mono font-bold text-primary">
                        {row.year}
                      </td>
                      <td className="py-3 pr-4 font-medium text-foreground">
                        {row.host}
                      </td>
                      <td className="py-3 pr-4 font-mono font-semibold text-foreground">
                        {row.silver}
                      </td>
                      <td className="py-3 pr-4 font-mono font-semibold text-secondary">
                        {row.bronze}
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

      {/* Executive Profile Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="glass glow-border w-full max-w-md rounded-3xl bg-card p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/15 font-display text-lg font-bold text-primary">
                  {selectedMember.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {selectedMember.name}
                  </h3>
                  <p className="text-xs font-medium text-primary">
                    {selectedMember.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close executive profile"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Affiliation
                </span>
                <p className="font-medium text-foreground">
                  {selectedMember.affiliation}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Responsibility &amp; Focus
                </span>
                <p className="font-medium text-foreground">
                  {selectedMember.discipline}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Active Tenure
                </span>
                <p className="font-mono font-semibold text-secondary">
                  {selectedMember.year}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end border-t border-border pt-4">
              <a
                href="mailto:info@bdjso.org"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Contact Secretariat Desk</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
