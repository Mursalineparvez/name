import { useMemo, useState } from 'react';
import {
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Microscope,
  Scale,
  Search,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react';
import {
  BDJSO_MEDIA,
  CATEGORY_GUIDES,
  OFFICIAL_RESOURCES,
  PAST_PAPERS,
  PREP_JOURNEY_STEPS,
  type OlympiadCategory,
  type PastPaperItem,
} from '../data/bdjsoData';
import {
  BANGLA_PREP_GUIDE,
  COMPLETE_BOOKLIST_DATA,
  EXAM_PROTOCOL_CARDS,
  IJSO_SYLLABUS_MODULES,
  OFFICIAL_STATUTES_SECTIONS,
  OLD_QUESTION_LINKS,
  type SyllabusDisciplineModule,
} from '../data/siteArchivesData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';

export function PastPapersSection({
  onOpenPayment,
}: {
  onOpenPayment?: () => void;
}) {
  const [activeCategory, setActiveCategory] =
    useState<OlympiadCategory>('Junior');
  const [prepLang, setPrepLang] = useState<'en' | 'bn'>('en');
  const [syllabusTab, setSyllabusTab] =
    useState<SyllabusDisciplineModule['id']>('physics');
  const [bookTabId, setBookTabId] = useState<
    'primary' | 'junior' | 'secondary' | 'solutions'
  >('junior');
  const [selectedPaper, setSelectedPaper] = useState<PastPaperItem | null>(
    null,
  );
  const [revealedSolutions, setRevealedSolutions] = useState<
    Record<string, boolean>
  >({});
  const [rulesModalOpen, setRulesModalOpen] = useState(false);

  const [archiveSearch, setArchiveSearch] = useState('');
  const [archiveYearFilter, setArchiveYearFilter] = useState<string>('All');
  const [archiveRoundFilter, setArchiveRoundFilter] = useState<
    'All' | 'Regional & Online' | 'National' | 'School Olympiad'
  >('All');
  const [archiveFilter, setArchiveFilter] = useState<
    'All' | 'English' | 'Bangla' | 'Dhaka' | 'Chittagong' | 'Khulna' | 'Online'
  >('All');
  const [showAllLinks, setShowAllLinks] = useState(false);

  const guide = CATEGORY_GUIDES[activeCategory];
  const activeBookTab =
    COMPLETE_BOOKLIST_DATA.find((t) => t.id === bookTabId) ??
    COMPLETE_BOOKLIST_DATA[0];
  const activeSyllabusModule =
    IJSO_SYLLABUS_MODULES.find((m) => m.id === syllabusTab) ??
    IJSO_SYLLABUS_MODULES[0];

  const availableYears = useMemo(
    () =>
      ['All', ...Array.from(new Set(OLD_QUESTION_LINKS.map((l) => l.year)))],
    [],
  );

  const filteredLinks = useMemo(() => {
    const q = archiveSearch.trim().toLowerCase();
    return OLD_QUESTION_LINKS.filter((item) => {
      const lower = item.label.toLowerCase();
      const matchYear =
        archiveYearFilter === 'All' || item.year === archiveYearFilter;
      const matchRound =
        archiveRoundFilter === 'All' || item.round === archiveRoundFilter;
      const matchTag =
        archiveFilter === 'All' ||
        (archiveFilter === 'Bangla'
          ? lower.includes('bangla') || /[\u0980-\u09FF]/.test(item.label)
          : lower.includes(archiveFilter.toLowerCase()));
      const matchText =
        !q ||
        lower.includes(q) ||
        item.year.includes(q) ||
        item.round.toLowerCase().includes(q);
      return matchYear && matchRound && matchTag && matchText;
    });
  }, [archiveYearFilter, archiveRoundFilter, archiveFilter, archiveSearch]);

  const displayedLinks = showAllLinks
    ? filteredLinks
    : filteredLinks.slice(0, 18);

  return (
    <section
      id="preparation"
      className="relative border-b border-border bg-muted/35 py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionEyebrow number="PREP" label="Study, Rules & Archives" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Preparation Hub &amp;{' '}
              <span className="text-gradient">Question Banks</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              <WriteText
                text="Bilingual 4-stage preparation roadmap (কী পড়বে, কীভাবে পড়বে), Mathematics & Science syllabus, complete booklist, exam statutes, and 111 past question papers."
                immediate
                msPerChar={16}
              />
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setRulesModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Scale className="h-3.5 w-3.5" />
              <span>Read Rules &amp; Statutes</span>
            </button>
            <a
              href={OFFICIAL_RESOURCES.rulesPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-3.5 w-3.5 text-primary" />
              <span>Statutes PDF</span>
            </a>
            <a
              href={OFFICIAL_RESOURCES.oldQuestionsPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-3.5 w-3.5 text-secondary" />
              <span>Past Questions PDF</span>
            </a>
            <a
              href={OFFICIAL_RESOURCES.bookListPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Reading List PDF</span>
            </a>
          </div>
        </div>

        {/* Bilingual Roadmap Toggle + Pro Tip Quote */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-4 sm:mt-10 sm:flex-row sm:items-center sm:p-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              <Lightbulb className="h-4 w-4 shrink-0 text-secondary" />
              <span>{BANGLA_PREP_GUIDE.proTipTitle}</span>
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-foreground">
              {BANGLA_PREP_GUIDE.proTipQuote}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Preparation Guide Language"
            className="flex w-full shrink-0 rounded-full border border-border bg-muted/50 p-1 sm:inline-flex sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={prepLang === 'en'}
              onClick={() => setPrepLang('en')}
              className={`min-h-[40px] flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors sm:flex-none sm:px-4 ${
                prepLang === 'en'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              English Guide
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={prepLang === 'bn'}
              onClick={() => setPrepLang('bn')}
              className={`min-h-[40px] flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors sm:flex-none sm:px-4 ${
                prepLang === 'bn'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              বাংলা গাইড (কী পড়বে)
            </button>
          </div>
        </div>

        {/* 4-Stage BdJSO Preparation Strategy (EN or BN) */}
        {prepLang === 'en' ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PREP_JOURNEY_STEPS.map((stage, idx) => (
              <SelectItem key={stage.step} immediate={idx < 4}>
                <div className="lift h-full rounded-3xl border border-border bg-card p-6">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-bold text-primary">
                    STAGE {stage.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {stage.description}
                  </p>
                </div>
              </SelectItem>
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="glass rounded-2xl border border-primary/25 p-5 text-sm leading-relaxed text-foreground">
              {BANGLA_PREP_GUIDE.intro}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BANGLA_PREP_GUIDE.stages.map((st, idx) => (
                <div
                  key={st.step}
                  className="lift h-full rounded-3xl border border-border bg-card p-6"
                >
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-bold text-primary">
                    ধাপ ০{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-foreground">
                    {st.step}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {st.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive IJSO × BdJSO Official Syllabus Explorer + Exam Protocol (from bdjso.org) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-border bg-card p-5 sm:p-8 lg:col-span-7">
            <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  <Microscope className="h-4 w-4" />
                  <span>Official IJSO &amp; BdJSO Syllabus</span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                  Interactive Subject Topic Explorer
                </h3>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                Baku Framework · Updated 2026
              </span>
            </div>

            {/* Subject Switcher Tabs */}
            <div
              role="tablist"
              aria-label="IJSO Syllabus Subjects"
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {IJSO_SYLLABUS_MODULES.map((mod) => {
                const active = mod.id === syllabusTab;
                const Icon =
                  mod.id === 'physics'
                    ? Atom
                    : mod.id === 'chemistry'
                      ? FlaskConical
                      : mod.id === 'biology'
                        ? Microscope
                        : mod.id === 'experimental'
                          ? GraduationCap
                          : Calculator;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSyllabusTab(mod.id)}
                    className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{mod.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Module Detail */}
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-display text-base font-bold text-foreground">
                  {activeSyllabusModule.label} ({activeSyllabusModule.labelBn})
                </span>
                <span className="font-mono text-[11px] font-semibold text-primary">
                  {activeSyllabusModule.weightLabel}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {activeSyllabusModule.summary}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {activeSyllabusModule.units.map((unit) => (
                  <div
                    key={unit.title}
                    className="rounded-2xl border border-border bg-muted/30 p-4"
                  >
                    <div className="font-display text-xs font-bold text-foreground">
                      {unit.title}
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-muted-foreground">
                      {unit.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/70 pt-3 text-xs">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-secondary">
                  Mapped Texts:
                </span>
                <span className="text-muted-foreground">
                  {activeSyllabusModule.keyTextbooks}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-5 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                <ShieldCheck className="h-4 w-4" />
                <span>Official Exam Rules &amp; Protocol</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                Format, Marking &amp; Jury Policy
              </h3>

              {/* Visual IJSO Marks Weightage Split Bar */}
              <div className="mt-5 rounded-2xl border border-border bg-muted/30 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">
                    IJSO International Scoring Split
                  </span>
                  <span className="font-mono text-[11px] text-primary tabular-nums">
                    100% Total
                  </span>
                </div>
                <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    style={{ width: '30%' }}
                    className="bg-primary"
                    title="MCQ Round: 30%"
                  />
                  <div
                    style={{ width: '30%' }}
                    className="bg-secondary"
                    title="Theoretical Round: 30%"
                  />
                  <div
                    style={{ width: '40%' }}
                    className="bg-emerald-400 dark:bg-emerald-500"
                    title="Team Experimental Lab: 40%"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground tabular-nums">
                  <span>MCQ: 30%</span>
                  <span aria-hidden="true">·</span>
                  <span>Theory: 30%</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-primary">
                    Team Lab (MassLab): 40%
                  </span>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {EXAM_PROTOCOL_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-border bg-muted/30 p-3.5"
                  >
                    <div className="font-display text-sm font-bold text-foreground">
                      {card.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {card.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Category Guide + Complete Official Booklist Split */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Category Eligibility & Syllabus */}
          <div className="glass glow-border rounded-3xl p-6 sm:p-8 lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              <GraduationCap className="h-4 w-4" />
              <span>Category Guides</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(['Primary', 'Junior', 'Secondary'] as OlympiadCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      activeCategory === cat
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                ),
              )}
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {guide.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-primary">
                  {guide.grades}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Eligibility:</strong>{' '}
                {guide.ageRule}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {guide.syllabusFocus}
              </p>
              <div className="rounded-2xl border border-border bg-card/80 p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                  Recommended Starting Path
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-foreground">
                  {guide.recommendedPrep.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Complete Official BdJSO Booklist (Primary, Junior, Secondary, Solutions) */}
          <div className="rounded-3xl border border-border bg-card p-4 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Complete Official BdJSO Booklist
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">
                  NCTB, Bangla Science &amp; IJSO Reference Texts
                </h3>
              </div>
              {onOpenPayment && (
                <button
                  type="button"
                  onClick={onOpenPayment}
                  className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2 text-xs font-bold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:w-auto sm:whitespace-nowrap"
                >
                  <Wallet className="h-3.5 w-3.5 shrink-0" />
                  <span>Order Solution Books (৳650)</span>
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {COMPLETE_BOOKLIST_DATA.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBookTabId(tab.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    bookTabId === tab.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-muted/50 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              <strong className="text-foreground">
                {activeBookTab.labelBn}:
              </strong>{' '}
              {activeBookTab.subtitle}
            </p>

            <div className="mt-5 space-y-5">
              {activeBookTab.groups.map((grp) => (
                <div key={grp.groupTitle}>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-secondary">
                    {grp.groupTitle}
                  </h4>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    {grp.books.map((book) => (
                      <div
                        key={book.title}
                        className="flex flex-col justify-between rounded-2xl border border-border bg-muted/30 p-4"
                      >
                        <div>
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h5 className="font-display text-sm font-bold text-foreground">
                              {book.title}
                            </h5>
                            {book.publisher && (
                              <span className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                                {book.publisher}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs font-semibold text-primary">
                            {book.author}
                          </p>
                          {book.chapters && (
                            <p className="mt-2 rounded-lg bg-primary/10 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-primary">
                              {book.chapters}
                            </p>
                          )}
                          {book.notes && (
                            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                              {book.notes}
                            </p>
                          )}
                        </div>
                        {book.url && (
                          <a
                            href={book.url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                          >
                            <span>View Book Edition</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Past Question Archive */}
        <div className="mt-10 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <GuccImage
                src={BDJSO_MEDIA.prepHallPhoto}
                fallbackSrc={BDJSO_MEDIA.fallbackLab}
                alt="BdJSO Preparation Archive"
                wrapperClassName="h-12 w-16 rounded-xl ring-1 ring-border"
                className="h-full w-full object-cover"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  Interactive Sample Papers &amp; Worked Solutions
                </h3>
                <p className="text-xs text-muted-foreground">
                  Practice Regional, National (IUBAT), and Camp Selection
                  problems offline with step-by-step explanations
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PAST_PAPERS.map((paper) => (
              <SelectItem key={paper.id}>
                <div className="lift flex h-full flex-col justify-between rounded-2xl border border-border bg-muted/30 p-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-primary">
                      <span>
                        {paper.year} · {paper.round}
                      </span>
                      <span className="text-muted-foreground">
                        {paper.language}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-foreground">
                      {paper.title}
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {paper.category} · {paper.questionCount} questions ·{' '}
                      {paper.durationMinutes} min
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {paper.topics.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-border bg-card px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPaper(paper)}
                    className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-primary/12 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Open Sample Problems</span>
                  </button>
                </div>
              </SelectItem>
            ))}
          </div>

          {/* 2017–2023 Categorized Past Questions Index */}
          <div className="mt-8 border-t border-border pt-7">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Official Question Bank ({OLD_QUESTION_LINKS.length} Papers)
                </div>
                <h4 className="mt-1 font-display text-lg font-bold text-foreground">
                  Categorized Past Questions Archive (2017–2023)
                </h4>
                <p className="text-xs text-muted-foreground">
                  Filter by year, round (Regional &amp; Online, National, School
                  Olympiad), region, or language across all {OLD_QUESTION_LINKS.length} official papers.
                </p>
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={archiveSearch}
                  onChange={(e) => setArchiveSearch(e.target.value)}
                  placeholder="Filter Dhaka, Junior, 2023, Bangla..."
                  className="h-9 w-full rounded-full border border-input bg-background pl-8 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Year & Round selectors */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {availableYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => {
                    setArchiveYearFilter(yr);
                    setShowAllLinks(false);
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    archiveYearFilter === yr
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
                  'Regional & Online',
                  'National',
                  'School Olympiad',
                ] as const
              ).map((rnd) => (
                <button
                  key={rnd}
                  type="button"
                  onClick={() => {
                    setArchiveRoundFilter(rnd);
                    setShowAllLinks(false);
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                    archiveRoundFilter === rnd
                      ? 'border-secondary bg-secondary/15 text-secondary'
                      : 'border-border bg-background text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {rnd === 'All' ? 'All Rounds' : rnd}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {(
                [
                  'All',
                  'English',
                  'Bangla',
                  'Dhaka',
                  'Chittagong',
                  'Khulna',
                  'Online',
                ] as const
              ).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setArchiveFilter(tag);
                    setShowAllLinks(false);
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    archiveFilter === tag
                      ? 'border-primary bg-primary/15 text-primary'
                      : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tag === 'Bangla' ? 'Bangla / বাংলা' : tag}
                </button>
              ))}
              <span className="ml-auto self-center font-mono text-[11px] text-muted-foreground">
                {filteredLinks.length} matching papers
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {displayedLinks.map((item, idx) => (
                <a
                  key={`${item.url}-${idx}`}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl border border-border bg-muted/25 px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] font-semibold text-primary">
                      {item.year} · {item.round}
                    </span>
                    <span className="block truncate">{item.label}</span>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                </a>
              ))}
            </div>

            {filteredLinks.length > 18 && (
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllLinks((v) => !v)}
                  className="cursor-pointer rounded-full border border-border bg-muted/40 px-5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {showAllLinks
                    ? 'Show Compact Preview'
                    : `Show All ${filteredLinks.length} Question Papers`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Official Rules & Statutes Modal */}
      {rulesModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setRulesModalOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  BdJSO Official Statutes &amp; Regulations
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                  Rules, Eligibility &amp; Exam Format (নিয়মাবলি)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRulesModalOpen(false)}
                aria-label="Close statutes modal"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {OFFICIAL_STATUTES_SECTIONS.map((sec) => (
                <div
                  key={sec.title}
                  className="rounded-2xl border border-border bg-muted/30 p-5"
                >
                  <h4 className="font-display text-base font-bold text-primary">
                    {sec.title}
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-foreground">
                    {sec.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <a
                href={OFFICIAL_RESOURCES.rulesPdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Full Statutes PDF</span>
              </a>
              <button
                type="button"
                onClick={() => setRulesModalOpen(false)}
                className="cursor-pointer rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedPaper && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPaper(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs text-primary">
                  {selectedPaper.year} · {selectedPaper.round} ·{' '}
                  {selectedPaper.language}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                  {selectedPaper.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPaper(null)}
                aria-label="Close past paper modal"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {selectedPaper.sampleProblems.map((prob, idx) => {
                const key = `${selectedPaper.id}-${idx}`;
                const shown = Boolean(revealedSolutions[key]);
                return (
                  <div
                    key={key}
                    className="rounded-2xl border border-border bg-muted/35 p-5"
                  >
                    <span className="font-mono text-xs font-semibold text-primary">
                      Problem {idx + 1} · {prob.discipline}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">
                      {prob.question}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSolutions((prev) => ({
                          ...prev,
                          [key]: !prev[key],
                        }))
                      }
                      className="mt-3 cursor-pointer text-xs font-semibold text-secondary hover:underline"
                    >
                      {shown ? 'Hide Solution' : 'Reveal Worked Solution'}
                    </button>
                    {shown && (
                      <div className="mt-3 rounded-xl border border-primary/30 bg-primary/10 p-3.5 text-xs leading-relaxed text-foreground">
                        {prob.solution}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
