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
  type YearlyStageDispatch,
  type YearlyStageType,
} from '../data/bdjsoYearlyBlogData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';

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
    if (!activeArticle && !activeDispatch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setActiveDispatch(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, activeDispatch]);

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
                    : 'Featured editorial guides alongside complete year-by-year National, Regional, School Olympiad & Activation records (2026–2015) curated from SPSBZone & BdJSO.'
                }
                msPerChar={18}
              />
            </p>
            {compact && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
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
                className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleArticles.map((post, idx) => (
            <SelectItem
              key={`${topicFilter}-${post.id}`}
              immediate={!compact && idx < 3}
            >
              <div className="group lift flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
                <div className="relative aspect-video overflow-hidden">
                  <GuccImage
                    src={post.imageUrl}
                    fallbackSrc={post.fallbackImage}
                    alt={post.title}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                    {post.topic}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-primary">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-foreground">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                    <span className="text-xs font-medium text-muted-foreground">
                      {post.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(post)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-bold text-primary hover:underline"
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

        {/* Full Year-by-Year (2026 -> 2015) National, Regional, School Olympiad & Activation Blog Archive */}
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
                  প্রতিটি আসরের জাতীয় পর্ব, আঞ্চলিক বাছাই, স্কুল অলিম্পিয়াড ও
                  অ্যাক্টিভেশন কার্যক্রমের সম্পূর্ণ ধারাবাহিক সংকলন — সরাসরি{' '}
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
                  আর্কাইভ থেকে সংগৃহীত।
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card px-5 py-3.5 sm:flex sm:items-center sm:gap-6">
                <div>
                  <div className="font-display text-xl font-bold tabular-nums text-foreground">
                    12
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Editions (2026–2015)
                  </div>
                </div>
                <div className="hidden h-8 w-px bg-border sm:block" />
                <div>
                  <div className="font-display text-xl font-bold tabular-nums text-primary">
                    {totalMatchingDispatches}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Dispatches Shown
                  </div>
                </div>
                <div className="hidden h-8 w-px bg-border sm:block" />
                <div>
                  <div className="font-display text-xl font-bold tabular-nums text-foreground">
                    45
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    IJSO Medals
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky / Clean Filter Controls */}
            <div className="mt-8 space-y-4 rounded-3xl border border-border bg-card/70 p-4 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {/* Stage Filter */}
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

                {/* Search Box */}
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

              {/* Year Filter Strip (Strictly 2026 -> 2015) */}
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

            {/* Filtered Year Blocks */}
            {filteredEditions.length === 0 ? (
              <div className="mt-10 rounded-3xl border border-border bg-card p-10 text-center">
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
                {filteredEditions.map((edition) => (
                  <article
                    key={edition.year}
                    className="rounded-3xl border border-border bg-card/60 p-5 sm:p-8"
                  >
                    {/* Year Header */}
                    <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
                      <div>
                        <div className="flex flex-wrap items-baseline gap-3">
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

                      <div className="shrink-0 rounded-2xl border border-border bg-background px-4 py-3 text-left lg:text-right">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          IJSO Outcome
                        </div>
                        <div className="mt-0.5 font-display text-sm font-bold text-foreground">
                          {edition.ijsoOutcome}
                        </div>
                      </div>
                    </div>

                    {/* 4-Stage Grid (National, Regional, School Olympiad, Activation) */}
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
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs font-semibold text-white">
                              <span className="font-mono uppercase tracking-wider">
                                {dispatch.stage} · {dispatch.stageBn}
                              </span>
                              <span className="font-mono tabular-nums text-white/90">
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
                                {dispatch.highlights.slice(0, 2).map((item, i) => (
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
                  </article>
                ))}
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
                className="h-full w-full object-cover"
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
              <GuccImage
                src={activeDispatch.imageUrl}
                fallbackSrc={activeDispatch.fallbackImage}
                alt={activeDispatch.title}
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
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
    </section>
  );
}
