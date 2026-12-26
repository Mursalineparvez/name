import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  Atom,
  Award,
  Calendar,
  CalendarDays,
  CheckCircle2,
  Dna,
  Edit3,
  Eye,
  EyeOff,
  FlaskConical,
  GraduationCap,
  Languages,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  MessageSquareText,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  User as UserIcon,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  getLocalizedQuizQuestion,
  QUIZ_QUESTIONS,
  type Discipline,
  type OlympiadCategory,
  type PageRoute,
  type QuizQuestion,
  type QuizTrack,
} from '../data/bdjsoData';
import {
  DEFAULT_QUIZ_SETTINGS,
  fetchMyQuizAttempts,
  hasCompleteQuizParticipantProfile,
  signOutAccount,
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
  ParticipantProfileForm,
  ParticipantProfileShowTable,
  QuizAccountModal,
  QuizAccountSetupCard,
} from './QuizAccountPanel';

type PortalTab = 'overview' | 'profile' | 'edit';

const DISCIPLINES: Discipline[] = ['Physics', 'Chemistry', 'Biology'];
const TRACKS: QuizTrack[] = ['weekly', 'monthly'];

const DISCIPLINE_STYLES: Record<
  Discipline,
  { icon: typeof Atom; color: string; bar: string }
> = {
  Physics: {
    icon: Atom,
    color: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500',
  },
  Chemistry: {
    icon: FlaskConical,
    color: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
  },
  Biology: {
    icon: Dna,
    color: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
  },
};

function formatPortalDate(ms: number): string {
  if (!ms) return '—';
  try {
    return new Date(ms).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });
  } catch {
    return '—';
  }
}

export function UserPortalSection({
  authUser,
  participant,
  accountLoading = false,
  staffPermissions,
  embedded = false,
  onBackToQuiz,
  onAuthUserChanged,
  onParticipantUpdated,
  onNavigate,
}: {
  authUser: User | null;
  participant: QuizParticipantRecord | null;
  accountLoading?: boolean;
  staffPermissions: StaffPermissions;
  embedded?: boolean;
  onBackToQuiz?: () => void;
  onAuthUserChanged: (user: User | null) => void;
  onParticipantUpdated: (
    saved: QuizParticipantRecord,
    signedUser?: User,
  ) => void;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}) {
  const [portalTab, setPortalTab] = useState<PortalTab>('overview');
  const [quizSettings, setQuizSettings] = useState<QuizSettingsRecord>(
    DEFAULT_QUIZ_SETTINGS,
  );
  const [customQuestions, setCustomQuestions] = useState<
    CustomQuizQuestionRecord[]
  >([]);
  const [attempts, setAttempts] = useState<QuizAttemptRecord[]>([]);
  const [attemptsLoading, setAttemptsLoading] = useState(false);
  const [staffDirectoryOpen, setStaffDirectoryOpen] = useState(false);

  const isComplete = hasCompleteQuizParticipantProfile(participant);

  useEffect(() => {
    const unsubSettings = subscribeQuizSettings(setQuizSettings);
    const unsubQuestions = subscribeCustomQuizQuestions(setCustomQuestions);
    return () => {
      unsubSettings();
      unsubQuestions();
    };
  }, []);

  // Give every signed-in registered user their own individual #portal/<id> URL only when standalone
  useEffect(() => {
    if (embedded || !authUser || !participant || !isComplete) return;
    const expectedHash = `#portal/${participant.username}`;
    if (
      window.location.hash.startsWith('#portal') &&
      window.location.hash !== expectedHash
    ) {
      window.history.replaceState(null, '', expectedHash);
    }
  }, [embedded, authUser, participant, isComplete]);

  useEffect(() => {
    if (!authUser || !participant || !isComplete) {
      setAttempts([]);
      setAttemptsLoading(false);
      return;
    }
    let active = true;
    setAttemptsLoading(true);
    fetchMyQuizAttempts(authUser.uid)
      .then((list) => {
        if (active) setAttempts(list);
      })
      .catch(() => {
        if (active) setAttempts([]);
      })
      .finally(() => {
        if (active) setAttemptsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authUser, participant?.uid, participant?.updatedAtMs, isComplete]);

  const allQuestions = useMemo<QuizQuestion[]>(
    () => [...QUIZ_QUESTIONS, ...customQuestions],
    [customQuestions],
  );

  const scopedQuestions = useMemo<QuizQuestion[]>(() => {
    if (!participant || !isComplete) return [];
    if (staffPermissions.isQuizStaff) return allQuestions;
    return allQuestions.filter((q) => q.category === participant.category);
  }, [allQuestions, isComplete, participant, staffPermissions.isQuizStaff]);

  const attemptByQuestionId = useMemo(() => {
    const map = new Map<string, QuizAttemptRecord>();
    for (const att of attempts) {
      map.set(att.questionId, att);
    }
    return map;
  }, [attempts]);

  const totalAttempted = useMemo(() => {
    if (!participant) return 0;
    return Math.max(
      attempts.filter((a) => scopedQuestions.some((q) => q.id === a.questionId))
        .length,
      participant.totalAttempted,
    );
  }, [attempts, participant, scopedQuestions]);

  const totalCorrect = useMemo(() => {
    if (!participant) return 0;
    const computed = scopedQuestions.reduce((acc, q) => {
      const att = attemptByQuestionId.get(q.id);
      if (!att) return acc;
      return att.isCorrect ? acc + 1 : acc;
    }, 0);
    return Math.max(computed, participant.totalCorrect);
  }, [attemptByQuestionId, participant, scopedQuestions]);

  const canRevealAnswers = Boolean(
    quizSettings.resultsPublished || participant?.resultApproved,
  );
  const accuracy =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  const quizTrackOverview = useMemo(() => {
    if (!participant) return [];
    const catsToShow: OlympiadCategory[] = staffPermissions.isQuizStaff
      ? ['Primary', 'Junior', 'Secondary']
      : [participant.category];
    const items: {
      key: string;
      track: QuizTrack;
      category: OlympiadCategory;
      total: number;
      solved: number;
      correct: number;
      participated: boolean;
      pct: number;
    }[] = [];
    for (const trk of TRACKS) {
      for (const cat of catsToShow) {
        const subset = allQuestions.filter(
          (q) => q.track === trk && q.category === cat,
        );
        if (subset.length === 0) continue;
        const solved = subset.filter((q) =>
          attemptByQuestionId.has(q.id),
        ).length;
        const correct = subset.filter(
          (q) => attemptByQuestionId.get(q.id)?.isCorrect,
        ).length;
        items.push({
          key: `${trk}-${cat}`,
          track: trk,
          category: cat,
          total: subset.length,
          solved,
          correct,
          participated: solved > 0,
          pct: Math.round(
            ((canRevealAnswers ? correct : solved) / subset.length) * 100,
          ),
        });
      }
    }
    return items;
  }, [
    allQuestions,
    attemptByQuestionId,
    canRevealAnswers,
    participant,
    staffPermissions.isQuizStaff,
  ]);

  const participatedQuizCount = useMemo(
    () => quizTrackOverview.filter((x) => x.participated).length,
    [quizTrackOverview],
  );

  const subjectOverview = useMemo(() => {
    return DISCIPLINES.map((disc) => {
      const subset = scopedQuestions.filter((q) => q.discipline === disc);
      const solved = subset.filter((q) => attemptByQuestionId.has(q.id)).length;
      const correct = subset.filter(
        (q) => attemptByQuestionId.get(q.id)?.isCorrect,
      ).length;
      const pct = Math.round(
        ((canRevealAnswers ? correct : solved) / Math.max(1, subset.length)) *
          100,
      );
      return {
        discipline: disc,
        total: subset.length,
        solved,
        correct,
        pct,
      };
    });
  }, [attemptByQuestionId, canRevealAnswers, scopedQuestions]);

  const notedAttempts = useMemo(() => {
    if (!participant || !canRevealAnswers) return [];
    const qMap = new Map(allQuestions.map((q) => [q.id, q]));
    return attempts
      .filter((a) => Boolean(a.moderatorNote?.trim()))
      .map((a) => {
        const rawQ = qMap.get(a.questionId);
        const localized = rawQ
          ? getLocalizedQuizQuestion(rawQ, participant.questionLanguage)
          : null;
        return {
          attempt: a,
          prompt: localized?.prompt ?? a.questionId,
          discipline: localized?.discipline ?? 'General',
        };
      });
  }, [allQuestions, attempts, canRevealAnswers, participant]);

  const roleBadgeLabel =
    staffPermissions.role === 'admin'
      ? 'Admin'
      : staffPermissions.role === 'manager'
        ? 'Manager'
        : staffPermissions.role === 'moderator'
          ? 'Moderator'
          : 'Participant';

  const innerContent = (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionEyebrow number="PORTAL" label="Personal Dashboard" />
          {embedded ? (
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {authUser && participant && isComplete ? (
                <>
                  {participant.name}&rsquo;s{' '}
                  <span className="text-gradient">Personal Portal</span>
                </>
              ) : (
                <>
                  Participant <span className="text-gradient">Portal</span>
                </>
              )}
            </h2>
          ) : (
            <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
              {authUser && participant && isComplete ? (
                <>
                  {participant.name}&rsquo;s{' '}
                  <span className="text-gradient">Personal Portal</span>
                </>
              ) : (
                <>
                  Participant <span className="text-gradient">Portal</span>
                </>
              )}
            </h1>
          )}
        </div>

        {authUser && participant && isComplete && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-primary/35 bg-primary/8 px-3 py-1.5 font-mono text-xs font-bold text-primary">
              <span>#{participant.username}</span>
            </span>
            <button
              type="button"
              onClick={() =>
                onBackToQuiz ? onBackToQuiz() : onNavigate('quiz-arena')
              }
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-xs hover:opacity-95"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{embedded ? 'Back to Quiz' : 'Go to Quiz Arena'}</span>
            </button>
          </div>
        )}
      </div>

        {accountLoading ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-card p-10 text-sm text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span>Loading your personal BdJSO portal...</span>
          </div>
        ) : !authUser || !participant || !isComplete ? (
          <QuizAccountSetupCard
            user={authUser}
            existingRecord={participant}
            defaultCategory="Junior"
            onSignedIn={(signed) => onAuthUserChanged(signed)}
            onSaved={(saved, signed) => {
              onParticipantUpdated(saved, signed);
              setPortalTab('overview');
            }}
          />
        ) : (
          <div className="space-y-6">
            {/* Separate Personal Identity Card */}
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
              <div className="flex flex-col justify-between gap-5 p-5 sm:p-7 lg:flex-row lg:items-center">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <ParticipantAvatarBox
                    avatarUrl={participant.avatarUrl}
                    name={participant.name}
                    size="lg"
                  />
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                        {participant.name}
                      </h2>
                      <span className="inline-flex items-center gap-1 rounded-md border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-bold text-primary">
                        ID #{participant.username}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase ${
                          staffPermissions.isQuizStaff
                            ? 'bg-indigo-600 text-white'
                            : 'bg-sky-600 text-white'
                        }`}
                      >
                        {staffPermissions.isQuizStaff ? (
                          <ShieldCheck className="h-3 w-3" />
                        ) : (
                          <UserCheck className="h-3 w-3" />
                        )}
                        <span>{roleBadgeLabel}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="font-mono text-foreground/90">
                        {participant.email}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GraduationCap className="h-3.5 w-3.5 text-primary" />
                        <span>
                          {participant.studentClass} ({participant.category}) ·{' '}
                          {participant.school}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Languages className="h-3.5 w-3.5 text-primary" />
                        <span>{participant.questionLanguage} Questions</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-primary" />
                        <span>
                          {[participant.district, participant.division]
                            .filter(Boolean)
                            .join(', ')}
                        </span>
                      </span>
                    </div>

                    {participant.bio && (
                      <p className="max-w-2xl text-xs italic text-muted-foreground">
                        “{participant.bio}”
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
                  <button
                    type="button"
                    onClick={() => setPortalTab('edit')}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary/40"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit Profile &amp; Photo</span>
                  </button>
                  {staffPermissions.isQuizStaff && (
                    <button
                      type="button"
                      onClick={() => setStaffDirectoryOpen(true)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:opacity-95"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>All Participants</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void signOutAccount()}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-semibold text-muted-foreground hover:border-rose-500/40 hover:text-rose-500"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {/* Portal Navigation Tabs */}
              <div className="flex flex-wrap items-center gap-2 border-t border-border bg-muted/30 px-5 py-3 sm:px-7">
                {(
                  [
                    {
                      id: 'overview' as PortalTab,
                      label: 'Personal Overview',
                      icon: LayoutDashboard,
                    },
                    {
                      id: 'profile' as PortalTab,
                      label: 'Full Registration Slip',
                      icon: UserIcon,
                    },
                    {
                      id: 'edit' as PortalTab,
                      label: 'Edit Profile & Photo',
                      icon: Edit3,
                    },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = portalTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPortalTab(t.id)}
                      className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground shadow-xs'
                          : 'bg-background text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {participant.status === 'blocked' && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-600 dark:text-rose-400">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  This account is currently blocked by an administrator.
                  Submissions and profile edits are disabled.
                </span>
              </div>
            )}

            {portalTab === 'overview' && (
              <div className="space-y-6">
                {/* KPI Overview Strip */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                  <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Quizzes Participated
                    </div>
                    <div className="mt-1.5 font-mono text-2xl font-bold text-foreground tabular-nums">
                      {participatedQuizCount}
                      <span className="text-sm font-medium text-muted-foreground">
                        /{quizTrackOverview.length}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      Category: {participant.category}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Questions Solved
                    </div>
                    <div className="mt-1.5 font-mono text-2xl font-bold text-foreground tabular-nums">
                      {totalAttempted}
                      <span className="text-sm font-medium text-muted-foreground">
                        /{scopedQuestions.length}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {attemptsLoading ? 'Syncing attempts...' : 'Locked on submit'}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                    <div className="text-[11px] font-medium text-muted-foreground">
                      {canRevealAnswers ? 'Approved Score' : 'Result Approval'}
                    </div>
                    {canRevealAnswers ? (
                      <>
                        <div className="mt-1.5 font-mono text-2xl font-bold text-primary tabular-nums">
                          {totalCorrect}
                          <span className="text-sm font-medium text-muted-foreground">
                            /{scopedQuestions.length}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          Accuracy: {totalAttempted > 0 ? `${accuracy}%` : '—'}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="mt-2 font-mono text-sm font-bold text-amber-600 dark:text-amber-400">
                          Pending Review
                        </div>
                        <div className="mt-1 text-[11px] text-muted-foreground">
                          Revealed after staff approval
                        </div>
                      </>
                    )}
                  </div>

                  <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                    <div className="text-[11px] font-medium text-muted-foreground">
                      Portal Activity
                    </div>
                    <div className="mt-1.5 font-mono text-2xl font-bold text-foreground tabular-nums">
                      {participant.loginCount}
                      <span className="ml-1 text-xs font-medium text-muted-foreground">
                        logins
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      Joined: {formatPortalDate(participant.createdAtMs)}
                    </div>
                  </div>
                </div>

                {/* Result Approval & Staff Notes Banner */}
                {canRevealAnswers ? (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div
                      className={`rounded-2xl border border-emerald-500/40 bg-emerald-500/8 p-5 ${
                        participant.adminRemark ? '' : 'md:col-span-2'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          <Eye className="h-3.5 w-3.5" />
                          <span>Official Result Approved</span>
                        </span>
                        {participant.resultApprovedByEmail && (
                          <span className="font-mono text-[11px] text-muted-foreground">
                            Approved by {participant.resultApprovedByEmail}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 font-display text-lg font-bold text-foreground">
                        {totalCorrect} correct out of {totalAttempted} solved (
                        {accuracy}% accuracy)
                      </div>
                      {quizSettings.adminComment && (
                        <p className="mt-2 whitespace-pre-wrap rounded-xl border border-emerald-500/25 bg-background/80 px-3.5 py-2.5 text-xs leading-relaxed text-foreground">
                          <strong className="text-emerald-700 dark:text-emerald-300">
                            Global Notice:{' '}
                          </strong>
                          {quizSettings.adminComment}
                        </p>
                      )}
                    </div>

                    {participant.adminRemark && (
                      <div className="rounded-2xl border border-primary/35 bg-primary/8 p-5">
                        <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                          <MessageSquareText className="h-3.5 w-3.5" />
                          <span>Personal Staff Note / মন্তব্য</span>
                        </div>
                        <p className="mt-2 whitespace-pre-wrap text-sm font-medium leading-relaxed text-foreground">
                          {participant.adminRemark}
                        </p>
                      </div>
                    )}
                  </div>
                ) : totalAttempted > 0 ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/8 p-5 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                      <div>
                        <div className="font-bold text-foreground">
                          Answers Saved ({totalAttempted} solved) — Awaiting
                          Admin / Manager / Moderator Approval
                        </div>
                        <p className="mt-0.5 text-muted-foreground">
                          Your quiz answers are locked and saved in the database.
                          Right answers, marks, and notes will unlock in this
                          overview once approved by quiz staff.
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-background px-3 py-1 font-mono text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                      <EyeOff className="h-3 w-3" />
                      <span>Pending</span>
                    </span>
                  </div>
                ) : null}

                {/* Per-Quiz & Subject Breakdown */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 rounded-3xl border border-border bg-card p-5 sm:p-6 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-foreground sm:text-lg">
                          Weekly &amp; Monthly Quiz Overview
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Questions tailored to your {participant.category}{' '}
                          category &amp; {participant.questionLanguage} language.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('quiz-arena')}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <span>Open Quiz Arena</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {quizTrackOverview.map((qs) => {
                        const TrackIcon =
                          qs.track === 'weekly' ? Calendar : CalendarDays;
                        return (
                          <div
                            key={qs.key}
                            className="flex flex-col justify-between rounded-2xl border border-border bg-muted/25 p-4"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-primary">
                                  <TrackIcon className="h-3.5 w-3.5" />
                                  <span>
                                    {qs.track === 'weekly'
                                      ? 'Weekly Quiz'
                                      : 'Monthly Quiz'}
                                  </span>
                                </div>
                                <div className="mt-0.5 text-sm font-bold text-foreground">
                                  {qs.category} Category
                                </div>
                              </div>
                              <span className="font-mono text-sm font-bold text-primary tabular-nums">
                                {canRevealAnswers
                                  ? `${qs.correct}/${qs.total}`
                                  : `${qs.solved}/${qs.total}`}
                              </span>
                            </div>

                            <div className="mt-3">
                              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                                <span>
                                  {qs.participated
                                    ? `${qs.solved} of ${qs.total} solved`
                                    : 'Not started yet'}
                                </span>
                                <span className="font-mono">{qs.pct}%</span>
                              </div>
                              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                <div
                                  className="h-full rounded-full bg-primary transition-all duration-300"
                                  style={{ width: `${qs.pct}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Subject Mastery Card */}
                  <div className="space-y-4 rounded-3xl border border-border bg-card p-5 sm:p-6 lg:col-span-5">
                    <div>
                      <h3 className="font-display text-base font-bold text-foreground sm:text-lg">
                        Subject Overview
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Progress across Physics, Chemistry &amp; Biology.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {subjectOverview.map((item) => {
                        const style = DISCIPLINE_STYLES[item.discipline];
                        const Icon = style.icon;
                        return (
                          <div key={item.discipline}>
                            <div className="flex items-center justify-between text-xs">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                                <Icon className={`h-4 w-4 ${style.color}`} />
                                <span>{item.discipline}</span>
                              </span>
                              <span className="font-mono text-xs font-bold text-muted-foreground tabular-nums">
                                {canRevealAnswers
                                  ? `${item.correct}/${item.total} marks`
                                  : `${item.solved}/${item.total} solved`}
                              </span>
                            </div>
                            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${style.bar}`}
                                style={{ width: `${item.pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-2xl border border-border bg-muted/25 p-3.5 text-xs">
                      <div className="flex items-center gap-2 font-semibold text-foreground">
                        <Award className="h-4 w-4 text-primary" />
                        <span>Active Role: {roleBadgeLabel}</span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        {staffPermissions.isQuizStaff
                          ? 'Your account has staff capabilities enabled on top of your Participant registration.'
                          : 'Your Participant account lets you join quizzes, track your overview, update your profile photo, and explore all BdJSO resources.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Per-Question Moderator Notes (Visible only after approval) */}
                {notedAttempts.length > 0 && (
                  <div className="space-y-3 rounded-3xl border border-border bg-card p-5 sm:p-6">
                    <div className="flex items-center gap-2 font-display text-base font-bold text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        Per-Question Moderator Notes ({notedAttempts.length})
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      {notedAttempts.map(({ attempt, prompt, discipline }) => {
                        const isWritten =
                          attempt.questionType === 'written' ||
                          Boolean(attempt.writtenAnswer);
                        const isPending =
                          isWritten && attempt.reviewStatus !== 'graded';
                        return (
                          <div
                            key={attempt.questionId}
                            className="rounded-2xl border border-border bg-muted/20 p-4 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase text-primary">
                              <span>
                                {attempt.track} · {discipline}
                                {isWritten ? ' · Written' : ''}
                              </span>
                              <span
                                className={
                                  isPending
                                    ? 'text-amber-600 dark:text-amber-400'
                                    : attempt.isCorrect
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-rose-500'
                                }
                              >
                                {isPending
                                  ? 'Pending Review'
                                  : attempt.isCorrect
                                    ? 'Correct'
                                    : 'Marked Wrong'}
                              </span>
                            </div>
                            <p className="mt-1.5 line-clamp-2 whitespace-pre-line font-semibold text-foreground">
                              {prompt}
                            </p>
                            {isWritten && attempt.writtenAnswer && (
                              <p className="mt-2 line-clamp-3 whitespace-pre-wrap rounded-xl border border-border/80 bg-card px-3 py-2 text-muted-foreground">
                                <strong className="text-foreground">Your Answer: </strong>
                                {attempt.writtenAnswer}
                              </p>
                            )}
                            <p className="mt-2 rounded-xl border border-border bg-background px-3 py-2 text-muted-foreground">
                              <strong className="text-foreground">Note: </strong>
                              {attempt.moderatorNote}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {portalTab === 'profile' && (
              <ParticipantProfileShowTable
                record={participant}
                resultsPublished={quizSettings.resultsPublished}
              />
            )}

            {portalTab === 'edit' && (
              <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
                <ParticipantProfileForm
                  user={authUser}
                  initialRecord={participant}
                  submitLabel="Save Profile & Photo"
                  onSaved={(updated, signed) => {
                    onParticipantUpdated(updated, signed);
                    setPortalTab('overview');
                  }}
                  onCancel={() => setPortalTab('overview')}
                />
              </div>
            )}
          </div>
        )}
    </>
  );

  const staffModal =
    authUser && participant && staffPermissions.isQuizStaff ? (
      <QuizAccountModal
        open={staffDirectoryOpen}
        initialTab="admin"
        user={authUser}
        participant={participant}
        staffPermissions={staffPermissions}
        allQuestions={allQuestions}
        resultsPublished={quizSettings.resultsPublished}
        adminGlobalComment={quizSettings.adminComment}
        onClose={() => setStaffDirectoryOpen(false)}
        onParticipantUpdated={(next) => onParticipantUpdated(next)}
      />
    ) : null;

  if (embedded) {
    return (
      <div id="user-portal" className="mt-6">
        {innerContent}
        {staffModal}
      </div>
    );
  }

  return (
    <section
      id="user-portal"
      className="relative border-b border-border bg-background py-8 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {innerContent}
      </div>
      {staffModal}
    </section>
  );
}
