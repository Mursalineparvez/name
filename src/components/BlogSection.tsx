import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FolderOpen,
  Layers,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  type BlogArticle,
  type PageRoute,
} from '../data/bdjsoData';
import {
  CURATED_BLOG_POSTS,
  CURATED_TOPICS,
  type CuratedBlogPost,
  type CuratedTopicId,
} from '../data/curatedBlogPostsData';
import {
  BDJSO_YEARLY_ARCHIVES,
  YEARLY_STAGE_ORDER,
  type BdjsoYearEditionArchive,
  type YearlyStageDispatch,
  type YearlyStageType,
} from '../data/bdjsoYearlyBlogData';
import {
  ALL_BDJSO_EVENTS,
  type BdjsoArchiveEvent,
} from '../data/eventsArchiveData';
import {
  checkIsAdminUser,
  subscribeAuthState,
  subscribeBlogDispatches,
  type BlogDispatchRecord,
} from '../lib/firebase';
import { BlogDriveManagerModal } from './BlogDriveManagerModal';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';

type ContentFilter =
  | 'all'
  | CuratedTopicId
  | `stage:${YearlyStageType}`;

type MergedStageDispatch = YearlyStageDispatch & {
  eventDate?: string;
  savedRecord?: BlogDispatchRecord;
};

type ActivePhotoMoment = {
  src: string;
  fallbackSrc?: string;
  caption: string;
  figureCode?: string;
};

type MergedYearEdition = Omit<BdjsoYearEditionArchive, 'stages' | 'featuredMoments'> & {
  stages: MergedStageDispatch[];
  datedEvents: MergedStageDispatch[];
  curatedPosts: CuratedBlogPost[];
};

const STAGE_LABEL_BN: Record<YearlyStageType, string> = {
  National: 'জাতীয় পর্ব',
  Regional: 'আঞ্চলিক পর্ব',
  'School Olympiad': 'স্কুল অলিম্পিয়াড',
  Activation: 'অ্যাক্টিভেশন',
};

const SHORT_TOPIC_LABEL: Record<CuratedTopicId, string> = {
  'ijso-global': 'IJSO & Global',
  'prep-syllabus': 'Prep & Syllabus',
  'national-regional': 'National & School',
  'labs-camps': 'Labs & Camps',
  'outreach-special': 'Astronomy & STEM',
};

const SHORT_STAGE_LABEL: Record<YearlyStageType, string> = {
  National: 'National',
  Regional: 'Regional',
  'School Olympiad': 'School',
  Activation: 'Activation',
};

const TOPIC_BY_ID = new Map(CURATED_TOPICS.map((t) => [t.id, t]));

const MONTH_NUM_MAP: Record<string, string> = {
  jan: '01',
  feb: '02',
  mar: '03',
  apr: '04',
  may: '05',
  jun: '06',
  jul: '07',
  aug: '08',
  sep: '09',
  oct: '10',
  nov: '11',
  dec: '12',
};

function inferDispatchSortDate(dispatch: MergedStageDispatch): string {
  if (dispatch.eventDate && /^\d{4}-\d{2}-\d{2}$/.test(dispatch.eventDate)) {
    return dispatch.eventDate;
  }
  const match = dispatch.dateLabel.match(
    /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})/i,
  );
  if (match) {
    const m = MONTH_NUM_MAP[match[1].slice(0, 3).toLowerCase()] ?? '08';
    const d = match[2].padStart(2, '0');
    return `${dispatch.year}-${m}-${d}`;
  }
  const stageIdx = YEARLY_STAGE_ORDER.indexOf(dispatch.stage);
  const fallbackDay = String(20 - Math.max(0, stageIdx) * 3).padStart(2, '0');
  return `${dispatch.year}-08-${fallbackDay}`;
}

function recordToMergedDispatch(
  rec: BlogDispatchRecord,
): MergedStageDispatch {
  return {
    id: rec.dispatchId,
    year: rec.year,
    edition: rec.edition,
    stage: rec.stage,
    stageBn: rec.stageBn,
    title: rec.title,
    titleBn: rec.titleBn,
    dateLabel: rec.dateLabel,
    venueOrScope: rec.venueOrScope,
    sourceLabel: rec.sourceLabel,
    sourceUrl: rec.sourceUrl || 'https://www.facebook.com/bdjso',
    imageUrl: rec.imageUrl || undefined,
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    excerpt: rec.excerpt,
    highlights: rec.highlights,
    fullStory: rec.fullStory,
    eventDate: rec.eventDate,
    savedRecord: rec,
  };
}

function mapArchiveCategoryToStage(
  category: BdjsoArchiveEvent['category'],
): YearlyStageType {
  switch (category) {
    case 'IJSO':
    case 'National & Camp':
      return 'National';
    case 'Regional & Online':
      return 'Regional';
    case 'School Olympiad':
      return 'School Olympiad';
    case 'Preparation Workshop':
    default:
      return 'Activation';
  }
}

function formatArchiveIsoDateLabel(isoDate: string): string {
  const m = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return isoDate;
  const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(dt.getTime())) return isoDate;
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function archiveEventToMergedDispatch(
  ev: BdjsoArchiveEvent,
): MergedStageDispatch {
  const stage = mapArchiveCategoryToStage(ev.category);
  const edition = ev.year === '2026' ? '12th BdJSO' : '11th BdJSO';
  return {
    id: ev.id,
    year: ev.year,
    edition,
    stage,
    stageBn: STAGE_LABEL_BN[stage],
    title: ev.title,
    titleBn: '',
    dateLabel: formatArchiveIsoDateLabel(ev.date),
    venueOrScope: ev.location || 'Bangladesh',
    sourceLabel: 'BdJSO Official Facebook & Archive',
    sourceUrl: ev.postUrl || 'https://www.facebook.com/bdjso',
    imageUrl: ev.imageUrl,
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    excerpt: ev.summary,
    highlights: [
      `${ev.category} · ${ev.location || 'Bangladesh'}`,
      ...ev.paragraphs.slice(1, 3).map((p) => p.slice(0, 150)),
    ].slice(0, 3),
    fullStory: ev.paragraphs,
    eventDate: ev.date,
  };
}

export function BlogSection({
  compact = false,
  onNavigate,
}: {
  compact?: boolean;
  onNavigate?: (route: PageRoute) => void;
}) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [activeCuratedPost, setActiveCuratedPost] =
    useState<CuratedBlogPost | null>(null);
  const [activeDispatch, setActiveDispatch] =
    useState<MergedStageDispatch | null>(null);
  const [activeMoment, setActiveMoment] =
    useState<ActivePhotoMoment | null>(null);

  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [contentFilter, setContentFilter] = useState<ContentFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedDatedYears, setExpandedDatedYears] = useState<
    Record<string, boolean>
  >({});

  const [customDispatches, setCustomDispatches] = useState<BlogDispatchRecord[]>(
    [],
  );
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [managerEditStatic, setManagerEditStatic] =
    useState<YearlyStageDispatch | null>(null);
  const [managerEditSaved, setManagerEditSaved] =
    useState<BlogDispatchRecord | null>(null);

  useEffect(() => {
    const unsubDispatches = subscribeBlogDispatches((items) => {
      setCustomDispatches(items);
    });
    const unsubAuth = subscribeAuthState(async (u) => {
      if (!u) {
        setIsAdminUser(false);
        return;
      }
      const adminOk = await checkIsAdminUser(u);
      setIsAdminUser(adminOk);
    });
    return () => {
      unsubDispatches();
      unsubAuth();
    };
  }, []);

  const openNewEventManager = () => {
    setManagerEditStatic(null);
    setManagerEditSaved(null);
    setIsManagerOpen(true);
  };

  const openEditDispatchManager = (dispatch: MergedStageDispatch) => {
    if (dispatch.savedRecord) {
      setManagerEditSaved(dispatch.savedRecord);
      setManagerEditStatic(null);
    } else {
      setManagerEditStatic(dispatch);
      setManagerEditSaved(null);
    }
    setIsManagerOpen(true);
  };

  const visibleCompactArticles = BLOG_ARTICLES.slice(0, 3);

  const mergedEditions = useMemo<MergedYearEdition[]>(() => {
    const overridesByStaticId = new Map<string, BlogDispatchRecord>();
    const additionsByYear = new Map<string, MergedStageDispatch[]>();
    const archiveEventsByYear = new Map<string, MergedStageDispatch[]>();
    const curatedByYear = new Map<string, CuratedBlogPost[]>();

    for (const post of CURATED_BLOG_POSTS) {
      const list = curatedByYear.get(post.year) ?? [];
      list.push(post);
      curatedByYear.set(post.year, list);
    }

    for (const rec of customDispatches) {
      if (rec.overridesStaticId) {
        overridesByStaticId.set(rec.overridesStaticId, rec);
      } else {
        const list = additionsByYear.get(rec.year) ?? [];
        list.push(recordToMergedDispatch(rec));
        additionsByYear.set(rec.year, list);
      }
    }

    for (const ev of ALL_BDJSO_EVENTS) {
      const override = overridesByStaticId.get(ev.id);
      const item = override
        ? recordToMergedDispatch(override)
        : archiveEventToMergedDispatch(ev);
      const list = archiveEventsByYear.get(ev.year) ?? [];
      list.push(item);
      archiveEventsByYear.set(ev.year, list);
    }

    const baseEditions: MergedYearEdition[] = BDJSO_YEARLY_ARCHIVES.map(
      (edition) => {
        const replacedStages: MergedStageDispatch[] = edition.stages
          .map((stage) => {
            const override = overridesByStaticId.get(stage.id);
            return override ? recordToMergedDispatch(override) : stage;
          })
          .sort((a, b) =>
            inferDispatchSortDate(b).localeCompare(inferDispatchSortDate(a)),
          );

        const archivePosts = archiveEventsByYear.get(edition.year) ?? [];
        archiveEventsByYear.delete(edition.year);
        const addedPosts = additionsByYear.get(edition.year) ?? [];
        additionsByYear.delete(edition.year);

        const datedEvents = [...addedPosts, ...archivePosts].sort((a, b) =>
          inferDispatchSortDate(b).localeCompare(inferDispatchSortDate(a)),
        );

        const curatedPosts = (curatedByYear.get(edition.year) ?? []).sort(
          (a, b) => b.date.localeCompare(a.date),
        );

        return {
          year: edition.year,
          editionNumber: edition.editionNumber,
          editionBn: edition.editionBn,
          ijsoLink: edition.ijsoLink,
          ijsoOutcome: edition.ijsoOutcome,
          reachLabel: edition.reachLabel,
          organizers: edition.organizers,
          summary: edition.summary,
          timelineEvents: edition.timelineEvents,
          stages: replacedStages,
          datedEvents,
          curatedPosts,
        };
      },
    );

    for (const [year, stages] of additionsByYear.entries()) {
      const archivePosts = archiveEventsByYear.get(year) ?? [];
      archiveEventsByYear.delete(year);
      const first = stages[0] ?? archivePosts[0];
      const sorted = [...stages, ...archivePosts].sort((a, b) =>
        inferDispatchSortDate(b).localeCompare(inferDispatchSortDate(a)),
      );
      const curatedPosts = (curatedByYear.get(year) ?? []).sort((a, b) =>
        b.date.localeCompare(a.date),
      );
      baseEditions.push({
        year,
        editionNumber: first?.edition || `${year} BdJSO`,
        editionBn: `বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ${year}`,
        ijsoLink: 'BdJSO · Official Facebook Chronicle',
        ijsoOutcome: `${sorted.length} Published Event${sorted.length === 1 ? '' : 's'}`,
        reachLabel: 'Official Facebook & Archive',
        organizers: 'SPSB & Bangladesh Freedom Foundation (BFF)',
        summary: `Chronological event dispatches and curated highlights from BdJSO ${year}.`,
        timelineEvents: sorted.slice(0, 4).map((s) => ({
          date: s.dateLabel,
          title: s.title,
          detail: s.venueOrScope,
        })),
        stages: [],
        datedEvents: sorted,
        curatedPosts,
      });
    }

    return baseEditions.sort((a, b) => Number(b.year) - Number(a.year));
  }, [customDispatches]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const activeStageFilter: YearlyStageType | null = contentFilter.startsWith(
    'stage:',
  )
    ? (contentFilter.slice(6) as YearlyStageType)
    : null;
  const activeTopicFilter: CuratedTopicId | null =
    contentFilter !== 'all' && !contentFilter.startsWith('stage:')
      ? (contentFilter as CuratedTopicId)
      : null;

  const filteredEditions = useMemo(() => {
    const matchesCurated = (
      edition: MergedYearEdition,
      post: CuratedBlogPost,
    ) => {
      if (activeStageFilter) return false;
      if (activeTopicFilter && post.topicId !== activeTopicFilter) return false;
      if (!normalizedQuery) return true;
      const topicMeta = TOPIC_BY_ID.get(post.topicId);
      const haystack = [
        edition.year,
        edition.editionNumber,
        edition.editionBn,
        topicMeta?.title ?? '',
        topicMeta?.titleBn ?? '',
        post.title,
        post.subtitleBn,
        post.excerpt,
        post.dateLabel,
        post.author,
        ...post.highlights,
        ...post.content,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    };

    const matchesDispatch = (
      edition: MergedYearEdition,
      dispatch: MergedStageDispatch,
    ) => {
      if (activeTopicFilter) return false;
      if (activeStageFilter && dispatch.stage !== activeStageFilter) {
        return false;
      }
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
        dispatch.dateLabel,
        dispatch.eventDate ?? '',
        dispatch.excerpt,
        ...edition.timelineEvents.map((ev) => `${ev.title} ${ev.detail}`),
        ...dispatch.highlights,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    };

    return mergedEditions
      .filter((edition) =>
        selectedYear === 'All' ? true : edition.year === selectedYear,
      )
      .map((edition) => ({
        ...edition,
        curatedPosts: edition.curatedPosts.filter((p) =>
          matchesCurated(edition, p),
        ),
        stages: edition.stages.filter((d) => matchesDispatch(edition, d)),
        datedEvents: edition.datedEvents.filter((d) =>
          matchesDispatch(edition, d),
        ),
      }))
      .filter(
        (edition) =>
          edition.curatedPosts.length > 0 ||
          edition.stages.length > 0 ||
          edition.datedEvents.length > 0,
      );
  }, [
    mergedEditions,
    selectedYear,
    activeTopicFilter,
    activeStageFilter,
    normalizedQuery,
  ]);

  const totalMatchingPosts = useMemo(
    () =>
      filteredEditions.reduce(
        (acc, ed) =>
          acc + ed.curatedPosts.length + ed.stages.length + ed.datedEvents.length,
        0,
      ),
    [filteredEditions],
  );

  useEffect(() => {
    if (
      !activeArticle &&
      !activeCuratedPost &&
      !activeDispatch &&
      !activeMoment
    )
      return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeMoment) {
          setActiveMoment(null);
          return;
        }
        setActiveArticle(null);
        setActiveCuratedPost(null);
        setActiveDispatch(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, activeCuratedPost, activeDispatch, activeMoment]);

  const toggleDatedExpand = (year: string) => {
    setExpandedDatedYears((prev) => ({
      ...prev,
      [year]: !prev[year],
    }));
  };

  return (
    <section
      id="blog"
      className={`relative border-b border-border bg-background ${
        compact ? 'py-16 lg:py-24' : 'py-8 lg:py-12'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Page Heading */}
        {compact ? (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow
                number="07"
                label="From the blog & 2026–2015 archive"
              />
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Latest <span className="text-gradient">stories</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <p className="max-w-md text-sm text-muted-foreground">
                <WriteText
                  text="Study guides, National Camp dispatches, grassroots school olympiads, and year-by-year archives from 2026 back to 2015."
                  msPerChar={16}
                />
              </p>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <span>Blog &amp; 2026–2015 Archive</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="min-w-0">
              <SectionEyebrow
                number="07"
                label="Editorial Blog & Archive · 2026–2015"
              />
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                BdJSO Chronicle{' '}
                <span className="text-gradient">2026 → 2015</span>
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                ২০২৬ থেকে ২০১৫ সাল পর্যন্ত প্রতিটি আসরের বাছাইকৃত ফেসবুক পোস্ট, প্রস্তুতি গাইড ও অলিম্পিয়াডের ধারাবাহিক সংকলন।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
              <div className="flex items-center gap-3.5 text-xs">
                <div>
                  <span className="font-display text-base font-bold tabular-nums text-foreground">
                    {mergedEditions.length}
                  </span>{' '}
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Years
                  </span>
                </div>
                <span aria-hidden="true" className="h-3.5 w-px bg-border" />
                <div>
                  <span className="font-display text-base font-bold tabular-nums text-primary">
                    {totalMatchingPosts}
                  </span>{' '}
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Posts
                  </span>
                </div>
                <span aria-hidden="true" className="h-3.5 w-px bg-border" />
                <div>
                  <span className="font-display text-base font-bold tabular-nums text-foreground">
                    48
                  </span>{' '}
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Medals
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={openNewEventManager}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-primary/35 bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
              >
                <FolderOpen className="h-3.5 w-3.5" />
                <span>Add Event</span>
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {compact ? (
          /* Compact Homepage Preview */
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleCompactArticles.map((post) => (
              <SelectItem key={post.id}>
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
                    <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px] font-semibold text-white/95">
                      <span className="uppercase tracking-wider">
                        {post.topic}
                      </span>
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
        ) : (
          /* Full Blog Page: Year-by-Year (2026 -> 2015) Editorial Chronicle with Authentic Post Photos */
          <div className="mt-6 space-y-8">
            {/* Slim 2-Row Segmented Filter Dock */}
            <div className="rounded-2xl border border-border/90 bg-card/85 p-3 shadow-xs backdrop-blur-sm">
              {/* Row 1: Segmented Year Track + Compact Search */}
              <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
                <div
                  aria-label="Browse archive by edition year"
                  className="flex items-center gap-0.5 overflow-x-auto rounded-xl border border-border/60 bg-muted/65 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedYear('All')}
                    className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      selectedYear === 'All'
                        ? 'bg-primary text-primary-foreground shadow-xs'
                        : 'text-muted-foreground hover:bg-background/70 hover:text-foreground'
                    }`}
                  >
                    All Years
                  </button>
                  {mergedEditions.map((edition) => {
                    const active = selectedYear === edition.year;
                    return (
                      <button
                        key={edition.year}
                        type="button"
                        onClick={() => setSelectedYear(edition.year)}
                        className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                          active
                            ? 'bg-primary text-primary-foreground shadow-xs'
                            : 'text-muted-foreground hover:bg-background/70 hover:text-foreground'
                        }`}
                      >
                        {edition.year}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full shrink-0 lg:w-64 xl:w-72">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search year, topic, district..."
                    aria-label="Search blog archive by year or keyword"
                    className="min-h-[40px] w-full rounded-xl border border-border/80 bg-background pl-9 pr-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Row 2: Single-Line Topic & Stage Tab Strip */}
              <div className="mt-2.5 flex flex-col gap-2 border-t border-border/60 pt-2.5 lg:flex-row lg:items-center lg:justify-between">
                <div
                  role="tablist"
                  aria-label="Filter archive by topic or olympiad stage"
                  className="flex items-center gap-1 overflow-x-auto pb-0.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={contentFilter === 'all'}
                    onClick={() => setContentFilter('all')}
                    className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      contentFilter === 'all'
                        ? 'bg-primary text-primary-foreground shadow-xs'
                        : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>All</span>
                  </button>

                  {CURATED_TOPICS.map((topic) => {
                    const active = contentFilter === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setContentFilter(topic.id)}
                        title={topic.title}
                        className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-primary text-primary-foreground shadow-xs'
                            : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                        }`}
                      >
                        {SHORT_TOPIC_LABEL[topic.id]}
                      </button>
                    );
                  })}

                  <span
                    aria-hidden="true"
                    className="mx-1 h-4 w-px shrink-0 bg-border"
                  />

                  {YEARLY_STAGE_ORDER.map((stage) => {
                    const val: ContentFilter = `stage:${stage}`;
                    const active = contentFilter === val;
                    return (
                      <button
                        key={stage}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setContentFilter(val)}
                        title={`${stage} · ${STAGE_LABEL_BN[stage]}`}
                        className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-primary text-primary-foreground shadow-xs'
                            : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                        }`}
                      >
                        {SHORT_STAGE_LABEL[stage]}
                      </button>
                    );
                  })}
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 font-mono text-[11px] tabular-nums text-muted-foreground lg:justify-end">
                  <span>
                    {filteredEditions.length}{' '}
                    {filteredEditions.length === 1 ? 'year' : 'years'} ·{' '}
                    {totalMatchingPosts} posts
                  </span>
                  {(selectedYear !== 'All' ||
                    contentFilter !== 'all' ||
                    searchQuery !== '') && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedYear('All');
                        setContentFilter('all');
                        setSearchQuery('');
                      }}
                      className="cursor-pointer font-semibold text-primary hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Yearly Chapters (2026 -> 2015) */}
            {filteredEditions.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-10 text-center">
                <p className="font-display text-lg font-bold text-foreground">
                  No yearly posts matched your current filter
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try clearing your search query or switching back to All Years
                  and All Highlights &amp; Stages.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedYear('All');
                    setContentFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-border bg-background px-5 py-2 text-xs font-semibold text-foreground hover:border-primary"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {filteredEditions.map((edition) => {
                  const isDatedExpanded = Boolean(
                    expandedDatedYears[edition.year],
                  );
                  const visibleDatedEvents = isDatedExpanded
                    ? edition.datedEvents
                    : edition.datedEvents.slice(0, 6);
                  const hiddenDatedCount = Math.max(
                    0,
                    edition.datedEvents.length - visibleDatedEvents.length,
                  );

                  return (
                    <article
                      key={edition.year}
                      id={`year-${edition.year}`}
                      className="rounded-3xl border border-border bg-card/55 p-6 sm:p-9"
                    >
                      {/* Year Editorial Monograph Header */}
                      <div className="flex flex-col justify-between gap-5 border-b border-border pb-6 lg:flex-row lg:items-end">
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                            <span className="font-display text-4xl font-extrabold tabular-nums tracking-tight text-primary sm:text-5xl">
                              {edition.year}
                            </span>
                            <span className="font-display text-xl font-bold text-foreground sm:text-2xl">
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
                            IJSO Result &amp; Outcome
                          </div>
                          <div className="mt-0.5 font-display text-base font-bold text-foreground">
                            {edition.ijsoOutcome}
                          </div>
                        </div>
                      </div>

                      {/* Chronological Key Milestones for This Year */}
                      <div className="mt-6 border-b border-border pb-7">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                          {edition.year} Key Milestones · ধারাবাহিক ঘটনাপঞ্জি
                        </div>
                        <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                          {edition.timelineEvents.map((ev, evIdx) => (
                            <div
                              key={`${edition.year}-ev-${evIdx}`}
                              className="flex flex-col justify-between rounded-xl border border-border/80 bg-background/85 p-4"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-primary">
                                  <span>{ev.date}</span>
                                  <span className="tabular-nums text-muted-foreground">
                                    0{evIdx + 1}
                                  </span>
                                </div>
                                <h3 className="mt-1.5 font-display text-sm font-bold leading-snug text-foreground">
                                  {ev.title}
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                  {ev.detail}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Section 1 inside Year: Best Curated Posts of This Year */}
                      {edition.curatedPosts.length > 0 && (
                        <div className="mt-7 border-b border-border pb-8">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                              <Sparkles className="h-3.5 w-3.5" />
                              <span>
                                {edition.year} Featured Highlights · সেরা বাছাইকৃত পোস্ট (
                                {edition.curatedPosts.length})
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                            {edition.curatedPosts.map((post) => {
                              const topicMeta = TOPIC_BY_ID.get(post.topicId);
                              return (
                                <article
                                  key={post.id}
                                  className="group lift flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-colors hover:border-primary/40"
                                >
                                  {post.imageUrl && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActiveMoment({
                                          src: post.imageUrl!,
                                          fallbackSrc: post.fallbackImage,
                                          caption:
                                            post.imageCaption || post.title,
                                          figureCode: `${post.year} · ${post.dateLabel}`,
                                        })
                                      }
                                      aria-label={`View full photo for ${post.title}`}
                                      className="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-border/70 bg-muted text-left"
                                    >
                                      <GuccImage
                                        src={post.imageUrl}
                                        fallbackSrc={post.fallbackImage}
                                        alt={post.imageCaption || post.title}
                                        wrapperClassName="h-full w-full"
                                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                      />
                                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                                      <div className="pointer-events-none absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between font-mono text-[11px] font-semibold text-white/95">
                                        <span className="truncate uppercase tracking-wider">
                                          {topicMeta?.title ?? 'Curated Story'}
                                        </span>
                                        <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-black/55 px-2 py-0.5 text-[10px] backdrop-blur-xs">
                                          <ZoomIn className="h-3 w-3" />
                                          <span>Photo</span>
                                        </span>
                                      </div>
                                    </button>
                                  )}

                                  <div className="flex flex-1 flex-col justify-between p-6">
                                    <div>
                                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3 font-mono text-[11px] text-muted-foreground">
                                        <span className="font-semibold uppercase tracking-wider text-primary">
                                          {topicMeta?.title ?? 'Curated Story'}
                                        </span>
                                        <span className="tabular-nums">
                                          {post.dateLabel} · {post.readTime}
                                        </span>
                                      </div>

                                      <h3 className="mt-3.5 font-display text-lg font-bold leading-snug text-foreground">
                                        {post.title}
                                      </h3>
                                      <p className="mt-1 text-xs font-medium text-primary/90">
                                        {post.subtitleBn}
                                      </p>
                                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                                        {post.excerpt}
                                      </p>

                                      <ul className="mt-3.5 space-y-1.5 border-t border-border/60 pt-3">
                                        {post.highlights
                                          .slice(0, 2)
                                          .map((hl, hIdx) => (
                                            <li
                                              key={hIdx}
                                              className="flex items-start gap-2 text-xs text-muted-foreground"
                                            >
                                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                              <span>{hl}</span>
                                            </li>
                                          ))}
                                      </ul>
                                    </div>

                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                                      <a
                                        href={post.postUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex min-h-[40px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                      >
                                        <span>Original Facebook Post</span>
                                        <ExternalLink className="h-3 w-3" />
                                      </a>

                                      <button
                                        type="button"
                                        onClick={() => setActiveCuratedPost(post)}
                                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                                      >
                                        <BookOpen className="h-3.5 w-3.5" />
                                        <span>Read Story</span>
                                      </button>
                                    </div>
                                  </div>
                                </article>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Section 2 inside Year: Official Olympiad 4-Stage Chronicle */}
                      {edition.stages.length > 0 && (
                        <div className="mt-7">
                          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {edition.year} Official Olympiad Stages · জাতীয়, আঞ্চলিক,
                            স্কুল ও অ্যাক্টিভেশন ({edition.stages.length})
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                            {edition.stages.map((dispatch) => (
                              <div
                                key={dispatch.id}
                                className="group lift flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background"
                              >
                                {dispatch.imageUrl && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActiveMoment({
                                        src: dispatch.imageUrl!,
                                        fallbackSrc: dispatch.fallbackImage,
                                        caption: `${dispatch.year} · ${dispatch.title}`,
                                        figureCode: `${dispatch.stage} · ${dispatch.dateLabel}`,
                                      })
                                    }
                                    aria-label={`View full photo for ${dispatch.title}`}
                                    className="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-border/70 bg-muted text-left"
                                  >
                                    <GuccImage
                                      src={dispatch.imageUrl}
                                      fallbackSrc={dispatch.fallbackImage}
                                      alt={dispatch.title}
                                      wrapperClassName="h-full w-full"
                                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                                    <div className="pointer-events-none absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between font-mono text-[11px] font-semibold text-white/95">
                                      <span className="truncate uppercase tracking-wider">
                                        {dispatch.stage} · {dispatch.edition}
                                      </span>
                                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-black/55 px-2 py-0.5 text-[10px] backdrop-blur-xs">
                                        <ZoomIn className="h-3 w-3" />
                                        <span>Photo</span>
                                      </span>
                                    </div>
                                  </button>
                                )}

                                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                                  <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3 font-mono text-[11px]">
                                      <span className="font-semibold uppercase tracking-wider text-primary">
                                        {dispatch.stage} · {dispatch.stageBn}
                                      </span>
                                      <span className="tabular-nums text-muted-foreground">
                                        {dispatch.dateLabel}
                                      </span>
                                    </div>

                                    <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                                      <MapPin className="h-3 w-3 shrink-0 text-primary" />
                                      <span>{dispatch.venueOrScope}</span>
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

                                    <ul className="mt-3.5 space-y-1.5 border-t border-border/60 pt-3">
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

                                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                                    <a
                                      href={dispatch.sourceUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex min-h-[40px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                    >
                                      <span>{dispatch.sourceLabel}</span>
                                      <ExternalLink className="h-3 w-3" />
                                    </a>

                                    <div className="flex items-center gap-3">
                                      {isAdminUser && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            openEditDispatchManager(dispatch)
                                          }
                                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                                        >
                                          <Pencil className="h-3 w-3" />
                                          <span>Edit</span>
                                        </button>
                                      )}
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
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Section 3 inside Year: Chronological Event Log (Collapsible Beyond 6) */}
                      {edition.datedEvents.length > 0 && (
                        <div className="mt-7 border-t border-border pt-6">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                                {edition.year} Dated Event Log · তারিখ অনুযায়ী ইভেন্ট সংকলন (
                                {edition.datedEvents.length})
                              </span>
                            </div>

                            {edition.datedEvents.length > 6 && (
                              <button
                                type="button"
                                onClick={() => toggleDatedExpand(edition.year)}
                                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-1.5 font-mono text-[11px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                              >
                                {isDatedExpanded ? (
                                  <>
                                    <span>Show Fewer</span>
                                    <ChevronUp className="h-3.5 w-3.5" />
                                  </>
                                ) : (
                                  <>
                                    <span>
                                      Show All {edition.datedEvents.length} Events
                                    </span>
                                    <ChevronDown className="h-3.5 w-3.5" />
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {visibleDatedEvents.map((post) => (
                              <div
                                key={post.id}
                                className="group lift flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background"
                              >
                                {post.imageUrl && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActiveMoment({
                                        src: post.imageUrl!,
                                        fallbackSrc: post.fallbackImage,
                                        caption: `${post.eventDate || post.dateLabel} · ${post.title}`,
                                        figureCode: post.stage,
                                      })
                                    }
                                    aria-label={`View full photo for ${post.title}`}
                                    className="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-border/70 bg-muted text-left"
                                  >
                                    <GuccImage
                                      src={post.imageUrl}
                                      fallbackSrc={post.fallbackImage}
                                      alt={post.title}
                                      wrapperClassName="h-full w-full"
                                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                    <div className="pointer-events-none absolute bottom-2 right-2.5 inline-flex items-center gap-1 rounded-md bg-black/55 px-2 py-0.5 font-mono text-[10px] font-semibold text-white/95 backdrop-blur-xs">
                                      <ZoomIn className="h-3 w-3" />
                                      <span>Photo</span>
                                    </div>
                                  </button>
                                )}

                                <div className="flex flex-1 flex-col justify-between p-5">
                                  <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2.5 font-mono text-[11px]">
                                      <span className="font-semibold uppercase tracking-wider text-primary">
                                        {post.stage}
                                      </span>
                                      <span className="inline-flex items-center gap-1 tabular-nums text-muted-foreground">
                                        <Calendar className="h-3 w-3 text-primary" />
                                        {post.eventDate || post.dateLabel}
                                      </span>
                                    </div>

                                    <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
                                      <MapPin className="h-3 w-3 shrink-0 text-primary" />
                                      <span className="truncate">
                                        {post.venueOrScope}
                                      </span>
                                    </p>

                                    <h4 className="mt-2 font-display text-sm font-bold leading-snug text-foreground">
                                      {post.title}
                                    </h4>

                                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                                      {post.excerpt}
                                    </p>
                                  </div>

                                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                                    <a
                                      href={post.sourceUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex min-h-[36px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                    >
                                      <span>Facebook</span>
                                      <ExternalLink className="h-3 w-3" />
                                    </a>

                                    <div className="flex items-center gap-2.5">
                                      {isAdminUser && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            openEditDispatchManager(post)
                                          }
                                          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                                        >
                                          <Pencil className="h-3 w-3" />
                                          <span>Edit</span>
                                        </button>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() => setActiveDispatch(post)}
                                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-xs font-bold text-primary hover:underline"
                                      >
                                        <BookOpen className="h-3.5 w-3.5" />
                                        <span>Read Post</span>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {!isDatedExpanded && hiddenDatedCount > 0 && (
                            <div className="mt-4 text-center">
                              <button
                                type="button"
                                onClick={() => toggleDatedExpand(edition.year)}
                                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                              >
                                <span>
                                  + Show {hiddenDatedCount} more {edition.year}{' '}
                                  chronological posts
                                </span>
                                <ChevronDown className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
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

      {/* Featured Story Modal (Compact Homepage Articles) */}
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

      {/* Curated Post Typographic Reader Modal */}
      {activeCuratedPost &&
        (() => {
          const topicMeta = TOPIC_BY_ID.get(activeCuratedPost.topicId);
          const sameYearPosts = CURATED_BLOG_POSTS.filter(
            (p) => p.year === activeCuratedPost.year,
          ).sort((a, b) => b.date.localeCompare(a.date));
          const curIdx = sameYearPosts.findIndex(
            (p) => p.id === activeCuratedPost.id,
          );
          const prevPost = curIdx > 0 ? sameYearPosts[curIdx - 1] : null;
          const nextPost =
            curIdx >= 0 && curIdx < sameYearPosts.length - 1
              ? sameYearPosts[curIdx + 1]
              : null;

          return (
            <div
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              onClick={() => setActiveCuratedPost(null)}
            >
              <article
                className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                      {activeCuratedPost.year} ·{' '}
                      {topicMeta ? topicMeta.title : 'Curated Highlight'} ·{' '}
                      {activeCuratedPost.dateLabel}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-foreground sm:text-2xl">
                      {activeCuratedPost.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {activeCuratedPost.subtitleBn}
                    </p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      {activeCuratedPost.author} · {activeCuratedPost.readTime}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCuratedPost(null)}
                    aria-label="Close curated post"
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {activeCuratedPost.imageUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMoment({
                        src: activeCuratedPost.imageUrl!,
                        fallbackSrc: activeCuratedPost.fallbackImage,
                        caption:
                          activeCuratedPost.imageCaption ||
                          activeCuratedPost.title,
                        figureCode: `${activeCuratedPost.year} · ${activeCuratedPost.dateLabel}`,
                      })
                    }
                    className="mt-5 block aspect-video w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-muted"
                  >
                    <GuccImage
                      src={activeCuratedPost.imageUrl}
                      fallbackSrc={activeCuratedPost.fallbackImage}
                      alt={
                        activeCuratedPost.imageCaption ||
                        activeCuratedPost.title
                      }
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                )}

                <div className="mt-5 rounded-2xl border border-border bg-background p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Key Takeaways &amp; Highlights
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {activeCuratedPost.highlights.map((hl, idx) => (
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
                  {activeCuratedPost.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <a
                    href={activeCuratedPost.postUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>View Original BdJSO Facebook Post</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <div className="flex items-center gap-2">
                    {prevPost && (
                      <button
                        type="button"
                        onClick={() => setActiveCuratedPost(prevPost)}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Prev ({activeCuratedPost.year})</span>
                      </button>
                    )}
                    {nextPost && (
                      <button
                        type="button"
                        onClick={() => setActiveCuratedPost(nextPost)}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary"
                      >
                        <span>Next ({activeCuratedPost.year})</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </div>
          );
        })()}

      {/* Yearly Stage Dispatch Typographic Modal */}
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
                {activeDispatch.titleBn && (
                  <p className="mt-1 text-sm font-medium text-primary">
                    {activeDispatch.titleBn}
                  </p>
                )}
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

            {activeDispatch.imageUrl && (
              <button
                type="button"
                onClick={() =>
                  setActiveMoment({
                    src: activeDispatch.imageUrl!,
                    fallbackSrc: activeDispatch.fallbackImage,
                    caption: `${activeDispatch.year} · ${activeDispatch.title}`,
                    figureCode: `${activeDispatch.stage} · ${activeDispatch.dateLabel}`,
                  })
                }
                className="mt-5 block aspect-video w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-muted"
              >
                <GuccImage
                  src={activeDispatch.imageUrl}
                  fallbackSrc={activeDispatch.fallbackImage}
                  alt={activeDispatch.title}
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover object-center"
                />
              </button>
            )}

            <div className="mt-5 rounded-2xl border border-border bg-background p-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                Key Records &amp; Highlights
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

      {/* Photo Lightbox Modal */}
      {activeMoment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full photo preview"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveMoment(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
              <div className="min-w-0">
                {activeMoment.figureCode && (
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {activeMoment.figureCode}
                  </div>
                )}
                <p className="truncate text-sm font-medium text-foreground">
                  {activeMoment.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMoment(null)}
                aria-label="Close photo lightbox"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[76vh] items-center justify-center bg-black/95 p-3 sm:p-5">
              <GuccImage
                src={activeMoment.src}
                fallbackSrc={activeMoment.fallbackSrc}
                alt={activeMoment.caption}
                wrapperClassName="max-h-[70vh] w-full flex items-center justify-center"
                className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Blog Event Manager Modal */}
      <BlogDriveManagerModal
        isOpen={isManagerOpen}
        onClose={() => setIsManagerOpen(false)}
        customDispatches={customDispatches}
        initialEditStaticDispatch={managerEditStatic}
        initialEditSavedDispatch={managerEditSaved}
      />
    </section>
  );
}
