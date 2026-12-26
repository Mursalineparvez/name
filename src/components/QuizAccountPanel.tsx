import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  GraduationCap,
  ImagePlus,
  KeyRound,
  Languages,
  List,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  MessageSquareText,
  Monitor,
  PenLine,
  Save,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Tablet,
  Trash2,
  User as UserIcon,
  UserCheck,
  X,
} from 'lucide-react';
import type {
  OlympiadCategory,
  QuestionLanguage,
  QuizQuestion,
  QuizTrack,
} from '../data/bdjsoData';
import {
  CLASS_SUGGESTIONS,
  detectCategoryFromClass,
  findDivisionForDistrict,
  getDistrictsForDivision,
  getThanasForDistrict,
} from '../data/bangladeshGeoData';
import { compressAvatarImageFile } from '../lib/avatarUpload';
import {
  captureParticipationTelemetry,
  prefetchParticipationTelemetry,
} from '../lib/clientTelemetry';
import {
  approveQuizParticipantResultByStaff,
  BANGLADESH_DIVISIONS,
  clearCachedGmailAccessToken,
  deleteQuizParticipantByAdmin,
  fetchAllQuizParticipantsForAdmin,
  fetchLatestTelemetryForStaffUsers,
  fetchMyQuizAttempts,
  fetchParticipantTelemetryForStaff,
  formatFirebaseAuthError,
  getCachedGmailAccessToken,
  getDhakaYearMonthCode,
  getPermissionsForRole,
  markQuizAttemptByStaff,
  previewNextQuizParticipantId,
  registerParticipantWithEmailAndPassword,
  saveMyQuizParticipant,
  sendParticipantPasswordReset,
  signInParticipantWithEmailAndPassword,
  signInWithGoogle,
  signInWithGoogleForGmail,
  signOutAccount,
  updateParticipantScoreByStaff,
  updateQuizParticipantInfoByManager,
  updateQuizParticipantRemarkByAdmin,
  updateQuizParticipantStatusByAdmin,
  type BangladeshDivision,
  type QuizAttemptRecord,
  type QuizGender,
  type QuizMedium,
  type QuizParticipantRecord,
  type QuizTelemetryRecord,
  type SaveQuizParticipantInput,
  type StaffPermissions,
} from '../lib/firebase';
import {
  buildMailtoUrl,
  MailAuthExpiredError,
  sendGmailMessage,
} from '../lib/googleMail';

export const QUIZ_MEDIUM_OPTIONS: QuizMedium[] = [
  'Bangla Medium',
  'English Version',
  'English Medium',
];

const CATEGORY_OPTIONS: { value: OlympiadCategory; label: string }[] = [
  { value: 'Primary', label: 'Primary (Class 3–5)' },
  { value: 'Junior', label: 'Junior (Class 6–8)' },
  { value: 'Secondary', label: 'Secondary (Class 9–11 & SSC)' },
];

function extractReadableError(err: unknown): string {
  if (!(err instanceof Error)) return 'Something went wrong. Please try again.';
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed && typeof parsed.error === 'string' && parsed.error) {
      if (parsed.error.includes('PERMISSION_DENIED')) {
        return 'Permission denied while accessing this record.';
      }
      return parsed.error;
    }
  } catch {
    // Plain error string
  }
  return err.message;
}

function formatDateTime(ms: number): string {
  if (!ms) return '—';
  try {
    return new Date(ms).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

export function ParticipantAvatarBox({
  avatarUrl,
  name,
  size = 'lg',
}: {
  avatarUrl: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const dimClass =
    size === 'sm'
      ? 'h-9 w-9 rounded-lg'
      : size === 'md'
        ? 'h-12 w-12 rounded-xl'
        : 'h-28 w-28 rounded-xl';
  const iconClass =
    size === 'sm' ? 'h-4 w-4' : size === 'md' ? 'h-6 w-6' : 'h-14 w-14';

  useEffect(() => {
    setImgFailed(false);
  }, [avatarUrl]);

  if (avatarUrl && !imgFailed) {
    return (
      <img
        src={avatarUrl}
        alt={name || 'Participant avatar'}
        onError={() => setImgFailed(true)}
        className={`${dimClass} shrink-0 border border-border object-cover shadow-xs`}
      />
    );
  }

  return (
    <div
      className={`${dimClass} flex shrink-0 items-center justify-center border border-sky-500/30 bg-linear-to-br from-sky-500 to-blue-600 text-white shadow-xs`}
      aria-hidden="true"
    >
      <UserIcon className={iconClass} />
    </div>
  );
}

export interface ParticipantFormProps {
  user: User | null;
  initialRecord?: QuizParticipantRecord | null;
  defaultCategory?: OlympiadCategory;
  isManagerEdit?: boolean;
  submitLabel: string;
  onSignedIn?: (user: User) => void;
  onSwitchToLogin?: () => void;
  onSaved: (saved: QuizParticipantRecord, signedUser?: User) => void;
  onCancel?: () => void;
}

export function ParticipantProfileForm({
  user,
  initialRecord,
  defaultCategory = 'Junior',
  isManagerEdit = false,
  submitLabel,
  onSignedIn,
  onSwitchToLogin,
  onSaved,
  onCancel,
}: ParticipantFormProps) {
  const currentPeriod = useMemo(() => getDhakaYearMonthCode(), []);
  const [previewId, setPreviewId] = useState(
    initialRecord?.username ?? `${currentPeriod}••••`,
  );

  useEffect(() => {
    if (!isManagerEdit) {
      void prefetchParticipationTelemetry();
    }
  }, [isManagerEdit]);

  useEffect(() => {
    if (initialRecord?.username) {
      setPreviewId(initialRecord.username);
      return;
    }
    let active = true;
    previewNextQuizParticipantId()
      .then((nextId) => {
        if (active) setPreviewId(nextId);
      })
      .catch(() => {
        if (active) setPreviewId(`${currentPeriod}••••`);
      });
    return () => {
      active = false;
    };
  }, [initialRecord?.username, user?.uid, currentPeriod]);

  const [email, setEmail] = useState(
    initialRecord?.email ?? (isManagerEdit ? '' : user?.email ?? ''),
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState(
    initialRecord?.name ?? (isManagerEdit ? '' : user?.displayName ?? ''),
  );
  const [mobile, setMobile] = useState(initialRecord?.mobile ?? '');
  const [gender, setGender] = useState<QuizGender>(
    initialRecord?.gender ?? 'Male',
  );
  const [dateOfBirth, setDateOfBirth] = useState(
    initialRecord?.dateOfBirth ?? '',
  );
  const [studentClass, setStudentClass] = useState(
    initialRecord?.studentClass ?? '',
  );
  const [manualCategory, setManualCategory] = useState<OlympiadCategory>(
    initialRecord?.category ?? defaultCategory,
  );
  const [medium, setMedium] = useState<QuizMedium>(
    initialRecord?.medium ?? 'Bangla Medium',
  );
  const [questionLanguage, setQuestionLanguage] = useState<QuestionLanguage>(
    initialRecord?.questionLanguage ?? 'Bangla',
  );
  const [school, setSchool] = useState(initialRecord?.school ?? '');
  const [division, setDivision] = useState<BangladeshDivision | ''>(
    initialRecord?.division ?? '',
  );
  const [district, setDistrict] = useState(initialRecord?.district ?? '');
  const [thana, setThana] = useState(initialRecord?.thana ?? '');
  const [areaName, setAreaName] = useState(
    initialRecord?.areaName || initialRecord?.address || '',
  );
  const [bio, setBio] = useState(initialRecord?.bio ?? '');
  const [avatarUrl, setAvatarUrl] = useState(
    initialRecord?.avatarUrl ?? (isManagerEdit ? '' : user?.photoURL ?? ''),
  );
  const [showUrlOption, setShowUrlOption] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Fill user email / name / photo only if user has not entered anything yet
  useEffect(() => {
    if (isManagerEdit || !user) return;
    if (user.email) {
      setEmail((prev) => (prev.trim() ? prev : user.email ?? ''));
    }
    if (user.displayName) {
      setName((prev) => (prev.trim() ? prev : user.displayName ?? ''));
    }
    if (user.photoURL) {
      setAvatarUrl((prev) => (prev.trim() ? prev : user.photoURL ?? ''));
    }
  }, [isManagerEdit, user]);

  const autoDetectedCategory = useMemo(
    () => detectCategoryFromClass(studentClass),
    [studentClass],
  );
  const category: OlympiadCategory = isManagerEdit
    ? manualCategory
    : autoDetectedCategory ?? initialRecord?.category ?? defaultCategory;
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const needsNewEmailAccount = !isManagerEdit && !user;
  const passwordsMismatch =
    needsNewEmailAccount &&
    confirmPassword.length > 0 &&
    password !== confirmPassword;

  const availableDistricts = useMemo(() => {
    if (!division) return [];
    const list = getDistrictsForDivision(division);
    if (district && !list.includes(district) && !findDivisionForDistrict(district)) {
      return [district, ...list];
    }
    return list;
  }, [division, district]);

  const availableThanas = useMemo(() => {
    if (!division || !district) return [];
    const list = getThanasForDistrict(division, district);
    if (thana && !list.includes(thana)) {
      return [thana, ...list];
    }
    return list;
  }, [division, district, thana]);

  function handleClassChange(value: string) {
    setStudentClass(value);
    if (isManagerEdit) {
      const detected = detectCategoryFromClass(value);
      if (detected) setManualCategory(detected);
    }
  }

  function handleDivisionChange(nextDiv: BangladeshDivision | '') {
    setDivision(nextDiv);
    setDistrict('');
    setThana('');
  }

  function handleDistrictChange(nextDistrict: string) {
    setDistrict(nextDistrict);
    setThana('');
  }

  async function handleAvatarFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg('');
    setUploadingPhoto(true);
    try {
      const dataUrl = await compressAvatarImageFile(file);
      setAvatarUrl(dataUrl);
    } catch (err) {
      setErrorMsg(extractReadableError(err));
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (needsNewEmailAccount) {
      const cleanEmail = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setErrorMsg('Please enter a valid email address for your account.');
        return;
      }
      if (password.length < 6) {
        setErrorMsg('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Password and Confirm Password do not match.');
        return;
      }
    }

    if (name.trim().length < 2) {
      setErrorMsg('Full Name must be at least 2 characters.');
      return;
    }
    if (mobile.trim().length < 6) {
      setErrorMsg('Please enter a valid mobile number (at least 6 characters).');
      return;
    }
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(dateOfBirth.trim())) {
      setErrorMsg('Please select your valid Date Of Birth.');
      return;
    }
    if (!isManagerEdit && !autoDetectedCategory) {
      setErrorMsg(
        'Please enter a valid Class (e.g. Class 3–5, Class 6–8, Class 9–11, SSC) to auto-select your category.',
      );
      return;
    }
    if (school.trim().length < 2) {
      setErrorMsg('Please enter your School / Institution name.');
      return;
    }
    if (!division) {
      setErrorMsg('Please select a Division.');
      return;
    }
    if (district.trim().length < 2 || thana.trim().length < 2 || areaName.trim().length < 2) {
      setErrorMsg('Please complete District, Thana / Upazila, and Area.');
      return;
    }

    setSaving(true);
    try {
      let activeUser = user;
      if (!isManagerEdit && !activeUser) {
        activeUser = await registerParticipantWithEmailAndPassword({
          email: email.trim().toLowerCase(),
          password,
          displayName: name.trim(),
        });
        onSignedIn?.(activeUser);
      }

      const telemetry =
        !isManagerEdit ? await captureParticipationTelemetry(750) : undefined;

      const payload: SaveQuizParticipantInput = {
        name,
        mobile,
        gender,
        dateOfBirth,
        division,
        district,
        thana,
        areaName,
        studentClass,
        school,
        bio,
        avatarUrl,
        category: isManagerEdit ? manualCategory : autoDetectedCategory!,
        medium,
        questionLanguage,
        telemetry,
      };

      const saved =
        isManagerEdit && initialRecord
          ? await updateQuizParticipantInfoByManager(initialRecord.uid, payload)
          : await saveMyQuizParticipant(activeUser!, payload);
      onSaved(saved, activeUser ?? undefined);
    } catch (err) {
      setErrorMsg(extractReadableError(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {errorMsg}
        </div>
      )}

      {/* Profile Picture Upload & Account Status */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center">
        <ParticipantAvatarBox avatarUrl={avatarUrl.trim()} name={name} size="lg" />
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-foreground">
                Profile Photo (Upload Picture)
              </div>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Upload your photo directly from phone or computer (auto-resized).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(e) => void handleAvatarFileChange(e)}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadingPhoto || saving}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-xs hover:opacity-95 disabled:opacity-60"
              >
                {uploadingPhoto ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <ImagePlus className="h-3.5 w-3.5" />
                )}
                <span>
                  {uploadingPhoto
                    ? 'Processing...'
                    : avatarUrl
                      ? 'Change Photo'
                      : 'Upload Photo'}
                </span>
              </button>
              {avatarUrl && (
                <button
                  type="button"
                  disabled={uploadingPhoto || saving}
                  onClick={() => setAvatarUrl('')}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:border-rose-500/40 hover:text-rose-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowUrlOption((prev) => !prev)}
                className="cursor-pointer text-[11px] font-semibold text-primary hover:underline"
              >
                {showUrlOption ? 'Hide URL' : 'Or use image URL'}
              </button>
            </div>
          </div>

          {showUrlOption && (
            <input
              type="url"
              value={avatarUrl.startsWith('data:image/') ? '' : avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://example.com/photo.jpg"
              maxLength={500}
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          )}

          {isManagerEdit && initialRecord ? (
            <div className="rounded-xl border border-border bg-background/80 px-3 py-2 text-xs text-muted-foreground">
              Editing participant account email:{' '}
              <span className="font-mono font-semibold text-foreground">
                {initialRecord.email}
              </span>
            </div>
          ) : user ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background/80 px-3 py-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="text-muted-foreground">Account Email:</span>
                <span className="font-mono font-semibold text-foreground">
                  {user.email}
                </span>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase text-primary">
                {initialRecord?.role ?? 'Participant'}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Email + Password + Confirm Password Credentials (New Participant Registration) */}
      {needsNewEmailAccount && (
        <div className="space-y-4 rounded-2xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Account Login Credentials (Participant Only)
              </span>
            </div>
            {onSwitchToLogin && (
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="cursor-pointer text-xs font-semibold text-primary hover:underline"
              >
                Already registered? Login instead
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-3 md:col-span-1">
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                Your Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                maxLength={120}
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full rounded-xl border border-border bg-background py-2.5 pr-10 pl-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex w-9 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                Confirm Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className={`w-full rounded-xl border bg-background py-2.5 pr-10 pl-3.5 text-sm text-foreground focus:outline-none ${
                    passwordsMismatch
                      ? 'border-rose-500 focus:border-rose-500'
                      : 'border-border focus:border-primary'
                  }`}
                />
                <button
                  type="button"
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex w-9 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {passwordsMismatch && (
                <p className="mt-1 text-[11px] font-medium text-rose-500">
                  Passwords do not match.
                </p>
              )}
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground">
            Every account registers as a{' '}
            <strong className="text-foreground">Participant</strong>. Admins can
            later promote registered Participants to Moderator or Manager.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 flex items-center justify-between text-xs font-semibold text-foreground">
            <span>Participant ID (8-Digit Auto)</span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-primary">
              <Lock className="h-3 w-3" />
              Auto
            </span>
          </label>
          <div
            aria-live="polite"
            className="flex min-h-[42px] w-full items-center justify-between rounded-xl border border-primary/40 bg-primary/8 px-3.5 py-2.5 font-mono text-sm font-bold tracking-wider text-foreground select-all"
          >
            <span>{initialRecord ? initialRecord.username : previewId}</span>
            <Lock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {initialRecord
              ? 'Permanent unique ID assigned to this account.'
              : `Next available ${currentPeriod} + 4-digit serial (0001–9999). Final unique ID is locked on registration and never duplicated.`}
          </p>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Md. Mursaline Parvez"
            minLength={2}
            maxLength={100}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">
            Mobile Number <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="e.g. 8801XXXXXXXXX"
            minLength={6}
            maxLength={24}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">
            Gender <span className="text-rose-500">*</span>
          </label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as QuizGender)}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">
            Date Of Birth <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            required
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">
            Class <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            list="bdjso-class-suggestions"
            value={studentClass}
            onChange={(e) => handleClassChange(e.target.value)}
            placeholder="e.g. Class 4, Class 8, Class 10, SSC"
            minLength={1}
            maxLength={40}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
          <datalist id="bdjso-class-suggestions">
            {CLASS_SUGGESTIONS.map((cls) => (
              <option key={cls} value={cls} />
            ))}
          </datalist>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {autoDetectedCategory ? (
              <span className="font-semibold text-primary">
                Detected category: {autoDetectedCategory}
              </span>
            ) : (
              'Type class (e.g. 5, Class 8, SSC) to auto-select category.'
            )}
          </p>
        </div>

        <div>
          <label className="mb-1.5 flex items-center justify-between text-xs font-semibold text-foreground">
            <span>
              {isManagerEdit ? 'Quiz Category (Manager Override)' : 'Quiz Category (Auto-selected)'}
            </span>
            {!isManagerEdit && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-primary">
                <Lock className="h-3 w-3" />
                Locked
              </span>
            )}
          </label>
          {isManagerEdit ? (
            <select
              value={manualCategory}
              onChange={(e) =>
                setManualCategory(e.target.value as OlympiadCategory)
              }
              className="w-full rounded-xl border border-primary/40 bg-primary/5 px-3.5 py-2.5 text-sm font-semibold text-foreground focus:border-primary focus:outline-none"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <div
              aria-live="polite"
              className={`flex min-h-[42px] w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm select-none ${
                autoDetectedCategory
                  ? 'border-primary/40 bg-primary/8 font-semibold text-foreground'
                  : 'border-border bg-muted/45 text-muted-foreground'
              }`}
            >
              <span>
                {autoDetectedCategory
                  ? CATEGORY_OPTIONS.find((opt) => opt.value === autoDetectedCategory)
                      ?.label ?? category
                  : 'Enter Class first (auto-detected)'}
              </span>
              <Lock
                className={`h-3.5 w-3.5 shrink-0 ${
                  autoDetectedCategory ? 'text-primary' : 'text-muted-foreground/70'
                }`}
                aria-hidden="true"
              />
            </div>
          )}
          <p className="mt-1 text-[11px] text-muted-foreground">
            {isManagerEdit
              ? 'Updates automatically when Class changes, or override manually.'
              : 'Automatically set from your Class (cannot be changed manually).'}
          </p>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-foreground">
            School / Institution <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            placeholder="e.g. Dhaka Residential Model College"
            minLength={2}
            maxLength={160}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <GraduationCap className="h-3.5 w-3.5 text-primary" />
            <span>
              School Curriculum Medium <span className="text-rose-500">*</span>
            </span>
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {QUIZ_MEDIUM_OPTIONS.map((opt) => {
              const active = medium === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setMedium(opt)}
                  className={`flex min-h-[42px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary/30'
                      : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  <span>{opt}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground">
            <Languages className="h-3.5 w-3.5 text-primary" />
            <span>
              Preferred Question Language (প্রশ্নের ভাষা){' '}
              <span className="text-rose-500">*</span>
            </span>
          </label>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {(
              [
                {
                  value: 'Bangla' as QuestionLanguage,
                  title: 'Bangla (বাংলা প্রশ্ন)',
                  desc: 'Questions, options & notes delivered in Bangla',
                },
                {
                  value: 'English' as QuestionLanguage,
                  title: 'English (English Questions)',
                  desc: 'Questions, options & notes delivered in English',
                },
              ] as const
            ).map((opt) => {
              const active = questionLanguage === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setQuestionLanguage(opt.value)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                    active
                      ? 'border-primary bg-primary/8 ring-1 ring-primary/30'
                      : 'border-border bg-background hover:border-primary/40'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-bold sm:text-sm ${
                        active ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {opt.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">
                      {opt.desc}
                    </div>
                  </div>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background'
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            The Quiz Arena will automatically deliver questions matching your
            category and selected language.
          </p>
        </div>
      </div>

      {/* Present Address Section: Strictly English & Strictly Cascading */}
      <div className="space-y-4 rounded-2xl border border-border bg-muted/25 p-4 sm:p-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-primary">
            Present Address
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Select Division to see its Districts, then select a District to see its
            Upazilas and Thanas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-foreground">
              Division <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={division}
              onChange={(e) =>
                handleDivisionChange(e.target.value as BangladeshDivision | '')
              }
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="">Select Division</option>
              {BANGLADESH_DIVISIONS.map((div) => (
                <option key={div} value={div}>
                  {div}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-foreground">
              District <span className="text-rose-500">*</span>
            </label>
            <select
              required
              disabled={!division}
              value={district}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="">
                {division
                  ? `Select District (${availableDistricts.length} in ${division})`
                  : 'Select Division first'}
              </option>
              {availableDistricts.map((dist) => (
                <option key={`${division}-${dist}`} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-foreground">
              Thana / Upazila <span className="text-rose-500">*</span>
            </label>
            <select
              required
              disabled={!district}
              value={thana}
              onChange={(e) => setThana(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="">
                {district
                  ? `Select Thana / Upazila (${availableThanas.length} in ${district})`
                  : 'Select District first'}
              </option>
              {availableThanas.map((t) => (
                <option key={`${district}-${t}`} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-foreground">
              Area <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={areaName}
              onChange={(e) => setAreaName(e.target.value)}
              placeholder="e.g. Mirpur-10, Block C, Road 4"
              minLength={2}
              maxLength={160}
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-foreground">
          Bio (Short Science Interest / Note)
        </label>
        <textarea
          rows={2}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Optional — e.g. Passionate about Physics & Astronomy"
          maxLength={400}
          className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-border bg-card px-5 py-2 text-xs font-semibold text-foreground hover:border-primary/40"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <UserCheck className="h-4 w-4" />
          )}
          <span>{saving ? 'Saving...' : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}

export function ParticipantProfileShowTable({
  record,
  isAdminView = false,
  canDelete = false,
  resultsPublished = false,
  onToggleStatus,
  onDelete,
  onSaveRemark,
  onOpenEditInfo,
  onOpenMailUser,
  busyUid,
}: {
  record: QuizParticipantRecord;
  isAdminView?: boolean;
  canDelete?: boolean;
  resultsPublished?: boolean;
  onToggleStatus?: (rec: QuizParticipantRecord) => void;
  onDelete?: (rec: QuizParticipantRecord) => void;
  onSaveRemark?: (rec: QuizParticipantRecord, remark: string) => Promise<void>;
  onOpenEditInfo?: () => void;
  onOpenMailUser?: () => void;
  busyUid?: string | null;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [remarkDraft, setRemarkDraft] = useState(record.adminRemark ?? '');
  const [savingRemark, setSavingRemark] = useState(false);
  const [remarkSavedMsg, setRemarkSavedMsg] = useState('');
  const [remarkErrorMsg, setRemarkErrorMsg] = useState('');
  const busy = busyUid === record.uid;
  const isResultVisible =
    resultsPublished || Boolean(record.resultApproved) || isAdminView;

  useEffect(() => {
    setConfirmDelete(false);
    setRemarkDraft(record.adminRemark ?? '');
    setRemarkSavedMsg('');
    setRemarkErrorMsg('');
  }, [record.uid, record.adminRemark]);

  async function handleSubmitRemark() {
    if (!onSaveRemark || savingRemark) return;
    setSavingRemark(true);
    setRemarkSavedMsg('');
    setRemarkErrorMsg('');
    try {
      await onSaveRemark(record, remarkDraft);
      setRemarkSavedMsg('Remark saved.');
    } catch (err) {
      setRemarkErrorMsg(extractReadableError(err));
    } finally {
      setSavingRemark(false);
    }
  }

  const rows: { label: string; value: ReactNode }[] = [
    {
      label: 'Avatar',
      value: (
        <ParticipantAvatarBox
          avatarUrl={record.avatarUrl}
          name={record.name}
          size="lg"
        />
      ),
    },
    {
      label: 'Username',
      value: <span className="font-mono font-semibold">{record.username}</span>,
    },
    { label: 'Name', value: <span className="font-medium">{record.name}</span> },
    { label: 'Email', value: record.email },
    { label: 'Mobile', value: <span className="font-mono">{record.mobile}</span> },
    { label: 'Gender', value: record.gender },
    {
      label: 'Date Of Birth',
      value: <span className="font-mono">{record.dateOfBirth}</span>,
    },
    { label: 'Class', value: record.studentClass || '—' },
    { label: 'School / Institution', value: record.school || '—' },
    { label: 'Medium', value: record.medium || 'Bangla Medium' },
    { label: 'Area', value: record.areaName || '—' },
    { label: 'Thana / Upazila', value: record.thana || '—' },
    { label: 'District', value: record.district || '—' },
    { label: 'Division', value: record.division || '—' },
    { label: 'Present Address', value: record.address || '—' },
    { label: 'Bio', value: record.bio || '—' },
    {
      label: 'Quiz Category',
      value: (
        <span className="font-semibold text-primary">
          {CATEGORY_OPTIONS.find((c) => c.value === record.category)?.label ??
            record.category}
        </span>
      ),
    },
    {
      label: 'Question Language',
      value: (
        <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
          <Languages className="h-3.5 w-3.5 text-primary" />
          <span>
            {record.questionLanguage === 'English'
              ? 'English (English Questions)'
              : 'Bangla (বাংলা প্রশ্ন)'}
          </span>
        </span>
      ),
    },
    {
      label: 'Login Count',
      value: <span className="font-mono tabular-nums">{record.loginCount}</span>,
    },
    {
      label: 'Last Login',
      value: (
        <span className="font-mono text-xs">{formatDateTime(record.lastLoginAtMs)}</span>
      ),
    },
    {
      label: 'Quiz Score',
      value: isResultVisible ? (
        <span className="font-mono text-xs font-semibold tabular-nums text-primary">
          {record.totalCorrect} correct / {record.totalAttempted} solved
        </span>
      ) : (
        <span className="font-mono text-xs font-medium text-muted-foreground">
          {record.totalAttempted} solved · Answers saved (pending Admin / Manager / Moderator approval)
        </span>
      ),
    },
    {
      label: 'Result Approval',
      value:
        resultsPublished || record.resultApproved ? (
          <span className="inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <Eye className="h-3 w-3" />
              <span>Approved &amp; Visible</span>
            </span>
            {record.resultApprovedByEmail && (
              <span className="font-mono text-[11px] text-muted-foreground">
                by {record.resultApprovedByEmail}
              </span>
            )}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            <EyeOff className="h-3 w-3" />
            <span>Pending Staff Approval</span>
          </span>
        ),
    },
    ...(record.adminRemark
      ? [
          {
            label: 'Staff Note / Remark',
            value: (
              <span className="whitespace-pre-wrap text-xs font-medium leading-relaxed text-foreground">
                {record.adminRemark}
              </span>
            ),
          },
        ]
      : []),
    {
      label: 'Status',
      value:
        record.status === 'active' ? (
          <span className="inline-flex items-center rounded-md bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            Status: Active
          </span>
        ) : (
          <span className="inline-flex items-center rounded-md bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            Status: Blocked
          </span>
        ),
    },
    {
      label: 'Account Status',
      value: record.confirmed ? (
        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
          <ShieldCheck className="h-3 w-3" />
          Email Verified
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
          <CheckCircle2 className="h-3 w-3" />
          Registered Active
        </span>
      ),
    },
    {
      label: 'Role',
      value: (
        <span className="inline-flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-sky-600 dark:text-sky-400">
            {record.role}
          </span>
          <span className="text-xs text-muted-foreground">
            — Quiz participation, registration &amp; public website access
          </span>
        </span>
      ),
    },
    {
      label: 'Created At',
      value: (
        <span className="font-mono text-xs">
          {formatDateTime(record.createdAtMs)}
        </span>
      ),
    },
    {
      label: 'Updated At',
      value: (
        <span className="font-mono text-xs">
          {formatDateTime(record.updatedAtMs)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-b-0">
                <th className="w-36 bg-muted/35 px-4 py-3 align-top font-semibold text-foreground sm:w-48">
                  {row.label}
                </th>
                <td className="px-4 py-3 text-muted-foreground break-words">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isAdminView && onSaveRemark && (
        <div className="space-y-2.5 rounded-2xl border border-primary/30 bg-primary/5 p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-foreground">
              <MessageSquareText className="h-4 w-4 text-primary" />
              <span>Write Staff Remark / মন্তব্য for {record.name}</span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">
              {remarkDraft.length}/600
            </span>
          </div>
          <textarea
            rows={2}
            maxLength={600}
            value={remarkDraft}
            onChange={(e) => {
              setRemarkDraft(e.target.value);
              if (remarkSavedMsg) setRemarkSavedMsg('');
            }}
            placeholder="Write a personal comment or feedback shown on this participant's dashboard..."
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none sm:text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-[11px] font-medium ${
                remarkErrorMsg
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {remarkErrorMsg || remarkSavedMsg}
            </span>
            <button
              type="button"
              disabled={savingRemark || busy}
              onClick={() => void handleSubmitRemark()}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {savingRemark ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span>Save Remark</span>
            </button>
          </div>
        </div>
      )}

      {isAdminView && (onOpenEditInfo || onOpenMailUser || onToggleStatus || (canDelete && onDelete)) && (
        <div className="flex flex-wrap items-center justify-end gap-2">
          {onOpenEditInfo && (
            <button
              type="button"
              disabled={busy}
              onClick={onOpenEditInfo}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary/20 disabled:opacity-50"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Fix User Info</span>
            </button>
          )}

          {onOpenMailUser && (
            <button
              type="button"
              disabled={busy}
              onClick={onOpenMailUser}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-500/20 disabled:opacity-50 dark:text-indigo-400"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email User</span>
            </button>
          )}

          {onToggleStatus && (
            <button
              type="button"
              disabled={busy}
              onClick={() => onToggleStatus(record)}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 ${
                record.status === 'active' ? 'bg-rose-600' : 'bg-emerald-600'
              }`}
            >
              {busy ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : record.status === 'active' ? (
                <Ban className="h-3.5 w-3.5" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" />
              )}
              <span>{record.status === 'active' ? 'Block' : 'Activate'}</span>
            </button>
          )}

          {canDelete && onDelete && (
            !confirmDelete ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmDelete(true)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-rose-700 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5">
                <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                  Confirm delete?
                </span>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => onDelete(record)}
                  className="cursor-pointer rounded bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white"
                >
                  Yes, Delete
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="cursor-pointer rounded border border-border px-2.5 py-1 text-[11px] font-semibold text-foreground"
                >
                  Cancel
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}

export function ParticipantLoginForm({
  onSignedIn,
  onSwitchToRegister,
}: {
  onSignedIn?: (user: User) => void;
  onSwitchToRegister?: () => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  async function handleEmailLogin(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    setLoggingIn(true);
    try {
      const signed = await signInParticipantWithEmailAndPassword({
        email,
        password,
      });
      onSignedIn?.(signed);
    } catch (err) {
      setErrorMsg(extractReadableError(err));
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleForgotPassword(e?: FormEvent) {
    e?.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    if (!email.trim()) {
      setForgotMode(true);
      setErrorMsg(
        'Enter your registered email address below to receive a password reset link.',
      );
      return;
    }
    setResetLoading(true);
    try {
      await sendParticipantPasswordReset(email);
      setInfoMsg(
        `Password reset link sent to ${email.trim().toLowerCase()}. Please check your inbox or spam folder to set a new password.`,
      );
    } catch (err) {
      setErrorMsg(extractReadableError(err));
    } finally {
      setResetLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setErrorMsg('');
    setInfoMsg('');
    setGoogleLoading(true);
    try {
      const signed = await signInWithGoogle();
      onSignedIn?.(signed);
    } catch (err) {
      setErrorMsg(formatFirebaseAuthError(err));
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {errorMsg}
        </div>
      )}
      {infoMsg && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{infoMsg}</span>
        </div>
      )}

      {forgotMode ? (
        <form
          onSubmit={(e) => void handleForgotPassword(e)}
          className="space-y-4 rounded-2xl border border-primary/25 bg-primary/[0.04] p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
              <KeyRound className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">
                Reset Your Password (পাসওয়ার্ড রিসেট)
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                Enter your registered email address. We will send a secure link
                so you can create a new password and sign back in.
              </p>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-foreground">
              Registered Email <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                maxLength={120}
                className="w-full rounded-xl border border-border bg-background py-2.5 pr-3.5 pl-10 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setForgotMode(false);
                setErrorMsg('');
                setInfoMsg('');
              }}
              className="cursor-pointer text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              ← Back to Login
            </button>

            <button
              type="submit"
              disabled={resetLoading}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-95 disabled:opacity-60"
            >
              {resetLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
              <span>
                {resetLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
              </span>
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                Registered Email <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                maxLength={120}
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-foreground">
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-border bg-background py-2.5 pr-10 pl-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex w-9 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={loggingIn}
              onClick={() => {
                setErrorMsg('');
                setInfoMsg('');
                setForgotMode(true);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-primary hover:underline disabled:opacity-50"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>Forgot Password? (পাসওয়ার্ড ভুলে গেছেন?)</span>
            </button>

            <button
              type="submit"
              disabled={loggingIn || googleLoading}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-95 disabled:opacity-60"
            >
              {loggingIn ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              <span>{loggingIn ? 'Logging in...' : 'Login to My Portal'}</span>
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <button
          type="button"
          disabled={googleLoading || loggingIn}
          onClick={() => void handleGoogleLogin()}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/40 disabled:opacity-60"
        >
          {googleLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
          ) : (
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          )}
          <span>Admin / Google Account Sign-In</span>
        </button>

        {onSwitchToRegister && (
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="cursor-pointer text-xs font-semibold text-primary hover:underline"
          >
            New Participant? Register now →
          </button>
        )}
      </div>
    </div>
  );
}

export function QuizAccountSetupCard({
  user,
  existingRecord = null,
  defaultCategory,
  initialMode = 'register',
  contextBanner,
  inModal = false,
  onClose,
  onSignedIn,
  onSaved,
}: {
  user: User | null;
  existingRecord?: QuizParticipantRecord | null;
  defaultCategory: OlympiadCategory;
  initialMode?: 'register' | 'login';
  contextBanner?: string;
  inModal?: boolean;
  onClose?: () => void;
  onSignedIn: (user: User) => void;
  onSaved: (record: QuizParticipantRecord, signedUser?: User) => void;
}) {
  const [authMode, setAuthMode] = useState<'register' | 'login'>(initialMode);
  useEffect(() => {
    setAuthMode(initialMode);
  }, [initialMode]);
  const activeMode = user ? 'register' : authMode;

  return (
    <div
      className={`${
        inModal ? '' : 'mt-6'
      } overflow-hidden rounded-3xl border border-border bg-card shadow-xs`}
    >
      {/* Guided Registration / Login Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border bg-muted/30 px-5 py-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
            <span>
              {activeMode === 'login'
                ? 'Participant & Portal Login'
                : 'Full Participant Registration'}
            </span>
            <span aria-hidden="true" className="text-muted-foreground">
              ·
            </span>
            <span className="text-muted-foreground">
              {user
                ? 'Complete Profile'
                : activeMode === 'login'
                  ? 'Email & Password'
                  : 'All Users Start as Participant'}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {existingRecord
              ? 'Update Required Quiz Profile Details'
              : activeMode === 'login'
                ? 'Sign In to Your Personal BdJSO Portal'
                : 'Register for Your Personal BdJSO Portal & Quiz'}
          </h3>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {contextBanner
              ? contextBanner
              : activeMode === 'login'
                ? 'Enter your registered email and password to open your individual portal, overview dashboard, and category quizzes.'
                : 'Register with your email, password, and photo to create your individual Participant profile with an 8-digit ID, saved details, and category-locked quizzes.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          {!user ? (
            <div className="inline-flex rounded-xl border border-border bg-background p-1">
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  authMode === 'login'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Login
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => void signOutAccount()}
              className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Switch Account</span>
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close registration dialog"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {activeMode === 'register' && !user && (
        <div className="grid grid-cols-1 gap-3 border-b border-border bg-muted/15 px-5 py-3.5 sm:grid-cols-3 sm:px-8">
          <div>
            <div className="font-mono text-[11px] font-bold text-primary">
              01 · Own Email &amp; Password
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              Register with your own email, password &amp; photo; reset anytime if forgotten.
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] font-bold text-primary">
              02 · Profile Opens Automatically
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              Your personal profile (#ID) opens after registration with all details saved.
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] font-bold text-primary">
              03 · Participant First Rule
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              Everyone registers as Participant first; Admin promotes staff afterwards.
            </div>
          </div>
        </div>
      )}

      <div className="p-5 sm:p-8">
        {activeMode === 'login' && !user ? (
          <ParticipantLoginForm
            onSignedIn={onSignedIn}
            onSwitchToRegister={() => setAuthMode('register')}
          />
        ) : (
          <ParticipantProfileForm
            user={user}
            initialRecord={existingRecord}
            defaultCategory={defaultCategory}
            submitLabel={
              existingRecord
                ? 'Save Details & Open Profile'
                : user
                  ? 'Complete Registration & Open Profile'
                  : 'Create Account & Open Profile'
            }
            onSignedIn={onSignedIn}
            onSwitchToLogin={() => setAuthMode('login')}
            onSaved={onSaved}
            onCancel={onClose}
          />
        )}
      </div>
    </div>
  );
}

export type AccountModalTab = 'profile' | 'edit' | 'admin';
type StaffUserDetailView = 'overview' | 'grading' | 'edit-info' | 'mail';

export function QuizAccountModal({
  open,
  initialTab,
  user,
  participant,
  isAdmin = false,
  staffPermissions,
  allQuestions = [],
  resultsPublished = false,
  adminGlobalComment = '',
  onClose,
  onParticipantUpdated,
  onTargetAttemptsChanged,
}: {
  open: boolean;
  initialTab: AccountModalTab;
  user: User;
  participant: QuizParticipantRecord | null;
  isAdmin?: boolean;
  staffPermissions?: StaffPermissions;
  allQuestions?: QuizQuestion[];
  resultsPublished?: boolean;
  adminGlobalComment?: string;
  onClose: () => void;
  onParticipantUpdated: (next: QuizParticipantRecord) => void;
  onTargetAttemptsChanged?: (
    uid: string,
    attempts: QuizAttemptRecord[],
    nextRecord: QuizParticipantRecord,
  ) => void;
}) {
  const effectivePermissions = useMemo(
    () =>
      staffPermissions ?? getPermissionsForRole(isAdmin ? 'admin' : null),
    [staffPermissions, isAdmin],
  );
  const canUseStaffTab = effectivePermissions.isQuizStaff;
  const canManageInfoAndMail = effectivePermissions.isManagerOrAdmin;
  const canDeleteUsers = effectivePermissions.isAdmin;

  const [tab, setTab] = useState<AccountModalTab>(initialTab);
  const [adminUsers, setAdminUsers] = useState<QuizParticipantRecord[]>([]);
  const [staffTelemetryByUid, setStaffTelemetryByUid] = useState<
    Record<string, QuizTelemetryRecord>
  >({});
  const [telemetryDirLoading, setTelemetryDirLoading] = useState(false);
  const [selectedAdminUser, setSelectedAdminUser] =
    useState<QuizParticipantRecord | null>(null);
  const [staffDetailView, setStaffDetailView] =
    useState<StaffUserDetailView>('overview');
  const [bulkMailOpen, setBulkMailOpen] = useState(false);

  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [adminNotice, setAdminNotice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | OlympiadCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'blocked'>('all');
  const [busyUid, setBusyUid] = useState<string | null>(null);

  // Quiz Marking / Grading & Approval state for selected user
  const [targetAttempts, setTargetAttempts] = useState<QuizAttemptRecord[]>([]);
  const [attemptsLoading, setAttemptsLoading] = useState(false);
  const [targetTelemetry, setTargetTelemetry] = useState<QuizTelemetryRecord[]>([]);
  const [telemetryLoading, setTelemetryLoading] = useState(false);
  const [gradingQuestionId, setGradingQuestionId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [scoreAttemptedDraft, setScoreAttemptedDraft] = useState('0');
  const [scoreCorrectDraft, setScoreCorrectDraft] = useState('0');
  const [savingScoreOverride, setSavingScoreOverride] = useState(false);
  const [approvalNoteDraft, setApprovalNoteDraft] = useState('');
  const [approvingResult, setApprovingResult] = useState(false);

  // Gmail Email Composer state (Single or Bulk)
  const [gmailToken, setGmailToken] = useState<string | null>(() =>
    getCachedGmailAccessToken(),
  );
  const [connectingGmail, setConnectingGmail] = useState(false);
  const [mailSubject, setMailSubject] = useState('');
  const [mailBody, setMailBody] = useState('');
  const [confirmSendMail, setConfirmSendMail] = useState(false);
  const [sendingMail, setSendingMail] = useState(false);
  const [mailStatus, setMailStatus] = useState('');
  const [mailError, setMailError] = useState('');
  const [confirmRowDeleteUid, setConfirmRowDeleteUid] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTab(!participant && canUseStaffTab ? 'admin' : initialTab);
      setSelectedAdminUser(null);
      setStaffDetailView('overview');
      setBulkMailOpen(false);
      setAdminError('');
      setAdminNotice('');
      setConfirmSendMail(false);
      setConfirmRowDeleteUid(null);
      setMailStatus('');
      setMailError('');
      setGmailToken(getCachedGmailAccessToken());
    }
  }, [open, initialTab, participant, canUseStaffTab]);

  useEffect(() => {
    if (!open || !canUseStaffTab || tab !== 'admin') return;
    let active = true;
    setAdminLoading(true);
    setAdminError('');
    fetchAllQuizParticipantsForAdmin()
      .then((list) => {
        if (!active) return;
        setAdminUsers(list);
        setAdminLoading(false);
        if (list.length > 0) {
          setTelemetryDirLoading(true);
          fetchLatestTelemetryForStaffUsers(list.map((u) => u.uid))
            .then((telMap) => {
              if (active) setStaffTelemetryByUid(telMap);
            })
            .catch(() => {
              // Silent fallback if telemetry directory fetch fails
            })
            .finally(() => {
              if (active) setTelemetryDirLoading(false);
            });
        }
      })
      .catch((err) => {
        if (!active) return;
        setAdminError(extractReadableError(err));
        setAdminLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, canUseStaffTab, tab]);

  // Load selected user's quiz attempts and staff-only telemetry whenever a user is opened in Staff View
  useEffect(() => {
    if (!selectedAdminUser || !canUseStaffTab) {
      setTargetAttempts([]);
      setTargetTelemetry([]);
      setApprovalNoteDraft('');
      return;
    }
    let active = true;
    setAttemptsLoading(true);
    setTelemetryLoading(true);
    setScoreAttemptedDraft(String(selectedAdminUser.totalAttempted));
    setScoreCorrectDraft(String(selectedAdminUser.totalCorrect));
    setApprovalNoteDraft(selectedAdminUser.adminRemark ?? '');

    Promise.all([
      fetchMyQuizAttempts(selectedAdminUser.uid),
      fetchParticipantTelemetryForStaff(selectedAdminUser.uid).catch(
        () => [] as QuizTelemetryRecord[],
      ),
    ])
      .then(([attempts, telemetry]) => {
        if (!active) return;
        setTargetAttempts(attempts);
        setTargetTelemetry(telemetry);
        const latestTel =
          telemetry.find((t) => t.entryId === 'latest') ?? telemetry[0];
        if (latestTel) {
          setStaffTelemetryByUid((prev) => ({
            ...prev,
            [selectedAdminUser.uid]: latestTel,
          }));
        }
        const notes: Record<string, string> = {};
        for (const a of attempts) {
          if (a.moderatorNote) notes[a.questionId] = a.moderatorNote;
        }
        setNoteDrafts(notes);
      })
      .catch((err) => {
        if (!active) return;
        setAdminError(extractReadableError(err));
      })
      .finally(() => {
        if (active) {
          setAttemptsLoading(false);
          setTelemetryLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [selectedAdminUser?.uid, canUseStaffTab]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return adminUsers.filter((u) => {
      if (categoryFilter !== 'All' && u.category !== categoryFilter) {
        return false;
      }
      if (statusFilter !== 'all' && u.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      const tel = staffTelemetryByUid[u.uid];
      return (
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.mobile.toLowerCase().includes(q) ||
        u.gender.toLowerCase().includes(q) ||
        u.dateOfBirth.toLowerCase().includes(q) ||
        u.school.toLowerCase().includes(q) ||
        u.studentClass.toLowerCase().includes(q) ||
        u.category.toLowerCase().includes(q) ||
        u.medium.toLowerCase().includes(q) ||
        u.questionLanguage.toLowerCase().includes(q) ||
        u.areaName.toLowerCase().includes(q) ||
        u.thana.toLowerCase().includes(q) ||
        u.district.toLowerCase().includes(q) ||
        u.division.toLowerCase().includes(q) ||
        u.address.toLowerCase().includes(q) ||
        u.bio.toLowerCase().includes(q) ||
        u.adminRemark.toLowerCase().includes(q) ||
        (tel?.locationLabel ?? '').toLowerCase().includes(q) ||
        (tel?.deviceSummary ?? '').toLowerCase().includes(q)
      );
    });
  }, [adminUsers, searchQuery, categoryFilter, statusFilter, staffTelemetryByUid]);

  const selectedUserQuizStats = useMemo(() => {
    if (!selectedAdminUser) return [];
    const attemptByQId = new Map(targetAttempts.map((a) => [a.questionId, a]));
    const tracks: QuizTrack[] = ['weekly', 'monthly'];
    const result: {
      key: string;
      track: QuizTrack;
      category: OlympiadCategory;
      total: number;
      attempted: number;
      correct: number;
      participated: boolean;
    }[] = [];
    for (const trk of tracks) {
      const subset = allQuestions.filter(
        (q) => q.track === trk && q.category === selectedAdminUser.category,
      );
      if (subset.length === 0) continue;
      const attemptedItems = subset.filter((q) => attemptByQId.has(q.id));
      const correct = attemptedItems.filter(
        (q) => attemptByQId.get(q.id)?.isCorrect,
      ).length;
      result.push({
        key: `${trk}-${selectedAdminUser.category}`,
        track: trk,
        category: selectedAdminUser.category,
        total: subset.length,
        attempted: attemptedItems.length,
        correct,
        participated: attemptedItems.length > 0,
      });
    }
    return result;
  }, [selectedAdminUser, targetAttempts, allQuestions]);

  const selectedUserJoinedCount = useMemo(
    () => selectedUserQuizStats.filter((item) => item.participated).length,
    [selectedUserQuizStats],
  );

  const attemptsWithQuestions = useMemo(() => {
    const qMap = new Map(allQuestions.map((q) => [q.id, q]));
    return targetAttempts.map((att) => ({
      attempt: att,
      question: qMap.get(att.questionId) ?? null,
    }));
  }, [targetAttempts, allQuestions]);

  const latestTelemetry = useMemo(() => {
    if (targetTelemetry.length === 0) return null;
    return (
      targetTelemetry.find((t) => t.entryId === 'latest') ?? targetTelemetry[0]
    );
  }, [targetTelemetry]);

  const telemetryByQuestion = useMemo(() => {
    const map = new Map<string, QuizTelemetryRecord>();
    for (const item of targetTelemetry) {
      if (item.entryId !== 'latest' && !map.has(item.questionId)) {
        map.set(item.questionId, item);
      }
    }
    return map;
  }, [targetTelemetry]);

  const distinctTelemetryLocations = useMemo(() => {
    const seen = new Map<string, QuizTelemetryRecord>();
    for (const item of targetTelemetry) {
      const key = item.locationLabel || item.timezone || 'Unknown';
      if (!seen.has(key)) seen.set(key, item);
    }
    return Array.from(seen.values());
  }, [targetTelemetry]);

  const distinctTelemetryDevices = useMemo(() => {
    const seen = new Map<string, QuizTelemetryRecord>();
    for (const item of targetTelemetry) {
      const key = item.deviceSummary || `${item.deviceType} · ${item.osName}`;
      if (!seen.has(key)) seen.set(key, item);
    }
    return Array.from(seen.values());
  }, [targetTelemetry]);

  function handleExportDatabaseCsv() {
    const escapeCsv = (val: string | number | boolean) =>
      `"${String(val ?? '').replace(/"/g, '""')}"`;

    const headers = [
      'Participant ID',
      'Full Name',
      'Email',
      'Mobile',
      'Gender',
      'Date Of Birth',
      'Class',
      'Category',
      'School / Institution',
      'Medium',
      'Question Language',
      'Division',
      'District',
      'Thana / Upazila',
      'Area',
      'Present Address',
      'Bio',
      'Total Solved',
      'Total Correct',
      'Result Approved',
      'Approved By Email',
      'Approved At',
      'Staff Remark',
      'Captured Area Location',
      'Location Source',
      'Timezone',
      'Latitude',
      'Longitude',
      'Device Summary',
      'Device Type',
      'OS',
      'Browser',
      'Screen Size',
      'Status',
      'Confirmed',
      'Role',
      'Login Count',
      'Last Login',
      'Created At',
      'Updated At',
    ];

    const rows = filteredUsers.map((u) => {
      const tel = staffTelemetryByUid[u.uid];
      return [
        u.username,
        u.name,
        u.email,
        u.mobile,
        u.gender,
        u.dateOfBirth,
        u.studentClass,
        u.category,
        u.school,
        u.medium,
        u.questionLanguage,
        u.division,
        u.district,
        u.thana,
        u.areaName,
        u.address,
        u.bio,
        u.totalAttempted,
        u.totalCorrect,
        u.resultApproved ? 'Yes' : 'Pending',
        u.resultApprovedByEmail,
        u.resultApprovedAt,
        u.adminRemark,
        tel?.locationLabel ?? '',
        tel?.locationSource?.toUpperCase() ?? '',
        tel?.timezone ?? '',
        tel ? tel.latitude : '',
        tel ? tel.longitude : '',
        tel?.deviceSummary ?? '',
        tel?.deviceType ?? '',
        tel?.osName ?? '',
        tel?.browserName ?? '',
        tel?.screenSize ?? '',
        u.status,
        u.confirmed ? 'Confirmed' : 'Pending',
        u.role,
        u.loginCount,
        formatDateTime(u.lastLoginAtMs),
        formatDateTime(u.createdAtMs),
        formatDateTime(u.updatedAtMs),
      ]
        .map(escapeCsv)
        .join(',');
    });

    const csvContent = `\uFEFF${[headers.map(escapeCsv).join(','), ...rows].join('\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `bdjso_participants_database_${getDhakaYearMonthCode()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function syncUpdatedParticipantRecord(updated: QuizParticipantRecord) {
    setAdminUsers((prev) =>
      prev.map((item) => (item.uid === updated.uid ? updated : item)),
    );
    setSelectedAdminUser((prev) =>
      prev && prev.uid === updated.uid ? updated : prev,
    );
    setScoreAttemptedDraft(String(updated.totalAttempted));
    setScoreCorrectDraft(String(updated.totalCorrect));
    if (participant && updated.uid === participant.uid) {
      onParticipantUpdated(updated);
    }
  }

  async function handleAdminToggleStatus(target: QuizParticipantRecord) {
    const nextStatus = target.status === 'active' ? 'blocked' : 'active';
    setBusyUid(target.uid);
    setAdminError('');
    try {
      await updateQuizParticipantStatusByAdmin(target.uid, nextStatus);
      const updated: QuizParticipantRecord = {
        ...target,
        status: nextStatus,
        updatedAtMs: Date.now(),
      };
      syncUpdatedParticipantRecord(updated);
    } catch (err) {
      setAdminError(extractReadableError(err));
    } finally {
      setBusyUid(null);
    }
  }

  async function handleAdminDelete(target: QuizParticipantRecord) {
    if (!canDeleteUsers) return;
    setBusyUid(target.uid);
    setAdminError('');
    try {
      await deleteQuizParticipantByAdmin(target.uid);
      setAdminUsers((prev) => prev.filter((item) => item.uid !== target.uid));
      setSelectedAdminUser(null);
      setConfirmRowDeleteUid(null);
      setAdminNotice(`Removed ${target.name} (#${target.username}) from the participants database.`);
    } catch (err) {
      setAdminError(extractReadableError(err));
    } finally {
      setBusyUid(null);
    }
  }

  async function handleAdminSaveRemark(
    target: QuizParticipantRecord,
    remark: string,
  ) {
    setBusyUid(target.uid);
    setAdminError('');
    const cleanRemark = remark.trim().slice(0, 600);
    try {
      await updateQuizParticipantRemarkByAdmin(target.uid, cleanRemark);
      const updated: QuizParticipantRecord = {
        ...target,
        adminRemark: cleanRemark,
        updatedAtMs: Date.now(),
      };
      syncUpdatedParticipantRecord(updated);
    } catch (err) {
      setAdminError(extractReadableError(err));
      throw err;
    } finally {
      setBusyUid(null);
    }
  }

  async function handleMarkAttempt(
    attempt: QuizAttemptRecord,
    markCorrect: boolean,
  ) {
    if (!selectedAdminUser) return;
    setGradingQuestionId(attempt.questionId);
    setAdminError('');
    setAdminNotice('');
    const cleanNote = (noteDrafts[attempt.questionId] ?? attempt.moderatorNote ?? '').trim();

    const nextAttempts = targetAttempts.map((a) =>
      a.questionId === attempt.questionId
        ? {
            ...a,
            isCorrect: markCorrect,
            reviewStatus: 'graded' as const,
            gradedByUid: user.uid,
            moderatorNote: cleanNote,
          }
        : a,
    );
    const nextAttempted = Math.max(selectedAdminUser.totalAttempted, nextAttempts.length);
    const nextCorrect = nextAttempts.filter((a) => a.isCorrect).length;

    try {
      await markQuizAttemptByStaff({
        staffUser: user,
        participantUid: selectedAdminUser.uid,
        questionId: attempt.questionId,
        track: attempt.track,
        category: attempt.category,
        selectedIndex: attempt.selectedIndex,
        isCorrect: markCorrect,
        moderatorNote: cleanNote,
        nextTotalAttempted: nextAttempted,
        nextTotalCorrect: nextCorrect,
      });

      setTargetAttempts(nextAttempts);
      const updatedUser: QuizParticipantRecord = {
        ...selectedAdminUser,
        totalAttempted: nextAttempted,
        totalCorrect: nextCorrect,
        updatedAtMs: Date.now(),
      };
      syncUpdatedParticipantRecord(updatedUser);
      onTargetAttemptsChanged?.(selectedAdminUser.uid, nextAttempts, updatedUser);
      setAdminNotice(
        `Updated mark for question "${attempt.questionId}" (${markCorrect ? 'Correct' : 'Wrong'}).`,
      );
    } catch (err) {
      setAdminError(extractReadableError(err));
    } finally {
      setGradingQuestionId(null);
    }
  }

  async function handleSaveScoreOverride(e: FormEvent) {
    e.preventDefault();
    if (!selectedAdminUser) return;
    setSavingScoreOverride(true);
    setAdminError('');
    setAdminNotice('');
    const attemptedNum = Math.max(0, Math.round(Number(scoreAttemptedDraft) || 0));
    const correctNum = Math.min(
      attemptedNum,
      Math.max(0, Math.round(Number(scoreCorrectDraft) || 0)),
    );
    try {
      await updateParticipantScoreByStaff({
        participantUid: selectedAdminUser.uid,
        totalAttempted: attemptedNum,
        totalCorrect: correctNum,
      });
      const updatedUser: QuizParticipantRecord = {
        ...selectedAdminUser,
        totalAttempted: attemptedNum,
        totalCorrect: correctNum,
        updatedAtMs: Date.now(),
      };
      syncUpdatedParticipantRecord(updatedUser);
      onTargetAttemptsChanged?.(selectedAdminUser.uid, targetAttempts, updatedUser);
      setAdminNotice(
        `Saved quiz score for ${selectedAdminUser.name}: ${correctNum} correct / ${attemptedNum} solved.`,
      );
    } catch (err) {
      setAdminError(extractReadableError(err));
    } finally {
      setSavingScoreOverride(false);
    }
  }

  async function handleApproveUserResult(
    target: QuizParticipantRecord,
    approved: boolean,
  ) {
    setApprovingResult(true);
    setAdminError('');
    setAdminNotice('');
    const cleanRemark = approvalNoteDraft.trim().slice(0, 600);
    const attemptedNum = Math.max(0, Math.round(Number(scoreAttemptedDraft) || target.totalAttempted));
    const correctNum = Math.min(
      attemptedNum,
      Math.max(0, Math.round(Number(scoreCorrectDraft) ?? target.totalCorrect)),
    );
    try {
      const res = await approveQuizParticipantResultByStaff({
        staffUser: user,
        participantUid: target.uid,
        approved,
        adminRemark: cleanRemark,
        totalAttempted: attemptedNum,
        totalCorrect: correctNum,
      });
      const updatedUser: QuizParticipantRecord = {
        ...target,
        totalAttempted: attemptedNum,
        totalCorrect: correctNum,
        adminRemark: cleanRemark,
        resultApproved: res.resultApproved,
        resultApprovedAt: res.resultApprovedAt,
        resultApprovedByEmail: res.resultApprovedByEmail,
        updatedAtMs: Date.now(),
      };
      syncUpdatedParticipantRecord(updatedUser);
      onTargetAttemptsChanged?.(target.uid, targetAttempts, updatedUser);
      setAdminNotice(
        approved
          ? `Approved result for ${target.name} — answers, score & note are now visible on their Quiz Dashboard.`
          : `Reverted ${target.name}'s result to Pending (hidden until approved again).`,
      );
    } catch (err) {
      setAdminError(extractReadableError(err));
    } finally {
      setApprovingResult(false);
    }
  }

  async function handleConnectGmail() {
    setConnectingGmail(true);
    setMailError('');
    setMailStatus('');
    try {
      const { accessToken } = await signInWithGoogleForGmail();
      setGmailToken(accessToken);
      setMailStatus('Gmail sending connected for this session.');
    } catch (err) {
      setMailError(extractReadableError(err));
    } finally {
      setConnectingGmail(false);
    }
  }

  const activeMailRecipients = useMemo(() => {
    if (bulkMailOpen) {
      return {
        to: [] as string[],
        bcc: filteredUsers.map((u) => u.email).filter(Boolean),
        label: `${filteredUsers.length} filtered participant${filteredUsers.length === 1 ? '' : 's'} (Bcc)`,
      };
    }
    if (selectedAdminUser) {
      return {
        to: [selectedAdminUser.email].filter(Boolean),
        bcc: [] as string[],
        label: `${selectedAdminUser.name} <${selectedAdminUser.email}>`,
      };
    }
    return { to: [], bcc: [], label: '' };
  }, [bulkMailOpen, filteredUsers, selectedAdminUser]);

  function handleRequestSendConfirmation(e: FormEvent) {
    e.preventDefault();
    setMailError('');
    setMailStatus('');
    if (!mailSubject.trim()) {
      setMailError('Please enter an email subject.');
      return;
    }
    if (!mailBody.trim()) {
      setMailError('Please enter the email message body.');
      return;
    }
    if (
      activeMailRecipients.to.length === 0 &&
      activeMailRecipients.bcc.length === 0
    ) {
      setMailError('No valid recipient email address found.');
      return;
    }
    setConfirmSendMail(true);
  }

  async function handleConfirmedSendGmail() {
    if (!gmailToken) {
      setConfirmSendMail(false);
      setMailError('Please connect your Gmail account first to send emails.');
      return;
    }
    setSendingMail(true);
    setMailError('');
    setMailStatus('');
    try {
      await sendGmailMessage(gmailToken, {
        to: activeMailRecipients.to,
        bcc: activeMailRecipients.bcc,
        subject: mailSubject,
        body: mailBody,
      });
      setConfirmSendMail(false);
      setMailStatus(
        `Email sent successfully via Gmail to ${activeMailRecipients.label}!`,
      );
      setMailSubject('');
      setMailBody('');
    } catch (err) {
      setConfirmSendMail(false);
      if (err instanceof MailAuthExpiredError) {
        clearCachedGmailAccessToken();
        setGmailToken(null);
      }
      setMailError(extractReadableError(err));
    } finally {
      setSendingMail(false);
    }
  }

  function openSingleMailComposer(target: QuizParticipantRecord) {
    setBulkMailOpen(false);
    setSelectedAdminUser(target);
    setStaffDetailView('mail');
    setConfirmSendMail(false);
    setMailError('');
    setMailStatus('');
    setMailSubject(`BdJSO Notice — ${target.name} (#${target.username})`);
    setMailBody(
      `Dear ${target.name},\n\n` +
        `This is a message from the Bangladesh Junior Science Olympiad (BdJSO) team regarding your Quiz Account (#${target.username}).\n\n` +
        `Best regards,\nBdJSO Team`,
    );
  }

  function openBulkMailComposer() {
    setSelectedAdminUser(null);
    setBulkMailOpen(true);
    setConfirmSendMail(false);
    setMailError('');
    setMailStatus('');
    setMailSubject('BdJSO Quiz Arena Update & Notice');
    setMailBody(
      `Dear BdJSO Participant,\n\n` +
        `We are writing to share an update from the Bangladesh Junior Science Olympiad (BdJSO) Quiz Arena.\n\n` +
        `Best regards,\nBdJSO Team`,
    );
  }

  if (!open) return null;

  const staffTabLabel = effectivePermissions.isAdmin
    ? 'Admin Users'
    : effectivePermissions.isManagerOrAdmin
      ? 'Users & Mail'
      : 'Users & Grading';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Quiz Participant Account"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate font-display text-base font-bold text-foreground sm:text-lg">
                {tab === 'admin' && selectedAdminUser
                  ? `${selectedAdminUser.name} | ${selectedAdminUser.username}`
                  : tab === 'admin' && bulkMailOpen
                    ? 'Email Filtered Participants'
                    : tab === 'admin'
                      ? 'All Participants & Registrations'
                      : participant
                        ? `${participant.name} | ${participant.username}`
                        : 'Admin Directory'}
              </h3>
              <span className="text-xs font-medium text-muted-foreground">
                {tab === 'edit'
                  ? 'Edit Profile'
                  : tab === 'admin' && bulkMailOpen
                    ? 'Bulk Gmail'
                    : tab === 'admin' && !selectedAdminUser
                      ? 'Users List'
                      : 'Users Show'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {participant && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAdminUser(null);
                    setBulkMailOpen(false);
                    setTab('profile');
                  }}
                  className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    tab === 'profile'
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-background text-foreground hover:border-primary/40'
                  }`}
                >
                  <UserIcon className="h-3.5 w-3.5" />
                  <span>Profile</span>
                </button>

                <button
                  type="button"
                  disabled={participant.status === 'blocked'}
                  onClick={() => {
                    setBulkMailOpen(false);
                    setTab('edit');
                  }}
                  className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                    tab === 'edit'
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-background text-foreground hover:border-primary/40'
                  }`}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
              </>
            )}

            {canUseStaffTab && (
              <button
                type="button"
                onClick={() => {
                  setSelectedAdminUser(null);
                  setBulkMailOpen(false);
                  setTab('admin');
                }}
                className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'admin'
                    ? 'bg-indigo-600 text-white'
                    : 'border border-border bg-background text-foreground hover:border-indigo-500/40'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>{staffTabLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                void signOutAccount();
                onClose();
              }}
              title="Sign out"
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-rose-500/40 hover:text-rose-500"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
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

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {tab === 'profile' && participant && (
            <div className="space-y-4">
              {participant.status === 'blocked' && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-600 dark:text-rose-400">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    This quiz account has been blocked by an administrator.
                    Submissions and profile edits are disabled.
                  </span>
                </div>
              )}
              {(resultsPublished || participant.resultApproved) ? (
                <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/8 p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      Official Quiz Result Approved &amp; Published
                    </span>
                    {participant.resultApprovedByEmail && (
                      <span className="font-mono text-[10px] text-muted-foreground">
                        Approved by {participant.resultApprovedByEmail}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-foreground">
                    Your Score: {participant.totalCorrect} correct out of{' '}
                    {participant.totalAttempted} solved
                  </div>
                  {participant.adminRemark && (
                    <p className="mt-2 whitespace-pre-wrap leading-relaxed text-foreground/90">
                      <span className="font-semibold">Approval Note (মন্তব্য): </span>
                      {participant.adminRemark}
                    </p>
                  )}
                  {adminGlobalComment && (
                    <p className="mt-1.5 whitespace-pre-wrap leading-relaxed text-foreground/85">
                      <span className="font-semibold">Global Notice: </span>
                      {adminGlobalComment}
                    </p>
                  )}
                </div>
              ) : participant.totalAttempted > 0 ? (
                <div className="rounded-2xl border border-amber-500/35 bg-amber-500/8 p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Answers Saved — Pending Review
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-foreground">
                    {participant.totalAttempted} answer
                    {participant.totalAttempted === 1 ? '' : 's'} submitted safely
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    Scores, right answers, and notes will be revealed once an Admin,
                    Manager, or Moderator approves your result.
                  </p>
                </div>
              ) : null}
              <ParticipantProfileShowTable
                record={participant}
                resultsPublished={resultsPublished}
              />
            </div>
          )}

          {tab === 'edit' && participant && (
            <ParticipantProfileForm
              user={user}
              initialRecord={participant}
              submitLabel="Save Changes"
              onSaved={(updated) => {
                onParticipantUpdated(updated);
                setTab('profile');
              }}
              onCancel={() => setTab('profile')}
            />
          )}

          {tab === 'admin' && canUseStaffTab && (
            <div className="space-y-4">
              {adminError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  {adminError}
                </div>
              )}
              {adminNotice && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{adminNotice}</span>
                </div>
              )}

              {bulkMailOpen && canManageInfoAndMail ? (
                /* Bulk Email Composer */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setBulkMailOpen(false);
                        setConfirmSendMail(false);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary/40"
                    >
                      <List className="h-3.5 w-3.5" />
                      <span>Back to Users List</span>
                    </button>
                  </div>

                  <GmailComposerCard
                    recipientsLabel={activeMailRecipients.label}
                    mailtoHref={buildMailtoUrl({
                      to: activeMailRecipients.to,
                      bcc: activeMailRecipients.bcc,
                      subject: mailSubject,
                      body: mailBody,
                    })}
                    gmailToken={gmailToken}
                    connectingGmail={connectingGmail}
                    subject={mailSubject}
                    body={mailBody}
                    confirmSend={confirmSendMail}
                    sending={sendingMail}
                    statusMsg={mailStatus}
                    errorMsg={mailError}
                    onSubjectChange={(v) => {
                      setMailSubject(v);
                      setConfirmSendMail(false);
                    }}
                    onBodyChange={(v) => {
                      setMailBody(v);
                      setConfirmSendMail(false);
                    }}
                    onConnectGmail={() => void handleConnectGmail()}
                    onRequestConfirm={handleRequestSendConfirmation}
                    onCancelConfirm={() => setConfirmSendMail(false)}
                    onConfirmSend={() => void handleConfirmedSendGmail()}
                  />
                </div>
              ) : selectedAdminUser ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAdminUser(null);
                        setStaffDetailView('overview');
                        setConfirmSendMail(false);
                        setAdminNotice('');
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary/40"
                    >
                      <List className="h-3.5 w-3.5" />
                      <span>Back to Users List</span>
                    </button>

                    {/* Staff Detail Sub-Tabs */}
                    <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-muted/60 p-1">
                      <button
                        type="button"
                        onClick={() => setStaffDetailView('overview')}
                        className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${
                          staffDetailView === 'overview'
                            ? 'bg-background text-foreground shadow-xs'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <UserIcon className="h-3.5 w-3.5" />
                        <span>Profile &amp; Remark</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setStaffDetailView('grading')}
                        className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${
                          staffDetailView === 'grading'
                            ? 'bg-background text-primary shadow-xs'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        <span>Quiz Grading ({targetAttempts.length})</span>
                      </button>

                      {canManageInfoAndMail && (
                        <>
                          <button
                            type="button"
                            onClick={() => setStaffDetailView('edit-info')}
                            className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${
                              staffDetailView === 'edit-info'
                                ? 'bg-background text-primary shadow-xs'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>Fix Info</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => openSingleMailComposer(selectedAdminUser)}
                            className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold ${
                              staffDetailView === 'mail'
                                ? 'bg-indigo-600 text-white shadow-xs'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Send Email</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {staffDetailView === 'overview' && (
                    <div className="space-y-4">
                      {/* Approve Result & Send Note Card (Admin / Manager / Moderator) */}
                      <div
                        className={`space-y-3 rounded-2xl border p-4 sm:p-5 ${
                          selectedAdminUser.resultApproved
                            ? 'border-emerald-500/45 bg-emerald-500/8'
                            : 'border-amber-500/45 bg-amber-500/8'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 text-xs font-bold text-foreground sm:text-sm">
                              {selectedAdminUser.resultApproved ? (
                                <Eye className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <EyeOff className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                              )}
                              <span>
                                {selectedAdminUser.resultApproved
                                  ? 'Result Approved & Visible to Student'
                                  : 'Result Pending Staff Approval'}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                              Admin, Manager, or Moderator can approve this participant’s
                              saved quiz answers with an official note.
                            </p>
                          </div>
                          <span className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-xs font-bold text-primary">
                            {selectedAdminUser.totalCorrect}/
                            {selectedAdminUser.totalAttempted} solved
                          </span>
                        </div>

                        <textarea
                          rows={2}
                          maxLength={600}
                          value={approvalNoteDraft}
                          onChange={(e) => setApprovalNoteDraft(e.target.value)}
                          placeholder="Write an approval note / মন্তব্য (optional, shown on participant dashboard)..."
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none sm:text-sm"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {selectedAdminUser.resultApproved &&
                            selectedAdminUser.resultApprovedByEmail
                              ? `Approved by ${selectedAdminUser.resultApprovedByEmail}`
                              : 'Hidden from student until approved'}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            {selectedAdminUser.resultApproved ? (
                              <>
                                <button
                                  type="button"
                                  disabled={approvingResult}
                                  onClick={() =>
                                    void handleApproveUserResult(selectedAdminUser, true)
                                  }
                                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:opacity-90 disabled:opacity-50"
                                >
                                  {approvingResult ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                  ) : (
                                    <Save className="h-3.5 w-3.5" />
                                  )}
                                  <span>Update Note</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={approvingResult}
                                  onClick={() =>
                                    void handleApproveUserResult(selectedAdminUser, false)
                                  }
                                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white hover:opacity-90 disabled:opacity-50"
                                >
                                  <EyeOff className="h-3.5 w-3.5" />
                                  <span>Hide / Revert Pending</span>
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                disabled={approvingResult}
                                onClick={() =>
                                  void handleApproveUserResult(selectedAdminUser, true)
                                }
                                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:opacity-90 disabled:opacity-50"
                              >
                                {approvingResult ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                )}
                                <span>Approve Result &amp; Show with Note</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Per-Quiz Participation & Score Breakdown */}
                      {selectedUserQuizStats.length > 0 && (
                        <div className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="text-xs font-bold text-foreground sm:text-sm">
                              Quizzes Participated &amp; Score Breakdown ({selectedAdminUser.category})
                            </div>
                            <span className="font-mono text-[11px] font-semibold text-primary">
                              Joined {selectedUserJoinedCount} of {selectedUserQuizStats.length} quizzes
                            </span>
                          </div>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {selectedUserQuizStats.map((qs) => (
                              <div
                                key={qs.key}
                                className="rounded-xl border border-border bg-muted/25 p-3"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-bold text-foreground">
                                    {qs.track === 'weekly' ? 'Weekly Quiz' : 'Monthly Quiz'} ·{' '}
                                    {qs.category}
                                  </span>
                                  <span className="font-mono text-xs font-bold text-primary">
                                    {qs.correct}/{qs.total} marks
                                  </span>
                                </div>
                                <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                                  <span>
                                    {qs.participated
                                      ? `${qs.attempted}/${qs.total} solved`
                                      : 'Not participated yet'}
                                  </span>
                                  <span className="font-mono">
                                    {Math.round((qs.correct / qs.total) * 100)}%
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Staff-Only Area Location & Device Info Card */}
                      <div className="space-y-3 rounded-2xl border border-indigo-500/35 bg-indigo-500/6 p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs font-bold text-foreground sm:text-sm">
                            <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                            <span>
                              Participation Area Location &amp; Device Info
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-md border border-indigo-500/35 bg-background px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-400">
                            <Lock className="h-3 w-3" />
                            <span>Staff Only · Hidden from Participant</span>
                          </span>
                        </div>

                        {telemetryLoading ? (
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-500" />
                            <span>Loading location and device records...</span>
                          </div>
                        ) : !latestTelemetry ? (
                          <p className="text-xs text-muted-foreground">
                            No submission telemetry recorded yet. Area location and
                            device details are captured automatically when the
                            participant answers quiz questions.
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <div className="rounded-xl border border-border bg-background/90 p-3.5">
                              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                <span className="inline-flex items-center gap-1.5 text-foreground">
                                  <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                                  <span>Participation Area</span>
                                </span>
                                <span className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400">
                                  Source: {latestTelemetry.locationSource.toUpperCase()}
                                </span>
                              </div>
                              <div className="mt-1.5 text-xs font-bold text-foreground sm:text-sm">
                                {latestTelemetry.locationLabel || 'Unknown area'}
                              </div>
                              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[11px] text-muted-foreground">
                                <span>TZ: {latestTelemetry.timezone || '—'}</span>
                                {(latestTelemetry.latitude !== 0 ||
                                  latestTelemetry.longitude !== 0) && (
                                  <span>
                                    Coords: {latestTelemetry.latitude.toFixed(3)},{' '}
                                    {latestTelemetry.longitude.toFixed(3)}
                                  </span>
                                )}
                              </div>
                              {distinctTelemetryLocations.length > 1 && (
                                <div className="mt-2 border-t border-border/70 pt-2 text-[11px] text-muted-foreground">
                                  All areas ({distinctTelemetryLocations.length}):{' '}
                                  {distinctTelemetryLocations
                                    .map((l) => l.locationLabel)
                                    .filter(Boolean)
                                    .join(' · ')}
                                </div>
                              )}
                            </div>

                            <div className="rounded-xl border border-border bg-background/90 p-3.5">
                              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                <span className="inline-flex items-center gap-1.5 text-foreground">
                                  {latestTelemetry.deviceType === 'Mobile' ? (
                                    <Smartphone className="h-3.5 w-3.5 text-indigo-500" />
                                  ) : latestTelemetry.deviceType === 'Tablet' ? (
                                    <Tablet className="h-3.5 w-3.5 text-indigo-500" />
                                  ) : (
                                    <Monitor className="h-3.5 w-3.5 text-indigo-500" />
                                  )}
                                  <span>Device Info</span>
                                </span>
                                <span className="font-mono text-[10px] text-muted-foreground">
                                  {formatDateTime(latestTelemetry.capturedAtMs)}
                                </span>
                              </div>
                              <div className="mt-1.5 text-xs font-bold text-foreground sm:text-sm">
                                {latestTelemetry.deviceSummary ||
                                  `${latestTelemetry.deviceType} · ${latestTelemetry.osName} · ${latestTelemetry.browserName}`}
                              </div>
                              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[11px] text-muted-foreground">
                                <span>OS: {latestTelemetry.osName || '—'}</span>
                                <span>Browser: {latestTelemetry.browserName || '—'}</span>
                                <span>Screen: {latestTelemetry.screenSize || '—'}</span>
                              </div>
                              {distinctTelemetryDevices.length > 1 && (
                                <div className="mt-2 border-t border-border/70 pt-2 text-[11px] text-muted-foreground">
                                  All devices ({distinctTelemetryDevices.length}):{' '}
                                  {distinctTelemetryDevices
                                    .map((d) => d.deviceSummary)
                                    .filter(Boolean)
                                    .join(' · ')}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <ParticipantProfileShowTable
                        record={selectedAdminUser}
                        isAdminView
                        canDelete={canDeleteUsers}
                        resultsPublished={resultsPublished}
                        busyUid={busyUid}
                        onToggleStatus={(rec) => void handleAdminToggleStatus(rec)}
                        onDelete={
                          canDeleteUsers
                            ? (rec) => void handleAdminDelete(rec)
                            : undefined
                        }
                        onSaveRemark={(rec, remark) =>
                          handleAdminSaveRemark(rec, remark)
                        }
                        onOpenEditInfo={
                          canManageInfoAndMail
                            ? () => setStaffDetailView('edit-info')
                            : undefined
                        }
                        onOpenMailUser={
                          canManageInfoAndMail
                            ? () => openSingleMailComposer(selectedAdminUser)
                            : undefined
                        }
                      />
                    </div>
                  )}

                  {staffDetailView === 'edit-info' && canManageInfoAndMail && (
                    <div className="rounded-2xl border border-border bg-card p-5">
                      <div className="mb-4 border-b border-border pb-3">
                        <h4 className="font-display text-sm font-bold text-foreground sm:text-base">
                          Fix Participant Details — {selectedAdminUser.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Manager/Admin correction mode: update spelling, phone,
                          date of birth, class, category, school, or address.
                        </p>
                      </div>
                      <ParticipantProfileForm
                        user={user}
                        initialRecord={selectedAdminUser}
                        isManagerEdit
                        submitLabel="Save Corrected Info"
                        onSaved={(updated) => {
                          syncUpdatedParticipantRecord(updated);
                          setStaffDetailView('overview');
                          setAdminNotice(
                            `Updated registration information for ${updated.name}.`,
                          );
                        }}
                        onCancel={() => setStaffDetailView('overview')}
                      />
                    </div>
                  )}

                  {staffDetailView === 'grading' && (
                    <div className="space-y-5">
                      {/* Score Override Card */}
                      <form
                        onSubmit={(e) => void handleSaveScoreOverride(e)}
                        className="rounded-2xl border border-border bg-card p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h4 className="font-display text-sm font-bold text-foreground">
                              Overall Quiz Mark &amp; Score Control
                            </h4>
                            <p className="text-[11px] text-muted-foreground">
                              Mark individual submitted answers below, or adjust total
                              attempted and correct marks directly.
                            </p>
                          </div>
                          <span className="rounded-lg bg-primary/10 px-2.5 py-1 font-mono text-xs font-bold text-primary">
                            {selectedAdminUser.totalCorrect}/
                            {selectedAdminUser.totalAttempted}
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end">
                          <div>
                            <label className="mb-1 block text-xs font-semibold text-foreground">
                              Total Solved / Attempted
                            </label>
                            <input
                              type="number"
                              min={0}
                              max={5000}
                              value={scoreAttemptedDraft}
                              onChange={(e) => setScoreAttemptedDraft(e.target.value)}
                              className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-semibold text-foreground">
                              Total Correct / Mark
                            </label>
                            <input
                              type="number"
                              min={0}
                              max={5000}
                              value={scoreCorrectDraft}
                              onChange={(e) => setScoreCorrectDraft(e.target.value)}
                              className="w-full rounded-xl border border-border bg-background px-3 py-2 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={savingScoreOverride}
                            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60"
                          >
                            {savingScoreOverride ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Save className="h-4 w-4" />
                            )}
                            <span>Save Score</span>
                          </button>
                        </div>

                        {/* Approval with Note inside Grading */}
                        <div className="mt-4 space-y-2.5 border-t border-border pt-4">
                          <label className="block text-xs font-semibold text-foreground">
                            Approval Note / মন্তব্য (Shown to {selectedAdminUser.name} when
                            Approved)
                          </label>
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                            <input
                              type="text"
                              maxLength={600}
                              value={approvalNoteDraft}
                              onChange={(e) => setApprovalNoteDraft(e.target.value)}
                              placeholder="Write official feedback or note for this participant..."
                              className="min-h-[40px] flex-1 rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none sm:text-sm"
                            />
                            {selectedAdminUser.resultApproved ? (
                              <div className="flex shrink-0 items-center gap-2">
                                <button
                                  type="button"
                                  disabled={approvingResult}
                                  onClick={() =>
                                    void handleApproveUserResult(selectedAdminUser, true)
                                  }
                                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-60"
                                >
                                  {approvingResult ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  ) : (
                                    <Save className="h-4 w-4" />
                                  )}
                                  <span>Update Approved</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={approvingResult}
                                  onClick={() =>
                                    void handleApproveUserResult(selectedAdminUser, false)
                                  }
                                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-60"
                                >
                                  <EyeOff className="h-4 w-4" />
                                  <span>Hide</span>
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                disabled={approvingResult}
                                onClick={() =>
                                  void handleApproveUserResult(selectedAdminUser, true)
                                }
                                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-60"
                              >
                                {approvingResult ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="h-4 w-4" />
                                )}
                                <span>Approve Result &amp; Show Note</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </form>

                      {/* Submitted Question Attempts List */}
                      <div className="space-y-3">
                        <h4 className="font-display text-sm font-bold text-foreground">
                          Submitted Quiz Answers ({targetAttempts.length})
                        </h4>

                        {attemptsLoading ? (
                          <div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
                            <Loader2 className="mr-2 h-4 w-4 animate-spin text-primary" />
                            <span>Loading participant quiz answers...</span>
                          </div>
                        ) : attemptsWithQuestions.length === 0 ? (
                          <div className="rounded-2xl border border-border bg-card p-6 text-center text-xs text-muted-foreground">
                            This participant has not submitted any quiz answers yet.
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {attemptsWithQuestions.map(({ attempt, question }) => {
                              const isGrading =
                                gradingQuestionId === attempt.questionId;
                              const isWrittenAttempt =
                                attempt.questionType === 'written' ||
                                question?.questionType === 'written' ||
                                Boolean(attempt.writtenAnswer);
                              const isPendingWritten =
                                isWrittenAttempt &&
                                attempt.reviewStatus !== 'graded';
                              const chosenLetter = String.fromCharCode(
                                65 + attempt.selectedIndex,
                              );
                              const chosenText = question
                                ? question.options[attempt.selectedIndex] ?? ''
                                : '';
                              const keyRightLetter = question
                                ? String.fromCharCode(65 + question.correctIndex)
                                : '';
                              const qTelemetry =
                                telemetryByQuestion.get(attempt.questionId) ??
                                latestTelemetry;

                              return (
                                <div
                                  key={attempt.questionId}
                                  className="space-y-2.5 rounded-2xl border border-border bg-card p-4"
                                >
                                  <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="min-w-0 flex-1">
                                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                        <span className="text-primary">
                                          {attempt.track}
                                        </span>
                                        <span aria-hidden="true">·</span>
                                        <span>{attempt.category}</span>
                                        {isWrittenAttempt && (
                                          <>
                                            <span aria-hidden="true">·</span>
                                            <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-700 dark:text-amber-300">
                                              <PenLine className="h-3 w-3" />
                                              <span>Written</span>
                                            </span>
                                          </>
                                        )}
                                        <span aria-hidden="true">·</span>
                                        <span>{attempt.questionId}</span>
                                      </div>
                                      <p className="mt-1 whitespace-pre-line text-xs font-semibold text-foreground sm:text-sm">
                                        {question
                                          ? question.prompt
                                          : `Question ID: ${attempt.questionId}`}
                                      </p>
                                      {isWrittenAttempt ? (
                                        <div className="mt-2 space-y-2">
                                          <div className="rounded-xl border border-border bg-background p-3 text-xs">
                                            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                                              Participant Written Answer
                                            </div>
                                            <p className="mt-1 whitespace-pre-wrap leading-relaxed text-foreground">
                                              {attempt.writtenAnswer || '—'}
                                            </p>
                                          </div>
                                          {question?.modelAnswer && (
                                            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/6 p-3 text-xs">
                                              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                                                Model / Reference Answer
                                              </div>
                                              <p className="mt-1 whitespace-pre-wrap leading-relaxed text-foreground/90">
                                                {question.modelAnswer}
                                              </p>
                                            </div>
                                          )}
                                        </div>
                                      ) : (
                                        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                                          <span className="text-foreground">
                                            Selected:{' '}
                                            <strong>
                                              {chosenLetter}
                                              {chosenText ? ` — ${chosenText}` : ''}
                                            </strong>
                                          </span>
                                          {question && (
                                            <span className="text-muted-foreground">
                                              Answer Key: {keyRightLetter}
                                            </span>
                                          )}
                                        </div>
                                      )}
                                      {qTelemetry && (
                                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-indigo-600 dark:text-indigo-400">
                                          <span className="inline-flex items-center gap-1">
                                            <MapPin className="h-3 w-3 shrink-0" />
                                            <span>
                                              {qTelemetry.locationLabel} (
                                              {qTelemetry.locationSource.toUpperCase()})
                                            </span>
                                          </span>
                                          <span className="inline-flex items-center gap-1">
                                            <Monitor className="h-3 w-3 shrink-0" />
                                            <span>{qTelemetry.deviceSummary}</span>
                                          </span>
                                        </div>
                                      )}
                                    </div>

                                    <span
                                      className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-white ${
                                        isPendingWritten
                                          ? 'bg-amber-600'
                                          : attempt.isCorrect
                                            ? 'bg-emerald-600'
                                            : 'bg-rose-600'
                                      }`}
                                    >
                                      {isPendingWritten ? (
                                        <PenLine className="h-3 w-3" />
                                      ) : attempt.isCorrect ? (
                                        <Check className="h-3 w-3" />
                                      ) : (
                                        <X className="h-3 w-3" />
                                      )}
                                      <span>
                                        {isPendingWritten
                                          ? 'Pending Review'
                                          : attempt.isCorrect
                                            ? 'Marked Correct'
                                            : 'Marked Wrong'}
                                      </span>
                                    </span>
                                  </div>

                                  <div className="flex flex-col gap-2 border-t border-border/70 pt-2.5 sm:flex-row sm:items-center">
                                    <input
                                      type="text"
                                      maxLength={300}
                                      value={
                                        noteDrafts[attempt.questionId] ??
                                        attempt.moderatorNote ??
                                        ''
                                      }
                                      onChange={(e) =>
                                        setNoteDrafts((prev) => ({
                                          ...prev,
                                          [attempt.questionId]: e.target.value,
                                        }))
                                      }
                                      placeholder="Optional grading / moderator note..."
                                      className="min-h-[34px] flex-1 rounded-lg border border-border bg-background px-3 py-1 text-xs text-foreground focus:border-primary focus:outline-none"
                                    />
                                    <div className="flex shrink-0 items-center gap-1.5">
                                      <button
                                        type="button"
                                        disabled={isGrading}
                                        onClick={() =>
                                          void handleMarkAttempt(attempt, true)
                                        }
                                        className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg px-3 py-1 text-[11px] font-bold transition-opacity disabled:opacity-50 ${
                                          attempt.isCorrect
                                            ? 'bg-emerald-600 text-white'
                                            : 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300'
                                        }`}
                                      >
                                        {isGrading ? (
                                          <Loader2 className="h-3 w-3 animate-spin" />
                                        ) : (
                                          <Check className="h-3 w-3" />
                                        )}
                                        <span>Mark Correct</span>
                                      </button>

                                      <button
                                        type="button"
                                        disabled={isGrading}
                                        onClick={() =>
                                          void handleMarkAttempt(attempt, false)
                                        }
                                        className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg px-3 py-1 text-[11px] font-bold transition-opacity disabled:opacity-50 ${
                                          !attempt.isCorrect
                                            ? 'bg-rose-600 text-white'
                                            : 'border border-rose-500/40 bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 dark:text-rose-400'
                                        }`}
                                      >
                                        <X className="h-3 w-3" />
                                        <span>Mark Wrong</span>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {staffDetailView === 'mail' && canManageInfoAndMail && (
                    <GmailComposerCard
                      recipientsLabel={activeMailRecipients.label}
                      mailtoHref={buildMailtoUrl({
                        to: activeMailRecipients.to,
                        bcc: activeMailRecipients.bcc,
                        subject: mailSubject,
                        body: mailBody,
                      })}
                      gmailToken={gmailToken}
                      connectingGmail={connectingGmail}
                      subject={mailSubject}
                      body={mailBody}
                      confirmSend={confirmSendMail}
                      sending={sendingMail}
                      statusMsg={mailStatus}
                      errorMsg={mailError}
                      onSubjectChange={(v) => {
                        setMailSubject(v);
                        setConfirmSendMail(false);
                      }}
                      onBodyChange={(v) => {
                        setMailBody(v);
                        setConfirmSendMail(false);
                      }}
                      onConnectGmail={() => void handleConnectGmail()}
                      onRequestConfirm={handleRequestSendConfirmation}
                      onCancelConfirm={() => setConfirmSendMail(false)}
                      onConfirmSend={() => void handleConfirmedSendGmail()}
                    />
                  )}
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search name, ID, email, mobile, school, area, district, location, or device..."
                          className="w-full rounded-xl border border-border bg-card py-2 pr-4 pl-10 text-xs text-foreground focus:border-primary focus:outline-none sm:text-sm"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {filteredUsers.length > 0 && (
                          <button
                            type="button"
                            onClick={handleExportDatabaseCsv}
                            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download All List (CSV)</span>
                          </button>
                        )}
                        {canManageInfoAndMail && filteredUsers.length > 0 && (
                          <button
                            type="button"
                            onClick={openBulkMailComposer}
                            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-bold text-indigo-600 hover:bg-indigo-500/20 dark:text-indigo-400"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Email Filtered ({filteredUsers.length})</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-muted/25 px-3.5 py-2.5 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Category:
                        </span>
                        {(['All', 'Primary', 'Junior', 'Secondary'] as const).map(
                          (cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setCategoryFilter(cat)}
                              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                                categoryFilter === cat
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-background text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {cat}
                            </button>
                          ),
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Status:
                        </span>
                        {(['all', 'active', 'blocked'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setStatusFilter(st)}
                            className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                              statusFilter === st
                                ? 'bg-indigo-600 text-white'
                                : 'bg-background text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                        <span className="ml-2 font-mono text-[11px] font-semibold text-foreground">
                          {filteredUsers.length} record
                          {filteredUsers.length === 1 ? '' : 's'}
                        </span>
                        {telemetryDirLoading && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-indigo-500">
                            <Loader2 className="h-3 w-3 animate-spin" />
                            <span>Loading location/device...</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {adminLoading ? (
                    <div className="flex items-center justify-center py-12 text-xs text-muted-foreground">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin text-primary" />
                      <span>Loading complete quiz participants database...</span>
                    </div>
                  ) : filteredUsers.length === 0 ? (
                    <div className="rounded-2xl border border-border bg-card p-8 text-center text-xs text-muted-foreground">
                      No matching quiz participant accounts found.
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
                      <table className="w-max min-w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-border bg-muted/45 text-muted-foreground whitespace-nowrap">
                            <th className="px-4 py-3 font-semibold">Participant</th>
                            <th className="px-3 py-3 font-semibold">ID &amp; Role</th>
                            <th className="px-3 py-3 font-semibold">Contact &amp; Personal</th>
                            <th className="px-3 py-3 font-semibold">Academic &amp; Quiz Prefs</th>
                            <th className="px-3 py-3 font-semibold">Division / District / Thana / Area</th>
                            <th className="px-3 py-3 font-semibold">Bio</th>
                            <th className="px-3 py-3 font-semibold">Score &amp; Approval</th>
                            <th className="px-3 py-3 font-semibold">Staff Remark</th>
                            <th className="px-3 py-3 font-semibold text-indigo-600 dark:text-indigo-400">
                              Participation Area Location (Staff)
                            </th>
                            <th className="px-3 py-3 font-semibold text-indigo-600 dark:text-indigo-400">
                              Device Info (Staff)
                            </th>
                            <th className="px-3 py-3 font-semibold">Activity &amp; Status</th>
                            <th className="px-4 py-3 text-right font-semibold">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredUsers.map((item) => {
                            const tel = staffTelemetryByUid[item.uid];
                            return (
                              <tr
                                key={item.uid}
                                className="border-b border-border align-top last:border-b-0 hover:bg-muted/25"
                              >
                                <td className="px-4 py-3">
                                  <div className="flex items-center gap-2.5 min-w-[200px]">
                                    <ParticipantAvatarBox
                                      avatarUrl={item.avatarUrl}
                                      name={item.name}
                                      size="sm"
                                    />
                                    <div className="min-w-0">
                                      <div className="font-semibold text-foreground">
                                        {item.name}
                                      </div>
                                      <div className="truncate text-[11px] text-muted-foreground">
                                        {item.email}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-3 py-3 whitespace-nowrap">
                                  <div className="font-mono font-bold text-primary">
                                    #{item.username}
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-muted-foreground">
                                    {item.role} ·{' '}
                                    {item.confirmed ? 'Confirmed' : 'Pending'}
                                  </div>
                                </td>
                                <td className="px-3 py-3 whitespace-nowrap">
                                  <div className="font-mono text-foreground">
                                    {item.mobile || '—'}
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-muted-foreground">
                                    {item.gender} · DOB: {item.dateOfBirth || '—'}
                                  </div>
                                </td>
                                <td className="px-3 py-3 min-w-[210px]">
                                  <div className="flex flex-wrap items-center gap-1.5 font-medium text-foreground">
                                    <span>{item.studentClass || '—'}</span>
                                    <span className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-primary">
                                      {item.category}
                                    </span>
                                    <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-bold text-foreground">
                                      {item.questionLanguage}
                                    </span>
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-foreground/90">
                                    {item.school || '—'}
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-muted-foreground">
                                    Medium: {item.medium || 'Bangla Medium'}
                                  </div>
                                </td>
                                <td className="px-3 py-3 min-w-[210px] text-muted-foreground">
                                  <div className="font-medium text-foreground">
                                    {item.areaName || '—'}
                                  </div>
                                  <div className="text-[11px]">
                                    {[item.thana, item.district, item.division]
                                      .filter(Boolean)
                                      .join(', ') || '—'}
                                  </div>
                                </td>
                                <td className="px-3 py-3 max-w-[180px] text-[11px] text-muted-foreground">
                                  <div className="line-clamp-3">
                                    {item.bio || '—'}
                                  </div>
                                </td>
                                <td className="px-3 py-3 whitespace-nowrap">
                                  <div className="font-mono font-bold tabular-nums text-primary">
                                    {item.totalCorrect}/{item.totalAttempted} solved
                                  </div>
                                  <div className="mt-0.5">
                                    {resultsPublished || item.resultApproved ? (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                        <Eye className="h-3 w-3" />
                                        <span>
                                          Approved
                                          {item.resultApprovedByEmail
                                            ? ` (${item.resultApprovedByEmail})`
                                            : ''}
                                        </span>
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                                        <EyeOff className="h-3 w-3" />
                                        <span>Pending Approval</span>
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td className="px-3 py-3 max-w-[180px] text-[11px] text-muted-foreground">
                                  <div className="line-clamp-3">
                                    {item.adminRemark || '—'}
                                  </div>
                                </td>
                                <td className="px-3 py-3 min-w-[185px]">
                                  {tel ? (
                                    <div className="space-y-0.5">
                                      <div className="font-medium text-indigo-700 dark:text-indigo-300">
                                        {tel.locationLabel || 'Detected area'}
                                      </div>
                                      <div className="font-mono text-[10px] text-muted-foreground">
                                        {tel.locationSource.toUpperCase()} · {tel.timezone || '—'}
                                      </div>
                                      {(tel.latitude !== 0 || tel.longitude !== 0) && (
                                        <div className="font-mono text-[10px] text-muted-foreground">
                                          {tel.latitude.toFixed(3)}, {tel.longitude.toFixed(3)}
                                        </div>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="text-[11px] text-muted-foreground">
                                      Not recorded yet
                                    </span>
                                  )}
                                </td>
                                <td className="px-3 py-3 min-w-[185px]">
                                  {tel ? (
                                    <div className="space-y-0.5">
                                      <div className="font-medium text-foreground">
                                        {tel.deviceSummary ||
                                          `${tel.deviceType} · ${tel.osName}`}
                                      </div>
                                      <div className="font-mono text-[10px] text-muted-foreground">
                                        {tel.browserName || '—'} · {tel.screenSize || '—'}
                                      </div>
                                    </div>
                                  ) : (
                                    <span className="text-[11px] text-muted-foreground">
                                      Not recorded yet
                                    </span>
                                  )}
                                </td>
                                <td className="px-3 py-3 whitespace-nowrap">
                                  <span
                                    className={`inline-flex rounded px-2 py-0.5 text-[10px] font-bold text-white ${
                                      item.status === 'active'
                                        ? 'bg-indigo-600'
                                        : 'bg-rose-600'
                                    }`}
                                  >
                                    {item.status === 'active' ? 'Active' : 'Blocked'}
                                  </span>
                                  <div className="mt-1 font-mono text-[10px] text-muted-foreground">
                                    Logins: {item.loginCount} · Last:{' '}
                                    {formatDateTime(item.lastLoginAtMs)}
                                  </div>
                                  <div className="font-mono text-[10px] text-muted-foreground">
                                    Reg: {formatDateTime(item.createdAtMs)}
                                  </div>
                                </td>
                                <td className="px-4 py-3 text-right whitespace-nowrap">
                                  <div className="flex flex-col items-end gap-1.5">
                                    <div className="flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setStaffDetailView('overview');
                                          setSelectedAdminUser(item);
                                        }}
                                        className="cursor-pointer rounded-lg bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground hover:opacity-90"
                                      >
                                        View
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedAdminUser(item);
                                          setStaffDetailView('grading');
                                        }}
                                        className="cursor-pointer rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 hover:bg-amber-500/20 dark:text-amber-300"
                                      >
                                        Mark
                                      </button>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-end gap-1">
                                      {canManageInfoAndMail && (
                                        <>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setSelectedAdminUser(item);
                                              setStaffDetailView('edit-info');
                                            }}
                                            className="cursor-pointer rounded border border-border px-2 py-0.5 text-[10px] font-semibold text-foreground hover:border-primary/40"
                                          >
                                            Edit
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openSingleMailComposer(item)}
                                            className="cursor-pointer rounded border border-indigo-500/40 px-2 py-0.5 text-[10px] font-semibold text-indigo-600 hover:bg-indigo-500/10 dark:text-indigo-400"
                                          >
                                            Mail
                                          </button>
                                        </>
                                      )}
                                      {canDeleteUsers &&
                                        (confirmRowDeleteUid === item.uid ? (
                                          <span className="inline-flex items-center gap-1 rounded border border-rose-500/45 bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-rose-600 dark:text-rose-400">
                                            <span>Remove?</span>
                                            <button
                                              type="button"
                                              disabled={busyUid === item.uid}
                                              onClick={() => void handleAdminDelete(item)}
                                              className="cursor-pointer font-bold underline disabled:opacity-50"
                                            >
                                              {busyUid === item.uid ? '...' : 'Yes'}
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => setConfirmRowDeleteUid(null)}
                                              className="cursor-pointer text-muted-foreground hover:text-foreground"
                                            >
                                              No
                                            </button>
                                          </span>
                                        ) : (
                                          <button
                                            type="button"
                                            onClick={() => setConfirmRowDeleteUid(item.uid)}
                                            className="cursor-pointer rounded border border-rose-500/35 px-2 py-0.5 text-[10px] font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                                          >
                                            Remove
                                          </button>
                                        ))}
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GmailComposerCard({
  recipientsLabel,
  mailtoHref,
  gmailToken,
  connectingGmail,
  subject,
  body,
  confirmSend,
  sending,
  statusMsg,
  errorMsg,
  onSubjectChange,
  onBodyChange,
  onConnectGmail,
  onRequestConfirm,
  onCancelConfirm,
  onConfirmSend,
}: {
  recipientsLabel: string;
  mailtoHref: string;
  gmailToken: string | null;
  connectingGmail: boolean;
  subject: string;
  body: string;
  confirmSend: boolean;
  sending: boolean;
  statusMsg: string;
  errorMsg: string;
  onSubjectChange: (next: string) => void;
  onBodyChange: (next: string) => void;
  onConnectGmail: () => void;
  onRequestConfirm: (e: FormEvent) => void;
  onCancelConfirm: () => void;
  onConfirmSend: () => void;
}) {
  return (
    <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-3">
        <div>
          <div className="flex items-center gap-2 font-display text-sm font-bold text-foreground sm:text-base">
            <Mail className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Send Email to Participant</span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Recipient: <strong className="text-foreground">{recipientsLabel}</strong>
          </p>
        </div>

        {!gmailToken ? (
          <button
            type="button"
            disabled={connectingGmail}
            onClick={onConnectGmail}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border border-[#747775]/40 bg-white px-4 py-1.5 text-xs font-semibold text-[#1f1f1f] shadow-xs hover:bg-[#f8f9fa] disabled:opacity-60"
          >
            {connectingGmail ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#4285F4]" />
            ) : (
              <Mail className="h-4 w-4 text-[#EA4335]" />
            )}
            <span>
              {connectingGmail ? 'Connecting Gmail...' : 'Connect Gmail to Send'}
            </span>
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Gmail Connected</span>
          </span>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {errorMsg}
        </div>
      )}
      {statusMsg && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {!confirmSend ? (
        <form onSubmit={onRequestConfirm} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-foreground">
              Subject *
            </label>
            <input
              type="text"
              required
              maxLength={200}
              value={subject}
              onChange={(e) => onSubjectChange(e.target.value)}
              placeholder="Enter email subject..."
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-foreground">
              Message *
            </label>
            <textarea
              required
              rows={6}
              maxLength={5000}
              value={body}
              onChange={(e) => onBodyChange(e.target.value)}
              placeholder="Write your email message..."
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open in Default Mail App</span>
            </a>

            <button
              type="submit"
              disabled={!gmailToken}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-xs hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Review &amp; Send via Gmail</span>
            </button>
          </div>
        </form>
      ) : (
        /* Mandatory Explicit Confirmation Preview before sending email via Gmail */
        <div className="space-y-4 rounded-2xl border border-indigo-500/40 bg-indigo-500/6 p-4 sm:p-5">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h5 className="font-display text-sm font-bold text-foreground">
                Confirm Sending Email via Gmail?
              </h5>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Please verify the recipient, subject, and message preview before
                sending.
              </p>
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-background p-3.5 text-xs">
            <div>
              <span className="font-semibold text-muted-foreground">To / Bcc: </span>
              <span className="font-medium text-foreground">{recipientsLabel}</span>
            </div>
            <div>
              <span className="font-semibold text-muted-foreground">Subject: </span>
              <span className="font-bold text-foreground">{subject}</span>
            </div>
            <div className="border-t border-border pt-2 whitespace-pre-wrap text-foreground/90 leading-relaxed">
              {body}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              disabled={sending}
              onClick={onCancelConfirm}
              className="min-h-[38px] cursor-pointer rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/40 disabled:opacity-50"
            >
              Back to Edit
            </button>
            <button
              type="button"
              disabled={sending}
              onClick={onConfirmSend}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-60"
            >
              {sending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>{sending ? 'Sending...' : 'Confirm & Send Email'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
