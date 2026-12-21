import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Megaphone,
  Search,
  X,
} from 'lucide-react';
import {
  BDJSO_MEDIA,
  EVENTS_LIST,
  type EventItem,
  type PageRoute,
} from '../data/bdjsoData';
import {
  ALL_BDJSO_EVENTS,
  type BdjsoArchiveEvent,
} from '../data/eventsArchiveData';
import {
  ANNOUNCEMENT_FEED_ITEMS,
  REGIONAL_HUBS,
} from '../data/siteArchivesData';
import { FallbackActionButton } from './HeroSection';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';

const ARCHIVE_PAGE_SIZE = 12;

export function EventsSection({
  compact = false,
  onNavigate,
  onOpenRegister,
  isRegistrationActive = false,
  fallbackLabel = 'View 2026 National Results',
  fallbackTarget = 'result',
}: {
  compact?: boolean;
  onNavigate?: (route: PageRoute) => void;
  onOpenRegister: () => void;
  isRegistrationActive?: boolean;
  fallbackLabel?: string;
  fallbackTarget?: string;
}) {
  const [filter, setFilter] = useState<'All' | 'Upcoming' | 'Completed'>('All');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [annTab, setAnnTab] = useState<
    'all' | 'upcoming' | 'results' | 'archive'
  >('all');

  const [archiveSearch, setArchiveSearch] = useState('');
  const [archiveYear, setArchiveYear] = useState<'All' | '2026' | '2025'>('All');
  const [archiveCategory, setArchiveCategory] = useState<string>('All');
  const [archivePage, setArchivePage] = useState(1);
  const [activeReport, setActiveReport] = useState<BdjsoArchiveEvent | null>(
    null,
  );

  const visibleEvents = EVENTS_LIST.filter((evt) =>
    filter === 'All' ? true : evt.status === filter,
  ).slice(0, compact ? 3 : EVENTS_LIST.length);

  const filteredAnnouncements = useMemo(
    () =>
      ANNOUNCEMENT_FEED_ITEMS.filter((item) =>
        annTab === 'all' ? true : item.category === annTab,
      ),
    [annTab],
  );

  const filteredArchiveEvents = useMemo(() => {
    const q = archiveSearch.trim().toLowerCase();
    return ALL_BDJSO_EVENTS.filter((ev) => {
      const matchYear = archiveYear === 'All' || ev.year === archiveYear;
      const matchCategory =
        archiveCategory === 'All' || ev.category === archiveCategory;
      const matchQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.location.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q);
      return matchYear && matchCategory && matchQuery;
    });
  }, [archiveSearch, archiveYear, archiveCategory]);

  const archiveTotalPages = Math.max(
    1,
    Math.ceil(filteredArchiveEvents.length / ARCHIVE_PAGE_SIZE),
  );
  const safeArchivePage = Math.min(archivePage, archiveTotalPages);
  const archiveSlice = filteredArchiveEvents.slice(
    (safeArchivePage - 1) * ARCHIVE_PAGE_SIZE,
    safeArchivePage * ARCHIVE_PAGE_SIZE,
  );

  return (
    <section
      id="events"
      className="relative border-b border-border bg-muted/35 py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="06" label="Events & Announcements" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              What’s <span className="text-gradient">happening</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              <WriteText
                text="Official 12th BdJSO 2026 announcements, 64-district activation workshops, Dhaka National Round schedules, and 23rd IJSO Sofia updates."
                msPerChar={18}
              />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!compact &&
              (['All', 'Upcoming', 'Completed'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    filter === status
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {status}
                </button>
              ))}

            {compact && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <span>All {ALL_BDJSO_EVENTS.length} Events &amp; Notices</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Featured 2026 Highlights Cards */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-12 sm:gap-6 lg:grid-cols-3">
          {visibleEvents.map((evt, idx) => (
            <SelectItem
              key={`${filter}-${evt.id}`}
              immediate={!compact && idx < 3}
              className="h-full min-w-0"
            >
              <div className="group lift flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card sm:rounded-3xl">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <GuccImage
                    src={evt.imageUrl}
                    fallbackSrc={evt.fallbackImage}
                    alt={evt.title}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute left-1.5 top-1.5 sm:left-4 sm:top-4">
                    <span
                      className={`inline-flex max-w-full items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[6.5px] font-bold uppercase tracking-wide backdrop-blur-md min-[390px]:text-[7px] sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-wider ${
                        evt.status === 'Upcoming'
                          ? 'bg-secondary text-secondary-foreground'
                          : 'bg-black/70 text-white'
                      }`}
                    >
                      <span>{evt.status}</span>
                      <span
                        aria-hidden="true"
                        className="hidden opacity-60 sm:inline"
                      >
                        ·
                      </span>
                      <span className="hidden font-medium sm:inline">
                        {evt.type}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-2.5 min-[390px]:p-3 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[8px] text-primary min-[390px]:text-[8.5px] sm:gap-x-4 sm:gap-y-1 sm:text-[11px]">
                      <span className="inline-flex min-w-0 items-center gap-1 sm:gap-1.5">
                        <Calendar className="h-2.5 w-2.5 shrink-0 sm:h-3.5 sm:w-3.5" />
                        <span className="truncate">{evt.date}</span>
                      </span>
                      <span className="inline-flex min-w-0 items-center gap-1 text-muted-foreground sm:gap-1.5">
                        <MapPin className="h-2.5 w-2.5 shrink-0 text-secondary sm:h-3.5 sm:w-3.5" />
                        <span className="truncate">{evt.location}</span>
                      </span>
                    </div>

                    <h3 className="mt-1.5 line-clamp-2 font-display text-[11px] font-bold leading-snug text-foreground min-[390px]:text-xs sm:mt-3 sm:line-clamp-none sm:text-lg">
                      {evt.title}
                    </h3>
                    <p className="mt-1 line-clamp-3 text-[9px] leading-snug text-muted-foreground min-[390px]:text-[9.5px] sm:mt-2.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                      {evt.summary}
                    </p>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 border-t border-border/70 pt-2 sm:mt-6 sm:pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedEvent((prev) =>
                          prev?.id === evt.id ? null : evt,
                        )
                      }
                      className="cursor-pointer whitespace-nowrap text-[9px] font-semibold text-primary hover:underline min-[390px]:text-[10px] sm:text-xs"
                    >
                      {selectedEvent?.id === evt.id
                        ? 'Hide Highlights'
                        : 'Highlights'}
                    </button>
                    {isRegistrationActive ? (
                      <button
                        type="button"
                        onClick={onOpenRegister}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-[9px] font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-xs"
                      >
                        <span>Register</span>
                        <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      </button>
                    ) : (
                      onNavigate && (
                        <>
                          <FallbackActionButton
                            label="Results"
                            target={fallbackTarget}
                            onNavigate={onNavigate}
                            className="group inline-flex shrink-0 cursor-pointer items-center gap-0.5 rounded-full bg-primary/10 px-2 py-1 text-[9px] font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:hidden"
                          />
                          <FallbackActionButton
                            label={fallbackLabel}
                            target={fallbackTarget}
                            onNavigate={onNavigate}
                            className="group hidden cursor-pointer items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
                          />
                        </>
                      )
                    )}
                  </div>

                  {selectedEvent?.id === evt.id && (
                    <ul className="mt-2.5 space-y-1 rounded-lg border border-border bg-muted/50 p-2 text-[9px] leading-snug text-foreground sm:mt-4 sm:space-y-2 sm:rounded-2xl sm:p-4 sm:text-xs">
                      {evt.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-1.5 sm:gap-2">
                          <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-secondary sm:mt-1.5 sm:h-1.5 sm:w-1.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </SelectItem>
          ))}
        </div>

        {/* Official BdJSO Announcements Noticeboard */}
        <div className="mt-10 rounded-3xl border border-border bg-card p-4 sm:mt-12 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                <Megaphone className="h-4 w-4" />
                <span>Official Noticeboard (বিজ্ঞপ্তি ও ঘোষণা)</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                Announcements &amp; Selection Circulars
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Posts' },
                  { id: 'upcoming', label: 'Upcoming' },
                  { id: 'results', label: 'Results' },
                  { id: 'archive', label: 'Archive' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAnnTab(tab.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    annTab === tab.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-4">
            {filteredAnnouncements.map((item) => (
              <div
                key={item.id}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-border bg-muted/25 p-2.5 min-[390px]:p-3 sm:rounded-2xl sm:p-5"
              >
                <div>
                  <div className="flex flex-col items-start gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2">
                    <span className="max-w-full truncate rounded-full bg-primary/12 px-2 py-0.5 font-mono text-[7px] font-bold uppercase tracking-wide text-primary min-[390px]:text-[7.5px] sm:px-3 sm:text-[10px] sm:tracking-wider">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[8px] text-muted-foreground min-[390px]:text-[8.5px] sm:text-[11px]">
                      {item.date}
                    </span>
                  </div>
                  <h4 className="mt-2 line-clamp-2 font-display text-[11px] font-bold leading-snug text-foreground min-[390px]:text-xs sm:mt-3 sm:line-clamp-none sm:text-base">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 truncate font-mono text-[8px] text-secondary min-[390px]:text-[8.5px] sm:mt-1 sm:whitespace-normal sm:text-[11px]">
                    {item.location}
                  </p>
                  <p className="mt-1 line-clamp-3 text-[9px] leading-snug text-muted-foreground min-[390px]:text-[9.5px] sm:mt-2 sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-border/60 pt-2 sm:mt-4 sm:gap-2 sm:pt-3">
                  {item.ctaType === 'results' && onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('result')}
                      className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-[9px] font-semibold text-primary-foreground hover:opacity-90 min-[390px]:text-[9.5px] sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-xs"
                    >
                      <span className="sm:hidden">Results</span>
                      <span className="hidden sm:inline">
                        View Results Table
                      </span>
                      <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </button>
                  )}
                  {item.ctaType === 'register' && (
                    isRegistrationActive ? (
                      <button
                        type="button"
                        onClick={onOpenRegister}
                        className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-[9px] font-semibold text-primary-foreground hover:opacity-90 min-[390px]:text-[9.5px] sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-xs"
                      >
                        <span className="sm:hidden">Register</span>
                        <span className="hidden sm:inline">Register Free</span>
                        <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      </button>
                    ) : (
                      onNavigate && (
                        <>
                          <FallbackActionButton
                            label="Results"
                            target={fallbackTarget}
                            onNavigate={onNavigate}
                            className="group inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-[9px] font-semibold text-primary-foreground hover:opacity-90 min-[390px]:text-[9.5px] sm:hidden"
                          />
                          <FallbackActionButton
                            label={fallbackLabel}
                            target={fallbackTarget}
                            onNavigate={onNavigate}
                            className="group hidden cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 sm:inline-flex"
                          />
                        </>
                      )
                    )
                  )}
                  {item.ctaType === 'events' && onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('events')}
                      className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-border bg-card px-2.5 py-1 text-[9px] font-semibold text-foreground hover:border-primary/40 min-[390px]:text-[9.5px] sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-xs"
                    >
                      <span className="sm:hidden">Archive</span>
                      <span className="hidden sm:inline">
                        Open Event Archive
                      </span>
                      <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nationwide 8-Division Regional Network & Online Hubs */}
        <div className="mt-8 rounded-2xl border border-border bg-card p-3 sm:mt-12 sm:rounded-3xl sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:pb-5 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                <MapPin className="h-4 w-4" />
                <span>64-District Regional &amp; Online Network</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                8 Divisions &amp; Screening Centers Across Bangladesh
              </h3>
            </div>
            {onNavigate && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('result')}
                  className="min-h-[38px] cursor-pointer rounded-full border border-border bg-muted/40 px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  Search Regional Results
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('preparation')}
                  className="min-h-[38px] cursor-pointer rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  Regional Past Papers
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 grid grid-cols-4 gap-1.5 sm:mt-6 sm:gap-3.5">
            {REGIONAL_HUBS.map((hub) => (
              <div
                key={hub.id}
                className="flex min-w-0 flex-col justify-between rounded-lg border border-border bg-muted/25 p-1.5 min-[390px]:p-2 sm:rounded-2xl sm:p-4"
              >
                <div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                    <h4 className="truncate font-display text-[9.5px] font-bold leading-tight text-foreground min-[390px]:text-[10.5px] sm:text-base">
                      {hub.division}
                    </h4>
                    <span className="truncate font-mono text-[6.5px] font-semibold text-primary min-[390px]:text-[7.5px] sm:text-[10px]">
                      {hub.divisionBn}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[7px] font-medium leading-tight text-secondary min-[390px]:text-[7.5px] sm:mt-1.5 sm:line-clamp-none sm:text-[11px] sm:leading-normal">
                    {hub.centers}
                  </p>
                  <p className="mt-1 line-clamp-3 text-[6.5px] leading-snug text-muted-foreground min-[390px]:text-[7.5px] sm:mt-2 sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                    {hub.reachNote}
                  </p>
                </div>
                <div className="mt-1.5 line-clamp-2 border-t border-border/60 pt-1 font-mono text-[6px] leading-tight text-muted-foreground min-[390px]:text-[6.5px] sm:mt-3 sm:line-clamp-none sm:pt-2.5 sm:text-[10px]">
                  {hub.pastPaperCountNote}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full 90-Event Nationwide 2025–2026 Archive on dedicated /events view */}
        {!compact && (
          <div
            id="events-archive"
            className="mt-12 rounded-3xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Complete Offline Dispatch ({ALL_BDJSO_EVENTS.length} Reports)
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                  64-District Event &amp; Outreach Archive (2025–2026)
                </h3>
                <p className="mt-1 max-w-2xl text-xs text-muted-foreground">
                  Every School Olympiad, Activation Workshop, Regional/E-Olympiad,
                  National Round, and IJSO update preserved with full Bangla &amp;
                  English reports.
                </p>
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={archiveSearch}
                  onChange={(e) => {
                    setArchiveSearch(e.target.value);
                    setArchivePage(1);
                  }}
                  placeholder="Search district, Savar, Bhola, IUBAT..."
                  className="h-9 w-full rounded-full border border-input bg-background pl-8 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {(['All', '2026', '2025'] as const).map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => {
                    setArchiveYear(yr);
                    setArchivePage(1);
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    archiveYear === yr
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {yr === 'All' ? 'All Years' : yr}
                </button>
              ))}

              <span aria-hidden="true" className="mx-1 h-4 w-px bg-border" />

              {(
                [
                  'All',
                  'IJSO',
                  'National & Camp',
                  'School Olympiad',
                  'Regional & Online',
                  'Preparation Workshop',
                ] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setArchiveCategory(cat);
                    setArchivePage(1);
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                    archiveCategory === cat
                      ? 'border-secondary bg-secondary/15 text-secondary'
                      : 'border-border bg-background text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              ))}

              <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                {filteredArchiveEvents.length} events
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {archiveSlice.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setActiveReport(ev)}
                  className="group lift flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-muted/25 text-left transition-colors hover:border-primary/45"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <GuccImage
                      src={ev.imageUrl}
                      fallbackSrc={BDJSO_MEDIA.nationalRoundPhoto}
                      alt={ev.title}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-sm">
                      {ev.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-primary">
                        <span>{ev.date}</span>
                        <span className="truncate text-muted-foreground">
                          {ev.location}
                        </span>
                      </div>
                      <h4 className="mt-1.5 line-clamp-2 font-display text-sm font-bold leading-snug text-foreground">
                        {ev.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                        {ev.summary}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary group-hover:underline">
                      Read Full Report <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {filteredArchiveEvents.length > ARCHIVE_PAGE_SIZE && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="font-mono text-xs text-muted-foreground">
                  Showing {(safeArchivePage - 1) * ARCHIVE_PAGE_SIZE + 1}–
                  {Math.min(
                    safeArchivePage * ARCHIVE_PAGE_SIZE,
                    filteredArchiveEvents.length,
                  )}{' '}
                  of {filteredArchiveEvents.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safeArchivePage <= 1}
                    onClick={() => setArchivePage((p) => Math.max(1, p - 1))}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" /> Prev
                  </button>
                  <span className="font-mono text-xs font-semibold text-foreground">
                    Page {safeArchivePage} / {archiveTotalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safeArchivePage >= archiveTotalPages}
                    onClick={() =>
                      setArchivePage((p) => Math.min(archiveTotalPages, p + 1))
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground disabled:opacity-40"
                  >
                    Next <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Full Archive Event Report Modal */}
      {activeReport && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveReport(null)}
        >
          <article
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  {activeReport.category} · {activeReport.date} ·{' '}
                  {activeReport.location}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                  {activeReport.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveReport(null)}
                aria-label="Close report"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-video overflow-hidden rounded-2xl border border-border">
              <GuccImage
                src={activeReport.imageUrl}
                fallbackSrc={BDJSO_MEDIA.nationalRoundPhoto}
                alt={activeReport.title}
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
              {activeReport.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
