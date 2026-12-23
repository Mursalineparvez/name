import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  MessageSquareText,
  Plus,
  Save,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import type {
  Discipline,
  OlympiadCategory,
  QuizQuestion,
  QuizQuestionType,
  QuizTrack,
} from '../data/bdjsoData';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  assignStaffRole,
  deleteCustomQuizQuestion,
  fetchAllQuizParticipantsForAdmin,
  fetchStaffDirectory,
  removeStaffRole,
  revokeStaffInvite,
  saveCustomQuizQuestion,
  saveQuizSettings,
  type AccountRole,
  type CustomQuizQuestionRecord,
  type QuizParticipantRecord,
  type QuizSettingsRecord,
  type StaffInviteRecord,
  type StaffMemberRecord,
  type StaffPermissions,
} from '../lib/firebase';

export type QuizAdminTab = 'settings' | 'questions' | 'roles';

const ROLE_META: Record<
  AccountRole,
  { label: string; badgeClass: string; summary: string }
> = {
  admin: {
    label: 'Admin',
    badgeClass:
      'border-rose-500/40 bg-rose-500/12 text-rose-600 dark:text-rose-400',
    summary:
      'Full access across the entire site: content, quiz management, grading, user fixes, emails, deletion, and Role assignments.',
  },
  manager: {
    label: 'Manager',
    badgeClass:
      'border-indigo-500/40 bg-indigo-500/12 text-indigo-600 dark:text-indigo-400',
    summary:
      'Can publish/edit site posts & banners, review team applications, add/remove quiz questions, fix user profile info, send emails via Gmail, and grade quizzes.',
  },
  moderator: {
    label: 'Moderator',
    badgeClass:
      'border-emerald-500/40 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
    summary:
      'Quiz-focused role: add/edit/remove quiz questions, manage quiz timing & result publishing, grade student answers & scores, and add remarks.',
  },
  participant: {
    label: 'Participant',
    badgeClass:
      'border-sky-500/40 bg-sky-500/12 text-sky-600 dark:text-sky-400',
    summary:
      'Registered student role: can register, participate in Weekly & Monthly quizzes, view own results, and browse the public website only.',
  },
};

function extractErrorMessage(err: unknown): string {
  if (!(err instanceof Error)) return 'Something went wrong. Please try again.';
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed && typeof parsed.error === 'string' && parsed.error) {
      if (parsed.error.includes('PERMISSION_DENIED')) {
        return 'Permission denied. Make sure your account has the required role.';
      }
      return parsed.error;
    }
  } catch {
    // Plain error
  }
  return err.message;
}

function toDatetimeLocalValue(raw: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 16);
  }
  const ms = Date.parse(trimmed);
  if (!Number.isFinite(ms)) return '';
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}

export function QuizAdminModal({
  open,
  initialTab = 'settings',
  adminUser,
  permissions,
  settings,
  customQuestions,
  builtInQuestions = [],
  builtInQuestionCount,
  onClose,
  onOpenUsersTab,
  onSettingsSaved,
}: {
  open: boolean;
  initialTab?: QuizAdminTab;
  adminUser: User;
  permissions: StaffPermissions;
  settings: QuizSettingsRecord;
  customQuestions: CustomQuizQuestionRecord[];
  builtInQuestions?: QuizQuestion[];
  builtInQuestionCount: number;
  onClose: () => void;
  onOpenUsersTab: () => void;
  onSettingsSaved: (next: QuizSettingsRecord) => void;
}) {
  const [tab, setTab] = useState<QuizAdminTab>(initialTab);

  // Settings form state
  const [durationMinutes, setDurationMinutes] = useState(
    String(settings.durationMinutes),
  );
  const [startsAt, setStartsAt] = useState(toDatetimeLocalValue(settings.startsAt));
  const [endsAt, setEndsAt] = useState(toDatetimeLocalValue(settings.endsAt));
  const [resultsPublished, setResultsPublished] = useState(
    settings.resultsPublished,
  );
  const [adminComment, setAdminComment] = useState(settings.adminComment);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState('');
  const [settingsError, setSettingsError] = useState('');

  // Questions form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [qTrack, setQTrack] = useState<QuizTrack>('weekly');
  const [qCategory, setQCategory] = useState<OlympiadCategory>('Junior');
  const [qDiscipline, setQDiscipline] = useState<Discipline>('Physics');
  const [qYearTag, setQYearTag] = useState('Staff · BdJSO 2026');
  const [qType, setQType] = useState<QuizQuestionType>('mcq');
  const [qPrompt, setQPrompt] = useState('');
  const [qOptions, setQOptions] = useState<[string, string, string, string]>([
    '',
    '',
    '',
    '',
  ]);
  const [qCorrectIndex, setQCorrectIndex] = useState(0);
  const [qModelAnswer, setQModelAnswer] = useState('');
  const [qExplanation, setQExplanation] = useState('');
  const [savingQuestion, setSavingQuestion] = useState(false);
  const [questionSuccess, setQuestionSuccess] = useState('');
  const [questionError, setQuestionError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<'All' | OlympiadCategory>('All');
  const [filterTrack, setFilterTrack] = useState<'All' | QuizTrack>('All');
  const [filterSource, setFilterSource] = useState<'all' | 'custom' | 'builtin'>('all');
  const [filterType, setFilterType] = useState<'all' | QuizQuestionType>('all');

  // Roles management state (Admin Only)
  const [staffMembers, setStaffMembers] = useState<StaffMemberRecord[]>([]);
  const [staffInvites, setStaffInvites] = useState<StaffInviteRecord[]>([]);
  const [knownParticipants, setKnownParticipants] = useState<QuizParticipantRecord[]>([]);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [rolesError, setRolesError] = useState('');
  const [rolesSuccess, setRolesSuccess] = useState('');
  const [roleEmailInput, setRoleEmailInput] = useState('');
  const [roleUidInput, setRoleUidInput] = useState('');
  const [roleSelection, setRoleSelection] = useState<AccountRole>('manager');
  const [assigningRole, setAssigningRole] = useState(false);
  const [busyRoleKey, setBusyRoleKey] = useState<string | null>(null);
  const [confirmRemoveKey, setConfirmRemoveKey] = useState<string | null>(null);
  const [participantSearch, setParticipantSearch] = useState('');

  const wasOpenRef = useRef(false);

  const loadRoleDirectory = useCallback(async () => {
    if (!permissions.isAdmin) return;
    setRolesLoading(true);
    setRolesError('');
    try {
      const [dir, usersList] = await Promise.all([
        fetchStaffDirectory(),
        fetchAllQuizParticipantsForAdmin().catch(() => [] as QuizParticipantRecord[]),
      ]);
      setStaffMembers(dir.members);
      setStaffInvites(dir.invites);
      setKnownParticipants(usersList);
    } catch (err) {
      setRolesError(extractErrorMessage(err));
    } finally {
      setRolesLoading(false);
    }
  }, [permissions.isAdmin]);

  useEffect(() => {
    if (!open) {
      wasOpenRef.current = false;
      return;
    }
    if (!wasOpenRef.current) {
      wasOpenRef.current = true;
      const safeTab: QuizAdminTab =
        initialTab === 'roles' && !permissions.isAdmin ? 'settings' : initialTab;
      setTab(safeTab);
      setDurationMinutes(String(settings.durationMinutes));
      setStartsAt(toDatetimeLocalValue(settings.startsAt));
      setEndsAt(toDatetimeLocalValue(settings.endsAt));
      setResultsPublished(settings.resultsPublished);
      setAdminComment(settings.adminComment);
      setSettingsError('');
      setSettingsSuccess('');
      setQuestionError('');
      setQuestionSuccess('');
      setConfirmDeleteId(null);
      setRolesError('');
      setRolesSuccess('');
      setConfirmRemoveKey(null);
    }
  }, [open, initialTab, settings, permissions.isAdmin]);

  useEffect(() => {
    if (open && tab === 'roles' && permissions.isAdmin) {
      void loadRoleDirectory();
    }
  }, [open, tab, permissions.isAdmin, loadRoleDirectory]);

  if (!open) return null;

  const activeRoleLabel = permissions.role
    ? ROLE_META[permissions.role].label
    : 'Staff';

  function resetQuestionForm() {
    setEditingId(null);
    setQTrack('weekly');
    setQCategory('Junior');
    setQDiscipline('Physics');
    setQYearTag('Staff · BdJSO 2026');
    setQType('mcq');
    setQPrompt('');
    setQOptions(['', '', '', '']);
    setQCorrectIndex(0);
    setQModelAnswer('');
    setQExplanation('');
  }

  function startEditQuestion(q: CustomQuizQuestionRecord) {
    setEditingId(q.id);
    setQTrack(q.track);
    setQCategory(q.category);
    setQDiscipline(q.discipline);
    setQYearTag(q.yearTag);
    setQType(q.questionType === 'written' ? 'written' : 'mcq');
    setQPrompt(q.prompt);
    setQOptions([q.options[0], q.options[1], q.options[2], q.options[3]]);
    setQCorrectIndex(q.correctIndex);
    setQModelAnswer(q.modelAnswer ?? '');
    setQExplanation(q.explanation);
    setQuestionError('');
    setQuestionSuccess('');
  }

  async function handleSaveSettings(
    e?: FormEvent,
    overridePublished?: boolean,
  ) {
    if (e) e.preventDefault();
    setSettingsError('');
    setSettingsSuccess('');
    setSavingSettings(true);
    const nextPublished =
      overridePublished !== undefined ? overridePublished : resultsPublished;

    try {
      const saved = await saveQuizSettings(adminUser, {
        durationMinutes: Number(durationMinutes) || 5,
        startsAt,
        endsAt,
        resultsPublished: nextPublished,
        publishedAt:
          nextPublished && settings.resultsPublished
            ? settings.publishedAt
            : undefined,
        adminComment,
      });
      setResultsPublished(saved.resultsPublished);
      onSettingsSaved(saved);
      setSettingsSuccess(
        overridePublished !== undefined
          ? saved.resultsPublished
            ? 'Results published! Participants can now see right answers, scores, and your comment on their dashboard.'
            : 'Results hidden! Right answers are now hidden until you publish again.'
          : 'Quiz timing, result settings, and comment saved.',
      );
    } catch (err) {
      setSettingsError(extractErrorMessage(err));
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSaveQuestion(e: FormEvent) {
    e.preventDefault();
    setQuestionError('');
    setQuestionSuccess('');
    setSavingQuestion(true);
    try {
      await saveCustomQuizQuestion(adminUser, {
        id: editingId ?? undefined,
        track: qTrack,
        category: qCategory,
        discipline: qDiscipline,
        yearTag: qYearTag,
        questionType: qType,
        prompt: qPrompt,
        options: qOptions,
        correctIndex: qCorrectIndex,
        modelAnswer: qType === 'written' ? qModelAnswer : undefined,
        explanation: qExplanation,
      });
      setQuestionSuccess(
        editingId
          ? 'Question updated successfully.'
          : 'New quiz question added to the Quiz Arena.',
      );
      resetQuestionForm();
    } catch (err) {
      setQuestionError(extractErrorMessage(err));
    } finally {
      setSavingQuestion(false);
    }
  }

  async function handleDeleteQuestion(id: string) {
    setDeletingId(id);
    setQuestionError('');
    setQuestionSuccess('');
    try {
      await deleteCustomQuizQuestion(id);
      if (editingId === id) {
        resetQuestionForm();
      }
      setConfirmDeleteId(null);
      setQuestionSuccess('Question removed from the Quiz Arena.');
    } catch (err) {
      setQuestionError(extractErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  }

  async function handleAssignRoleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!permissions.isAdmin) return;
    setRolesError('');
    setRolesSuccess('');
    setAssigningRole(true);

    const normalizedEmail = roleEmailInput.trim().toLowerCase();
    const matchedParticipant = knownParticipants.find(
      (p) => p.email.trim().toLowerCase() === normalizedEmail,
    );
    const matchedStaff = staffMembers.find(
      (m) => m.email.trim().toLowerCase() === normalizedEmail,
    );
    const matchedInvite = staffInvites.find(
      (i) => i.email.trim().toLowerCase() === normalizedEmail,
    );
    const resolvedUid =
      roleUidInput.trim() || matchedParticipant?.uid || matchedStaff?.uid || '';

    try {
      if (roleSelection === 'participant') {
        if (normalizedEmail === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
          throw new Error(
            'The primary bootstrapped Admin account cannot be changed to Participant.',
          );
        }
        if (matchedStaff) {
          await removeStaffRole(matchedStaff.uid);
        } else if (resolvedUid && staffMembers.some((m) => m.uid === resolvedUid)) {
          await removeStaffRole(resolvedUid);
        }
        if (matchedInvite) {
          await revokeStaffInvite(matchedInvite.email);
        }
        setRoleEmailInput('');
        setRoleUidInput('');
        setRolesSuccess(
          `Set ${normalizedEmail} to Participant (Quiz participation, registration & website viewing only).`,
        );
        await loadRoleDirectory();
      } else {
        const isRegisteredParticipant = Boolean(
          matchedParticipant ||
            (resolvedUid && knownParticipants.some((p) => p.uid === resolvedUid)),
        );
        if (!isRegisteredParticipant || !resolvedUid) {
          throw new Error(
            `No registered Participant found for "${normalizedEmail}". Every user must register as a Participant first before Admin can assign a Manager, Moderator, or Admin role.`,
          );
        }
        const result = await assignStaffRole(adminUser, {
          uid: resolvedUid,
          email: matchedParticipant?.email || normalizedEmail,
          role: roleSelection,
        });
        setRoleEmailInput('');
        setRoleUidInput('');
        setRolesSuccess(
          `Assigned "${ROLE_META[result.role].label}" role to registered participant ${result.email}.`,
        );
        await loadRoleDirectory();
      }
    } catch (err) {
      setRolesError(extractErrorMessage(err));
    } finally {
      setAssigningRole(false);
    }
  }

  async function handleChangeMemberRole(
    member: StaffMemberRecord,
    nextRole: AccountRole,
  ) {
    if (!permissions.isAdmin) return;
    setBusyRoleKey(`member:${member.uid}`);
    setRolesError('');
    setRolesSuccess('');
    try {
      if (nextRole === 'participant') {
        await removeStaffRole(member.uid);
        setStaffMembers((prev) => prev.filter((m) => m.uid !== member.uid));
        setRolesSuccess(
          `Set ${member.email || member.uid} to Participant (Quiz & registration only).`,
        );
      } else {
        await assignStaffRole(adminUser, {
          uid: member.uid,
          email: member.email,
          role: nextRole,
        });
        setStaffMembers((prev) =>
          prev.map((m) => (m.uid === member.uid ? { ...m, role: nextRole } : m)),
        );
        setRolesSuccess(
          `Updated ${member.email || member.uid} to ${ROLE_META[nextRole].label}.`,
        );
      }
    } catch (err) {
      setRolesError(extractErrorMessage(err));
    } finally {
      setBusyRoleKey(null);
    }
  }

  async function handlePromoteParticipant(
    participantRec: QuizParticipantRecord,
    nextRole: AccountRole,
  ) {
    if (!permissions.isAdmin || nextRole === 'participant') return;
    setBusyRoleKey(`participant:${participantRec.uid}`);
    setRolesError('');
    setRolesSuccess('');
    try {
      await assignStaffRole(adminUser, {
        uid: participantRec.uid,
        email: participantRec.email,
        role: nextRole,
      });
      setRolesSuccess(
        `Promoted ${participantRec.name} (${participantRec.email}) to ${ROLE_META[nextRole].label}.`,
      );
      await loadRoleDirectory();
    } catch (err) {
      setRolesError(extractErrorMessage(err));
    } finally {
      setBusyRoleKey(null);
    }
  }

  async function handleRemoveMemberRole(member: StaffMemberRecord) {
    if (!permissions.isAdmin) return;
    setBusyRoleKey(`member:${member.uid}`);
    setRolesError('');
    setRolesSuccess('');
    try {
      await removeStaffRole(member.uid);
      setStaffMembers((prev) => prev.filter((m) => m.uid !== member.uid));
      setConfirmRemoveKey(null);
      setRolesSuccess(
        `Removed staff role for ${member.email || member.uid} (reverted to Participant).`,
      );
    } catch (err) {
      setRolesError(extractErrorMessage(err));
    } finally {
      setBusyRoleKey(null);
    }
  }

  async function handleRevokeInvite(invite: StaffInviteRecord) {
    if (!permissions.isAdmin) return;
    setBusyRoleKey(`invite:${invite.email}`);
    setRolesError('');
    setRolesSuccess('');
    try {
      await revokeStaffInvite(invite.email);
      setStaffInvites((prev) => prev.filter((i) => i.email !== invite.email));
      setConfirmRemoveKey(null);
      setRolesSuccess(`Revoked pending invite for ${invite.email}.`);
    } catch (err) {
      setRolesError(extractErrorMessage(err));
    } finally {
      setBusyRoleKey(null);
    }
  }

  const staffUidSet = new Set(staffMembers.map((m) => m.uid));
  const staffEmailSet = new Set([
    BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase(),
    ...staffMembers.map((m) => m.email.trim().toLowerCase()),
  ]);
  const participantOnlyList = knownParticipants.filter(
    (p) =>
      !staffUidSet.has(p.uid) &&
      !staffEmailSet.has(p.email.trim().toLowerCase()),
  );
  const filteredParticipantsOnly = participantSearch.trim()
    ? participantOnlyList.filter((p) => {
        const q = participantSearch.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.email.toLowerCase().includes(q) ||
          p.username.toLowerCase().includes(q)
        );
      })
    : participantOnlyList;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Quiz Management Console"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              <span>Quiz Staff Console</span>
              <span aria-hidden="true">·</span>
              <span>Role: {activeRoleLabel}</span>
            </div>
            <h3 className="truncate font-display text-base font-bold text-foreground sm:text-lg">
              {tab === 'roles'
                ? 'Role Management (Admin / Manager / Moderator / Participant)'
                : 'Timing, Questions & Result Publishing'}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('settings')}
              className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab === 'settings'
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-background text-foreground hover:border-primary/40'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Timing &amp; Result</span>
            </button>

            <button
              type="button"
              onClick={() => setTab('questions')}
              className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab === 'questions'
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-background text-foreground hover:border-primary/40'
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Questions ({customQuestions.length})</span>
            </button>

            {permissions.isAdmin && (
              <button
                type="button"
                onClick={() => setTab('roles')}
                className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'roles'
                    ? 'bg-rose-600 text-white'
                    : 'border border-border bg-background text-foreground hover:border-rose-500/40'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Staff Roles</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenUsersTab();
              }}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Users className="h-3.5 w-3.5" />
              <span>
                {permissions.isManagerOrAdmin
                  ? 'Users, Mail & Grading'
                  : 'Users & Grading'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {tab === 'settings' && (
            <form onSubmit={(e) => void handleSaveSettings(e)} className="space-y-5">
              {settingsError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  {settingsError}
                </div>
              )}
              {settingsSuccess && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{settingsSuccess}</span>
                </div>
              )}

              {/* Result Publication Toggle Card */}
              <div
                className={`rounded-2xl border p-4 sm:p-5 ${
                  resultsPublished
                    ? 'border-emerald-500/45 bg-emerald-500/8'
                    : 'border-amber-500/45 bg-amber-500/8'
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                      {resultsPublished ? (
                        <Eye className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      )}
                      <span>
                        {resultsPublished
                          ? 'Results Published (Answers Visible)'
                          : 'Results Hidden (Answers Kept Secret)'}
                      </span>
                    </div>
                    <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
                      {resultsPublished
                        ? 'Global Results are Published: ALL participants can see right/wrong answers, explanations, exact scores, and your official note on their Quiz Dashboard.'
                        : 'Answers are saved silently without showing right/wrong answers. Admin, Manager, or Moderator can publish globally here OR approve individual participants with a custom note inside Users & Grading.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={savingSettings}
                    onClick={() => void handleSaveSettings(undefined, !resultsPublished)}
                    className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-90 disabled:opacity-60 whitespace-nowrap ${
                      resultsPublished ? 'bg-amber-600' : 'bg-emerald-600'
                    }`}
                  >
                    {savingSettings ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : resultsPublished ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                    <span>
                      {resultsPublished ? 'Hide Results Again' : 'Publish Result Now'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Quiz Timing Controls */}
              <div className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Quiz Timing &amp; Schedule Window</span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground">
                      Timer Duration (Minutes)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={180}
                      required
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                    />
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Used by the Sprint Countdown Clock (1–180 min).
                    </p>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label className="text-xs font-semibold text-foreground">
                        Start Date &amp; Time
                      </label>
                      {startsAt && (
                        <button
                          type="button"
                          onClick={() => setStartsAt('')}
                          className="cursor-pointer text-[11px] font-medium text-muted-foreground hover:text-rose-500"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <input
                      type="datetime-local"
                      value={startsAt}
                      onChange={(e) => setStartsAt(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3 py-2.5 font-mono text-xs text-foreground focus:border-primary focus:outline-none sm:text-sm"
                    />
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Optional — lock quiz until this time.
                    </p>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label className="text-xs font-semibold text-foreground">
                        End Date &amp; Time
                      </label>
                      {endsAt && (
                        <button
                          type="button"
                          onClick={() => setEndsAt('')}
                          className="cursor-pointer text-[11px] font-medium text-muted-foreground hover:text-rose-500"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <input
                      type="datetime-local"
                      value={endsAt}
                      onChange={(e) => setEndsAt(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3 py-2.5 font-mono text-xs text-foreground focus:border-primary focus:outline-none sm:text-sm"
                    />
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Optional — close submissions after this time.
                    </p>
                  </div>
                </div>
              </div>

              {/* Global Comment (মন্তব্য) */}
              <div className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <MessageSquareText className="h-4 w-4 text-primary" />
                    <span>Official Comment / মন্তব্য (Global Result Notice)</span>
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {adminComment.length}/1000
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={adminComment}
                  onChange={(e) => setAdminComment(e.target.value)}
                  placeholder="Write an official remark, congratulations message, or feedback shown on every participant's dashboard once results are published..."
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
                <p className="text-[11px] text-muted-foreground">
                  To grade individual questions, fix user details, or send remarks/emails, click{' '}
                  <strong className="text-foreground">
                    {permissions.isManagerOrAdmin ? 'Users, Mail & Grading' : 'Users & Grading'}
                  </strong>{' '}
                  above.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] cursor-pointer items-center rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/40"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-primary px-6 py-2 text-xs font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {savingSettings ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  <span>Save Timing &amp; Settings</span>
                </button>
              </div>
            </form>
          )}

          {tab === 'questions' && (
            <div className="space-y-6">
              {questionError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  {questionError}
                </div>
              )}
              {questionSuccess && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{questionSuccess}</span>
                </div>
              )}

              {/* Add / Edit Form */}
              <form
                onSubmit={(e) => void handleSaveQuestion(e)}
                className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-display text-sm font-bold text-foreground sm:text-base">
                      {editingId ? 'Edit Custom Quiz Question' : 'Add New Quiz Question'}
                    </h4>
                    <p className="text-[11px] text-muted-foreground">
                      Total question bank: {builtInQuestionCount} built-in +{' '}
                      {customQuestions.length} staff-added questions.
                    </p>
                  </div>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetQuestionForm}
                      className="cursor-pointer rounded-lg border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-foreground">
                      Track
                    </label>
                    <select
                      value={qTrack}
                      onChange={(e) => setQTrack(e.target.value as QuizTrack)}
                      className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="weekly">Weekly Quiz</option>
                      <option value="monthly">Monthly Quiz</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-foreground">
                      Category
                    </label>
                    <select
                      value={qCategory}
                      onChange={(e) =>
                        setQCategory(e.target.value as OlympiadCategory)
                      }
                      className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="Primary">Primary (Class 3–5)</option>
                      <option value="Junior">Junior (Class 6–8)</option>
                      <option value="Secondary">Secondary (Class 9–11)</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-foreground">
                      Subject
                    </label>
                    <select
                      value={qDiscipline}
                      onChange={(e) =>
                        setQDiscipline(e.target.value as Discipline)
                      }
                      className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Biology">Biology</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-foreground">
                      Tag / Round
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={qYearTag}
                      onChange={(e) => setQYearTag(e.target.value)}
                      placeholder="e.g. Week 4 · 2026"
                      className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                {/* Question Format Toggle (MCQ vs Written) */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-foreground">
                    Question Type / প্রশ্নের ধরন
                  </div>
                  <div className="inline-flex rounded-xl border border-border bg-background p-1">
                    <button
                      type="button"
                      onClick={() => setQType('mcq')}
                      className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        qType === 'mcq'
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      MCQ (Multiple Choice)
                    </button>
                    <button
                      type="button"
                      onClick={() => setQType('written')}
                      className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        qType === 'written'
                          ? 'bg-amber-600 text-white'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Written (লিখিত প্রশ্ন)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-foreground">
                    Question Prompt <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    minLength={5}
                    maxLength={1000}
                    value={qPrompt}
                    onChange={(e) => setQPrompt(e.target.value)}
                    placeholder="Write Bangla on line 1 and English on line 2 (e.g. বাংলা প্রশ্ন\nEnglish question) to auto-deliver by language..."
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Tip: Separate Bangla &amp; English lines so participants automatically see their chosen registration language.
                  </p>
                </div>

                {qType === 'mcq' ? (
                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold text-foreground">
                      Answer Options (Select the radio button for the right answer)
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {[0, 1, 2, 3].map((idx) => (
                        <div
                          key={idx}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2 transition-colors ${
                            qCorrectIndex === idx
                              ? 'border-emerald-500/60 bg-emerald-500/8'
                              : 'border-border bg-background'
                          }`}
                        >
                          <input
                            type="radio"
                            name="adminCorrectOption"
                            checked={qCorrectIndex === idx}
                            onChange={() => setQCorrectIndex(idx)}
                            aria-label={`Mark option ${String.fromCharCode(65 + idx)} as correct`}
                            className="h-4 w-4 cursor-pointer accent-emerald-600"
                          />
                          <span className="font-mono text-xs font-bold text-muted-foreground">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <input
                            type="text"
                            required
                            maxLength={300}
                            value={qOptions[idx]}
                            onChange={(e) => {
                              const next: [string, string, string, string] = [
                                qOptions[0],
                                qOptions[1],
                                qOptions[2],
                                qOptions[3],
                              ];
                              next[idx] = e.target.value;
                              setQOptions(next);
                            }}
                            placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                            className="w-full bg-transparent text-xs text-foreground focus:outline-none sm:text-sm"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 rounded-2xl border border-amber-500/35 bg-amber-500/6 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-[11px] font-semibold text-foreground">
                        Reference / Model Answer (নমুনা উত্তর — Staff grading &amp; post-approval view)
                      </label>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {qModelAnswer.length}/2000
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      maxLength={2000}
                      value={qModelAnswer}
                      onChange={(e) => setQModelAnswer(e.target.value)}
                      placeholder="Write the expected/model written answer (separate Bangla & English lines if bilingual). Participants won't see this until results are approved."
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:border-amber-500 focus:outline-none sm:text-sm"
                    />
                    <p className="text-[11px] text-muted-foreground">
                      Participants will type and submit a written answer (up to 3,000 characters), which stays Pending until Admin, Manager, or Moderator grades it.
                    </p>
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-foreground">
                    Explanation (Revealed once results are published)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={1500}
                    value={qExplanation}
                    onChange={(e) => setQExplanation(e.target.value)}
                    placeholder="Optional short explanation of why the answer is correct..."
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingQuestion}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {savingQuestion ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : editingId ? (
                      <Save className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    <span>{editingId ? 'Update Question' : 'Add Question'}</span>
                  </button>
                </div>
              </form>

              {/* Full Category Question Bank Browser (Custom + Built-in) */}
              {(() => {
                const customIdSet = new Set(customQuestions.map((q) => q.id));
                const combinedQuestions: (QuizQuestion & { isCustom: boolean })[] = [
                  ...customQuestions.map((q) => ({ ...q, isCustom: true })),
                  ...builtInQuestions
                    .filter((q) => !customIdSet.has(q.id))
                    .map((q) => ({ ...q, isCustom: false })),
                ];
                const filteredBank = combinedQuestions.filter((q) => {
                  const matchCat =
                    filterCategory === 'All' || q.category === filterCategory;
                  const matchTrack =
                    filterTrack === 'All' || q.track === filterTrack;
                  const matchSource =
                    filterSource === 'all' ||
                    (filterSource === 'custom' && q.isCustom) ||
                    (filterSource === 'builtin' && !q.isCustom);
                  const qIsWritten = q.questionType === 'written';
                  const matchType =
                    filterType === 'all' ||
                    (filterType === 'written' && qIsWritten) ||
                    (filterType === 'mcq' && !qIsWritten);
                  return matchCat && matchTrack && matchSource && matchType;
                });

                return (
                  <div className="space-y-3">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <h4 className="font-display text-sm font-bold text-foreground">
                        All Category Questions ({filteredBank.length} / {combinedQuestions.length})
                      </h4>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <div
                          className="flex flex-wrap items-center gap-0.5 rounded-lg bg-muted/70 p-0.5"
                          role="group"
                          aria-label="Filter questions by category"
                        >
                          {(['All', 'Primary', 'Junior', 'Secondary'] as const).map(
                            (cat) => (
                              <button
                                key={cat}
                                type="button"
                                onClick={() => setFilterCategory(cat)}
                                className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                                  filterCategory === cat
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                                }`}
                              >
                                {cat}
                              </button>
                            ),
                          )}
                        </div>
                        <select
                          aria-label="Filter questions by track"
                          value={filterTrack}
                          onChange={(e) =>
                            setFilterTrack(e.target.value as 'All' | QuizTrack)
                          }
                          className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="All">All Tracks</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                        </select>
                        <select
                          aria-label="Filter questions by source"
                          value={filterSource}
                          onChange={(e) =>
                            setFilterSource(
                              e.target.value as 'all' | 'custom' | 'builtin',
                            )
                          }
                          className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="all">Custom + Built-in</option>
                          <option value="custom">Staff-Added ({customQuestions.length})</option>
                          <option value="builtin">Built-in ({builtInQuestions.length})</option>
                        </select>
                        <select
                          aria-label="Filter questions by type"
                          value={filterType}
                          onChange={(e) =>
                            setFilterType(
                              e.target.value as 'all' | QuizQuestionType,
                            )
                          }
                          className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="all">MCQ + Written</option>
                          <option value="mcq">MCQ Only</option>
                          <option value="written">Written Only</option>
                        </select>
                      </div>
                    </div>

                    {filteredBank.length === 0 ? (
                      <div className="rounded-2xl border border-border bg-card p-6 text-center text-xs text-muted-foreground">
                        No questions match the selected category and track filters.
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {filteredBank.map((q) => {
                          const customRef = q.isCustom
                            ? customQuestions.find((c) => c.id === q.id)
                            : undefined;
                          return (
                            <div
                              key={q.id}
                              className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-start"
                            >
                              <div className="min-w-0 flex-1 space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                  <span className="text-primary">{q.track}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-foreground">{q.category}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{q.discipline}</span>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={
                                      q.questionType === 'written'
                                        ? 'rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-700 dark:text-amber-300'
                                        : 'rounded bg-muted px-1.5 py-0.5 text-muted-foreground'
                                    }
                                  >
                                    {q.questionType === 'written' ? 'Written' : 'MCQ'}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{q.yearTag}</span>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={
                                      q.isCustom
                                        ? 'text-indigo-600 dark:text-indigo-400'
                                        : 'text-muted-foreground'
                                    }
                                  >
                                    {q.isCustom ? 'Staff-Added' : 'Built-in'}
                                  </span>
                                </div>
                                <p className="whitespace-pre-line text-xs font-semibold leading-snug text-foreground sm:text-sm">
                                  {q.prompt}
                                </p>
                                {q.questionType === 'written' ? (
                                  <p className="whitespace-pre-line text-[11px] text-amber-700 dark:text-amber-300">
                                    Model Answer:{' '}
                                    {q.modelAnswer
                                      ? q.modelAnswer.slice(0, 220) +
                                        (q.modelAnswer.length > 220 ? '…' : '')
                                      : 'Manual staff grading (no model answer set)'}
                                  </p>
                                ) : (
                                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                                    Correct: {String.fromCharCode(65 + q.correctIndex)} —{' '}
                                    {q.options[q.correctIndex]}
                                  </p>
                                )}
                              </div>

                              {customRef && (
                                <div className="flex shrink-0 items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => startEditQuestion(customRef)}
                                    className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-border bg-background px-3 py-1 text-[11px] font-semibold text-foreground hover:border-primary/40"
                                  >
                                    <Edit3 className="h-3.5 w-3.5" />
                                    <span>Edit</span>
                                  </button>

                                  {confirmDeleteId === customRef.id ? (
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        disabled={deletingId === customRef.id}
                                        onClick={() =>
                                          void handleDeleteQuestion(customRef.id)
                                        }
                                        className="inline-flex min-h-[34px] cursor-pointer items-center rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-50"
                                      >
                                        {deletingId === customRef.id ? (
                                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        ) : (
                                          'Delete'
                                        )}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteId(null)}
                                        className="inline-flex min-h-[34px] cursor-pointer items-center rounded-lg border border-border px-2.5 py-1 text-[11px] font-semibold text-foreground"
                                      >
                                        No
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(customRef.id)}
                                      className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                      <span>Remove</span>
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {tab === 'roles' && permissions.isAdmin && (
            <div className="space-y-6">
              {rolesError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  {rolesError}
                </div>
              )}
              {rolesSuccess && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{rolesSuccess}</span>
                </div>
              )}

              {/* Role Permission Guide (All 4 Roles) */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {(
                  ['admin', 'manager', 'moderator', 'participant'] as AccountRole[]
                ).map((r) => (
                  <div
                    key={r}
                    className="rounded-2xl border border-border bg-card p-3.5"
                  >
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${ROLE_META[r].badgeClass}`}
                    >
                      {ROLE_META[r].label}
                    </span>
                    <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                      {ROLE_META[r].summary}
                    </p>
                  </div>
                ))}
              </div>

              {/* Assign Role Form */}
              <form
                onSubmit={(e) => void handleAssignRoleSubmit(e)}
                className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
                    <UserPlus className="h-4 w-4 text-primary" />
                    <span>Promote Registered Participant to Staff Role</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Every user must register as a Participant first. Select a
                    registered Participant below (or enter their registered
                    email) to assign Moderator, Manager, or Admin.
                  </p>
                </div>

                {knownParticipants.length > 0 && (
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-muted-foreground">
                      Select Registered Participant
                    </label>
                    <select
                      value={roleUidInput}
                      onChange={(e) => {
                        const uid = e.target.value;
                        setRoleUidInput(uid);
                        const match = knownParticipants.find((p) => p.uid === uid);
                        if (match) {
                          setRoleEmailInput(match.email);
                        }
                      }}
                      className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="">
                        — Select a registered Participant (required first) —
                      </option>
                      {knownParticipants.map((p) => (
                        <option key={p.uid} value={p.uid}>
                          {p.name} ({p.email}) — #{p.username}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
                  <div className="sm:col-span-6">
                    <label className="mb-1 block text-xs font-semibold text-foreground">
                      Registered Participant Email *
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={120}
                      value={roleEmailInput}
                      onChange={(e) => {
                        setRoleEmailInput(e.target.value);
                        setRoleUidInput('');
                      }}
                      placeholder="participant@example.com"
                      className="min-h-[40px] w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-foreground">
                      Role *
                    </label>
                    <select
                      value={roleSelection}
                      onChange={(e) =>
                        setRoleSelection(e.target.value as AccountRole)
                      }
                      className="min-h-[40px] w-full rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground focus:border-primary focus:outline-none sm:text-sm"
                    >
                      <option value="admin">Admin</option>
                      <option value="manager">Manager</option>
                      <option value="moderator">Moderator</option>
                      <option value="participant">Participant (Quiz Only)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      disabled={assigningRole}
                      className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
                    >
                      {assigningRole ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ShieldCheck className="h-4 w-4" />
                      )}
                      <span>Save Role</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Current Active Staff List */}
              {rolesLoading ? (
                <div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin text-primary" />
                  <span>Loading staff &amp; participant roles...</span>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-2.5">
                    <h4 className="font-display text-sm font-bold text-foreground">
                      Active Staff Members ({staffMembers.length + 1})
                    </h4>

                    {/* Bootstrapped Primary Admin */}
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/5 px-4 py-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-xs font-bold text-foreground sm:text-sm">
                            {BOOTSTRAPPED_ADMIN_EMAIL}
                          </span>
                          <span
                            className={`inline-flex rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${ROLE_META.admin.badgeClass}`}
                          >
                            Primary Admin
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                          Root owner account · Locked
                        </p>
                      </div>
                    </div>

                    {staffMembers
                      .filter(
                        (m) =>
                          m.email.toLowerCase() !==
                          BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase(),
                      )
                      .map((member) => {
                        const rowKey = `member:${member.uid}`;
                        const busy = busyRoleKey === rowKey;
                        return (
                          <div
                            key={member.uid}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="truncate text-xs font-bold text-foreground sm:text-sm">
                                  {member.email || member.uid}
                                </span>
                                <span
                                  className={`inline-flex rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${ROLE_META[member.role].badgeClass}`}
                                >
                                  {ROLE_META[member.role].label}
                                </span>
                              </div>
                              <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                                UID: {member.uid}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                disabled={busy}
                                value={member.role}
                                onChange={(e) =>
                                  void handleChangeMemberRole(
                                    member,
                                    e.target.value as AccountRole,
                                  )
                                }
                                aria-label={`Change role for ${member.email || member.uid}`}
                                className="min-h-[34px] rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground focus:border-primary focus:outline-none disabled:opacity-50"
                              >
                                <option value="admin">Admin</option>
                                <option value="manager">Manager</option>
                                <option value="moderator">Moderator</option>
                                <option value="participant">Participant (Quiz Only)</option>
                              </select>

                              {confirmRemoveKey === rowKey ? (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() => void handleRemoveMemberRole(member)}
                                    className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11px] font-bold text-white disabled:opacity-50"
                                  >
                                    Revert
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmRemoveKey(null)}
                                    className="cursor-pointer rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-semibold text-foreground"
                                  >
                                    No
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => setConfirmRemoveKey(rowKey)}
                                  className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-400"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Remove</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>

                  {/* Pending Invites */}
                  {staffInvites.length > 0 && (
                    <div className="space-y-2.5 border-t border-border pt-4">
                      <h4 className="font-display text-sm font-bold text-foreground">
                        Pending Role Invites ({staffInvites.length})
                      </h4>
                      <p className="text-[11px] text-muted-foreground">
                        These roles activate automatically the moment the invited user signs in with Google.
                      </p>
                      {staffInvites.map((invite) => {
                        const rowKey = `invite:${invite.email}`;
                        const busy = busyRoleKey === rowKey;
                        return (
                          <div
                            key={invite.email}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-border bg-card/70 px-4 py-3"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="truncate text-xs font-bold text-foreground sm:text-sm">
                                  {invite.email}
                                </span>
                                <span
                                  className={`inline-flex rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${ROLE_META[invite.role].badgeClass}`}
                                >
                                  Pending: {ROLE_META[invite.role].label}
                                </span>
                              </div>
                              <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                                Invited by {invite.addedByEmail || invite.addedBy}
                              </p>
                            </div>

                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleRevokeInvite(invite)}
                              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Revoke</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Registered Participants Roster */}
                  <div className="space-y-2.5 border-t border-border pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm font-bold text-foreground">
                          Registered Participants ({participantOnlyList.length})
                        </h4>
                        <p className="text-[11px] text-muted-foreground">
                          Standard registered accounts — can register, participate in quizzes, and browse the website only.
                        </p>
                      </div>
                      {participantOnlyList.length > 0 && (
                        <input
                          type="search"
                          value={participantSearch}
                          onChange={(e) => setParticipantSearch(e.target.value)}
                          placeholder="Filter participants..."
                          className="min-h-[34px] w-full rounded-lg border border-border bg-background px-3 py-1 text-xs text-foreground focus:border-primary focus:outline-none sm:w-52"
                        />
                      )}
                    </div>

                    {filteredParticipantsOnly.length === 0 ? (
                      <div className="rounded-2xl border border-border bg-card p-5 text-center text-xs text-muted-foreground">
                        {participantOnlyList.length === 0
                          ? 'No Participant-only registrations loaded yet.'
                          : 'No matching participants found.'}
                      </div>
                    ) : (
                      <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                        {filteredParticipantsOnly.map((p) => {
                          const rowKey = `participant:${p.uid}`;
                          const busy = busyRoleKey === rowKey;
                          return (
                            <div
                              key={p.uid}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-2.5"
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="truncate text-xs font-bold text-foreground sm:text-sm">
                                    {p.name}
                                  </span>
                                  <span
                                    className={`inline-flex rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${ROLE_META.participant.badgeClass}`}
                                  >
                                    Participant
                                  </span>
                                  <span className="font-mono text-[11px] text-muted-foreground">
                                    #{p.username}
                                  </span>
                                </div>
                                <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                                  {p.email} · {p.category}
                                </p>
                              </div>

                              <select
                                disabled={busy}
                                value="participant"
                                onChange={(e) =>
                                  void handlePromoteParticipant(
                                    p,
                                    e.target.value as AccountRole,
                                  )
                                }
                                aria-label={`Change role for participant ${p.name}`}
                                className="min-h-[34px] rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground focus:border-primary focus:outline-none disabled:opacity-50"
                              >
                                <option value="participant">Participant (Quiz Only)</option>
                                <option value="moderator">Promote: Moderator</option>
                                <option value="manager">Promote: Manager</option>
                                <option value="admin">Promote: Admin</option>
                              </select>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
