import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  FlaskConical,
  Globe,
  Mic,
  Search,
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
                  IJSO Medal Archive (2015–2025)
                </h2>
                <p className="text-xs text-muted-foreground">
                  45 Total Global Medals: 15 Silver · 30 Bronze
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
  return (
    <section className="relative bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionEyebrow number="IJSO" label="23rd IJSO 2026 · Sofia" />
            <h1 className="animate-rise mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Bangladesh at the{' '}
              <span className="text-gradient">International JSO</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <WriteText
                text="The International Junior Science Olympiad (IJSO) is the premier global science competition for under-16 students across Physics, Chemistry, and Biology. Bangladesh debuted in 2015 and has since secured 45 international medals ahead of the 23rd IJSO in Sofia, Bulgaria (December 2–9, 2026)."
                immediate
                msPerChar={14}
              />
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {isRegistrationActive ? (
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
                >
                  <span>Join Road to IJSO</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <FallbackActionButton
                  label={fallbackLabel}
                  target={fallbackTarget}
                  onNavigate={onNavigate}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
                />
              )}
              <button
                type="button"
                onClick={() => onNavigate('preparation')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-xs font-semibold text-foreground hover:border-primary/40"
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
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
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

        {/* Team Bangladesh · 23rd IJSO 2026 (Sofia, Bulgaria) */}
        <div className="mt-14 rounded-3xl border border-border bg-card p-6 sm:p-8">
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

        {/* Full 2015–2025 Tally */}
        <div className="mt-12 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Bangladesh Cumulative IJSO Performance (2015–2025)
              </h2>
              <p className="text-xs text-muted-foreground">
                Total Medals: 45 (15 Silver + 30 Bronze)
              </p>
            </div>
          </div>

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
        </div>
      </div>
    </section>
  );
}
