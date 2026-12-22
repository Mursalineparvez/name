import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  Check,
  Edit3,
  ExternalLink,
  LayoutDashboard,
  Loader2,
  LogOut,
  X,
} from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/bdjsoData';
import {
  hasCompleteQuizParticipantProfile,
  signOutAccount,
  type QuizMedium,
  type QuizParticipantRecord,
} from '../lib/firebase';
import {
  ParticipantLoginForm,
  ParticipantProfileForm,
  ParticipantProfileShowTable,
} from './QuizAccountPanel';

export interface RegistrationRecord {
  registrationId: string;
  fullName: string;
  institution: string;
  district: string;
  studentClass: string;
  birthYear: number;
  medium: QuizMedium;
  questionLanguage: 'Bangla' | 'English';
  email: string;
  phone: string;
  category: string;
  ijsoEligible: boolean;
  submittedAt: string;
}

export function quizParticipantToRegistrationRecord(
  p: QuizParticipantRecord,
): RegistrationRecord {
  const parsedYear = Number(p.dateOfBirth?.slice(0, 4));
  const birthYear =
    !Number.isNaN(parsedYear) && parsedYear >= 1995 && parsedYear <= 2025
      ? parsedYear
      : 2012;
  const catLabel =
    p.category === 'Primary'
      ? 'Primary (Class 3–5)'
      : p.category === 'Junior'
        ? 'Junior (Class 6–8)'
        : 'Secondary / Special (Class 9–11)';

  return {
    registrationId: p.username,
    fullName: p.name,
    institution: p.school,
    district: p.district,
    studentClass: p.studentClass,
    birthYear,
    medium: p.medium,
    questionLanguage: p.questionLanguage,
    email: p.email,
    phone: p.mobile,
    category: catLabel,
    ijsoEligible: birthYear >= 2011,
    submittedAt: p.createdAtMs
      ? new Date(p.createdAtMs).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })
      : '',
  };
}

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
  authUser: User | null;
  quizParticipant: QuizParticipantRecord | null;
  accountLoading?: boolean;
  onAuthUserChanged: (user: User | null) => void;
  onQuizParticipantSaved: (
    record: QuizParticipantRecord,
    signedUser?: User,
  ) => void;
  onOpenQuizArena?: () => void;
  onOpenPortal?: () => void;
  onOpenPayment?: () => void;
}

export function RegistrationModal({
  open,
  onClose,
  authUser,
  quizParticipant,
  accountLoading = false,
  onAuthUserChanged,
  onQuizParticipantSaved,
  onOpenQuizArena,
  onOpenPortal,
  onOpenPayment,
}: RegistrationModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [authMode, setAuthMode] = useState<'register' | 'login'>('register');

  useEffect(() => {
    if (!open) {
      setIsEditing(false);
      setAuthMode('register');
    }
  }, [open]);

  if (!open) return null;

  const isComplete = hasCompleteQuizParticipantProfile(quizParticipant);
  const showSavedSlip = Boolean(quizParticipant && isComplete && !isEditing);
  const activeMode = authUser || isEditing ? 'register' : authMode;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-card p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              12th BdJSO Digital Portal · Free Registration
            </p>
            <h2
              id="reg-modal-title"
              className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl"
            >
              {showSavedSlip
                ? 'Participant Registration & Personal Portal Slip'
                : activeMode === 'login'
                  ? 'Login to Your BdJSO Participant Portal'
                  : 'Full Student Registration Form'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-primary/25 bg-primary/8 px-4 py-2.5 text-xs">
          <span className="text-foreground">
            Official National Exam Portal:{' '}
            <strong className="font-mono">online.bdjso.org</strong>
          </span>
          <a
            href={OFFICIAL_RESOURCES.registrationUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            <span>Open Official Site</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {accountLoading ? (
          <div className="mt-6 flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-muted/20 p-8 text-xs text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span>Loading your BdJSO participant database record...</span>
          </div>
        ) : showSavedSlip && quizParticipant ? (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-600 dark:text-emerald-400">
                <Check className="h-4 w-4 shrink-0" />
                <span>Full Registration Saved in Cloud Database</span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-foreground">
                ID #{quizParticipant.username} · {quizParticipant.category}
              </span>
            </div>

            <ParticipantProfileShowTable record={quizParticipant} />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit Registration Details</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    void signOutAccount();
                  }}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:border-rose-500/40 hover:text-rose-500"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Switch Account</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onOpenPortal && (
                  <button
                    type="button"
                    onClick={onOpenPortal}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-xs hover:opacity-95"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span>Open My Portal</span>
                  </button>
                )}
                {onOpenQuizArena && (
                  <button
                    type="button"
                    onClick={onOpenQuizArena}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-xs hover:opacity-95"
                  >
                    <span>Open Quiz Arena</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
                {onOpenPayment && (
                  <button
                    type="button"
                    onClick={onOpenPayment}
                    className="min-h-[40px] cursor-pointer rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Order Solution Books
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[40px] cursor-pointer rounded-full border border-border px-5 py-2 text-xs font-semibold text-foreground hover:border-primary/40"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {!authUser && !isEditing && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-muted/25 px-4 py-2.5">
                <span className="text-xs font-medium text-muted-foreground">
                  {activeMode === 'register'
                    ? 'Register as Participant with your email, password & profile photo.'
                    : 'Sign in with your registered email & password.'}
                </span>
                <div className="inline-flex rounded-xl border border-border bg-background p-1">
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold ${
                      authMode === 'register'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Register
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold ${
                      authMode === 'login'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Login
                  </button>
                </div>
              </div>
            )}

            {activeMode === 'login' ? (
              <ParticipantLoginForm
                onSignedIn={(signed) => onAuthUserChanged(signed)}
                onSwitchToRegister={() => setAuthMode('register')}
              />
            ) : (
              <>
                <div className="rounded-2xl border border-border bg-muted/25 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                  Every user registers as a{' '}
                  <strong className="text-foreground">Participant</strong> first.
                  Complete all student fields below—auto 8-digit ID, Class &amp;
                  locked category, Bangla/English question language, present
                  address, and profile photo—to unlock your individual portal.
                </div>

                <ParticipantProfileForm
                  user={authUser}
                  initialRecord={quizParticipant}
                  submitLabel={
                    quizParticipant
                      ? 'Update Registration Details'
                      : authUser
                        ? 'Complete Full Registration'
                        : 'Register as Participant'
                  }
                  onSignedIn={(signed) => onAuthUserChanged(signed)}
                  onSwitchToLogin={() => setAuthMode('login')}
                  onSaved={(saved, signed) => {
                    setIsEditing(false);
                    onQuizParticipantSaved(saved, signed);
                  }}
                  onCancel={
                    quizParticipant && isComplete
                      ? () => setIsEditing(false)
                      : onClose
                  }
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
