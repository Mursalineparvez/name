import { useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Calendar,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  RotateCcw,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  type Discipline,
  type OlympiadCategory,
  type QuizTrack,
} from '../data/bdjsoData';
import {
  checkIsAdminUser,
  fetchMyQuizAttempts,
  fetchMyQuizParticipant,
  hasCompleteQuizParticipantProfile,
  recordMyQuizAttempt,
  recordQuizLoginBump,
  resetMyQuizAttempts,
  subscribeAuthState,
  type QuizParticipantRecord,
} from '../lib/firebase';
import { SectionEyebrow } from './MotionPrimitives';
import {
  ParticipantAvatarBox,
  QuizAccountModal,
  QuizAccountSetupCard,
  type AccountModalTab,
} from './QuizAccountPanel';

type SubjectFilter = 'All' | Discipline;
type LevelFilter = 'All' | OlympiadCategory;
type ArenaMode = 'practice' | 'timed';

const TIMED_SECONDS = 300;

const TRACK_META: Record<
  QuizTrack,
  { title: string; subtitle: string; badge: string }
> = {
  weekly: {
    title: 'Weekly Quiz',
    subtitle: 'Friday Science Challenge · Concept Drills Across All 3 Categories',
    badge: 'Weekly Track',
  },
  monthly: {
    title: 'Monthly Quiz',
    subtitle: 'Monthly Olympiad Grand Mock · Deeper Multi-Concept Problems',
    badge: 'Monthly Track',
  },
};

const CATEGORY_SUBTITLE: Record<OlympiadCategory, string> = {
  Primary: 'Class 3–5',
  Junior: 'Class 6–8',
  Secondary: 'Class 9–11 & SSC',
};

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuizArena({
  presetTrack = 'weekly',
  presetCategory = 'All',
  presetNonce = 0,
}: {
  presetTrack?: QuizTrack;
  presetCategory?: LevelFilter;
  presetNonce?: number;
}) {
  const [track, setTrack] = useState<QuizTrack>(presetTrack);
  const [subject, setSubject] = useState<SubjectFilter>('All');
  const [level, setLevel] = useState<LevelFilter>(presetCategory);
  const [mode, setMode] = useState<ArenaMode>('practice');
  const [secondsLeft, setSecondsLeft] = useState(TIMED_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [participant, setParticipant] = useState<QuizParticipantRecord | null>(
    null,
  );
  const [isAdmin, setIsAdmin] = useState(false);
  const [accountLoading, setAccountLoading] = useState(true);
  const [syncError, setSyncError] = useState('');
  const [savingAnswer, setSavingAnswer] = useState(false);
  const [answeredIds, setAnsweredIds] = useState<Record<string, number>>({});

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<AccountModalTab>('profile');

  const sessionBumpedUids = useRef<Set<string>>(new Set());
  const appliedInitialCategoryRef = useRef(false);

  useEffect(() => {
    const unsub = subscribeAuthState((user) => {
      setAuthUser(user);
      if (!user) {
        setParticipant(null);
        setIsAdmin(false);
        setAnsweredIds({});
        setAccountLoading(false);
        setSyncError('');
        appliedInitialCategoryRef.current = false;
        return;
      }

      let active = true;
      setAccountLoading(true);
      setSyncError('');

      Promise.all([
        fetchMyQuizParticipant(user),
        checkIsAdminUser(user),
      ])
        .then(async ([profile, adminFlag]) => {
          if (!active) return;
          setIsAdmin(adminFlag);

          if (!profile) {
            setParticipant(null);
            setAnsweredIds({});
            return;
          }

          let currentProfile = profile;
          if (
            profile.status === 'active' &&
            hasCompleteQuizParticipantProfile(profile) &&
            !sessionBumpedUids.current.has(user.uid)
          ) {
            sessionBumpedUids.current.add(user.uid);
            const bumped = await recordQuizLoginBump(
              user.uid,
              profile.loginCount,
            );
            if (active && bumped) {
              currentProfile = bumped;
            }
          }

          if (!active) return;
          setParticipant(currentProfile);

          if (presetNonce === 0 && !appliedInitialCategoryRef.current) {
            setLevel(currentProfile.category);
            appliedInitialCategoryRef.current = true;
          }

          const attempts = await fetchMyQuizAttempts(user.uid);
          if (!active) return;
          const map: Record<string, number> = {};
          for (const att of attempts) {
            map[att.questionId] = att.selectedIndex;
          }
          setAnsweredIds(map);
        })
        .catch(() => {
          if (!active) return;
          setSyncError(
            'Unable to verify your quiz account right now. Please refresh or try again.',
          );
        })
        .finally(() => {
          if (active) setAccountLoading(false);
        });

      return () => {
        active = false;
      };
    });

    return () => unsub();
  }, [presetNonce]);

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

  useEffect(() => {
    if (presetNonce > 0) {
      setTrack(presetTrack);
      setLevel(presetCategory);
      setSubject('All');
      setCurrentIndex(0);
    }
  }, [presetNonce, presetTrack, presetCategory]);

  const trackQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.track === track),
    [track],
  );

  const filteredQuestions = useMemo(() => {
    return trackQuestions.filter((q) => {
      const matchSubject = subject === 'All' || q.discipline === subject;
      const matchLevel = level === 'All' || q.category === level;
      return matchSubject && matchLevel;
    });
  }, [trackQuestions, subject, level]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [track, subject, level]);

  const activeQuestion = filteredQuestions[currentIndex] ?? null;
  const totalAttempted = Object.keys(answeredIds).length;
  const totalCorrect = useMemo(() => {
    return Object.entries(answeredIds).reduce((acc, [qId, choice]) => {
      const found = QUIZ_QUESTIONS.find((item) => item.id === qId);
      return found && found.correctIndex === choice ? acc + 1 : acc;
    }, 0);
  }, [answeredIds]);

  const selectedOption = activeQuestion
    ? answeredIds[activeQuestion.id]
    : undefined;
  const isAnswered = selectedOption !== undefined;
  const isCorrect =
    isAnswered &&
    activeQuestion !== null &&
    selectedOption === activeQuestion.correctIndex;
  const isTimeExpired = mode === 'timed' && secondsLeft === 0;
  const isBlocked = participant?.status === 'blocked';
  const hasCompleteProfile = hasCompleteQuizParticipantProfile(participant);
  const isUnlocked = Boolean(
    authUser && participant && hasCompleteProfile && !isBlocked,
  );

  async function handleSelectOption(optionIdx: number) {
    if (
      !activeQuestion ||
      isAnswered ||
      isTimeExpired ||
      !isUnlocked ||
      !authUser ||
      !participant ||
      savingAnswer
    ) {
      return;
    }

    if (mode === 'timed' && !timerRunning) {
      setTimerRunning(true);
    }

    const questionCorrect = optionIdx === activeQuestion.correctIndex;
    const prevAnswered = answeredIds;
    const nextAnswered = {
      ...prevAnswered,
      [activeQuestion.id]: optionIdx,
    };
    const nextAttemptedCount = Object.keys(nextAnswered).length;
    const nextCorrectCount = Object.entries(nextAnswered).reduce(
      (acc, [qId, choice]) => {
        const found = QUIZ_QUESTIONS.find((item) => item.id === qId);
        return found && found.correctIndex === choice ? acc + 1 : acc;
      },
      0,
    );

    setSyncError('');
    setSavingAnswer(true);
    setAnsweredIds(nextAnswered);

    try {
      await recordMyQuizAttempt({
        uid: authUser.uid,
        questionId: activeQuestion.id,
        track: activeQuestion.track,
        category: activeQuestion.category,
        selectedIndex: optionIdx,
        isCorrect: questionCorrect,
        nextTotalAttempted: nextAttemptedCount,
        nextTotalCorrect: nextCorrectCount,
      });
      setParticipant((prev) =>
        prev
          ? {
              ...prev,
              totalAttempted: nextAttemptedCount,
              totalCorrect: nextCorrectCount,
              updatedAtMs: Date.now(),
            }
          : prev,
      );
    } catch {
      setAnsweredIds(prevAnswered);
      setSyncError('Could not save your answer. Please try again.');
    } finally {
      setSavingAnswer(false);
    }
  }

  async function handleResetProgress() {
    if (!authUser || !participant || isBlocked || savingAnswer) return;
    const prevIds = Object.keys(answeredIds);
    setSyncError('');
    setSavingAnswer(true);
    try {
      await resetMyQuizAttempts(authUser.uid, prevIds);
      setAnsweredIds({});
      setParticipant((prev) =>
        prev
          ? {
              ...prev,
              totalAttempted: 0,
              totalCorrect: 0,
              updatedAtMs: Date.now(),
            }
          : prev,
      );
      setCurrentIndex(0);
      setSecondsLeft(TIMED_SECONDS);
      setTimerRunning(false);
    } catch {
      setSyncError('Could not reset quiz progress. Please try again.');
    } finally {
      setSavingAnswer(false);
    }
  }

  function handleSwitchMode(nextMode: ArenaMode) {
    setMode(nextMode);
    setSecondsLeft(TIMED_SECONDS);
    setTimerRunning(nextMode === 'timed');
  }

  const subjects: SubjectFilter[] = ['All', 'Physics', 'Chemistry', 'Biology'];
  const levels: LevelFilter[] = ['All', 'Primary', 'Junior', 'Secondary'];

  const fallbackDefaultCategory: OlympiadCategory =
    presetCategory === 'All' ? 'Junior' : presetCategory;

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
            {isUnlocked && (
              <button
                type="button"
                disabled={savingAnswer || totalAttempted === 0}
                onClick={() => void handleResetProgress()}
                title="Reset quiz progress"
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Verified Participant Account Header Strip */}
        {authUser && participant && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-3.5">
              <ParticipantAvatarBox
                avatarUrl={participant.avatarUrl}
                name={participant.name}
                size="md"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate font-display text-sm font-bold text-foreground sm:text-base">
                    {participant.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-primary">
                    #{participant.username}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-bold text-white ${
                      participant.status === 'active'
                        ? 'bg-emerald-600'
                        : 'bg-rose-600'
                    }`}
                  >
                    {participant.status === 'active' ? 'Confirmed' : 'Blocked'}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {participant.studentClass
                    ? `${participant.studentClass} · ${participant.school}`
                    : `${participant.category} Category`}{' '}
                  ·{' '}
                  {participant.thana && participant.district
                    ? `${participant.thana}, ${participant.district}`
                    : participant.mobile}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setModalTab('profile');
                  setModalOpen(true);
                }}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50"
              >
                <span>My Quiz Account</span>
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setModalTab('admin');
                    setModalOpen(true);
                  }}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>Admin: Quiz Users</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Quiz Track Selector: Weekly Quiz & Monthly Quiz (Each with 3 Categories) */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(['weekly', 'monthly'] as QuizTrack[]).map((trk) => {
            const active = track === trk;
            const meta = TRACK_META[trk];
            const count = QUIZ_QUESTIONS.filter((q) => q.track === trk).length;
            const TrackIcon = trk === 'weekly' ? Calendar : CalendarDays;
            return (
              <button
                key={trk}
                type="button"
                onClick={() => setTrack(trk)}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all sm:p-5 ${
                  active
                    ? 'border-primary/60 bg-primary/10 shadow-sm ring-1 ring-primary/25'
                    : 'border-border bg-card hover:border-primary/35 hover:bg-muted/40'
                }`}
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      active
                        ? 'border-primary/40 bg-primary text-primary-foreground'
                        : 'border-border bg-muted text-muted-foreground'
                    }`}
                  >
                    <TrackIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-base font-bold text-foreground sm:text-lg">
                        {meta.title}
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                        3 Categories
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {meta.subtitle}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right font-mono text-xs font-bold tabular-nums text-foreground">
                  {count} Qs
                </div>
              </button>
            );
          })}
        </div>

        {/* 3 Categories (Primary, Junior, Secondary) + Subject & Mode Toolbar */}
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-muted p-1">
              {levels.map((lvl) => {
                const count =
                  lvl === 'All'
                    ? trackQuestions.length
                    : trackQuestions.filter((q) => q.category === lvl).length;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevel(lvl)}
                    className={`min-h-[34px] cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      level === lvl
                        ? 'bg-primary font-semibold text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {lvl === 'All'
                      ? `All 3 Categories (${count})`
                      : `${lvl} · ${CATEGORY_SUBTITLE[lvl]} (${count})`}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-muted p-1">
              {subjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubject(sub)}
                  className={`min-h-[34px] cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    subject === sub
                      ? 'bg-card font-semibold text-primary shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 self-start rounded-xl bg-muted p-1 lg:self-auto">
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              className={`min-h-[34px] cursor-pointer rounded-lg px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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
              className={`min-h-[34px] cursor-pointer rounded-lg px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mode === 'timed'
                  ? 'bg-primary font-semibold text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              5-Min Sprint
            </button>
          </div>
        </div>

        {syncError && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
          >
            {syncError}
          </div>
        )}

        {/* Gate: Loading -> Account Setup / Complete Profile -> Blocked Notice -> Active Quiz Card */}
        {accountLoading ? (
          <div className="glass glow-border mt-6 flex items-center justify-center rounded-3xl p-14 text-sm text-muted-foreground">
            <Loader2 className="mr-2.5 h-5 w-5 animate-spin text-primary" />
            <span>Checking your BdJSO Quiz Participant account...</span>
          </div>
        ) : !authUser || !participant || !hasCompleteProfile ? (
          <QuizAccountSetupCard
            user={authUser}
            existingRecord={participant}
            defaultCategory={fallbackDefaultCategory}
            onSignedIn={(signedUser) => {
              setAuthUser(signedUser);
            }}
            onSaved={(savedProfile) => {
              sessionBumpedUids.current.add(savedProfile.uid);
              setParticipant(savedProfile);
              if (presetNonce === 0) {
                setLevel(savedProfile.category);
              }
            }}
          />
        ) : isBlocked ? (
          <div className="glass glow-border mt-6 rounded-3xl p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-foreground">
              Quiz Account Blocked
            </h3>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Your participant account (#{participant.username}) is currently
              blocked by an administrator. Contact the BdJSO coordination team or
              inspect your account status below.
            </p>
            <button
              type="button"
              onClick={() => {
                setModalTab('profile');
                setModalOpen(true);
              }}
              className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-border bg-card px-5 py-2 text-xs font-semibold text-foreground hover:border-primary/40"
            >
              View Account Details
            </button>
          </div>
        ) : activeQuestion ? (
          <div className="glass glow-border mt-6 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="font-bold uppercase text-primary">
                  {TRACK_META[track].title}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-foreground">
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
                  const ans = answeredIds[item.id];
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
                    disabled={isAnswered || isTimeExpired || savingAnswer}
                    onClick={() => void handleSelectOption(idx)}
                    className={`flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-colors duration-150 ${
                      isAnswered || isTimeExpired || savingAnswer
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

      {authUser && participant && (
        <QuizAccountModal
          open={modalOpen}
          initialTab={modalTab}
          user={authUser}
          participant={participant}
          isAdmin={isAdmin}
          onClose={() => setModalOpen(false)}
          onParticipantUpdated={(updated) => setParticipant(updated)}
        />
      )}
    </section>
  );
}
