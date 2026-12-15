import { useState } from 'react';
import { ArrowRight, Award, Globe, Search, Trophy } from 'lucide-react';
import {
  BDJSO_MEDIA,
  IJSO_YEAR_HISTORY,
  OFFICIAL_RESOURCES,
  type PageRoute,
} from '../data/bdjsoData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { OdometerValue, SectionEyebrow } from './MotionPrimitives';

export function ResultPageSection({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [yearFilter, setYearFilter] = useState<'all' | '2025' | '2023' | '2019'>(
    'all',
  );
  const [searchQuery, setSearchQuery] = useState('');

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
    <section className="relative bg-background py-16 lg:py-24">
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
                text="Official outcome summary of the 12th Bangladesh Junior Science Olympiad 2026 National Round at IUBAT Campus and Bangladesh’s cumulative IJSO track record."
                immediate
                msPerChar={16}
              />
            </p>
          </div>
          <a
            href={OFFICIAL_RESOURCES.registrationUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
          >
            <span>Verify Candidate Portal</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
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
                IUBAT Finalists
              </span>
              <div className="mt-3">
                <OdometerValue
                  value="400+"
                  className="text-4xl font-extrabold text-foreground"
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Regional and school qualifiers who sat the National Round in Dhaka.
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

        {/* Photo + Result Table */}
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
}: {
  onOpenRegister: () => void;
  onNavigate: (route: PageRoute) => void;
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
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90"
              >
                <span>Join Road to IJSO</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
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
                    src={BDJSO_MEDIA.ijsoTeamPhoto}
                    fallbackSrc={BDJSO_MEDIA.fallbackMedals}
                    alt="Bangladesh IJSO National Team"
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-secondary">
                      <Globe className="h-3.5 w-3.5" />
                      <span>December 2–9, 2026 · Sofia, Bulgaria</span>
                    </div>
                    <p className="mt-1 font-display text-lg font-bold">
                      6-Member Team Bangladesh Representing ~50 Nations
                    </p>
                  </div>
                </div>
              </div>
            </SelectItem>
          </div>
        </div>

        {/* Competition Structure Cards */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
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
