import { useEffect, useRef, useState, type FormEvent } from 'react';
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
  SlidersHorizontal,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import type {
  Discipline,
  OlympiadCategory,
  QuizTrack,
} from '../data/bdjsoData';
import {
  deleteCustomQuizQuestion,
  saveCustomQuizQuestion,
  saveQuizSettings,
  type CustomQuizQuestionRecord,
  type QuizSettingsRecord,
} from '../lib/firebase';

export type QuizAdminTab = 'settings' | 'questions';

function extractErrorMessage(err: unknown): string {
  if (!(err instanceof Error)) return 'Something went wrong. Please try again.';
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed && typeof parsed.error === 'string' && parsed.error) {
      if (parsed.error.includes('PERMISSION_DENIED')) {
        return 'Permission denied. Make sure you are signed in as an admin.';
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
  settings,
  customQuestions,
  builtInQuestionCount,
  onClose,
  onOpenUsersTab,
  onSettingsSaved,
}: {
  open: boolean;
  initialTab?: QuizAdminTab;
  adminUser: User;
  settings: QuizSettingsRecord;
  customQuestions: CustomQuizQuestionRecord[];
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
  const [qYearTag, setQYearTag] = useState('Admin · BdJSO 2026');
  const [qPrompt, setQPrompt] = useState('');
  const [qOptions, setQOptions] = useState<[string, string, string, string]>([
    '',
    '',
    '',
    '',
  ]);
  const [qCorrectIndex, setQCorrectIndex] = useState(0);
  const [qExplanation, setQExplanation] = useState('');
  const [savingQuestion, setSavingQuestion] = useState(false);
  const [questionSuccess, setQuestionSuccess] = useState('');
  const [questionError, setQuestionError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!open) {
      wasOpenRef.current = false;
      return;
    }
    if (!wasOpenRef.current) {
      wasOpenRef.current = true;
      setTab(initialTab);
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
    }
  }, [open, initialTab, settings]);

  if (!open) return null;

  function resetQuestionForm() {
    setEditingId(null);
    setQTrack('weekly');
    setQCategory('Junior');
    setQDiscipline('Physics');
    setQYearTag('Admin · BdJSO 2026');
    setQPrompt('');
    setQOptions(['', '', '', '']);
    setQCorrectIndex(0);
    setQExplanation('');
  }

  function startEditQuestion(q: CustomQuizQuestionRecord) {
    setEditingId(q.id);
    setQTrack(q.track);
    setQCategory(q.category);
    setQDiscipline(q.discipline);
    setQYearTag(q.yearTag);
    setQPrompt(q.prompt);
    setQOptions([q.options[0], q.options[1], q.options[2], q.options[3]]);
    setQCorrectIndex(q.correctIndex);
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
        prompt: qPrompt,
        options: qOptions,
        correctIndex: qCorrectIndex,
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Quiz Admin Management"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-4">
          <div className="min-w-0">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              Quiz Admin Console
            </div>
            <h3 className="truncate font-display text-base font-bold text-foreground sm:text-lg">
              Timing, Questions &amp; Result Publishing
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

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenUsersTab();
              }}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Users className="h-3.5 w-3.5" />
              <span>Users &amp; Remarks</span>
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
                        ? 'Participants can see right/wrong answers, explanations, exact scores, and your comment directly on their Quiz Dashboard.'
                        : 'When participants submit an answer, the right answer is NOT shown immediately. Click "Publish Result Now" whenever you are ready to reveal answers and scores.'}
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

              {/* Global Admin Comment (মন্তব্য) */}
              <div className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <MessageSquareText className="h-4 w-4 text-primary" />
                    <span>Admin Comment / মন্তব্য (Global Result Notice)</span>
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
                  To write a personal remark for a specific student, click{' '}
                  <strong className="text-foreground">Users &amp; Remarks</strong>{' '}
                  above and open that participant&apos;s profile.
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
                      {customQuestions.length} admin-added questions.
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

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-foreground">
                    Question Prompt <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    minLength={5}
                    maxLength={1000}
                    value={qPrompt}
                    onChange={(e) => setQPrompt(e.target.value)}
                    placeholder="Write the science quiz question here..."
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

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

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-foreground">
                    Explanation (Revealed only after admin publishes results)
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

              {/* Custom Questions List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold text-foreground">
                    Admin-Added Questions ({customQuestions.length})
                  </h4>
                </div>

                {customQuestions.length === 0 ? (
                  <div className="rounded-2xl border border-border bg-card p-6 text-center text-xs text-muted-foreground">
                    No custom questions added yet. Use the form above to add new
                    Weekly or Monthly questions.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {customQuestions.map((q) => (
                      <div
                        key={q.id}
                        className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-start"
                      >
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            <span className="text-primary">{q.track}</span>
                            <span aria-hidden="true">·</span>
                            <span>{q.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{q.discipline}</span>
                            <span aria-hidden="true">·</span>
                            <span>{q.yearTag}</span>
                          </div>
                          <p className="text-xs font-semibold leading-snug text-foreground sm:text-sm">
                            {q.prompt}
                          </p>
                          <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                            Correct: {String.fromCharCode(65 + q.correctIndex)} —{' '}
                            {q.options[q.correctIndex]}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startEditQuestion(q)}
                            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-border bg-background px-3 py-1 text-[11px] font-semibold text-foreground hover:border-primary/40"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>

                          {confirmDeleteId === q.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={deletingId === q.id}
                                onClick={() => void handleDeleteQuestion(q.id)}
                                className="inline-flex min-h-[34px] cursor-pointer items-center rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-50"
                              >
                                {deletingId === q.id ? (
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
                              onClick={() => setConfirmDeleteId(q.id)}
                              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Remove</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
