import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FlaskConical,
  Globe,
  MapPin,
  Mic,
  Search,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import {
  BDJSO_MEDIA,
  IJSO_YEAR_HISTORY,
  OFFICIAL_RESOURCES,
  type PageRoute,
} from '../data/bdjsoData';
import {
  IJSO_COMPLETE_CHRONICLE,
  SPSB_OFFICIAL_LINKS,
  type DelegateMedal,
} from '../data/ijsoChronicleData';
import {
  NATIONAL_RESULTS_2026,
  ONLINE_SELECTION_2026,
  REGIONAL_RESULTS_2025,
  SCHOOL_RESULTS_2026,
} from '../data/resultsData';
import {
  IJSO_2025_SOCHI_RECEPTION,
  IJSO_2026_DELEGATION,
} from '../data/siteArchivesData';
import { FallbackActionButton } from './HeroSection';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { OdometerValue, SectionEyebrow } from './MotionPrimitives';

type ResultTab = 'national' | 'online' | 'school' | 'regional2025';
type CategoryFilter = 'All' | 'Primary' | 'Junior' | 'Secondary';

const PAGE_SIZE = 12;

export function ResultPageSection({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [activeTab, setActiveTab] = useState<ResultTab>('national');
  const [studentSearch, setStudentSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [regionFilter2025, setRegionFilter2025] = useState('All');
  const [page, setPage] = useState(1);

  const [yearFilter, setYearFilter] = useState<'all' | '2025' | '2023' | '2019'>(
    'all',
  );
  const [searchQuery, setSearchQuery] = useState('');

  const availableDistricts = useMemo(() => {
    const set = new Set<string>();
    if (activeTab === 'online') {
      ONLINE_SELECTION_2026.forEach((r) => {
        if (r.district) set.add(r.district);
      });
    } else if (activeTab === 'school') {
      SCHOOL_RESULTS_2026.forEach((r) => {
        if (r.district) set.add(r.district);
      });
    }
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [activeTab]);

  const availableRegions2025 = useMemo(() => {
    const set = new Set<string>();
    REGIONAL_RESULTS_2025.forEach((r) => {
      if (r.region) set.add(r.region);
    });
    return ['All', ...Array.from(set)];
  }, []);

  const normalizedStudentSearch = studentSearch.trim().toLowerCase();

  const filteredNational = useMemo(() => {
    if (activeTab !== 'national') return [];
    return NATIONAL_RESULTS_2026.filter((row) => {
      const matchCat =
        categoryFilter === 'All' ||
        row.category.toLowerCase() === categoryFilter.toLowerCase();
      const matchText =
        !normalizedStudentSearch ||
        row.username.toLowerCase().includes(normalizedStudentSearch) ||
        row.name.toLowerCase().includes(normalizedStudentSearch) ||
        row.institute.toLowerCase().includes(normalizedStudentSearch) ||
        row.className.toLowerCase().includes(normalizedStudentSearch);
      return matchCat && matchText;
    });
  }, [activeTab, categoryFilter, normalizedStudentSearch]);

  const filteredOnline = useMemo(() => {
    if (activeTab !== 'online') return [];
    return ONLINE_SELECTION_2026.filter((row) => {
      const matchCat =
        categoryFilter === 'All' ||
        row.category.toLowerCase() === categoryFilter.toLowerCase();
      const matchDist =
        districtFilter === 'All' || row.district === districtFilter;
      const matchText =
        !normalizedStudentSearch ||
        row.username.toLowerCase().includes(normalizedStudentSearch) ||
        row.name.toLowerCase().includes(normalizedStudentSearch) ||
        row.institute.toLowerCase().includes(normalizedStudentSearch) ||
        row.district.toLowerCase().includes(normalizedStudentSearch) ||
        row.upazila.toLowerCase().includes(normalizedStudentSearch);
      return matchCat && matchDist && matchText;
    });
  }, [activeTab, categoryFilter, districtFilter, normalizedStudentSearch]);

  const filteredSchool = useMemo(() => {
    if (activeTab !== 'school') return [];
    return SCHOOL_RESULTS_2026.filter((row) => {
      const matchCat =
        categoryFilter === 'All' ||
        row.category.toLowerCase() === categoryFilter.toLowerCase();
      const matchDist =
        districtFilter === 'All' || row.district === districtFilter;
      const matchText =
        !normalizedStudentSearch ||
        row.name.toLowerCase().includes(normalizedStudentSearch) ||
        row.institute.toLowerCase().includes(normalizedStudentSearch) ||
        row.district.toLowerCase().includes(normalizedStudentSearch) ||
        row.className.toLowerCase().includes(normalizedStudentSearch);
      return matchCat && matchDist && matchText;
    });
  }, [activeTab, categoryFilter, districtFilter, normalizedStudentSearch]);

  const filteredRegional2025 = useMemo(() => {
    if (activeTab !== 'regional2025') return [];
    return REGIONAL_RESULTS_2025.filter((row) => {
      const matchCat =
        categoryFilter === 'All' ||
        row.category.toLowerCase() === categoryFilter.toLowerCase();
      const matchReg =
        regionFilter2025 === 'All' || row.region === regionFilter2025;
      const matchText =
        !normalizedStudentSearch ||
        row.userId.toLowerCase().includes(normalizedStudentSearch) ||
        row.name.toLowerCase().includes(normalizedStudentSearch) ||
        row.institute.toLowerCase().includes(normalizedStudentSearch) ||
        row.region.toLowerCase().includes(normalizedStudentSearch);
      return matchCat && matchReg && matchText;
    });
  }, [activeTab, categoryFilter, regionFilter2025, normalizedStudentSearch]);

  const totalMatches =
    activeTab === 'national'
      ? filteredNational.length
      : activeTab === 'online'
        ? filteredOnline.length
        : activeTab === 'school'
          ? filteredSchool.length
          : filteredRegional2025.length;

  const totalPages = Math.max(1, Math.ceil(totalMatches / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;

  const handleTabChange = (next: ResultTab) => {
    setActiveTab(next);
    setDistrictFilter('All');
    setRegionFilter2025('All');
    setPage(1);
  };

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategoryFilter(next);
    setPage(1);
  };

  const handleDistrictChange = (next: string) => {
    setDistrictFilter(next);
    setPage(1);
  };

  const handleRegion2025Change = (next: string) => {
    setRegionFilter2025(next);
    setPage(1);
  };

  const handleStudentSearchChange = (next: string) => {
    setStudentSearch(next);
    setPage(1);
  };

  const filteredHistory = IJSO_YEAR_HISTORY.filter((row) => {
    const matchYear = yearFilter === 'all' || row.year === yearFilter;
    const matchText =
      searchQuery.trim() === '' ||
      row.host.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.year.includes(searchQuery) ||
      row.note.toLowerCase().includes(searchQuery.toLowerCase());
    return matchYear && matchText;
  });

  return (
    <section className="relative bg-background py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="RESULT" label="12th BdJSO 2026 & Archives" />
            <h1 className="animate-rise mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              National Results &amp;{' '}
              <span className="text-gradient">Medal Records</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              <WriteText
                text="Official 2026 National Round, Online Preliminary, and School Olympiad results — hosted locally with downloadable PDF sheets and cumulative IJSO records."
                immediate
                msPerChar={16}
              />
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={OFFICIAL_RESOURCES.primaryResultPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-3.5 w-3.5 text-primary" />
              <span>Primary PDF</span>
            </a>
            <a
              href={OFFICIAL_RESOURCES.juniorResultPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-3.5 w-3.5 text-primary" />
              <span>Junior PDF</span>
            </a>
            <a
              href={OFFICIAL_RESOURCES.secondaryResultPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-3.5 w-3.5 text-primary" />
              <span>Secondary PDF</span>
            </a>
            <a
              href="#results-explorer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
            >
              <span>Search 2026 Results</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* 2026 Official Result Summary Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SelectItem immediate>
            <div className="glass glow-border h-full rounded-3xl p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-primary">
                Online Preliminary
              </span>
              <div className="mt-3">
                <OdometerValue
                  value="11,000+"
                  className="text-4xl font-extrabold text-foreground"
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Nationwide competitors on August 22, 2026 across all 64 districts.
              </p>
            </div>
          </SelectItem>

          <SelectItem immediate>
            <div className="lift h-full rounded-3xl border border-border bg-card p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                Online Qualifiers
              </span>
              <div className="mt-3">
                <OdometerValue
                  value="469"
                  className="text-4xl font-extrabold text-foreground"
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Online selection &amp; school round qualifiers advancing to IUBAT.
              </p>
            </div>
          </SelectItem>

          <SelectItem immediate>
            <div className="lift h-full rounded-3xl border border-border bg-card p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-primary">
                National Honors
              </span>
              <div className="mt-3">
                <OdometerValue
                  value="59"
                  className="text-4xl font-extrabold text-primary"
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                National Winners awarded across Primary, Junior, and Secondary tiers.
              </p>
            </div>
          </SelectItem>

          <SelectItem immediate>
            <div className="lift h-full rounded-3xl border border-border bg-card p-6">
              <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                IJSO 2026 Squad
              </span>
              <div className="mt-3">
                <OdometerValue
                  value="6"
                  className="text-4xl font-extrabold text-secondary"
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Selected from ~40 National Science Camp qualifiers for Sofia, Bulgaria.
              </p>
            </div>
          </SelectItem>
        </div>

        {/* 2026 Official Results Explorer */}
        <div
          id="results-explorer"
          className="mt-8 rounded-3xl border border-border bg-card p-4 sm:mt-10 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:pb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                <Trophy className="h-4 w-4" />
                <span>2026 Official Result Lookup</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
                Search Student &amp; Winner Records
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Verify registration IDs, schools, categories, and districts offline (1,075 total student records across 2025 &amp; 2026). Listed alphabetically rather than by merit rank.
              </p>
            </div>

            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {(
                [
                  {
                    id: 'national',
                    label: `National Round 2026 (${NATIONAL_RESULTS_2026.length})`,
                  },
                  {
                    id: 'online',
                    label: `Online Selection 2026 (${ONLINE_SELECTION_2026.length})`,
                  },
                  {
                    id: 'school',
                    label: `School Olympiad 2026 (${SCHOOL_RESULTS_2026.length})`,
                  },
                  {
                    id: 'regional2025',
                    label: `2025 Regional & E-Olympiad (${REGIONAL_RESULTS_2025.length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`min-h-[40px] shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-muted/50 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => handleStudentSearchChange(e.target.value)}
                placeholder="Search by Reg ID, student name, institute, or district..."
                className="h-10 w-full rounded-full border border-input bg-background pl-10 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Primary', 'Junior', 'Secondary'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      categoryFilter === cat
                        ? 'border-primary bg-primary/15 text-primary'
                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                ),
              )}

              {(activeTab === 'online' || activeTab === 'school') && (
                <select
                  aria-label="Filter by district"
                  value={districtFilter}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="h-8 rounded-full border border-input bg-background px-3 font-mono text-[11px] text-foreground focus:border-primary focus:outline-none"
                >
                  {availableDistricts.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist === 'All' ? 'All Districts' : dist}
                    </option>
                  ))}
                </select>
              )}

              {activeTab === 'regional2025' && (
                <select
                  aria-label="Filter 2025 by region"
                  value={regionFilter2025}
                  onChange={(e) => handleRegion2025Change(e.target.value)}
                  className="h-8 rounded-full border border-input bg-background px-3 font-mono text-[11px] text-foreground focus:border-primary focus:outline-none"
                >
                  {availableRegions2025.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg === 'All' ? 'All 7 Centers (ঢাকা–ই-অলিম্পিয়াড)' : reg}
                    </option>
                  ))}
                </select>
              )}

              <span className="ml-1 font-mono text-[11px] text-muted-foreground">
                {totalMatches} {totalMatches === 1 ? 'record' : 'records'}
              </span>
            </div>
          </div>

          {/* Results List: Mobile Card Layout (md:hidden) + Desktop Table (hidden md:block) */}
          <div className="mt-5">
            {totalMatches === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-muted/25 py-12 text-center">
                <p className="text-sm font-semibold text-foreground">
                  No matching records found
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Try clearing your filters or searching by partial name or school.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStudentSearch('');
                    setCategoryFilter('All');
                    setDistrictFilter('All');
                    setPage(1);
                  }}
                  className="mt-4 min-h-[40px] cursor-pointer rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-primary hover:border-primary"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                {/* Mobile Stacked Cards */}
                <div className="space-y-2.5 md:hidden">
                  {activeTab === 'national' &&
                    filteredNational
                      .slice(startIndex, startIndex + PAGE_SIZE)
                      .map((row) => (
                        <div
                          key={`m-${row.username}-${row.name}`}
                          className="rounded-2xl border border-border bg-background/80 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-primary">
                              {row.username}
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-foreground/80">
                              {row.category} · Class {row.className}
                            </span>
                          </div>
                          <div className="mt-1 font-display text-sm font-bold text-foreground">
                            {row.name}
                          </div>
                          <div className="mt-0.5 text-xs text-muted-foreground">
                            {row.institute}
                          </div>
                        </div>
                      ))}

                  {activeTab === 'online' &&
                    filteredOnline
                      .slice(startIndex, startIndex + PAGE_SIZE)
                      .map((row) => (
                        <div
                          key={`m-${row.username}-${row.name}`}
                          className="rounded-2xl border border-border bg-background/80 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-primary">
                              {row.username}
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-secondary">
                              {row.status || 'Selected'}
                            </span>
                          </div>
                          <div className="mt-1 font-display text-sm font-bold text-foreground">
                            {row.name}
                          </div>
                          <div className="mt-0.5 text-xs text-muted-foreground">
                            {row.institute}
                          </div>
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2 font-mono text-[11px] text-muted-foreground">
                            <span>
                              {row.category} · {row.className}
                            </span>
                            <span>
                              {row.district}
                              {row.upazila ? `, ${row.upazila}` : ''}
                            </span>
                          </div>
                        </div>
                      ))}

                  {activeTab === 'school' &&
                    filteredSchool
                      .slice(startIndex, startIndex + PAGE_SIZE)
                      .map((row, idx) => (
                        <div
                          key={`m-${row.district}-${row.name}-${idx}`}
                          className="rounded-2xl border border-border bg-background/80 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-primary">
                              {row.district}
                            </span>
                            <span className="font-mono text-xs font-bold text-secondary">
                              Score: {row.mark}
                            </span>
                          </div>
                          <div className="mt-1 font-display text-sm font-bold text-foreground">
                            {row.name}
                          </div>
                          <div className="mt-0.5 text-xs text-muted-foreground">
                            {row.institute}
                          </div>
                          <div className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                            {row.category} · Class {row.className}
                          </div>
                        </div>
                      ))}

                  {activeTab === 'regional2025' &&
                    filteredRegional2025
                      .slice(startIndex, startIndex + PAGE_SIZE)
                      .map((row, idx) => (
                        <div
                          key={`m-${row.region}-${row.userId}-${idx}`}
                          className="rounded-2xl border border-border bg-background/80 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-primary">
                              {row.userId}
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-secondary">
                              {row.region}
                            </span>
                          </div>
                          <div className="mt-1 font-display text-sm font-bold text-foreground">
                            {row.name}
                          </div>
                          <div className="mt-0.5 text-xs text-muted-foreground">
                            {row.institute}
                          </div>
                          <div className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                            {row.category} · Class {row.className}
                          </div>
                        </div>
                      ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                  {activeTab === 'national' ? (
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border font-mono text-xs uppercase text-muted-foreground">
                    <th className="py-3 pr-3">Reg ID</th>
                    <th className="py-3 pr-3">Student Name</th>
                    <th className="py-3 pr-3">Institution</th>
                    <th className="py-3 pr-3">Category</th>
                    <th className="py-3">Class</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredNational
                    .slice(startIndex, startIndex + PAGE_SIZE)
                    .map((row) => (
                      <tr
                        key={`${row.username}-${row.name}`}
                        className="hover:bg-muted/40"
                      >
                        <td className="py-3 pr-3 font-mono font-bold text-primary">
                          {row.username}
                        </td>
                        <td className="py-3 pr-3 font-semibold text-foreground">
                          {row.name}
                        </td>
                        <td className="py-3 pr-3 text-xs text-muted-foreground">
                          {row.institute}
                        </td>
                        <td className="py-3 pr-3">
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                            {row.category}
                          </span>
                        </td>
                        <td className="py-3 font-mono text-xs text-foreground">
                          {row.className}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            ) : activeTab === 'online' ? (
              <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border font-mono text-xs uppercase text-muted-foreground">
                    <th className="py-3 pr-3">Reg ID</th>
                    <th className="py-3 pr-3">Student Name</th>
                    <th className="py-3 pr-3">Institution</th>
                    <th className="py-3 pr-3">Category</th>
                    <th className="py-3 pr-3">District / Upazila</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredOnline
                    .slice(startIndex, startIndex + PAGE_SIZE)
                    .map((row) => (
                      <tr
                        key={`${row.username}-${row.name}`}
                        className="hover:bg-muted/40"
                      >
                        <td className="py-3 pr-3 font-mono font-bold text-primary">
                          {row.username}
                        </td>
                        <td className="py-3 pr-3 font-semibold text-foreground">
                          {row.name}
                          <span className="block font-mono text-[10px] font-normal text-muted-foreground">
                            {row.className}
                          </span>
                        </td>
                        <td className="py-3 pr-3 text-xs text-muted-foreground">
                          {row.institute}
                        </td>
                        <td className="py-3 pr-3">
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                            {row.category}
                          </span>
                        </td>
                        <td className="py-3 pr-3 text-xs text-foreground">
                          {row.district}
                          {row.upazila ? (
                            <span className="block text-[11px] text-muted-foreground">
                              {row.upazila}
                            </span>
                          ) : null}
                        </td>
                        <td className="py-3">
                          <span className="rounded-full bg-secondary/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-secondary">
                            {row.status || 'Selected'}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            ) : activeTab === 'school' ? (
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border font-mono text-xs uppercase text-muted-foreground">
                    <th className="py-3 pr-3">District</th>
                    <th className="py-3 pr-3">Student Name</th>
                    <th className="py-3 pr-3">School / Institution</th>
                    <th className="py-3 pr-3">Category</th>
                    <th className="py-3 pr-3">Class</th>
                    <th className="py-3">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredSchool
                    .slice(startIndex, startIndex + PAGE_SIZE)
                    .map((row, idx) => (
                      <tr
                        key={`${row.district}-${row.name}-${idx}`}
                        className="hover:bg-muted/40"
                      >
                        <td className="py-3 pr-3 font-mono text-xs font-semibold text-primary">
                          {row.district}
                        </td>
                        <td className="py-3 pr-3 font-semibold text-foreground">
                          {row.name}
                        </td>
                        <td className="py-3 pr-3 text-xs text-muted-foreground">
                          {row.institute}
                        </td>
                        <td className="py-3 pr-3">
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                            {row.category}
                          </span>
                        </td>
                        <td className="py-3 pr-3 font-mono text-xs text-foreground">
                          {row.className}
                        </td>
                        <td className="py-3 font-mono text-xs font-bold text-secondary">
                          {row.mark}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border font-mono text-xs uppercase text-muted-foreground">
                    <th className="py-3 pr-3">Center / Region</th>
                    <th className="py-3 pr-3">Reg ID</th>
                    <th className="py-3 pr-3">Student Name</th>
                    <th className="py-3 pr-3">Institution</th>
                    <th className="py-3 pr-3">Category</th>
                    <th className="py-3">Class</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredRegional2025
                    .slice(startIndex, startIndex + PAGE_SIZE)
                    .map((row, idx) => (
                      <tr
                        key={`${row.region}-${row.userId}-${idx}`}
                        className="hover:bg-muted/40"
                      >
                        <td className="py-3 pr-3 font-mono text-xs font-semibold text-secondary">
                          {row.region}
                        </td>
                        <td className="py-3 pr-3 font-mono font-bold text-primary">
                          {row.userId}
                        </td>
                        <td className="py-3 pr-3 font-semibold text-foreground">
                          {row.name}
                        </td>
                        <td className="py-3 pr-3 text-xs text-muted-foreground">
                          {row.institute}
                        </td>
                        <td className="py-3 pr-3">
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                            {row.category}
                          </span>
                        </td>
                        <td className="py-3 font-mono text-xs text-foreground">
                          {row.className}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
                )}
                </div>
              </>
            )}
          </div>

          {/* Pagination */}
          {totalMatches > PAGE_SIZE && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <p className="font-mono text-xs text-muted-foreground">
                Showing {startIndex + 1}–
                {Math.min(startIndex + PAGE_SIZE, totalMatches)} of{' '}
                {totalMatches}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <span className="font-mono text-xs font-semibold text-foreground">
                  Page {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Photo + Medal Archive Table */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-border bg-card p-3 lg:col-span-5">
            <GuccImage
              src={BDJSO_MEDIA.nationalRoundPhoto}
              fallbackSrc={BDJSO_MEDIA.fallbackHall}
              alt="12th BdJSO 2026 National Round Ceremony"
              wrapperClassName="aspect-[4/3] w-full rounded-2xl"
              className="h-full w-full object-cover"
            />
            <div className="p-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary">
                <Trophy className="h-4 w-4" />
                <span>August 28, 2026 · IUBAT Campus, Uttara</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground">
                12th BdJSO National Winners &amp; Camp Selection
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                59 winners were celebrated at the closing ceremony, with top
                under-16 performers advancing through the September 1–5 National
                and Team Selection Camps.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('ijso')}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                <span>View 23rd IJSO Sofia Squad Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  IJSO Medal Archive (2026–2015)
                </h2>
                <p className="text-xs text-muted-foreground">
                  48 Total Global Medals: 15 Silver · 33 Bronze
                </p>
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter host or year..."
                  className="h-9 rounded-full border border-input bg-background pl-8 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(['all', '2025', '2023', '2019'] as const).map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYearFilter(y)}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    yearFilter === y
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-muted/50 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {y === 'all' ? 'All Editions' : y}
                </button>
              ))}
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[500px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border font-mono text-xs uppercase text-muted-foreground">
                    <th className="py-2.5 pr-3">Year</th>
                    <th className="py-2.5 pr-3">Host</th>
                    <th className="py-2.5 pr-3">Silver</th>
                    <th className="py-2.5 pr-3">Bronze</th>
                    <th className="py-2.5">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredHistory.map((row) => (
                    <tr key={row.year} className="hover:bg-muted/40">
                      <td className="py-2.5 pr-3 font-mono font-bold text-primary">
                        {row.year}
                      </td>
                      <td className="py-2.5 pr-3 font-medium text-foreground">
                        {row.host}
                      </td>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-foreground">
                        {row.silver}
                      </td>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-secondary">
                        {row.bronze}
                      </td>
                      <td className="py-2.5 text-xs text-muted-foreground">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function medalBadgeClasses(medal: DelegateMedal): string {
  switch (medal) {
    case 'Silver':
      return 'border-slate-300 bg-slate-100 text-slate-900 dark:border-slate-500/50 dark:bg-slate-400/15 dark:text-slate-200';
    case 'Bronze':
      return 'border-amber-600/35 bg-amber-500/15 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300';
    case 'Active Squad':
      return 'border-primary/40 bg-primary/15 text-primary';
    default:
      return 'border-border bg-muted/60 text-muted-foreground';
  }
}

export function IjsoPageSection({
  onOpenRegister,
  onNavigate,
  isRegistrationActive = false,
  fallbackLabel = 'View 2026 National Results',
  fallbackTarget = 'result',
}: {
  onOpenRegister: () => void;
  onNavigate: (route: PageRoute) => void;
  isRegistrationActive?: boolean;
  fallbackLabel?: string;
  fallbackTarget?: string;
}) {
  const [selectedYear, setSelectedYear] = useState<string>('2026');
  const [chronicleFilter, setChronicleFilter] = useState<
    'all' | 'sweeps' | 'silver'
  >('all');

  const orderedChronicle = useMemo(
    () =>
      [...IJSO_COMPLETE_CHRONICLE].sort(
        (a, b) => Number(b.year) - Number(a.year),
      ),
    [],
  );

  const filteredEditions = useMemo(() => {
    return orderedChronicle.filter((ed) => {
      if (chronicleFilter === 'sweeps') return ed.isFullSweep;
      if (chronicleFilter === 'silver') return ed.silver > 0;
      return true;
    });
  }, [chronicleFilter, orderedChronicle]);

  const activeEdition =
    filteredEditions.find((ed) => ed.year === selectedYear) ??
    orderedChronicle.find((ed) => ed.year === selectedYear) ??
    orderedChronicle[0];

  const activeIndexInAll = orderedChronicle.findIndex(
    (ed) => ed.year === activeEdition.year,
  );
  const prevEdition =
    activeIndexInAll > 0 ? orderedChronicle[activeIndexInAll - 1] : null;
  const nextEdition =
    activeIndexInAll < orderedChronicle.length - 1
      ? orderedChronicle[activeIndexInAll + 1]
      : null;

  function jumpToEdition(year: string) {
    setChronicleFilter('all');
    setSelectedYear(year);
    const el = document.getElementById('ijso-chronicle-explorer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <section className="relative bg-background py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionEyebrow number="IJSO" label="2015 Daegu → 2026 Sofia" />
            <h1 className="animate-rise mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Bangladesh at the{' '}
              <span className="text-gradient">International JSO</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <WriteText
                text="From Bangladesh’s historic 2015 debut in South Korea (1 Bronze) to 3 Bronze medals at the 23rd IJSO 2026 in Sofia and 48 international medals overall—explore every edition from first to last."
                immediate
                msPerChar={12}
              />
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {isRegistrationActive ? (
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
                >
                  <span>Join Road to IJSO</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <FallbackActionButton
                  label={fallbackLabel}
                  target={fallbackTarget}
                  onNavigate={onNavigate}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
                />
              )}
              <button
                type="button"
                onClick={() => onNavigate('preparation')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-xs font-semibold text-foreground hover:border-primary/40"
              >
                <span>Explore IJSO Booklist</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SelectItem immediate>
              <div className="glass glow-border overflow-hidden rounded-[2rem] p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                  <GuccImage
                    src={BDJSO_MEDIA.ijso2026Squad}
                    fallbackSrc={BDJSO_MEDIA.ijsoTeamPhoto}
                    alt="Bangladesh 23rd IJSO 2026 Sofia National Squad"
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-secondary">
                      <Globe className="h-3.5 w-3.5" />
                      <span>
                        {IJSO_2026_DELEGATION.dates} ·{' '}
                        {IJSO_2026_DELEGATION.hostCity}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-lg font-bold">
                      6-Member Team Bangladesh Representing{' '}
                      {IJSO_2026_DELEGATION.countriesCount}
                    </p>
                  </div>
                </div>
              </div>
            </SelectItem>
          </div>
        </div>

        {/* All-Time Performance Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Total IJSO Medals
            </div>
            <div className="mt-1.5 font-display text-3xl font-extrabold text-primary tabular-nums sm:text-4xl">
              48
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              15 Silver + 33 Bronze (2015–2026)
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              6-for-6 Sweeps
            </div>
            <div className="mt-1.5 font-display text-3xl font-extrabold text-secondary tabular-nums sm:text-4xl">
              6×
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              2016, 2018, 2019, 2021, 2023 &amp; 2025
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Highest Silver Haul
            </div>
            <div className="mt-1.5 font-display text-3xl font-extrabold text-foreground tabular-nums sm:text-4xl">
              4 Silver
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              16th IJSO 2019 · Doha, Qatar (+2 Bronze)
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Chronicle Span
            </div>
            <div className="mt-1.5 font-display text-3xl font-extrabold text-foreground tabular-nums sm:text-4xl">
              12
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              12th (Daegu 2015) → 23rd (Sofia 2026)
            </p>
          </div>
        </div>

        {/* FIRST-TO-LAST INTERACTIVE EDITION EXPLORER (2015–2026) */}
        <div
          id="ijso-chronicle-explorer"
          className="glass glow-border mt-12 scroll-mt-24 rounded-3xl p-5 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                <Sparkles className="h-4 w-4" />
                <span>Complete Archive · Latest to First (2026–2015)</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Every Bangladesh IJSO Edition &amp; Medalist Roster
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                Compiled from SPSBZone &amp; BdJSO dispatches: click any year from
                2026 Sofia back to our 2015 South Korea debut to inspect hosts,
                individual medalists, institutions, and milestones.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Editions (12)' },
                  { id: 'sweeps', label: '6/6 Sweeps (6)' },
                  { id: 'silver', label: 'Silver Medal Years (5)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setChronicleFilter(tab.id)}
                  className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    chronicleFilter === tab.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Scrollable Year Rail (Phone & Desktop) */}
          <div
            role="tablist"
            aria-label="Select IJSO year"
            className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-2"
          >
            {filteredEditions.map((ed) => {
              const isSelected = ed.year === activeEdition.year;
              const tallyText =
                ed.totalMedals > 0
                  ? `${ed.silver}S · ${ed.bronze}B`
                  : ed.year === '2020'
                    ? 'Online'
                    : 'Visa';
              return (
                <button
                  key={ed.year}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedYear(ed.year)}
                  className={`flex min-h-[54px] shrink-0 cursor-pointer flex-col items-start justify-center rounded-2xl border px-4 py-2 text-left transition-all ${
                    isSelected
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border bg-card/85 text-foreground hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold tabular-nums">
                    <span>{ed.year}</span>
                    <span
                      className={`text-[10px] font-medium ${
                        isSelected
                          ? 'text-primary-foreground/85'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {ed.edition.split(' ')[0]}
                    </span>
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-[10px] font-semibold ${
                      isSelected
                        ? 'text-primary-foreground/95'
                        : 'text-primary'
                    }`}
                  >
                    {tallyText}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Edition Dossier */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Left Overview */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-primary/12 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                    {activeEdition.edition} · {activeEdition.year}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-secondary">
                    {activeEdition.statusTag}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                  {activeEdition.hostCity}, {activeEdition.hostCountry}
                </h3>

                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    {activeEdition.dates}
                  </span>
                  {activeEdition.theme && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-secondary" />
                      Theme: {activeEdition.theme}
                    </span>
                  )}
                </div>

                {/* Medal Counters */}
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-muted/35 p-3 text-center">
                  <div>
                    <div className="font-mono text-[10px] uppercase text-muted-foreground">
                      Silver
                    </div>
                    <div className="font-display text-xl font-extrabold text-foreground tabular-nums">
                      {activeEdition.silver}
                    </div>
                  </div>
                  <div className="border-x border-border/70">
                    <div className="font-mono text-[10px] uppercase text-muted-foreground">
                      Bronze
                    </div>
                    <div className="font-display text-xl font-extrabold text-secondary tabular-nums">
                      {activeEdition.bronze}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-muted-foreground">
                      Total
                    </div>
                    <div className="font-display text-xl font-extrabold text-primary tabular-nums">
                      {activeEdition.totalMedals}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {activeEdition.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-border/70 pt-4">
                  {activeEdition.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-xl border border-border/70 bg-muted/25 p-3">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                    Delegation Leadership &amp; Organizers
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs text-muted-foreground">
                    {activeEdition.teamLeaders.map((leader) => (
                      <li key={leader}>{leader}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prev / Next Sequential Controls */}
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  disabled={!prevEdition}
                  onClick={() => prevEdition && jumpToEdition(prevEdition.year)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>{prevEdition ? prevEdition.year : 'Latest'}</span>
                </button>
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  Edition {activeIndexInAll + 1} / {orderedChronicle.length}
                </span>
                <button
                  type="button"
                  disabled={!nextEdition}
                  onClick={() => nextEdition && jumpToEdition(nextEdition.year)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>{nextEdition ? nextEdition.year : 'First'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Medalist & Delegate Roster */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                      Student Contingent &amp; Medalists
                    </span>
                    <h4 className="mt-0.5 font-display text-lg font-bold text-foreground">
                      Team Bangladesh · {activeEdition.year}{' '}
                      {activeEdition.hostCity}
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {activeEdition.delegates.length > 0
                      ? `${activeEdition.delegates.length} Verified Members`
                      : 'Archival Edition Record'}
                  </span>
                </div>

                {activeEdition.delegates.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeEdition.delegates.map((person, idx) => (
                      <div
                        key={`${activeEdition.year}-${person.name}`}
                        className="flex flex-col justify-between rounded-2xl border border-border bg-muted/25 p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold text-muted-foreground tabular-nums">
                              0{idx + 1}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${medalBadgeClasses(person.medal)}`}
                            >
                              {person.medal === 'Silver' ||
                              person.medal === 'Bronze'
                                ? `${person.medal} Medal`
                                : person.medal}
                            </span>
                          </div>
                          <h5 className="mt-2 font-display text-base font-bold text-foreground">
                            {person.name}
                          </h5>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {person.school}
                          </p>
                        </div>
                        {person.note && (
                          <p className="mt-2.5 border-t border-border/60 pt-2 font-mono text-[10.5px] text-primary">
                            {person.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-5 rounded-2xl border border-dashed border-border bg-muted/20 p-6">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      {activeEdition.statusTag}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {activeEdition.year === '2018'
                        ? 'Bangladesh’s 6-member delegation swept all 6 medals (2 Silver & 4 Bronze) against 276 participants from 44 nations in Gaborone, Botswana under SPSB and BFF coordination.'
                        : activeEdition.year === '2020'
                          ? 'In 2020, while the 17th IJSO was cancelled worldwide due to COVID-19, SPSB launched Bangladesh’s online BdJSO portal so thousands of school students could compete safely from home.'
                          : 'Selected through the 10th BdJSO (15,000+ nationwide registrants), the 6-member Bangladesh delegation completed National Camp preparation in Dhaka before external Schengen visa hurdles prevented travel to Bucharest.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Official Verified Source Links */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="font-mono text-[11px] text-muted-foreground">
                  Official Updates &amp; Archives:
                </span>
                <div className="flex flex-wrap gap-2">
                  {SPSB_OFFICIAL_LINKS.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <span>{link.handle}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Bangladesh · 23rd IJSO 2026 (Sofia, Bulgaria) */}
        <div className="mt-12 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                <Users className="h-4 w-4" />
                <span>{IJSO_2026_DELEGATION.edition}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Team Bangladesh · Sofia Delegation 2026
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Press Conference: {IJSO_2026_DELEGATION.pressConference} ·
                Departure: {IJSO_2026_DELEGATION.departureDate}
              </p>
            </div>

            <div className="rounded-2xl border border-primary/25 bg-primary/10 px-4 py-2.5 text-xs text-foreground">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-primary">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>MassLab Wet-Lab Prep</span>
              </div>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {IJSO_2026_DELEGATION.practicalLabNote}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IJSO_2026_DELEGATION.members.map((member, idx) => (
              <SelectItem key={member.name}>
                <div className="lift flex h-full flex-col justify-between rounded-2xl border border-border bg-muted/30 p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-primary">
                        DELEGATE 0{idx + 1}
                      </span>
                      {member.highlight && (
                        <span className="rounded-full bg-secondary/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-secondary">
                          {member.highlight}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {member.school}
                    </p>
                  </div>
                </div>
              </SelectItem>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-border bg-muted/20 p-3 lg:col-span-5">
              <GuccImage
                src={BDJSO_MEDIA.ijso2026Press}
                fallbackSrc={BDJSO_MEDIA.ijsoTeamPhoto}
                alt="23rd IJSO 2026 Official Press Conference at Bishwo Shahitto Kendro"
                wrapperClassName="aspect-[16/10] w-full rounded-xl"
                className="h-full w-full object-cover"
              />
              <p className="px-2 pt-3 text-xs text-muted-foreground">
                Official Team Bangladesh announcement press conference on
                November 26, 2026 at Bishwo Shahitto Kendro, Dhaka.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-border bg-muted/25 p-5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                  Delegation Leaders &amp; Mentors
                </span>
                <ul className="mt-3 space-y-3">
                  {IJSO_2026_DELEGATION.leaders.map((leader) => (
                    <li key={leader.name}>
                      <div className="text-sm font-bold text-foreground">
                        {leader.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {leader.role}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-muted/25 p-5">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-secondary">
                  <Mic className="h-3.5 w-3.5" />
                  <span>Press Conference Guests</span>
                </div>
                <ul className="mt-3 space-y-2.5 text-xs text-muted-foreground">
                  {IJSO_2026_DELEGATION.pressDignitaries.map((person) => (
                    <li key={person} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                      <span>{person}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Competition Structure Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              tag: 'ROUND 01',
              title: 'Multiple Choice Examination',
              desc: '30 conceptual MCQs equally split across Physics (10), Chemistry (10), and Biology (10) testing deep scientific intuition.',
            },
            {
              tag: 'ROUND 02',
              title: 'Theoretical Analytical Exam',
              desc: 'Multi-part quantitative and experimental theory problems integrating mechanics, thermodynamics, stoichiometry, and genetics.',
            },
            {
              tag: 'ROUND 03',
              title: 'Team Experimental Practical',
              desc: 'Three-student collaborative laboratory tasks requiring precise titration, circuit measurement, optics calibration, and microscopy.',
            },
          ].map((item) => (
            <SelectItem key={item.tag}>
              <div className="lift h-full rounded-3xl border border-border bg-card p-6">
                <span className="font-mono text-xs font-bold text-primary">
                  {item.tag}
                </span>
                <h2 className="mt-3 font-display text-lg font-bold text-foreground">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </SelectItem>
          ))}
        </div>

        {/* 2025 Sochi Delegation Photos */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-border bg-card p-3">
            <GuccImage
              src={BDJSO_MEDIA.ijso2025Team}
              fallbackSrc={BDJSO_MEDIA.fallbackMedals}
              alt="22nd IJSO 2025 Sochi Bangladesh Squad"
              wrapperClassName="aspect-[16/10] w-full rounded-2xl"
              className="h-full w-full object-cover"
            />
            <div className="p-4">
              <span className="font-mono text-xs font-semibold text-primary">
                22nd IJSO 2025 · SOCHI, RUSSIA
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                6-for-6 Bronze Medal Sweep
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Every student in Bangladesh’s 2025 delegation earned a Bronze
                medal in Sochi, taking our cumulative global tally to 45.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-card p-3">
            <GuccImage
              src={BDJSO_MEDIA.ijso2025Mentors}
              fallbackSrc={BDJSO_MEDIA.ijsoTeamPhoto}
              alt="22nd IJSO 2025 Sochi Mentors and Team Leaders"
              wrapperClassName="aspect-[16/10] w-full rounded-2xl"
              className="h-full w-full object-cover"
            />
            <div className="p-4">
              <span className="font-mono text-xs font-semibold text-secondary">
                ACADEMIC LEADERSHIP &amp; MENTORSHIP
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                SPSB Faculty &amp; Academic Mentors
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Dedicated trainers from BUET, Dhaka University, and past IJSO
                alumni guide students from camps to international exam halls.
              </p>
            </div>
          </div>
        </div>

        {/* 22nd IJSO 2025 Sochi Reception Dispatch */}
        <div className="mt-10 grid items-center gap-6 overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-border lg:col-span-5">
            <GuccImage
              src={IJSO_2025_SOCHI_RECEPTION.imageUrl}
              fallbackSrc={BDJSO_MEDIA.ijso2025Team}
              alt={IJSO_2025_SOCHI_RECEPTION.title}
              wrapperClassName="aspect-[16/10] w-full"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              {IJSO_2025_SOCHI_RECEPTION.date} · 22nd IJSO Homecoming
            </span>
            <h3 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
              {IJSO_2025_SOCHI_RECEPTION.title}
            </h3>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
              {IJSO_2025_SOCHI_RECEPTION.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Year-by-Year Medal Chart + Interactive Cumulative Tally (2026–2015) */}
        <div className="mt-12 rounded-3xl border border-border bg-card p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Bangladesh Cumulative IJSO Performance (2026–2015)
                </h2>
                <p className="text-xs text-muted-foreground">
                  Total Medals: 48 (15 Silver + 33 Bronze) · Tap any year to open
                  its full squad dossier above
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-primary" /> Silver
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-secondary" /> Bronze
              </span>
            </div>
          </div>

          {/* Clickable Visual Medal Bars */}
          <div className="mt-6 grid grid-cols-4 gap-2 rounded-2xl border border-border bg-muted/25 p-4 sm:grid-cols-6 lg:grid-cols-11">
            {IJSO_YEAR_HISTORY.map((row) => {
              const total = row.silver + row.bronze;
              const isSelected = activeEdition.year === row.year;
              const silverH = (row.silver / 6) * 96;
              const bronzeH = (row.bronze / 6) * 96;
              return (
                <button
                  key={row.year}
                  type="button"
                  onClick={() => jumpToEdition(row.year)}
                  className={`flex cursor-pointer flex-col items-center rounded-xl border p-2 transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-transparent hover:border-border hover:bg-card'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-bold tabular-nums ${
                      row.pending ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {row.pending ? 'TBD' : `${total}/6`}
                  </span>
                  {row.pending ? (
                    <div
                      className="mt-1.5 flex h-24 w-5 flex-col items-center justify-center rounded-md border border-dashed border-primary/60 bg-primary/10"
                      role="img"
                      aria-label={`${row.year}: Active 6-member squad, results pending`}
                    >
                      <span className="h-2 w-2 rounded-full bg-primary/80" />
                    </div>
                  ) : (
                    <svg
                      viewBox="0 0 20 96"
                      className="mt-1.5 h-24 w-5 overflow-hidden rounded-md bg-muted/80"
                      role="img"
                      aria-label={`${row.year}: ${row.silver} Silver, ${row.bronze} Bronze`}
                    >
                      {bronzeH > 0 && (
                        <rect
                          x={0}
                          y={96 - silverH - bronzeH}
                          width={20}
                          height={bronzeH}
                          className="fill-secondary"
                        />
                      )}
                      {silverH > 0 && (
                        <rect
                          x={0}
                          y={96 - silverH}
                          width={20}
                          height={silverH}
                          className="fill-primary"
                        />
                      )}
                    </svg>
                  )}
                  <span className="mt-1.5 font-mono text-[11px] font-semibold text-muted-foreground tabular-nums">
                    {row.year}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Stacked Cards */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 md:hidden">
            {IJSO_YEAR_HISTORY.map((row) => (
              <button
                key={row.year}
                type="button"
                onClick={() => jumpToEdition(row.year)}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-border bg-muted/20 p-4 text-left"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-primary tabular-nums">
                      {row.year}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {row.host}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {row.note}
                  </p>
                </div>
                <div className="shrink-0 text-right font-mono text-xs font-bold tabular-nums">
                  {row.pending ? (
                    <div className="rounded-md bg-primary/12 px-2 py-0.5 text-[10px] uppercase tracking-wider text-primary">
                      Active
                    </div>
                  ) : (
                    <>
                      <div className="text-foreground">{row.silver}S</div>
                      <div className="text-secondary">{row.bronze}B</div>
                    </>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="mt-6 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border font-mono text-xs uppercase text-muted-foreground">
                  <th className="py-3 pr-4">Year</th>
                  <th className="py-3 pr-4">Host Country</th>
                  <th className="py-3 pr-4">Silver</th>
                  <th className="py-3 pr-4">Bronze</th>
                  <th className="py-3 pr-4">Milestone</th>
                  <th className="py-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {IJSO_YEAR_HISTORY.map((row) => (
                  <tr
                    key={row.year}
                    onClick={() => jumpToEdition(row.year)}
                    className="cursor-pointer transition-colors hover:bg-muted/40"
                  >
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
                    <td className="py-3 pr-4 text-xs text-muted-foreground">
                      {row.note}
                    </td>
                    <td className="py-3 text-right font-mono text-xs font-semibold text-primary">
                      View Squad →
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
