import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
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
  type YearlyPhotoMoment,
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

type StageFilter = 'All' | YearlyStageType;

type MergedStageDispatch = YearlyStageDispatch & {
  eventDate?: string;
  savedRecord?: BlogDispatchRecord;
};

type MergedYearEdition = Omit<BdjsoYearEditionArchive, 'stages'> & {
  stages: MergedStageDispatch[];
  datedEvents: MergedStageDispatch[];
};

const STAGE_LABEL_BN: Record<YearlyStageType, string> = {
  National: 'জাতীয় পর্ব',
  Regional: 'আঞ্চলিক পর্ব',
  'School Olympiad': 'স্কুল অলিম্পিয়াড',
  Activation: 'অ্যাক্টিভেশন',
};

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
  fallbackImage?: string,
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
    fallbackImage,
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
    sourceUrl: 'https://www.facebook.com/bdjso',
    imageUrl: ev.imageUrl,
    fallbackImage: ev.imageUrl,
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
  const [activeMoment, setActiveMoment] = useState<
    (YearlyPhotoMoment & { year: string; edition: string }) | null
  >(null);
  const [curatedTopic, setCuratedTopic] = useState<'all' | CuratedTopicId>('all');
  const [curatedSearch, setCuratedSearch] = useState<string>('');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [stageFilter, setStageFilter] = useState<StageFilter>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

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

  const normalizedCuratedQuery = curatedSearch.trim().toLowerCase();

  const curatedTopicGroups = useMemo(() => {
    return CURATED_TOPICS.filter((topic) =>
      curatedTopic === 'all' ? true : topic.id === curatedTopic,
    )
      .map((topic) => {
        const posts = CURATED_BLOG_POSTS.filter((post) => {
          if (post.topicId !== topic.id) return false;
          if (!normalizedCuratedQuery) return true;
          const haystack = [
            topic.title,
            topic.titleBn,
            post.title,
            post.subtitleBn,
            post.excerpt,
            post.dateLabel,
            post.year,
            post.author,
            ...post.highlights,
            ...post.content,
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(normalizedCuratedQuery);
        }).sort((a, b) => b.date.localeCompare(a.date));

        return {
          topic,
          posts,
        };
      })
      .filter((group) => group.posts.length > 0);
  }, [curatedTopic, normalizedCuratedQuery]);

  const curatedTopicCounts = useMemo(() => {
    const map = new Map<CuratedTopicId, number>();
    for (const topic of CURATED_TOPICS) {
      map.set(
        topic.id,
        CURATED_BLOG_POSTS.filter((p) => p.topicId === topic.id).length,
      );
    }
    return map;
  }, []);

  const totalCuratedMatched = useMemo(
    () => curatedTopicGroups.reduce((acc, g) => acc + g.posts.length, 0),
    [curatedTopicGroups],
  );

  const mergedEditions = useMemo<MergedYearEdition[]>(() => {
    const overridesByStaticId = new Map<string, BlogDispatchRecord>();
    const additionsByYear = new Map<string, MergedStageDispatch[]>();
    const archiveEventsByYear = new Map<string, MergedStageDispatch[]>();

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
        ? recordToMergedDispatch(override, ev.imageUrl)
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
            return override
              ? recordToMergedDispatch(override, stage.fallbackImage)
              : stage;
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

        return {
          ...edition,
          stages: replacedStages,
          datedEvents,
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
      baseEditions.push({
        year,
        editionNumber: first?.edition || `${year} BdJSO`,
        editionBn: `বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ${year}`,
        ijsoLink: 'BdJSO · Official Facebook Chronicle',
        ijsoOutcome: `${sorted.length} Published Event${sorted.length === 1 ? '' : 's'}`,
        reachLabel: 'Official Facebook & Google Drive Photo Archive',
        organizers: 'SPSB & Bangladesh Freedom Foundation (BFF)',
        summary: `Chronological event dispatches and archival photography from BdJSO ${year}.`,
        timelineEvents: sorted.slice(0, 4).map((s) => ({
          date: s.dateLabel,
          title: s.title,
          detail: s.venueOrScope,
        })),
        stages: [],
        datedEvents: sorted,
      });
    }

    return baseEditions.sort((a, b) => Number(b.year) - Number(a.year));
  }, [customDispatches]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredEditions = useMemo(() => {
    const matchesItem = (
      edition: MergedYearEdition,
      dispatch: MergedStageDispatch,
    ) => {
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
        stages: edition.stages.filter((d) => matchesItem(edition, d)),
        datedEvents: edition.datedEvents.filter((d) => matchesItem(edition, d)),
      }))
      .filter(
        (edition) =>
          edition.stages.length > 0 || edition.datedEvents.length > 0,
      );
  }, [mergedEditions, selectedYear, stageFilter, normalizedQuery]);

  const totalMatchingDispatches = useMemo(
    () =>
      filteredEditions.reduce(
        (acc, ed) => acc + ed.stages.length + ed.datedEvents.length,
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
        setActiveArticle(null);
        setActiveCuratedPost(null);
        setActiveDispatch(null);
        setActiveMoment(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, activeCuratedPost, activeDispatch, activeMoment]);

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
        ) : (
          /* Full Blog Page: Curated Topic-Organized Showcase */
          <div className="mt-10">
            {/* Editorial Control Strip: Topic Filter Tabs + Search + Archive Jump */}
            <div className="rounded-3xl border border-border bg-card/65 p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-4 border-b border-border/80 pb-5 lg:flex-row lg:items-center">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      Curated Topic Collection · বিষয়ভিত্তিক সেরা পোস্ট সংকলন
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                    অফিশিয়াল BdJSO ফেসবুক আর্কাইভ থেকে বাছাইকৃত{' '}
                    <span className="font-semibold tabular-nums text-foreground">
                      {CURATED_BLOG_POSTS.length}টি
                    </span>{' '}
                    সেরা পোস্ট ৫টি সুনির্দিষ্ট বিষয়ে বিন্যস্ত — আন্তর্জাতিক সাফল্য,
                    প্রস্তুতি ও বইয়ের তালিকা, জাতীয়-আঞ্চলিক পর্ব, হাতে-কলমে ল্যাব ও
                    আকাশ-বিজ্ঞান উৎসব।
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative w-full sm:w-64">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="search"
                      value={curatedSearch}
                      onChange={(e) => setCuratedSearch(e.target.value)}
                      placeholder="Search curated topics..."
                      aria-label="Search curated topic posts"
                      className="min-h-[44px] w-full rounded-xl border border-border bg-background pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                    {curatedSearch && (
                      <button
                        type="button"
                        onClick={() => setCuratedSearch('')}
                        aria-label="Clear curated search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <a
                    href="#yearly-chronicle"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <span>2026–2015 Chronicle</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Interactive Topic Selector */}
              <div
                role="tablist"
                aria-label="Filter curated posts by topic"
                className="mt-5 flex flex-wrap gap-2.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={curatedTopic === 'all'}
                  onClick={() => setCuratedTopic('all')}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-4 py-2 text-left transition-colors ${
                    curatedTopic === 'all'
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Layers className="h-3.5 w-3.5" />
                    <span>All 5 Topics</span>
                    <span className="font-mono text-[11px] tabular-nums opacity-80">
                      ({CURATED_BLOG_POSTS.length})
                    </span>
                  </div>
                </button>

                {CURATED_TOPICS.map((topic) => {
                  const active = curatedTopic === topic.id;
                  const count = curatedTopicCounts.get(topic.id) ?? 0;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCuratedTopic(topic.id)}
                      className={`min-h-[44px] cursor-pointer rounded-xl border px-4 py-2 text-left transition-colors ${
                        active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <span className="font-mono text-[11px] opacity-75">
                          {topic.code}
                        </span>
                        <span>{topic.title}</span>
                        <span className="font-mono text-[11px] tabular-nums opacity-80">
                          ({count})
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {normalizedCuratedQuery && (
                <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 font-mono text-xs text-muted-foreground">
                  <span>
                    Showing{' '}
                    <span className="font-bold tabular-nums text-foreground">
                      {totalCuratedMatched}
                    </span>{' '}
                    curated {totalCuratedMatched === 1 ? 'post' : 'posts'} matching
                    “{curatedSearch}”
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCuratedSearch('');
                      setCuratedTopic('all');
                    }}
                    className="cursor-pointer font-semibold text-primary hover:underline"
                  >
                    Clear filter
                  </button>
                </div>
              )}
            </div>

            {/* Topic-Grouped Editorial Sections */}
            {curatedTopicGroups.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-border bg-card p-10 text-center">
                <p className="font-display text-lg font-bold text-foreground">
                  No curated posts matched your search
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try another keyword (e.g., IJSO, Campbell, IUBAT, CRISPR, Thanchi)
                  or reset the topic filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCuratedSearch('');
                    setCuratedTopic('all');
                  }}
                  className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-border bg-background px-5 py-2 text-xs font-semibold text-foreground hover:border-primary"
                >
                  Show All Curated Topics
                </button>
              </div>
            ) : (
              <div className="mt-12 space-y-16">
                {curatedTopicGroups.map(({ topic, posts }) => {
                  const leadPost = posts[0];
                  const gridPosts = posts.slice(1);
                  const topicHasLeadPhoto = Boolean(leadPost?.imageUrl);

                  return (
                    <section
                      key={topic.id}
                      aria-labelledby={`topic-heading-${topic.id}`}
                      className="space-y-7"
                    >
                      {/* Topic Header Row */}
                      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 md:flex-row md:items-end">
                        <div>
                          <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                            Topic {topic.code} · {topic.titleBn}
                          </div>
                          <h3
                            id={`topic-heading-${topic.id}`}
                            className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                          >
                            {topic.title}
                          </h3>
                          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                            {topic.description}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
                            {posts.length}{' '}
                            {posts.length === 1 ? 'curated post' : 'curated posts'}
                          </span>
                          {curatedTopic === 'all' && (
                            <button
                              type="button"
                              onClick={() => setCuratedTopic(topic.id)}
                              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                            >
                              <span>Focus Topic</span>
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Lead Editorial Spotlight for This Topic */}
                      {leadPost && (
                        <article className="group overflow-hidden rounded-3xl border border-border bg-card/85 transition-colors hover:border-primary/35">
                          <div
                            className={`grid grid-cols-1 ${
                              topicHasLeadPhoto ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
                            }`}
                          >
                            {topicHasLeadPhoto ? (
                              <div className="relative aspect-[16/10] overflow-hidden border-b border-border lg:col-span-5 lg:aspect-auto lg:min-h-[300px] lg:border-b-0 lg:border-r">
                                <GuccImage
                                  src={leadPost.imageUrl}
                                  fallbackSrc={leadPost.fallbackImage}
                                  alt={leadPost.title}
                                  wrapperClassName="h-full w-full"
                                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                                <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px] font-semibold text-white/95">
                                  <span>LEAD STORY · {leadPost.year}</span>
                                  <span>{leadPost.dateLabel}</span>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col justify-between border-b border-border bg-background/60 p-6 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-7">
                                <div>
                                  <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">
                                    Archival Lead · {leadPost.year}
                                  </div>
                                  <div className="mt-3 font-display text-4xl font-extrabold tabular-nums text-foreground">
                                    {leadPost.year}
                                  </div>
                                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                                    {leadPost.dateLabel}
                                  </p>
                                </div>
                                <div className="mt-6 border-t border-border/70 pt-4 font-mono text-[11px] text-muted-foreground">
                                  Text-only archival edition (pre-2025)
                                </div>
                              </div>
                            )}

                            <div
                              className={`flex flex-col justify-between p-6 sm:p-8 ${
                                topicHasLeadPhoto
                                  ? 'lg:col-span-7'
                                  : 'lg:col-span-8'
                              }`}
                            >
                              <div>
                                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                                  <span className="font-semibold text-primary">
                                    {topic.title}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{leadPost.dateLabel}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{leadPost.author}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="h-3 w-3 text-primary" />
                                    {leadPost.readTime}
                                  </span>
                                </div>

                                <h4 className="mt-3 font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                                  {leadPost.title}
                                </h4>
                                <p className="mt-1.5 text-sm font-medium text-primary/90">
                                  {leadPost.subtitleBn}
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                  {leadPost.excerpt}
                                </p>

                                <ul className="mt-4 space-y-1.5 border-t border-border/60 pt-4">
                                  {leadPost.highlights.slice(0, 3).map((hl, hIdx) => (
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

                              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                                <a
                                  href={leadPost.postUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                                >
                                  <span>Original Facebook Post</span>
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>

                                <button
                                  type="button"
                                  onClick={() => setActiveCuratedPost(leadPost)}
                                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                                >
                                  <BookOpen className="h-3.5 w-3.5" />
                                  <span>Read Full Story</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </article>
                      )}

                      {/* Remaining Curated Posts Grid for This Topic */}
                      {gridPosts.length > 0 && (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                          {gridPosts.map((post, idx) => (
                            <SelectItem
                              key={post.id}
                              immediate={idx < 3}
                            >
                              <article className="group lift flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                                {post.imageUrl ? (
                                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                                    <GuccImage
                                      src={post.imageUrl}
                                      fallbackSrc={post.fallbackImage}
                                      alt={post.title}
                                      wrapperClassName="h-full w-full"
                                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                                    <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px] font-semibold text-white/95">
                                      <span>{post.year}</span>
                                      <span>{post.dateLabel}</span>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-between border-b border-border bg-background/60 px-6 py-3 font-mono text-[11px] text-muted-foreground">
                                    <span className="font-bold tabular-nums text-primary">
                                      {post.year} ARCHIVE
                                    </span>
                                    <span>{post.dateLabel}</span>
                                  </div>
                                )}

                                <div className="flex flex-1 flex-col justify-between p-6">
                                  <div>
                                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                                      <span>{post.author}</span>
                                      <span aria-hidden="true">·</span>
                                      <span className="inline-flex items-center gap-1 text-primary">
                                        <Clock className="h-3 w-3" />
                                        {post.readTime}
                                      </span>
                                    </div>

                                    <h4 className="mt-2.5 font-display text-lg font-bold leading-snug text-foreground">
                                      {post.title}
                                    </h4>
                                    <p className="mt-1 text-xs font-medium text-primary/85">
                                      {post.subtitleBn}
                                    </p>
                                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                                      {post.excerpt}
                                    </p>
                                  </div>

                                  <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5">
                                    <a
                                      href={post.postUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
                                    >
                                      <span>Facebook</span>
                                      <ExternalLink className="h-3 w-3" />
                                    </a>
                                    <button
                                      type="button"
                                      onClick={() => setActiveCuratedPost(post)}
                                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                                    >
                                      <BookOpen className="h-3.5 w-3.5" />
                                      <span>Read Story</span>
                                    </button>
                                  </div>
                                </div>
                              </article>
                            </SelectItem>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        )}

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

              <div className="flex flex-col items-stretch gap-3 sm:items-end">
                <div className="grid grid-cols-3 gap-4 rounded-2xl border border-border bg-card px-5 py-3.5">
                  <div>
                    <div className="font-display text-xl font-bold tabular-nums text-foreground">
                      {mergedEditions.length}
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
                      48
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      IJSO Medals
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openNewEventManager}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  <FolderOpen className="h-4 w-4" />
                  <span>Add Event &amp; Drive Photos</span>
                  <Plus className="h-3.5 w-3.5" />
                </button>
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
                {mergedEditions.map((edition) => {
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
                  // Years 2024..2015 render as clean typographic chronicles without photos.
                  const hasPhotoOnEveryStage =
                    edition.stages.length > 0 &&
                    edition.stages.every((s) => Boolean(s.imageUrl));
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
                              <button
                                type="button"
                                onClick={() =>
                                  dispatch.imageUrl &&
                                  setActiveMoment({
                                    src: dispatch.imageUrl,
                                    caption: `${dispatch.title} · ${dispatch.dateLabel}`,
                                    figureCode: `${dispatch.year} ${dispatch.stage}`,
                                    year: dispatch.year,
                                    edition: dispatch.edition,
                                  })
                                }
                                className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden border-b border-border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                              >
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
                              </button>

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

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                                  <a
                                    href={dispatch.sourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                  >
                                    <span>{dispatch.sourceLabel}</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>

                                  <div className="flex items-center gap-3">
                                    {isAdminUser && (
                                      <button
                                        type="button"
                                        onClick={() => openEditDispatchManager(dispatch)}
                                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                                      >
                                        <Pencil className="h-3 w-3" />
                                        <span>Edit / Photo</span>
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
                      ) : (
                        /* 2024..2015: Clean Typographic Editorial Chronicle (No Photos) */
                        <div className="mt-6 space-y-6">
                          {leadStage && (
                            <div className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-background lg:grid-cols-12">
                              {leadStage.imageUrl && (
                                <div className="relative aspect-[16/9] overflow-hidden border-b border-border lg:col-span-7 lg:aspect-auto lg:min-h-[300px] lg:border-b-0 lg:border-r">
                                  <GuccImage
                                    src={leadStage.imageUrl}
                                    fallbackSrc={leadStage.fallbackImage}
                                    alt={`${leadStage.year} ${leadStage.stage} — ${leadStage.title}`}
                                    wrapperClassName="h-full w-full"
                                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                  />
                                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                                  <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs font-semibold text-white">
                                    <span className="font-mono uppercase tracking-wider">
                                      {leadStage.stage} · {leadStage.stageBn}
                                    </span>
                                    <span className="font-mono tabular-nums text-white/95">
                                      {leadStage.year}
                                    </span>
                                  </div>
                                </div>
                              )}

                              <div
                                className={`flex flex-col justify-between p-6 ${
                                  leadStage.imageUrl
                                    ? 'lg:col-span-5'
                                    : 'lg:col-span-12'
                                }`}
                              >
                                <div>
                                  {!leadStage.imageUrl && (
                                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                                      <span>
                                        {leadStage.stage} · {leadStage.stageBn}
                                      </span>
                                      <span className="tabular-nums text-muted-foreground">
                                        {leadStage.year}
                                      </span>
                                    </div>
                                  )}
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

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                                  <a
                                    href={leadStage.sourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                  >
                                    <span>{leadStage.sourceLabel}</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>

                                  <div className="flex items-center gap-3">
                                    {isAdminUser && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          openEditDispatchManager(leadStage)
                                        }
                                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                                      >
                                        <Pencil className="h-3 w-3" />
                                        <span>Edit / Photo</span>
                                      </button>
                                    )}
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
                            </div>
                          )}

                          {secondaryStages.length > 0 && (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                              {secondaryStages.map((dispatch) => (
                                <div
                                  key={dispatch.id}
                                  className="group lift flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background"
                                >
                                  <div>
                                    {dispatch.imageUrl && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setActiveMoment({
                                            src: dispatch.imageUrl!,
                                            caption: `${dispatch.title} · ${dispatch.dateLabel}`,
                                            figureCode: `${dispatch.year} ${dispatch.stage}`,
                                            year: dispatch.year,
                                            edition: dispatch.edition,
                                          })
                                        }
                                        className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                      >
                                        <GuccImage
                                          src={dispatch.imageUrl}
                                          fallbackSrc={dispatch.fallbackImage}
                                          alt={`${dispatch.year} ${dispatch.stage} — ${dispatch.title}`}
                                          wrapperClassName="h-full w-full"
                                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                                        <div className="pointer-events-none absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono font-semibold text-white">
                                          <span className="uppercase tracking-wider">
                                            {dispatch.stage}
                                          </span>
                                          <span>{dispatch.dateLabel}</span>
                                        </div>
                                      </button>
                                    )}

                                    <div className="p-5 pb-0">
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
                                  </div>

                                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-5 pb-4 pt-3">
                                    <a
                                      href={dispatch.sourceUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex min-h-[40px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                    >
                                      <span>{dispatch.sourceLabel}</span>
                                      <ExternalLink className="h-3 w-3" />
                                    </a>

                                    <div className="flex items-center gap-2.5">
                                      {isAdminUser && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            openEditDispatchManager(dispatch)
                                          }
                                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                                        >
                                          <Pencil className="h-3 w-3" />
                                          <span>Photo</span>
                                        </button>
                                      )}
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
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Complete Chronological Event Posts & Crisp Photos Feed (তারিখ ও সাল অনুযায়ী সকল পোস্ট ও ছবি) */}
                      {edition.datedEvents.length > 0 && (
                        <div className="mt-8 border-t border-border pt-6">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                                {edition.year} Chronological Event Posts &amp;
                                Photos ({edition.datedEvents.length})
                              </span>
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                তারিখ ও সাল অনুযায়ী প্রকাশিত সব পোস্ট ও স্পষ্ট ছবি — ছবিতে ক্লিক করে বড় করে দেখুন
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {edition.datedEvents.map((post) => (
                              <div
                                key={post.id}
                                className="group lift flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background"
                              >
                                <div>
                                  {post.imageUrl && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActiveMoment({
                                          src: post.imageUrl!,
                                          caption: `${post.title} · ${post.dateLabel}`,
                                          figureCode: `${post.eventDate || post.year} · ${post.stage}`,
                                          year: post.year,
                                          edition: post.edition,
                                        })
                                      }
                                      className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-border bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                      <GuccImage
                                        src={post.imageUrl}
                                        fallbackSrc={post.fallbackImage}
                                        alt={`${post.dateLabel} — ${post.title}`}
                                        wrapperClassName="h-full w-full"
                                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                      />
                                    </button>
                                  )}

                                  <div className="p-4 pb-0">
                                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                                      <span className="font-semibold uppercase tracking-wider text-primary">
                                        {post.stage}
                                      </span>
                                      <span className="inline-flex items-center gap-1 tabular-nums text-muted-foreground">
                                        <Calendar className="h-3 w-3 text-primary" />
                                        {post.eventDate || post.dateLabel}
                                      </span>
                                    </div>

                                    <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                                      <MapPin className="h-3 w-3 shrink-0 text-primary" />
                                      <span className="truncate">
                                        {post.venueOrScope}
                                      </span>
                                    </p>

                                    <h4 className="mt-2.5 font-display text-sm font-bold leading-snug text-foreground">
                                      {post.title}
                                    </h4>

                                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                                      {post.excerpt}
                                    </p>
                                  </div>
                                </div>

                                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-4 pb-3.5 pt-2.5">
                                  <a
                                    href={post.sourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-[38px] items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary"
                                  >
                                    <span>Facebook Post</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>

                                  <div className="flex items-center gap-2.5">
                                    {isAdminUser && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          openEditDispatchManager(post)
                                        }
                                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                                      >
                                        <Pencil className="h-3 w-3" />
                                        <span>Drive Photo</span>
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => setActiveDispatch(post)}
                                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 text-xs font-bold text-primary hover:underline"
                                    >
                                      <BookOpen className="h-3.5 w-3.5" />
                                      <span>Read Post</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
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

      {/* Curated Topic Post Modal */}
      {activeCuratedPost && (() => {
        const topicMeta = CURATED_TOPICS.find(
          (t) => t.id === activeCuratedPost.topicId,
        );
        const sameTopicPosts = CURATED_BLOG_POSTS.filter(
          (p) => p.topicId === activeCuratedPost.topicId,
        ).sort((a, b) => b.date.localeCompare(a.date));
        const curIdx = sameTopicPosts.findIndex(
          (p) => p.id === activeCuratedPost.id,
        );
        const prevPost = curIdx > 0 ? sameTopicPosts[curIdx - 1] : null;
        const nextPost =
          curIdx >= 0 && curIdx < sameTopicPosts.length - 1
            ? sameTopicPosts[curIdx + 1]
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
                    {topicMeta ? `Topic ${topicMeta.code} · ${topicMeta.title}` : ''} ·{' '}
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
                <figure className="mt-5">
                  <div className="aspect-video overflow-hidden rounded-2xl border border-border">
                    <GuccImage
                      src={activeCuratedPost.imageUrl}
                      fallbackSrc={activeCuratedPost.fallbackImage}
                      alt={activeCuratedPost.title}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  {activeCuratedPost.imageCaption && (
                    <figcaption className="mt-2 text-xs italic text-muted-foreground">
                      {activeCuratedPost.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="mt-5 rounded-2xl border border-border bg-background p-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Key Takeaways & Highlights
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
                      <span>Prev</span>
                    </button>
                  )}
                  {nextPost && (
                    <button
                      type="button"
                      onClick={() => setActiveCuratedPost(nextPost)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          </div>
        );
      })()}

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

            {activeDispatch.imageUrl && (
              <div className="mt-5 aspect-video overflow-hidden rounded-2xl border border-border">
                <GuccImage
                  src={activeDispatch.imageUrl}
                  fallbackSrc={activeDispatch.fallbackImage}
                  alt={activeDispatch.title}
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}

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

      {/* Blog Event & Google Drive Photo Manager Modal */}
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
