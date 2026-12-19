import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  type BlogArticle,
  type PageRoute,
} from '../data/bdjsoData';
import {
  BDJSO_YEARLY_ARCHIVES,
  YEARLY_STAGE_ORDER,
  type YearlyPhotoMoment,
  type YearlyStageDispatch,
  type YearlyStageType,
} from '../data/bdjsoYearlyBlogData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';
import { YearlyEditionArtwork } from './YearlyEditionArtwork';

type StageFilter = 'All' | YearlyStageType;

const STAGE_LABEL_BN: Record<YearlyStageType, string> = {
  National: 'জাতীয় পর্ব',
  Regional: 'আঞ্চলিক পর্ব',
  'School Olympiad': 'স্কুল অলিম্পিয়াড',
  Activation: 'অ্যাক্টিভেশন',
};

export function BlogSection({
  compact = false,
  onNavigate,
}: {
  compact?: boolean;
  onNavigate?: (route: PageRoute) => void;
}) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [activeDispatch, setActiveDispatch] =
    useState<YearlyStageDispatch | null>(null);
  const [activeMoment, setActiveMoment] = useState<
    (YearlyPhotoMoment & { year: string; edition: string }) | null
  >(null);
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [stageFilter, setStageFilter] = useState<StageFilter>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const topics = ['All', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.topic)))];
  const visibleArticles = BLOG_ARTICLES.filter((post) =>
    topicFilter === 'All' ? true : post.topic === topicFilter,
  ).slice(0, compact ? 3 : BLOG_ARTICLES.length);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredEditions = useMemo(() => {
    return BDJSO_YEARLY_ARCHIVES.filter((edition) =>
      selectedYear === 'All' ? true : edition.year === selectedYear,
    )
      .map((edition) => {
        const stages = edition.stages.filter((dispatch) => {
          const matchesStage =
            stageFilter === 'All' ? true : dispatch.stage === stageFilter;
          if (!matchesStage) return false;
          if (!normalizedQuery) return true;
          const haystack = [
            edition.year,
            edition.editionNumber,
            edition.editionBn,
            edition.ijsoLink,
            edition.ijsoOutcome,
            dispatch.stage,
            dispatch.stageBn,
            dispatch.title,
            dispatch.titleBn,
            dispatch.venueOrScope,
            dispatch.excerpt,
            ...edition.timelineEvents.map((ev) => `${ev.title} ${ev.detail}`),
            ...dispatch.highlights,
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return {
          ...edition,
          stages,
        };
      })
      .filter((edition) => edition.stages.length > 0);
  }, [selectedYear, stageFilter, normalizedQuery]);

  const totalMatchingDispatches = useMemo(
    () => filteredEditions.reduce((acc, ed) => acc + ed.stages.length, 0),
    [filteredEditions],
  );

  useEffect(() => {
    if (!activeArticle && !activeDispatch && !activeMoment) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setActiveDispatch(null);
        setActiveMoment(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, activeDispatch, activeMoment]);

  return (
    <section
      id="blog"
      className="relative border-b border-border bg-background py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="07" label="From the blog & 2026–2015 archive" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {compact ? (
                <>
                  Latest <span className="text-gradient">stories</span>
                </>
              ) : (
                <>
                  Stories &{' '}
                  <span className="text-gradient">2026–2015 Chronicle</span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="max-w-md text-sm text-muted-foreground">
              <WriteText
                text={
                  compact
                    ? 'Study guides, National Camp dispatches, grassroots school olympiads, and year-by-year archives from 2026 back to 2015.'
                    : 'Featured editorial guides alongside complete year-by-year National, Regional, School Olympiad, Activation & chronological incident logs (2026–2015).'
                }
                msPerChar={18}
              />
            </p>
            {compact && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <span>Blog & 2026–2015 Archive</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {!compact && (
          <div className="mt-8 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setTopicFilter(topic)}
                className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-xl border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  topicFilter === topic
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        )}

        {/* Featured Editorial Articles */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleArticles.map((post, idx) => (
            <SelectItem
              key={`${topicFilter}-${post.id}`}
              immediate={!compact && idx < 3}
            >
              <div className="group lift flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-video overflow-hidden">
                  <GuccImage
                    src={post.imageUrl}
                    fallbackSrc={post.fallbackImage}
                    alt={post.title}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono font-semibold text-white/95">
                    <span className="uppercase tracking-wider">{post.topic}</span>
                    <span>{post.date}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span>{post.author}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-primary">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-foreground">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5">
                    <span className="text-xs text-muted-foreground">
                      {post.authorRole}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(post)}
                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Read Story</span>
                    </button>
                  </div>
                </div>
              </div>
            </SelectItem>
          ))}
        </div>

        {/* Full Year-by-Year (2026 -> 2015) Editorial Chronicle & Photo Archive */}
        {!compact && (
          <div
            id="yearly-chronicle"
            className="mt-20 border-t border-border pt-16"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  2026 → 2015 Edition Archive · National · Regional · School
                  Olympiad · Activation
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Every BdJSO Year in Detail (2026–2015)
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  প্রতিটি আসরের ছবি, ধারাবাহিক ঘটনাপঞ্জি, জাতীয় পর্ব, আঞ্চলিক বাছাই,
                  স্কুল অলিম্পিয়াড ও অ্যাক্টিভেশন সংকলন —{' '}
                  <a
                    href="https://www.facebook.com/SPSBZone"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    SPSBZone
                  </a>{' '}
                  ও{' '}
                  <a
                    href="https://www.facebook.com/bdjso"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    BdJSO Official
                  </a>{' '}
                  থেকে সংগৃহীত।
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 rounded-2xl border border-border bg-card px-5 py-3.5">
                <div>
                  <div className="font-display text-xl font-bold tabular-nums text-foreground">
                    12
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Editions
                  </div>
                </div>
                <div className="border-l border-border pl-4">
                  <div className="font-display text-xl font-bold tabular-nums text-primary">
                    {totalMatchingDispatches}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Dispatches
                  </div>
                </div>
                <div className="border-l border-border pl-4">
                  <div className="font-display text-xl font-bold tabular-nums text-foreground">
                    45
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    IJSO Medals
                  </div>
                </div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="mt-8 space-y-4 rounded-2xl border border-border bg-card/70 p-4 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div
                  role="tablist"
                  aria-label="Filter by Olympiad stage"
                  className="flex flex-wrap gap-2"
                >
                  {(['All', ...YEARLY_STAGE_ORDER] as StageFilter[]).map(
                    (stage) => {
                      const active = stageFilter === stage;
                      return (
                        <button
                          key={stage}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setStageFilter(stage)}
                          className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-background text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {stage === 'All'
                            ? 'All 4 Stages'
                            : `${stage} · ${STAGE_LABEL_BN[stage]}`}
                        </button>
                      );
                    },
                  )}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search district, venue, year..."
                    aria-label="Search yearly archives"
                    className="min-h-[44px] w-full rounded-xl border border-border bg-background pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedYear('All')}
                  className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl border px-4 py-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                    selectedYear === 'All'
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground hover:text-foreground'
                  }`}
                >
                  All Years (2026–2015)
                </button>
                {BDJSO_YEARLY_ARCHIVES.map((edition) => {
                  const active = selectedYear === edition.year;
                  return (
                    <button
                      key={edition.year}
                      type="button"
                      onClick={() => setSelectedYear(edition.year)}
                      className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl border px-3.5 py-2 font-mono text-xs font-bold tabular-nums transition-colors ${
                        active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      {edition.year}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredEditions.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-border bg-card p-10 text-center">
                <p className="font-display text-lg font-bold text-foreground">
                  No yearly dispatches matched your filter
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try clearing the search query or selecting All Years and All 4
                  Stages.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedYear('All');
                    setStageFilter('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-border bg-background px-5 py-2 text-xs font-semibold text-foreground hover:border-primary"
                >
                  Reset Archive Filters
                </button>
              </div>
            ) : (
              <div className="mt-10 space-y-12">
                {filteredEditions.map((edition) => {
                  // Years 2026 & 2025 have 4 real photos (one per stage).
                  // Years 2024..2015 lead with their spotlight visual/photo + 3 clean typographic chronicle cards when showing all stages.
                  const hasPhotoOnEveryStage = edition.stages.every((s) =>
                    Boolean(s.imageUrl),
                  );
                  const leadStage = edition.stages[0];
                  const secondaryStages = edition.stages.slice(1);

                  return (
                    <article
                      key={edition.year}
                      className="rounded-3xl border border-border bg-card/55 p-5 sm:p-8"
                    >
                      {/* Edition Header */}
                      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span className="font-display text-3xl font-extrabold tabular-nums tracking-tight text-primary sm:text-4xl">
                              {edition.year}
                            </span>
                            <span className="font-display text-lg font-bold text-foreground sm:text-xl">
                              {edition.editionNumber}
                            </span>
                            <span className="text-sm font-medium text-muted-foreground">
                              · {edition.editionBn}
                            </span>
                          </div>

                          <p className="mt-2 font-mono text-xs text-muted-foreground">
                            {edition.ijsoLink} · {edition.reachLabel} ·{' '}
                            {edition.organizers}
                          </p>
                          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted-foreground">
                            {edition.summary}
                          </p>
                        </div>

                        <div className="shrink-0 border-t border-border pt-3 text-left lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0 lg:text-right">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            IJSO Result & Outcome
                          </div>
                          <div className="mt-0.5 font-display text-sm font-bold text-foreground">
                            {edition.ijsoOutcome}
                          </div>
                        </div>
                      </div>

                      {/* Chronological Incident Log for This Year (প্রতি বছরের উল্লেখযোগ্য ঘটনা) */}
                      <div className="mt-6">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                          {edition.year} Key Events & Chronicle · এই বছরের ধারাবাহিক ঘটনাপঞ্জি
                        </div>
                        <div className="mt-3 grid grid-cols-1 gap-4 border-b border-border pb-6 sm:grid-cols-2 lg:grid-cols-4">
                          {edition.timelineEvents.map((ev, evIdx) => (
                            <div
                              key={`${edition.year}-ev-${evIdx}`}
                              className="flex flex-col justify-between rounded-xl border border-border/80 bg-background/80 p-4"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-primary">
                                  <span>{ev.date}</span>
                                  <span className="tabular-nums text-muted-foreground">
                                    0{evIdx + 1}
                                  </span>
                                </div>
                                <h4 className="mt-1.5 font-display text-sm font-bold leading-snug text-foreground">
                                  {ev.title}
                                </h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                  {ev.detail}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Visual Stage Dispatches */}
                      {hasPhotoOnEveryStage ? (
                        /* 2026 & 2025: All 4 stages display their own verified authentic year photograph */
                        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                          {edition.stages.map((dispatch) => (
                            <div
                              key={dispatch.id}
                              className="group lift flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background"
                            >
                              <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
                                <GuccImage
                                  src={dispatch.imageUrl}
                                  fallbackSrc={dispatch.fallbackImage}
                                  alt={`${dispatch.year} ${dispatch.stage} — ${dispatch.title}`}
                                  wrapperClassName="h-full w-full"
                                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                                <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs font-semibold text-white">
                                  <span className="font-mono uppercase tracking-wider">
                                    {dispatch.stage} · {dispatch.stageBn}
                                  </span>
                                  <span className="font-mono tabular-nums text-white/95">
                                    {dispatch.year}
                                  </span>
                                </div>
                              </div>

                              <div className="flex flex-1 flex-col justify-between p-5">
                                <div>
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground">
                                    <span className="inline-flex items-center gap-1">
                                      <Calendar className="h-3 w-3 text-primary" />
                                      {dispatch.dateLabel}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="inline-flex items-center gap-1">
                                      <MapPin className="h-3 w-3 text-primary" />
                                      {dispatch.venueOrScope}
                                    </span>
                                  </div>

                                  <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-foreground sm:text-lg">
                                    {dispatch.title}
                                  </h3>
                                  <p className="mt-1 text-xs font-medium text-primary">
                                    {dispatch.titleBn}
                                  </p>
                                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                                    {dispatch.excerpt}
                                  </p>

                                  <ul className="mt-3 space-y-1.5 border-t border-border/60 pt-3">
                                    {dispatch.highlights.map((item, i) => (
                                      <li
                                        key={i}
                                        className="flex items-start gap-2 text-xs text-muted-foreground"
                                      >
                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5">
                                  <a
                                    href={dispatch.sourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                  >
                                    <span>{dispatch.sourceLabel}</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>

                                  <button
                                    type="button"
                                    onClick={() => setActiveDispatch(dispatch)}
                                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                                  >
                                    <BookOpen className="h-3.5 w-3.5" />
                                    <span>Read Dispatch</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        /* 2024..2015: Museum Editorial Asymmetric Lead Spotlight (Photo or Bespoke Diorama) + Clean Typographic Chronicle Grid */
                        <div className="mt-6 space-y-6">
                          {leadStage && (
                            <div className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-background lg:grid-cols-12">
                              <div className="relative aspect-[16/9] overflow-hidden border-b border-border lg:col-span-7 lg:aspect-auto lg:min-h-[300px] lg:border-b-0 lg:border-r">
                                {leadStage.imageUrl ? (
                                  <>
                                    <GuccImage
                                      src={leadStage.imageUrl}
                                      fallbackSrc={leadStage.fallbackImage}
                                      alt={`${leadStage.year} ${leadStage.stage} — ${leadStage.title}`}
                                      wrapperClassName="h-full w-full"
                                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                                  </>
                                ) : (
                                  <YearlyEditionArtwork
                                    dispatch={leadStage}
                                    edition={edition}
                                  />
                                )}
                                <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs font-semibold text-white">
                                  <span className="font-mono uppercase tracking-wider">
                                    {leadStage.stage} · {leadStage.stageBn}
                                  </span>
                                  <span className="font-mono tabular-nums text-white/95">
                                    {leadStage.year}
                                  </span>
                                </div>
                              </div>

                              <div className="flex flex-col justify-between p-6 lg:col-span-5">
                                <div>
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground">
                                    <span className="inline-flex items-center gap-1">
                                      <Calendar className="h-3 w-3 text-primary" />
                                      {leadStage.dateLabel}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>{leadStage.venueOrScope}</span>
                                  </div>

                                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-foreground sm:text-xl">
                                    {leadStage.title}
                                  </h3>
                                  <p className="mt-1 text-xs font-medium text-primary">
                                    {leadStage.titleBn}
                                  </p>
                                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                    {leadStage.excerpt}
                                  </p>

                                  <ul className="mt-4 space-y-1.5 border-t border-border/60 pt-3">
                                    {leadStage.highlights.map((item, i) => (
                                      <li
                                        key={i}
                                        className="flex items-start gap-2 text-xs text-muted-foreground"
                                      >
                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5">
                                  <a
                                    href={leadStage.sourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                  >
                                    <span>{leadStage.sourceLabel}</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>

                                  <button
                                    type="button"
                                    onClick={() => setActiveDispatch(leadStage)}
                                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                                  >
                                    <BookOpen className="h-3.5 w-3.5" />
                                    <span>Read Full Dispatch</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          )}

                          {secondaryStages.length > 0 && (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                              {secondaryStages.map((dispatch) => (
                                <div
                                  key={dispatch.id}
                                  className="lift flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-5"
                                >
                                  <div>
                                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                                      <span>{dispatch.stage}</span>
                                      <span className="tabular-nums text-muted-foreground">
                                        {dispatch.dateLabel}
                                      </span>
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                                      {dispatch.stageBn} · {dispatch.venueOrScope}
                                    </p>

                                    <h3 className="mt-3 font-display text-base font-bold leading-snug text-foreground">
                                      {dispatch.title}
                                    </h3>
                                    <p className="mt-1 text-xs font-medium text-primary">
                                      {dispatch.titleBn}
                                    </p>
                                    <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                                      {dispatch.excerpt}
                                    </p>

                                    <ul className="mt-3 space-y-1.5 border-t border-border/60 pt-3">
                                      {dispatch.highlights.map((item, i) => (
                                        <li
                                          key={i}
                                          className="flex items-start gap-2 text-xs text-muted-foreground"
                                        >
                                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3">
                                    <a
                                      href={dispatch.sourceUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex min-h-[40px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                    >
                                      <span>{dispatch.sourceLabel}</span>
                                      <ExternalLink className="h-3 w-3" />
                                    </a>

                                    <button
                                      type="button"
                                      onClick={() => setActiveDispatch(dispatch)}
                                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 text-xs font-bold text-primary hover:underline"
                                    >
                                      <BookOpen className="h-3.5 w-3.5" />
                                      <span>Details</span>
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Museum Photo Moments Gallery Strip for 2026 & 2025 */}
                      {edition.featuredMoments &&
                        edition.featuredMoments.length > 0 && (
                          <div className="mt-7 border-t border-border pt-6">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                {edition.year} Archival Photo Strip · আরও কিছু মুহূর্ত
                              </span>
                              <span className="font-mono text-[11px] text-muted-foreground">
                                Click any photo to inspect
                              </span>
                            </div>

                            <div className="mt-3.5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
                              {edition.featuredMoments.map((moment) => (
                                <button
                                  key={moment.src}
                                  type="button"
                                  onClick={() =>
                                    setActiveMoment({
                                      ...moment,
                                      year: edition.year,
                                      edition: edition.editionNumber,
                                    })
                                  }
                                  className="group cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
                                >
                                  <div className="aspect-[16/10] overflow-hidden rounded-xl border border-border bg-background">
                                    <GuccImage
                                      src={moment.src}
                                      alt={moment.caption}
                                      wrapperClassName="h-full w-full"
                                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                                    />
                                  </div>
                                  <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">
                                    <span className="font-mono font-semibold text-foreground">
                                      {moment.figureCode}
                                    </span>{' '}
                                    — {moment.caption}
                                  </p>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Featured Story Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <article
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {activeArticle.topic} · {activeArticle.date}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">
                  {activeArticle.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {activeArticle.author} — {activeArticle.authorRole}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-video overflow-hidden rounded-2xl border border-border">
              <GuccImage
                src={activeArticle.imageUrl}
                fallbackSrc={activeArticle.fallbackImage}
                alt={activeArticle.title}
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              {activeArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>
        </div>
      )}

      {/* Yearly Stage Dispatch Modal */}
      {activeDispatch && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveDispatch(null)}
        >
          <article
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {activeDispatch.year} · {activeDispatch.edition} ·{' '}
                  {activeDispatch.stage} ({activeDispatch.stageBn})
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-foreground sm:text-2xl">
                  {activeDispatch.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {activeDispatch.titleBn}
                </p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {activeDispatch.dateLabel} · {activeDispatch.venueOrScope}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDispatch(null)}
                aria-label="Close dispatch"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-video overflow-hidden rounded-2xl border border-border">
              {activeDispatch.imageUrl ? (
                <GuccImage
                  src={activeDispatch.imageUrl}
                  fallbackSrc={activeDispatch.fallbackImage}
                  alt={activeDispatch.title}
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <YearlyEditionArtwork dispatch={activeDispatch} />
              )}
            </div>

            <div className="mt-5 rounded-2xl border border-border bg-background p-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                Key Records & Highlights
              </div>
              <ul className="mt-2.5 space-y-2">
                {activeDispatch.highlights.map((hl, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              {activeDispatch.fullStory.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <a
                href={activeDispatch.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <span>Source: {activeDispatch.sourceLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setActiveDispatch(null)}
                className="min-h-[44px] cursor-pointer rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:border-primary"
              >
                Close
              </button>
            </div>
          </article>
        </div>
      )}

      {/* Photo Moment Lightbox Modal */}
      {activeMoment && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveMoment(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-3xl border border-border bg-card p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <div className="font-mono text-xs font-semibold text-primary">
                {activeMoment.year} · {activeMoment.edition} ·{' '}
                {activeMoment.figureCode}
              </div>
              <button
                type="button"
                onClick={() => setActiveMoment(null)}
                aria-label="Close photo"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-background">
              <GuccImage
                src={activeMoment.src}
                alt={activeMoment.caption}
                wrapperClassName="h-full w-full"
                className="h-full w-full object-contain bg-black/90"
              />
            </div>
            <p className="mt-3 text-sm font-medium text-foreground">
              {activeMoment.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
