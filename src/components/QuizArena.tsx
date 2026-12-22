import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { AnimatePresence, motion } from 'motion/react';
import {
  Atom,
  Award,
  BookOpen,
  Calendar,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Dna,
  Eye,
  EyeOff,
  FlaskConical,
  Loader2,
  Lock,
  MessageSquareText,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Timer,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import quizHeroImg from '../assets/images/quiz_arena_hero_1797846551221.jpg';
import {
  QUIZ_QUESTIONS,
  type Discipline,
  type OlympiadCategory,
  type QuizQuestion,
  type QuizTrack,
} from '../data/bdjsoData';
import {
  DEFAULT_QUIZ_SETTINGS,
  fetchMyQuizAttempts,
  fetchMyQuizParticipant,
  getPermissionsForRole,
  getQuizWindowState,
  getUserPermissions,
  hasCompleteQuizParticipantProfile,
  recordMyQuizAttempt,
  recordQuizLoginBump,
  resetMyQuizAttempts,
  subscribeAuthState,
  subscribeCustomQuizQuestions,
  subscribeQuizSettings,
  type CustomQuizQuestionRecord,
  type QuizAttemptRecord,
  type QuizParticipantRecord,
  type QuizSettingsRecord,
  type StaffPermissions,
} from '../lib/firebase';
import { SectionEyebrow } from './MotionPrimitives';
import {
  ParticipantAvatarBox,
  QuizAccountModal,
  QuizAccountSetupCard,
  type AccountModalTab,
} from './QuizAccountPanel';
import { QuizAdminModal, type QuizAdminTab } from './QuizAdminModal';

type SubjectFilter = 'All' | Discipline;
type LevelFilter = 'All' | OlympiadCategory;
type ArenaMode = 'practice' | 'timed';

const DISCIPLINES: Discipline[] = ['Physics', 'Chemistry', 'Biology'];
const QUIZ_TRACKS: QuizTrack[] = ['weekly', 'monthly'];
const QUIZ_CATEGORIES: OlympiadCategory[] = ['Primary', 'Junior', 'Secondary'];

const TRACK_META: Record<
  QuizTrack,
  { title: string; subtitle: string; schedule: string }
> = {
  weekly: {
    title: 'Weekly Quiz',
    subtitle: 'Friday concept drills across Primary, Junior & Secondary levels.',
    schedule: 'Weekly Track',
  },
  monthly: {
    title: 'Monthly Quiz',
    subtitle: 'Deeper multi-concept Olympiad mocks mirroring national rounds.',
    schedule: 'Monthly Track',
  },
};

const CATEGORY_SUBTITLE: Record<OlympiadCategory, string> = {
  Primary: 'Class 3–5',
  Junior: 'Class 6–8',
  Secondary: 'Class 9–11 & SSC',
};

const DISCIPLINE_META: Record<
  Discipline,
  { icon: typeof Atom; color: string; bar: string; softBg: string }
> = {
  Physics: {
    icon: Atom,
    color: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500',
    softBg: 'bg-sky-500/10 border-sky-500/25',
  },
  Chemistry: {
    icon: FlaskConical,
    color: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
    softBg: 'bg-amber-500/10 border-amber-500/25',
  },
  Biology: {
    icon: Dna,
    color: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
    softBg: 'bg-emerald-500/10 border-emerald-500/25',
  },
};

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function CircularProgressRing({
  percent,
  size = 84,
  stroke = 7,
  label,
  sublabel,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  label: string;
  sublabel: string;
}) {
  const safe = Math.max(0, Math.min(100, percent));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-primary transition-all duration-300"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-base font-bold leading-none text-foreground tabular-nums">
          {label}
        </span>
        <span className="mt-1 text-[10px] font-medium text-muted-foreground">
          {sublabel}
        </span>
      </div>
    </div>
  );
}

function SampleQuestionPreview({
  question,
  trackTitle,
}: {
  question: QuizQuestion;
  trackTitle: string;
}) {
  const meta = DISCIPLINE_META[question.discipline];
  const DisciplineIcon = meta.icon;

  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-5 py-3.5 sm:px-7">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Sample Preview</span>
          <span aria-hidden="true">·</span>
          <span>{trackTitle}</span>
          <span aria-hidden="true">·</span>
          <span className={`inline-flex items-center gap-1 font-semibold ${meta.color}`}>
            <DisciplineIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{question.discipline}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.category}</span>
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-foreground">
          <Lock className="h-3 w-3 text-primary" aria-hidden="true" />
          <span>Sign in above to answer</span>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <p className="max-w-3xl font-display text-base font-bold leading-relaxed text-foreground text-balance sm:text-lg">
          {question.prompt}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {question.options.map((opt, idx) => (
            <div
              key={`${question.id}-${idx}`}
              className="flex min-h-[48px] items-center gap-3 rounded-xl border border-border/80 bg-background/70 px-4 py-2.5 text-xs text-muted-foreground sm:text-sm"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border bg-muted font-mono text-[11px] font-bold text-foreground">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="leading-snug">{opt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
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
  const [quizSettings, setQuizSettings] = useState<QuizSettingsRecord>(
    DEFAULT_QUIZ_SETTINGS,
  );
  const [customQuestions, setCustomQuestions] = useState<
    CustomQuizQuestionRecord[]
  >([]);
  const timedSecondsTotal = Math.max(60, quizSettings.durationMinutes * 60);
  const [secondsLeft, setSecondsLeft] = useState(timedSecondsTotal);
  const [timerRunning, setTimerRunning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [participant, setParticipant] = useState<QuizParticipantRecord | null>(
    null,
  );
  const [staffPermissions, setStaffPermissions] = useState<StaffPermissions>(() =>
    getPermissionsForRole(null),
  );
  const [accountLoading, setAccountLoading] = useState(true);
  const [syncError, setSyncError] = useState('');
  const [savingAnswer, setSavingAnswer] = useState(false);
  const [answeredIds, setAnsweredIds] = useState<Record<string, number>>({});
  const [attemptCorrectMap, setAttemptCorrectMap] = useState<
    Record<string, boolean>
  >({});

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<AccountModalTab>('profile');
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminModalTab, setAdminModalTab] = useState<QuizAdminTab>('settings');

  const sessionBumpedUids = useRef<Set<string>>(new Set());
  const appliedInitialCategoryRef = useRef(false);
  const authRequestIdRef = useRef(0);

  useEffect(() => {
    const unsubSettings = subscribeQuizSettings((next) => {
      setQuizSettings(next);
    });
    const unsubQuestions = subscribeCustomQuizQuestions((list) => {
      setCustomQuestions(list);
    });
    return () => {
      unsubSettings();
      unsubQuestions();
    };
  }, []);

  useEffect(() => {
    if (!quizSettings.startsAt && !quizSettings.endsAt) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, [quizSettings.startsAt, quizSettings.endsAt]);

  useEffect(() => {
    if (!timerRunning) {
      setSecondsLeft(timedSecondsTotal);
    }
  }, [timedSecondsTotal, timerRunning]);

  useEffect(() => {
    const unsub = subscribeAuthState((user) => {
      const reqId = authRequestIdRef.current + 1;
      authRequestIdRef.current = reqId;
      const isCurrent = () => authRequestIdRef.current === reqId;

      setAuthUser(user);
      if (!user) {
        setParticipant(null);
        setStaffPermissions(getPermissionsForRole(null));
        setAnsweredIds({});
        setAttemptCorrectMap({});
        setAccountLoading(false);
        setSyncError('');
        appliedInitialCategoryRef.current = false;
        return;
      }

      setAccountLoading(true);
      setSyncError('');

      Promise.all([fetchMyQuizParticipant(user), getUserPermissions(user)])
        .then(async ([profile, perms]) => {
          if (!isCurrent()) return;
          setStaffPermissions(perms);

          if (!profile) {
            setParticipant(null);
            setAnsweredIds({});
            setAttemptCorrectMap({});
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
            if (isCurrent() && bumped) {
              currentProfile = bumped;
            }
          }

          if (!isCurrent()) return;
          setParticipant(currentProfile);

          if (presetNonce === 0 && !appliedInitialCategoryRef.current) {
            setLevel(currentProfile.category);
            appliedInitialCategoryRef.current = true;
          }

          const attempts = await fetchMyQuizAttempts(user.uid);
          if (!isCurrent()) return;
          const map: Record<string, number> = {};
          const correctMap: Record<string, boolean> = {};
          for (const att of attempts) {
            map[att.questionId] = att.selectedIndex;
            correctMap[att.questionId] = att.isCorrect;
          }
          setAnsweredIds(map);
          setAttemptCorrectMap(correctMap);
        })
        .catch(() => {
          if (!isCurrent()) return;
          setSyncError(
            'Unable to verify your quiz account right now. Please refresh or try again.',
          );
        })
        .finally(() => {
          if (isCurrent()) setAccountLoading(false);
        });
    });

    return () => {
      authRequestIdRef.current += 1;
      unsub();
    };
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

  const allQuestions = useMemo<QuizQuestion[]>(
    () => [...QUIZ_QUESTIONS, ...customQuestions],
    [customQuestions],
  );

  const trackQuestions = useMemo(
    () => allQuestions.filter((q) => q.track === track),
    [allQuestions, track],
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

  const isQuestionCorrect = useCallback(
    (q: QuizQuestion) => {
      if (answeredIds[q.id] === undefined) return false;
      if (attemptCorrectMap[q.id] !== undefined) {
        return attemptCorrectMap[q.id];
      }
      return answeredIds[q.id] === q.correctIndex;
    },
    [answeredIds, attemptCorrectMap],
  );

  const activeQuestion = filteredQuestions[currentIndex] ?? null;
  const totalAttempted = useMemo(
    () =>
      Object.keys(answeredIds).filter((id) =>
        allQuestions.some((item) => item.id === id),
      ).length,
    [answeredIds, allQuestions],
  );
  const totalCorrect = useMemo(() => {
    return allQuestions.reduce((acc, item) => {
      return isQuestionCorrect(item) ? acc + 1 : acc;
    }, 0);
  }, [allQuestions, isQuestionCorrect]);

  const overallAccuracy =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
  const overallMastery = Math.round(
    (totalCorrect / Math.max(1, allQuestions.length)) * 100,
  );
  const overallSolvedPct = Math.round(
    (totalAttempted / Math.max(1, allQuestions.length)) * 100,
  );

  const filteredSolvedCount = useMemo(
    () =>
      filteredQuestions.filter((item) => answeredIds[item.id] !== undefined)
        .length,
    [filteredQuestions, answeredIds],
  );
  const filteredCorrectCount = useMemo(
    () => filteredQuestions.filter((item) => isQuestionCorrect(item)).length,
    [filteredQuestions, isQuestionCorrect],
  );

  const disciplineStats = useMemo(() => {
    return DISCIPLINES.map((disc) => {
      const subset = trackQuestions.filter((q) => q.discipline === disc);
      const solved = subset.filter((q) => answeredIds[q.id] !== undefined).length;
      const correct = subset.filter((q) => isQuestionCorrect(q)).length;
      return { discipline: disc, total: subset.length, solved, correct };
    });
  }, [trackQuestions, answeredIds, isQuestionCorrect]);

  const quizSetStats = useMemo(() => {
    const sets: {
      key: string;
      track: QuizTrack;
      category: OlympiadCategory;
      total: number;
      attempted: number;
      correct: number;
      participated: boolean;
      scorePct: number;
      solvedPct: number;
    }[] = [];

    for (const trk of QUIZ_TRACKS) {
      for (const cat of QUIZ_CATEGORIES) {
        const subset = allQuestions.filter(
          (q) => q.track === trk && q.category === cat,
        );
        if (subset.length === 0) continue;
        const attempted = subset.filter(
          (q) => answeredIds[q.id] !== undefined,
        ).length;
        const correct = subset.filter((q) => isQuestionCorrect(q)).length;
        sets.push({
          key: `${trk}-${cat}`,
          track: trk,
          category: cat,
          total: subset.length,
          attempted,
          correct,
          participated: attempted > 0,
          scorePct: Math.round((correct / subset.length) * 100),
          solvedPct: Math.round((attempted / subset.length) * 100),
        });
      }
    }
    return sets;
  }, [allQuestions, answeredIds, isQuestionCorrect]);

  const participatedQuizCount = useMemo(
    () => quizSetStats.filter((item) => item.participated).length,
    [quizSetStats],
  );

  const previewQuestion = useMemo(() => {
    return filteredQuestions[0] ?? trackQuestions[0] ?? allQuestions[0] ?? null;
  }, [filteredQuestions, trackQuestions, allQuestions]);

  const isQuizStaff = staffPermissions.isQuizStaff;
  const staffRoleLabel =
    staffPermissions.role === 'admin'
      ? 'Admin'
      : staffPermissions.role === 'manager'
        ? 'Manager'
        : staffPermissions.role === 'moderator'
          ? 'Moderator'
          : '';

  const windowState = useMemo(
    () => getQuizWindowState(quizSettings, nowMs),
    [quizSettings, nowMs],
  );
  const isWindowLocked = !isQuizStaff && windowState.status !== 'open';
  const canRevealAnswers = quizSettings.resultsPublished || isQuizStaff;

  const selectedOption = activeQuestion
    ? answeredIds[activeQuestion.id]
    : undefined;
  const isAnswered = selectedOption !== undefined;
  const isCorrect =
    isAnswered && activeQuestion !== null && isQuestionCorrect(activeQuestion);
  const isTimeExpired = mode === 'timed' && secondsLeft === 0;
  const isBlocked = participant?.status === 'blocked';
  const hasCompleteProfile = hasCompleteQuizParticipantProfile(participant);
  const isUnlocked = Boolean(
    authUser && participant && hasCompleteProfile && !isBlocked,
  );
  const isFilteredSetComplete =
    isUnlocked &&
    filteredQuestions.length > 0 &&
    filteredSolvedCount === filteredQuestions.length;

  const handleSelectOption = useCallback(
    async (optionIdx: number) => {
      if (
        !activeQuestion ||
        isAnswered ||
        isTimeExpired ||
        isWindowLocked ||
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
      const prevCorrectMap = attemptCorrectMap;
      const nextAnswered = {
        ...prevAnswered,
        [activeQuestion.id]: optionIdx,
      };
      const nextCorrectMap = {
        ...prevCorrectMap,
        [activeQuestion.id]: questionCorrect,
      };
      const nextAttemptedCount = Object.keys(nextAnswered).length;
      const nextCorrectCount = Object.entries(nextAnswered).reduce(
        (acc, [qId, choice]) => {
          if (nextCorrectMap[qId] !== undefined) {
            return nextCorrectMap[qId] ? acc + 1 : acc;
          }
          const found = allQuestions.find((item) => item.id === qId);
          return found && found.correctIndex === choice ? acc + 1 : acc;
        },
        0,
      );

      setSyncError('');
      setSavingAnswer(true);
      setAnsweredIds(nextAnswered);
      setAttemptCorrectMap(nextCorrectMap);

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
        setAttemptCorrectMap(prevCorrectMap);
        setSyncError('Could not save your answer. Please try again.');
      } finally {
        setSavingAnswer(false);
      }
    },
    [
      activeQuestion,
      allQuestions,
      answeredIds,
      attemptCorrectMap,
      authUser,
      isAnswered,
      isTimeExpired,
      isUnlocked,
      isWindowLocked,
      mode,
      participant,
      savingAnswer,
      timerRunning,
    ],
  );

  // Keyboard shortcuts: A-D / 1-4 to select, ArrowLeft / ArrowRight to move
  useEffect(() => {
    if (!isUnlocked || modalOpen || adminModalOpen || !activeQuestion) return;

    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === 'arrowleft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
        return;
      }
      if (key === 'arrowright') {
        setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1));
        return;
      }

      if (isAnswered || isTimeExpired || isWindowLocked || savingAnswer) return;

      const map: Record<string, number> = {
        a: 0,
        '1': 0,
        b: 1,
        '2': 1,
        c: 2,
        '3': 2,
        d: 3,
        '4': 3,
      };
      const optIdx = map[key];
      if (optIdx !== undefined && optIdx < activeQuestion.options.length) {
        e.preventDefault();
        void handleSelectOption(optIdx);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeQuestion,
    adminModalOpen,
    filteredQuestions.length,
    handleSelectOption,
    isAnswered,
    isTimeExpired,
    isUnlocked,
    isWindowLocked,
    modalOpen,
    savingAnswer,
  ]);

  async function handleResetProgress() {
    if (!authUser || !participant || isBlocked || savingAnswer) return;
    const prevIds = Object.keys(answeredIds);
    setSyncError('');
    setSavingAnswer(true);
    setConfirmReset(false);
    try {
      await resetMyQuizAttempts(authUser.uid, prevIds);
      setAnsweredIds({});
      setAttemptCorrectMap({});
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
      setSecondsLeft(timedSecondsTotal);
      setTimerRunning(false);
    } catch {
      setSyncError('Could not reset quiz progress. Please try again.');
    } finally {
      setSavingAnswer(false);
    }
  }

  function handleSwitchMode(nextMode: ArenaMode) {
    setMode(nextMode);
    setSecondsLeft(timedSecondsTotal);
    setTimerRunning(nextMode === 'timed' && isUnlocked && !isWindowLocked);
  }

  const subjects: SubjectFilter[] = ['All', 'Physics', 'Chemistry', 'Biology'];
  const levels: LevelFilter[] = ['All', 'Primary', 'Junior', 'Secondary'];
  const fallbackDefaultCategory: OlympiadCategory =
    presetCategory === 'All' ? 'Junior' : presetCategory;
  const activeDisciplineMeta = activeQuestion
    ? DISCIPLINE_META[activeQuestion.discipline]
    : null;
  const ActiveDisciplineIcon = activeDisciplineMeta?.icon ?? Atom;

  return (
    <section
      id="quiz-arena"
      className="relative border-b border-border bg-background py-8 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* TOP OF QUIZ PAGE: Participant Profile, Overview, Published Result & Admin Remarks */}
        {!accountLoading && isUnlocked && participant && (
          <div className="mb-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Participant Profile Summary Card */}
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-5 shadow-xs lg:col-span-4">
                <div>
                  <div className="flex items-center gap-3.5">
                    <ParticipantAvatarBox
                      avatarUrl={participant.avatarUrl}
                      name={participant.name}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-display text-base font-bold text-foreground">
                        {participant.name}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted-foreground">
                        <span className="font-semibold text-primary">
                          #{participant.username}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{participant.category}</span>
                        <span aria-hidden="true">·</span>
                        {staffRoleLabel ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
                            <ShieldCheck className="h-3 w-3" />
                            <span>{staffRoleLabel}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400">
                            <UserCheck className="h-3 w-3" />
                            <span>Participant</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Participation Quick Metrics */}
                  <div className="mt-4 grid grid-cols-2 gap-3 border-y border-border py-3">
                    <div>
                      <div className="text-[11px] font-medium text-muted-foreground">
                        Quizzes Joined
                      </div>
                      <div className="mt-0.5 font-mono text-base font-bold text-foreground tabular-nums">
                        {participatedQuizCount}
                        <span className="text-xs font-medium text-muted-foreground">
                          /{quizSetStats.length}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-muted-foreground">
                        {canRevealAnswers ? 'Total Score' : 'Result Status'}
                      </div>
                      <div className="mt-0.5 font-mono text-base font-bold text-primary tabular-nums">
                        {canRevealAnswers ? (
                          <>
                            {totalCorrect}
                            <span className="text-xs font-medium text-muted-foreground">
                              /{allQuestions.length}
                            </span>
                          </>
                        ) : (
                          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                            Pending
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setModalTab('profile');
                        setModalOpen(true);
                      }}
                      className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/45 whitespace-nowrap"
                    >
                      My Account
                    </button>
                    {isQuizStaff && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setAdminModalTab('settings');
                            setAdminModalOpen(true);
                          }}
                          className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 whitespace-nowrap"
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5" />
                          <span>Manage Quiz</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setModalTab('admin');
                            setModalOpen(true);
                          }}
                          className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
                        >
                          <Users className="h-3.5 w-3.5" />
                          <span>Users</span>
                        </button>
                        {staffPermissions.isAdmin && (
                          <button
                            type="button"
                            onClick={() => {
                              setAdminModalTab('roles');
                              setAdminModalOpen(true);
                            }}
                            className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-rose-500/45 whitespace-nowrap"
                          >
                            <ShieldCheck className="h-3.5 w-3.5 text-rose-500" />
                            <span>Roles</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {!confirmReset ? (
                    <button
                      type="button"
                      disabled={savingAnswer || totalAttempted === 0}
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex min-h-[34px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-border bg-background/70 px-3 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-rose-500/40 hover:text-rose-500 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset Saved Progress</span>
                    </button>
                  ) : (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-1.5">
                      <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                        Clear all answers?
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleResetProgress()}
                          className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-90"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="cursor-pointer rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground"
                        >
                          No
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quiz Overview & Per-Quiz Breakdown Card */}
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-5 shadow-xs lg:col-span-8">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                      <span className="font-semibold uppercase tracking-wider text-primary">
                        Quiz Overview
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {participatedQuizCount} of {quizSetStats.length}{' '}
                        participated
                      </span>
                      {isQuizStaff && !quizSettings.resultsPublished && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                            <EyeOff className="h-3 w-3" />
                            <span>Hidden from students</span>
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1 font-display text-base font-bold text-foreground sm:text-lg">
                      {canRevealAnswers
                        ? 'Overall Mastery & Score by Quiz'
                        : 'Participation Summary & Submitted Quizzes'}
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {canRevealAnswers
                        ? 'Click any quiz below to jump directly to its questions and review your score.'
                        : 'Answers are saved securely. Right answers and scores will appear here once published by the admin.'}
                    </p>
                  </div>

                  <CircularProgressRing
                    percent={canRevealAnswers ? overallMastery : overallSolvedPct}
                    size={74}
                    stroke={6}
                    label={`${canRevealAnswers ? overallMastery : overallSolvedPct}%`}
                    sublabel={canRevealAnswers ? 'score' : 'solved'}
                  />
                </div>

                {/* Per-Quiz Score Grid */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                  {quizSetStats.map((item) => {
                    const isActiveSet =
                      track === item.track && level === item.category;
                    const progressVal = canRevealAnswers
                      ? item.scorePct
                      : item.solvedPct;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          setTrack(item.track);
                          setLevel(item.category);
                          setSubject('All');
                        }}
                        className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-all duration-150 ${
                          isActiveSet
                            ? 'border-primary/60 bg-primary/8 ring-1 ring-primary/20'
                            : item.participated
                              ? 'border-border bg-background/80 hover:border-primary/40'
                              : 'border-border/80 bg-muted/30 hover:border-primary/35 hover:bg-background/70'
                        }`}
                      >
                        <div>
                          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {item.track === 'weekly' ? 'Weekly' : 'Monthly'}
                          </div>
                          <div className="mt-0.5 text-xs font-bold text-foreground">
                            {item.category}
                          </div>
                        </div>

                        <div className="mt-3">
                          <div className="flex items-baseline justify-between gap-1">
                            <span
                              className={`font-mono text-sm font-bold tabular-nums ${
                                item.participated
                                  ? 'text-primary'
                                  : 'text-muted-foreground'
                              }`}
                            >
                              {canRevealAnswers
                                ? `${item.correct}/${item.total}`
                                : `${item.attempted}/${item.total}`}
                            </span>
                            <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                              {item.participated
                                ? canRevealAnswers
                                  ? `${item.scorePct}%`
                                  : 'Saved'
                                : '—'}
                            </span>
                          </div>
                          <div className="mt-1 text-[10px] text-muted-foreground">
                            {item.participated
                              ? canRevealAnswers
                                ? `${item.attempted}/${item.total} solved`
                                : 'Pending result'
                              : 'Not started'}
                          </div>
                          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-muted">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                item.participated ? 'bg-primary' : 'bg-transparent'
                              }`}
                              style={{ width: `${progressVal}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Compact Subject Breakdown Bars */}
                <div className="grid grid-cols-3 gap-3 border-t border-border pt-3.5 sm:gap-5">
                  {disciplineStats.map((item) => {
                    const meta = DISCIPLINE_META[item.discipline];
                    const Icon = meta.icon;
                    const pct = Math.round(
                      (item.solved / Math.max(1, item.total)) * 100,
                    );
                    const isActiveSub = subject === item.discipline;
                    return (
                      <button
                        key={item.discipline}
                        type="button"
                        onClick={() =>
                          setSubject(isActiveSub ? 'All' : item.discipline)
                        }
                        className="block w-full cursor-pointer text-left transition-opacity hover:opacity-85"
                      >
                        <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs">
                          <span className="inline-flex min-w-0 items-center gap-1 font-medium text-foreground">
                            <Icon className={`h-3.5 w-3.5 shrink-0 ${meta.color}`} />
                            <span className="truncate">{item.discipline}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-muted-foreground tabular-nums sm:text-[11px]">
                            {canRevealAnswers
                              ? `${item.correct}/${item.total}`
                              : `${item.solved}/${item.total}`}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${meta.bar}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Published Result & Admin Comments Banner right on Top User Dashboard */}
            {(quizSettings.resultsPublished || participant.adminRemark) && (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {quizSettings.resultsPublished && (
                  <div
                    className={`rounded-2xl border border-emerald-500/40 bg-emerald-500/8 p-4 sm:p-5 ${
                      participant.adminRemark ? '' : 'md:col-span-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        <Eye className="h-3.5 w-3.5" />
                        <span>Published Result</span>
                      </div>
                      {quizSettings.publishedAt &&
                        Number.isFinite(Date.parse(quizSettings.publishedAt)) && (
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {new Date(quizSettings.publishedAt).toLocaleString()}
                          </span>
                        )}
                    </div>
                    <div className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <span className="font-display text-lg font-bold text-foreground sm:text-xl">
                        Score: {totalCorrect}/{allQuestions.length} ({overallMastery}%)
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        Accuracy: {totalAttempted > 0 ? `${overallAccuracy}%` : '—'} ·{' '}
                        {participatedQuizCount} quiz
                        {participatedQuizCount === 1 ? '' : 'zes'} joined
                      </span>
                    </div>
                    {quizSettings.adminComment && (
                      <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/25 bg-background/80 px-3.5 py-2.5 text-xs text-foreground">
                        <MessageSquareText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <div>
                          <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                            Admin Comment (মন্তব্য):{' '}
                          </span>
                          <span className="whitespace-pre-wrap leading-relaxed">
                            {quizSettings.adminComment}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {participant.adminRemark && (
                  <div
                    className={`rounded-2xl border border-primary/35 bg-primary/8 p-4 sm:p-5 ${
                      quizSettings.resultsPublished ? '' : 'md:col-span-2'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                      <MessageSquareText className="h-3.5 w-3.5" />
                      <span>Personal Admin Remark (মন্তব্য)</span>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm font-medium leading-relaxed text-foreground">
                      {participant.adminRemark}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Quiz Schedule Window Banner (when admin sets Start/End dates) */}
        {(quizSettings.startsAt || quizSettings.endsAt) && (
          <div
            className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:px-5 ${
              windowState.status === 'open'
                ? 'border-emerald-500/35 bg-emerald-500/8 text-foreground'
                : windowState.status === 'upcoming'
                  ? 'border-amber-500/40 bg-amber-500/8 text-foreground'
                  : 'border-rose-500/35 bg-rose-500/8 text-foreground'
            }`}
          >
            <div className="flex items-center gap-2 font-semibold">
              <Clock className="h-4 w-4 shrink-0 text-primary" />
              <span>
                {windowState.status === 'open'
                  ? 'Quiz Window is Open'
                  : windowState.status === 'upcoming'
                    ? 'Quiz Has Not Started Yet'
                    : 'Quiz Submission Window Has Ended'}
              </span>
              {isQuizStaff && windowState.status !== 'open' && (
                <span className="font-mono text-[10px] font-bold uppercase text-primary">
                  ({staffRoleLabel || 'Staff'} Bypass Active)
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
              {windowState.startsAtMs !== null && (
                <span>
                  Starts: {new Date(windowState.startsAtMs).toLocaleString()}
                </span>
              )}
              {windowState.endsAtMs !== null && (
                <span>
                  Ends: {new Date(windowState.endsAtMs).toLocaleString()}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Editorial Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
          {/* Background photography on right with smooth contrast mask */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {!heroImgFailed && (
              <img
                src={quizHeroImg}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover object-right opacity-25 sm:opacity-35 dark:opacity-20 sm:dark:opacity-28"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-card via-card/95 to-card/50 sm:via-card/90 sm:to-card/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-card/30" />
          </div>

          <div className="relative z-10 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <SectionEyebrow number="ARENA" label="Interactive Practice" />
                <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
                  BdJSO Science{' '}
                  <span className="text-gradient">Quiz Arena</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Sharpen conceptual thinking across Physics, Chemistry, and
                  Biology with Weekly drills, Monthly mocks, and scheduled
                  Olympiad rounds.
                </p>
              </div>

              {mode === 'timed' && isUnlocked && (
                <div className="flex items-center gap-3 rounded-2xl border border-primary/35 bg-background/90 px-4 py-3 backdrop-blur-xs">
                  <Timer
                    className={`h-5 w-5 shrink-0 ${
                      secondsLeft <= 30 ? 'text-rose-500' : 'text-primary'
                    }`}
                  />
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      {quizSettings.durationMinutes}-Min Sprint
                    </div>
                    <div
                      className={`font-mono text-xl font-bold leading-none tabular-nums ${
                        secondsLeft <= 30 ? 'text-rose-500' : 'text-foreground'
                      }`}
                    >
                      {formatCountdown(secondsLeft)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Clean Unboxed KPI Row */}
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border/80 pt-5 sm:flex sm:flex-wrap sm:items-center sm:gap-8">
              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Question Bank
                </div>
                <div className="mt-0.5 font-mono text-lg font-bold text-foreground tabular-nums sm:text-xl">
                  {allQuestions.length}{' '}
                  <span className="text-xs font-medium text-muted-foreground">
                    Qs
                  </span>
                </div>
              </div>

              <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

              <div>
                <div className="text-[11px] font-medium text-muted-foreground">
                  Submitted
                </div>
                <div className="mt-0.5 font-mono text-lg font-bold text-foreground tabular-nums sm:text-xl">
                  {totalAttempted}
                  <span className="text-sm font-medium text-muted-foreground">
                    /{allQuestions.length}
                  </span>
                </div>
              </div>

              <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

              {canRevealAnswers ? (
                <>
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Correct Answers
                    </div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-primary tabular-nums sm:text-xl">
                      {totalCorrect}
                    </div>
                  </div>

                  <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Accuracy
                    </div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-foreground tabular-nums sm:text-xl">
                      {totalAttempted > 0 ? `${overallAccuracy}%` : '—'}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Results
                    </div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-amber-600 dark:text-amber-400 sm:text-base">
                      Pending
                    </div>
                  </div>

                  <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

                  <div>
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Sprint Timer
                    </div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-foreground tabular-nums sm:text-xl">
                      {quizSettings.durationMinutes}{' '}
                      <span className="text-xs font-medium text-muted-foreground">
                        min
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Track Selector: Weekly Quiz & Monthly Quiz */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {(['weekly', 'monthly'] as QuizTrack[]).map((trk) => {
            const active = track === trk;
            const meta = TRACK_META[trk];
            const subset = allQuestions.filter((q) => q.track === trk);
            const solvedCount = subset.filter(
              (q) => answeredIds[q.id] !== undefined,
            ).length;
            const pct = Math.round(
              (solvedCount / Math.max(1, subset.length)) * 100,
            );
            const TrackIcon = trk === 'weekly' ? Calendar : CalendarDays;

            return (
              <button
                key={trk}
                type="button"
                onClick={() => setTrack(trk)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 sm:p-5 ${
                  active
                    ? 'border-primary/60 bg-card shadow-sm ring-1 ring-primary/20'
                    : 'border-border bg-card/70 hover:border-primary/35 hover:bg-card'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground group-hover:text-foreground'
                      }`}
                    >
                      <TrackIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-muted-foreground">
                        <span className={active ? 'font-semibold text-primary' : ''}>
                          {meta.schedule}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>3 Categories</span>
                      </div>
                      <div className="mt-0.5 font-display text-base font-bold text-foreground sm:text-lg">
                        {meta.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="font-mono text-sm font-bold text-foreground tabular-nums">
                      {subset.length} Qs
                    </div>
                    {isUnlocked && (
                      <div className="mt-0.5 font-mono text-[11px] text-primary tabular-nums">
                        {solvedCount} done
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      active ? 'bg-primary' : 'bg-primary/45'
                    }`}
                    style={{ width: `${isUnlocked ? pct : 0}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Filter & Mode Rail */}
        <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-3 sm:p-3.5 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            {/* Category Selector */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-xl bg-muted/70 p-1"
              role="group"
              aria-label="Filter by category"
            >
              {levels.map((lvl) => {
                const count =
                  lvl === 'All'
                    ? trackQuestions.length
                    : trackQuestions.filter((q) => q.category === lvl).length;
                const active = level === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    title={lvl === 'All' ? 'All 3 Categories' : `${lvl} (${CATEGORY_SUBTITLE[lvl]})`}
                    onClick={() => setLevel(lvl)}
                    className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-primary font-semibold text-primary-foreground shadow-xs'
                        : 'font-medium text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <span>{lvl === 'All' ? 'All Levels' : lvl}</span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        active ? 'text-primary-foreground/85' : 'text-muted-foreground'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subject Selector */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-xl bg-muted/70 p-1"
              role="group"
              aria-label="Filter by subject"
            >
              {subjects.map((sub) => {
                const active = subject === sub;
                const SubIcon =
                  sub === 'All' ? null : DISCIPLINE_META[sub].icon;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubject(sub)}
                    className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-card font-semibold text-foreground shadow-xs ring-1 ring-border'
                        : 'font-medium text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {SubIcon && (
                      <SubIcon
                        className={`h-3.5 w-3.5 ${
                          active ? DISCIPLINE_META[sub as Discipline].color : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{sub}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Study Mode vs 5-Min Sprint Toggle */}
          <div
            className="flex items-center gap-1 self-start rounded-xl bg-muted/70 p-1 lg:self-auto"
            role="group"
            aria-label="Quiz mode"
          >
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                mode === 'practice'
                  ? 'bg-card font-semibold text-foreground shadow-xs ring-1 ring-border'
                  : 'font-medium text-muted-foreground hover:text-foreground'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>Study Mode</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('timed')}
              className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                mode === 'timed'
                  ? 'bg-primary font-semibold text-primary-foreground shadow-xs'
                  : 'font-medium text-muted-foreground hover:text-foreground'
              }`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{quizSettings.durationMinutes}-Min Sprint</span>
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

        {/* Main Content Gate */}
        {accountLoading ? (
          <div className="mt-6 flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-card p-10 text-sm text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span>Checking your BdJSO Quiz Participant account...</span>
          </div>
        ) : !authUser || !participant || !hasCompleteProfile ? (
          <>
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
            {!authUser && previewQuestion && (
              <SampleQuestionPreview
                question={previewQuestion}
                trackTitle={TRACK_META[track].title}
              />
            )}
          </>
        ) : isBlocked ? (
          <div className="mt-6 rounded-3xl border border-rose-500/35 bg-card p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/12 text-rose-500">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-foreground">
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
              className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-xl border border-border bg-background px-5 py-2 text-xs font-semibold text-foreground hover:border-primary/40"
            >
              View Account Details
            </button>
          </div>
        ) : (
          /* Full-Width Interactive Question Stage (Overview & Profile moved above) */
          <div className="mt-6 space-y-5">
            {/* Completion / Time-Expired Summary Banner */}
            {(isTimeExpired || isFilteredSetComplete) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-primary/35 bg-primary/8 p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                      {isTimeExpired ? 'Sprint Finished' : 'Set Completed'}
                    </div>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-foreground">
                      {canRevealAnswers
                        ? isTimeExpired
                          ? `Time is up — ${totalCorrect} correct of ${totalAttempted} solved`
                          : `You finished all ${filteredQuestions.length} questions (${filteredCorrectCount} correct)`
                        : isTimeExpired
                          ? `Time is up — ${totalAttempted} answer${totalAttempted === 1 ? '' : 's'} submitted`
                          : `All ${filteredQuestions.length} answers submitted`}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {canRevealAnswers
                        ? 'Review explanations below, switch to another track or category, or reset to practice again.'
                        : 'Your answers are saved. Right answers, explanations, and scores will be shown on your dashboard after the admin publishes the results.'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setTrack(track === 'weekly' ? 'monthly' : 'weekly')}
                    className="inline-flex min-h-[38px] cursor-pointer items-center rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/40 whitespace-nowrap"
                  >
                    Try {track === 'weekly' ? 'Monthly Quiz' : 'Weekly Quiz'}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Top Question Map & Sprint Clock Bar (Positioned Right Above Questions) */}
            {(filteredQuestions.length > 0 || mode === 'timed') && (
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
                {filteredQuestions.length > 0 && (
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-foreground">
                        Question Map
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                        {filteredSolvedCount}/{filteredQuestions.length}{' '}
                        {canRevealAnswers ? 'solved' : 'answered'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {filteredQuestions.map((item, idx) => {
                        const ans = answeredIds[item.id];
                        const isCur = idx === currentIndex;
                        const answered = ans !== undefined;
                        const gradedCorrect = isQuestionCorrect(item);
                        const right =
                          canRevealAnswers && answered && gradedCorrect;
                        const wrong =
                          canRevealAnswers && answered && !gradedCorrect;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCurrentIndex(idx)}
                            aria-label={`Jump to question ${idx + 1}${
                              right
                                ? ' (correct)'
                                : wrong
                                  ? ' (incorrect)'
                                  : answered
                                    ? ' (answered)'
                                    : ''
                            }`}
                            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors ${
                              isCur
                                ? 'border-primary bg-primary text-primary-foreground'
                                : right
                                  ? 'border-primary/40 bg-primary/12 text-primary'
                                  : wrong
                                    ? 'border-rose-500/40 bg-rose-500/12 text-rose-500'
                                    : answered
                                      ? 'border-primary/35 bg-primary/10 text-primary'
                                      : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                      {canRevealAnswers ? (
                        <>
                          <span className="inline-flex items-center gap-1">
                            <Check className="h-3 w-3 text-primary" />
                            <span>Correct</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <X className="h-3 w-3 text-rose-500" />
                            <span>Wrong</span>
                          </span>
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <Check className="h-3 w-3 text-primary" />
                          <span>Answered</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2.5 w-2.5 rounded-sm border border-border bg-background" />
                        <span>Pending</span>
                      </span>
                    </div>
                  </div>
                )}

                {mode === 'timed' && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/35 bg-primary/6 px-3.5 py-2 sm:justify-end">
                    <div className="flex items-center gap-2">
                      <Clock
                        className={`h-4 w-4 ${
                          secondsLeft <= 30 ? 'text-rose-500' : 'text-primary'
                        }`}
                      />
                      <span
                        className={`font-mono text-base font-bold tabular-nums ${
                          secondsLeft <= 30 ? 'text-rose-500' : 'text-foreground'
                        }`}
                      >
                        {formatCountdown(secondsLeft)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTimerRunning((r) => !r)}
                      disabled={secondsLeft === 0}
                      className="inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground hover:border-primary/40 disabled:opacity-45"
                    >
                      {timerRunning ? (
                        <>
                          <Pause className="h-3 w-3" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" />
                          <span>Resume</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeQuestion ? (
              <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
                {/* Top Progress Hairline */}
                <div className="h-1 w-full bg-muted">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        ((currentIndex + 1) /
                          Math.max(1, filteredQuestions.length)) *
                          100,
                      )}%`,
                    }}
                  />
                </div>

                {/* Question Header Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        activeDisciplineMeta?.color ?? 'text-primary'
                      }`}
                    >
                      <ActiveDisciplineIcon className="h-4 w-4" aria-hidden="true" />
                      <span>{activeQuestion.discipline}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeQuestion.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeQuestion.yearTag}</span>
                  </div>
                  <div className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                    Question{' '}
                    <span className="text-foreground">{currentIndex + 1}</span>{' '}
                    of {filteredQuestions.length}
                  </div>
                </div>

                  {/* Animated Question Body */}
                  <div className="p-5 sm:p-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeQuestion.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <h2 className="max-w-3xl font-display text-lg font-bold leading-snug text-foreground text-balance sm:text-[1.4rem] sm:leading-[1.4]">
                          {activeQuestion.prompt}
                        </h2>

                        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                          {activeQuestion.options.map((opt, idx) => {
                            const letter = String.fromCharCode(65 + idx);
                            const isSelected = selectedOption === idx;
                            const isRightOption =
                              activeQuestion.correctIndex === idx;

                            let cardClasses =
                              'border-border bg-background/70 text-foreground hover:border-primary/50 hover:bg-accent/40';
                            let keycapClasses =
                              'border-border bg-card text-muted-foreground group-hover:border-primary/40 group-hover:text-primary';

                            if (isAnswered) {
                              if (canRevealAnswers) {
                                if (isRightOption) {
                                  cardClasses =
                                    'border-primary bg-primary/10 text-foreground font-semibold';
                                  keycapClasses =
                                    'border-primary bg-primary text-primary-foreground';
                                } else if (isSelected && !isRightOption) {
                                  cardClasses =
                                    'border-rose-500/75 bg-rose-500/10 text-foreground';
                                  keycapClasses =
                                    'border-rose-500 bg-rose-500 text-white';
                                } else {
                                  cardClasses =
                                    'border-border/50 bg-muted/35 text-muted-foreground';
                                  keycapClasses =
                                    'border-border/60 bg-muted text-muted-foreground';
                                }
                              } else {
                                // Results hidden until admin publishes: neutral submitted state
                                if (isSelected) {
                                  cardClasses =
                                    'border-primary/65 bg-primary/8 text-foreground font-semibold';
                                  keycapClasses =
                                    'border-primary bg-primary text-primary-foreground';
                                } else {
                                  cardClasses =
                                    'border-border/50 bg-muted/30 text-muted-foreground';
                                  keycapClasses =
                                    'border-border/60 bg-muted text-muted-foreground';
                                }
                              }
                            }

                            const disabledBtn =
                              isAnswered ||
                              isTimeExpired ||
                              isWindowLocked ||
                              savingAnswer;

                            return (
                              <button
                                key={`${activeQuestion.id}-${idx}`}
                                type="button"
                                disabled={disabledBtn}
                                onClick={() => void handleSelectOption(idx)}
                                className={`group flex min-h-[60px] items-start justify-between gap-3 rounded-2xl border p-4 text-left text-sm transition-all duration-150 ${
                                  disabledBtn
                                    ? 'cursor-default'
                                    : 'cursor-pointer active:scale-[0.99]'
                                } ${cardClasses}`}
                              >
                                <span className="flex items-start gap-3">
                                  <span
                                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors ${keycapClasses}`}
                                  >
                                    {letter}
                                  </span>
                                  <span className="pt-0.5 leading-snug">{opt}</span>
                                </span>

                                {isAnswered && canRevealAnswers && isRightOption && (
                                  <Check
                                    className="mt-1 h-4 w-4 shrink-0 text-primary"
                                    aria-label="Correct option"
                                  />
                                )}
                                {isAnswered &&
                                  canRevealAnswers &&
                                  isSelected &&
                                  !isRightOption && (
                                    <X
                                      className="mt-1 h-4 w-4 shrink-0 text-rose-500"
                                      aria-label="Incorrect option"
                                    />
                                  )}
                                {isAnswered && !canRevealAnswers && isSelected && (
                                  <span className="mt-1 shrink-0 font-mono text-[10px] font-semibold uppercase text-primary">
                                    Saved
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Feedback Panel: Hidden Right Answer vs Revealed Explanation */}
                        {isAnswered && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className={`mt-6 rounded-2xl border p-5 ${
                              !canRevealAnswers
                                ? 'border-border bg-muted/40'
                                : isCorrect
                                  ? 'border-primary/35 bg-primary/8'
                                  : 'border-rose-500/35 bg-rose-500/8'
                            }`}
                          >
                            {canRevealAnswers ? (
                              <>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
                                    {isCorrect ? (
                                      <>
                                        <Check className="h-4 w-4 text-primary" />
                                        <span className="text-primary">
                                          Correct Answer — Explanation
                                        </span>
                                      </>
                                    ) : (
                                      <>
                                        <X className="h-4 w-4 text-rose-500" />
                                        <span className="text-rose-600 dark:text-rose-400">
                                          Incorrect — Correct Option:{' '}
                                          {String.fromCharCode(
                                            65 + activeQuestion.correctIndex,
                                          )}
                                        </span>
                                      </>
                                    )}
                                    {isQuizStaff && !quizSettings.resultsPublished && (
                                      <span className="font-mono text-[10px] font-semibold uppercase text-amber-600 dark:text-amber-400">
                                        ({staffRoleLabel || 'Staff'} Preview Only)
                                      </span>
                                    )}
                                  </div>
                                  {currentIndex < filteredQuestions.length - 1 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setCurrentIndex((i) =>
                                          Math.min(
                                            filteredQuestions.length - 1,
                                            i + 1,
                                          ),
                                        )
                                      }
                                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
                                    >
                                      <span>Continue</span>
                                      <ChevronRight className="h-3.5 w-3.5" />
                                    </button>
                                  )}
                                </div>
                                {activeQuestion.explanation && (
                                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                                    {activeQuestion.explanation}
                                  </p>
                                )}
                              </>
                            ) : (
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-start gap-2.5">
                                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                  <div>
                                    <div className="text-sm font-bold text-foreground">
                                      Answer Submitted
                                    </div>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                      Right answer and explanation are hidden for
                                      now and will appear after the admin publishes
                                      the results.
                                    </p>
                                  </div>
                                </div>
                                {currentIndex < filteredQuestions.length - 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setCurrentIndex((i) =>
                                        Math.min(
                                          filteredQuestions.length - 1,
                                          i + 1,
                                        ),
                                      )
                                    }
                                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
                                  >
                                    <span>Continue</span>
                                    <ChevronRight className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Footer Controls */}
                    <div className="mt-7 flex items-center justify-between gap-3 border-t border-border pt-5">
                      <button
                        type="button"
                        disabled={currentIndex === 0}
                        onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/45 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>Previous</span>
                      </button>

                      <span className="hidden font-mono text-[11px] text-muted-foreground md:inline">
                        Keys: A–D to answer · ← → to navigate
                      </span>

                      <button
                        type="button"
                        disabled={currentIndex >= filteredQuestions.length - 1}
                        onClick={() =>
                          setCurrentIndex((i) =>
                            Math.min(filteredQuestions.length - 1, i + 1),
                          )
                        }
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                      >
                        <span>Next Question</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl border border-border bg-card p-10 text-center">
                  <p className="text-sm text-muted-foreground">
                    No practice questions match this filter combination.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubject('All');
                      setLevel('All');
                    }}
                    className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground"
                  >
                    Show All Questions
                  </button>
                </div>
            )}
          </div>
        )}
      </div>

      {authUser && participant && (
        <QuizAccountModal
          open={modalOpen}
          initialTab={modalTab}
          user={authUser}
          participant={participant}
          isAdmin={isQuizStaff}
          staffPermissions={staffPermissions}
          allQuestions={allQuestions}
          resultsPublished={quizSettings.resultsPublished}
          adminGlobalComment={quizSettings.adminComment}
          onClose={() => setModalOpen(false)}
          onParticipantUpdated={(updated) => setParticipant(updated)}
          onTargetAttemptsChanged={(
            uid: string,
            attempts: QuizAttemptRecord[],
            nextRecord: QuizParticipantRecord,
          ) => {
            if (uid === authUser.uid) {
              setParticipant(nextRecord);
              const nextAns: Record<string, number> = {};
              const nextCor: Record<string, boolean> = {};
              for (const att of attempts) {
                nextAns[att.questionId] = att.selectedIndex;
                nextCor[att.questionId] = att.isCorrect;
              }
              setAnsweredIds(nextAns);
              setAttemptCorrectMap(nextCor);
            }
          }}
        />
      )}

      {authUser && isQuizStaff && (
        <QuizAdminModal
          open={adminModalOpen}
          initialTab={adminModalTab}
          adminUser={authUser}
          permissions={staffPermissions}
          settings={quizSettings}
          customQuestions={customQuestions}
          builtInQuestionCount={QUIZ_QUESTIONS.length}
          onClose={() => setAdminModalOpen(false)}
          onOpenUsersTab={() => {
            setModalTab('admin');
            setModalOpen(true);
          }}
          onSettingsSaved={(saved) => setQuizSettings(saved)}
        />
      )}
    </section>
  );
}
