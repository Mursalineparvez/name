import { useState } from 'react';
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  X,
} from 'lucide-react';
import {
  BDJSO_MEDIA,
  CATEGORY_GUIDES,
  OFFICIAL_RESOURCES,
  PAST_PAPERS,
  PREP_JOURNEY_STEPS,
  RECOMMENDED_BOOKS,
  type OlympiadCategory,
  type PastPaperItem,
} from '../data/bdjsoData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';

export function PastPapersSection() {
  const [activeCategory, setActiveCategory] =
    useState<OlympiadCategory>('Junior');
  const [activeSubject, setActiveSubject] = useState(
    RECOMMENDED_BOOKS[0].subject,
  );
  const [selectedPaper, setSelectedPaper] = useState<PastPaperItem | null>(
    null,
  );
  const [revealedSolutions, setRevealedSolutions] = useState<
    Record<string, boolean>
  >({});

  const guide = CATEGORY_GUIDES[activeCategory];
  const bookGroup =
    RECOMMENDED_BOOKS.find((b) => b.subject === activeSubject) ??
    RECOMMENDED_BOOKS[0];

  return (
    <section
      id="preparation"
      className="relative border-b border-border bg-muted/35 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionEyebrow number="PREP" label="Study & Archives" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Preparation Hub &amp;{' '}
              <span className="text-gradient">Question Banks</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              <WriteText
                text="Four-stage BdJSO preparation methodology, category syllabi, recommended reference textbooks, and official downloadable past question archives."
                immediate
                msPerChar={16}
              />
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={OFFICIAL_RESOURCES.rulesPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-3.5 w-3.5 text-primary" />
              <span>Statutes &amp; Rules PDF</span>
            </a>
            <a
              href={OFFICIAL_RESOURCES.oldQuestionsPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <ExternalLink className="h-3.5 w-3.5 text-secondary" />
              <span>Categorized Past Questions PDF</span>
            </a>
            <a
              href={OFFICIAL_RESOURCES.bookListPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Recommended Reading List PDF</span>
            </a>
          </div>
        </div>

        {/* 4-Stage BdJSO Preparation Strategy */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* Category Guide + Recommended Books Split */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Category Eligibility & Syllabus */}
          <div className="glass glow-border rounded-3xl p-6 sm:p-8 lg:col-span-5">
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

          {/* Official Recommended Books by Subject */}
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Official BdJSO Booklist
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                  Recommended Reference Texts
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {RECOMMENDED_BOOKS.map((grp) => (
                  <button
                    key={grp.subject}
                    type="button"
                    onClick={() => setActiveSubject(grp.subject)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      activeSubject === grp.subject
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-muted/50 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {grp.subject}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {bookGroup.books.map((book) => (
                <div
                  key={book.title}
                  className="rounded-2xl border border-border bg-muted/35 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-foreground">
                      {book.title}
                    </h4>
                    {book.publisher && (
                      <span className="rounded-full border border-border bg-card px-3 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {book.publisher}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-primary">
                    {book.author}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {book.notes}
                  </p>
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
                  Sample Past Papers &amp; Worked Solutions
                </h3>
                <p className="text-xs text-muted-foreground">
                  Inspect solved Regional, National (IUBAT), and Selection Camp
                  problems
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
        </div>
      </div>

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
