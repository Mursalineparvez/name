import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  type Discipline,
  type OlympiadCategory,
} from '../data/bdjsoData';
import { SectionEyebrow } from './MotionPrimitives';

type SubjectFilter = 'All' | Discipline;
type LevelFilter = 'All' | OlympiadCategory;
type ArenaMode = 'practice' | 'timed';

interface SavedQuizStats {
  answeredIds: Record<string, number>;
}

const STORAGE_KEY = 'bdjso_quiz_progress_v1';
const TIMED_SECONDS = 300;

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuizArena() {
  const [subject, setSubject] = useState<SubjectFilter>('All');
  const [level, setLevel] = useState<LevelFilter>('All');
  const [mode, setMode] = useState<ArenaMode>('practice');
  const [secondsLeft, setSecondsLeft] = useState(TIMED_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stats, setStats] = useState<SavedQuizStats>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as SavedQuizStats;
      }
    } catch {
      // Ignore storage errors
    }
    return { answeredIds: {} };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage errors
    }
  }, [stats]);

  useEffect(() => {
    if (mode !== 'timed' || !timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, timerRunning, secondsLeft]);

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const matchSubject = subject === 'All' || q.discipline === subject;
      const matchLevel = level === 'All' || q.category === level;
      return matchSubject && matchLevel;
    });
  }, [subject, level]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [subject, level]);

  const activeQuestion = filteredQuestions[currentIndex] ?? null;
  const totalAttempted = Object.keys(stats.answeredIds).length;
  const totalCorrect = useMemo(() => {
    return Object.entries(stats.answeredIds).reduce((acc, [qId, choice]) => {
      const found = QUIZ_QUESTIONS.find((item) => item.id === qId);
      return found && found.correctIndex === choice ? acc + 1 : acc;
    }, 0);
  }, [stats.answeredIds]);

  const selectedOption = activeQuestion
    ? stats.answeredIds[activeQuestion.id]
    : undefined;
  const isAnswered = selectedOption !== undefined;
  const isCorrect =
    isAnswered &&
    activeQuestion !== null &&
    selectedOption === activeQuestion.correctIndex;
  const isTimeExpired = mode === 'timed' && secondsLeft === 0;

  function handleSelectOption(optionIdx: number) {
    if (!activeQuestion || isAnswered || isTimeExpired) return;
    if (mode === 'timed' && !timerRunning) {
      setTimerRunning(true);
    }
    setStats((prev) => ({
      answeredIds: {
        ...prev.answeredIds,
        [activeQuestion.id]: optionIdx,
      },
    }));
  }

  function handleResetProgress() {
    setStats({ answeredIds: {} });
    setCurrentIndex(0);
    setSecondsLeft(TIMED_SECONDS);
    setTimerRunning(false);
  }

  function handleSwitchMode(nextMode: ArenaMode) {
    setMode(nextMode);
    setSecondsLeft(TIMED_SECONDS);
    setTimerRunning(nextMode === 'timed');
  }

  const subjects: SubjectFilter[] = ['All', 'Physics', 'Chemistry', 'Biology'];
  const levels: LevelFilter[] = ['All', 'Primary', 'Junior', 'Secondary'];

  return (
    <section
      id="quiz-arena"
      className="relative border-b border-border bg-background py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="ARENA" label="Interactive Practice" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              BdJSO Science{' '}
              <span className="text-gradient">Quiz Arena</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Test conceptual reasoning across Physics, Chemistry, and Biology
              with instant verification and olympiad explanations.
            </p>
          </div>

          <div className="glass flex flex-wrap items-center gap-4 rounded-2xl px-5 py-3">
            {mode === 'timed' && (
              <>
                <div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 text-primary" />
                    <span>Sprint Clock</span>
                  </div>
                  <div
                    className={`font-mono text-lg font-semibold tabular-nums ${
                      secondsLeft <= 30 ? 'text-rose-500' : 'text-foreground'
                    }`}
                  >
                    {formatCountdown(secondsLeft)}
                  </div>
                </div>
                <div className="h-8 w-px bg-border" aria-hidden="true" />
              </>
            )}

            <div>
              <div className="text-xs text-muted-foreground">Solved</div>
              <div className="font-mono text-lg font-semibold text-foreground tabular-nums">
                {totalAttempted}/{QUIZ_QUESTIONS.length}
              </div>
            </div>
            <div className="h-8 w-px bg-border" aria-hidden="true" />
            <div>
              <div className="text-xs text-muted-foreground">Score</div>
              <div className="font-mono text-lg font-semibold text-primary tabular-nums">
                {totalCorrect} Correct
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetProgress}
              title="Reset quiz progress"
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Filter & Mode Toolbar */}
        <div className="mt-8 flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-full bg-muted p-1">
              {subjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubject(sub)}
                  className={`min-h-[34px] cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    subject === sub
                      ? 'bg-primary font-semibold text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-full bg-muted p-1">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`min-h-[34px] cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    level === lvl
                      ? 'bg-card font-semibold text-primary shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lvl === 'All' ? 'All Categories' : lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 self-start rounded-full bg-muted p-1 lg:self-auto">
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              className={`min-h-[34px] cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'practice'
                  ? 'bg-card font-semibold text-primary shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Study Mode
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('timed')}
              className={`min-h-[34px] cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'timed'
                  ? 'bg-primary font-semibold text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              5-Min Sprint
            </button>
          </div>
        </div>

        {/* Active Quiz Card */}
        {activeQuestion ? (
          <div className="glass glow-border mt-6 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="font-semibold text-primary">
                  {activeQuestion.discipline}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeQuestion.category} Category</span>
                <span aria-hidden="true">·</span>
                <span>{activeQuestion.yearTag}</span>
              </div>
              <div className="font-mono text-xs text-muted-foreground tabular-nums">
                Question {currentIndex + 1} of {filteredQuestions.length}
              </div>
            </div>

            {/* Quick-Jump Question Map & Progress Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {filteredQuestions.map((item, idx) => {
                  const ans = stats.answeredIds[item.id];
                  const isCur = idx === currentIndex;
                  const right = ans !== undefined && ans === item.correctIndex;
                  const wrong = ans !== undefined && ans !== item.correctIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Jump to question ${idx + 1}`}
                      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors ${
                        isCur
                          ? 'border-primary bg-primary text-primary-foreground'
                          : right
                            ? 'border-primary/40 bg-primary/15 text-primary'
                            : wrong
                              ? 'border-rose-500/40 bg-rose-500/15 text-rose-500'
                              : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground tabular-nums">
                <span>Mastery</span>
                <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{
                      width: `${Math.round((totalCorrect / Math.max(1, QUIZ_QUESTIONS.length)) * 100)}%`,
                    }}
                  />
                </div>
                <span className="font-semibold text-primary">
                  {Math.round((totalCorrect / Math.max(1, QUIZ_QUESTIONS.length)) * 100)}%
                </span>
              </div>
            </div>

            {isTimeExpired && (
              <div className="mt-5 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-foreground">
                5-minute sprint completed — you solved {totalCorrect} out of{' '}
                {totalAttempted} attempted questions correctly. Click Reset to
                start another timed sprint.
              </div>
            )}

            <h3 className="mt-6 max-w-3xl font-display text-lg font-bold leading-relaxed text-foreground sm:text-xl">
              {activeQuestion.prompt}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
              {activeQuestion.options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isSelected = selectedOption === idx;
                const isRightOption = activeQuestion.correctIndex === idx;

                let stateClasses =
                  'border-border bg-card text-foreground hover:border-primary/50 hover:bg-accent/50';
                if (isAnswered) {
                  if (isRightOption) {
                    stateClasses =
                      'border-primary bg-primary/12 text-foreground font-semibold';
                  } else if (isSelected && !isRightOption) {
                    stateClasses =
                      'border-rose-500/70 bg-rose-500/12 text-foreground';
                  } else {
                    stateClasses =
                      'border-border/50 bg-muted/40 text-muted-foreground';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isAnswered || isTimeExpired}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-colors duration-150 ${
                      isAnswered || isTimeExpired
                        ? 'cursor-default'
                        : 'cursor-pointer'
                    } ${stateClasses}`}
                  >
                    <span className="flex items-start gap-3">
                      <span className="shrink-0 pt-0.5 font-mono text-xs font-bold text-primary">
                        {letter}.
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </span>
                    {isAnswered && isRightOption && (
                      <Check
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-label="Correct option"
                      />
                    )}
                    {isAnswered && isSelected && !isRightOption && (
                      <X
                        className="h-4 w-4 shrink-0 text-rose-500"
                        aria-label="Incorrect option"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="mt-6 rounded-2xl border border-border bg-muted/45 p-5">
                <div className="flex items-center gap-2 text-sm font-bold">
                  {isCorrect ? (
                    <span className="text-primary">
                      Correct Answer — Scientific Explanation
                    </span>
                  ) : (
                    <span className="text-rose-500">
                      Incorrect — Correct Option:{' '}
                      {String.fromCharCode(65 + activeQuestion.correctIndex)}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {activeQuestion.explanation}
                </p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                disabled={currentIndex >= filteredQuestions.length - 1}
                onClick={() =>
                  setCurrentIndex((i) =>
                    Math.min(filteredQuestions.length - 1, i + 1),
                  )
                }
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Next Question</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-border bg-card p-10 text-center">
            <p className="text-sm text-muted-foreground">
              No practice questions match this filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubject('All');
                setLevel('All');
              }}
              className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground"
            >
              Show All Questions
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
