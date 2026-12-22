import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  CalendarClock,
  CheckCircle2,
  ImagePlus,
  Link2,
  Loader2,
  LogIn,
  LogOut,
  Save,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  Upload,
  X,
} from 'lucide-react';
import { BDJSO_MEDIA, type PageRoute } from '../data/bdjsoData';
import {
  DEFAULT_HERO_BANNER_CONFIG,
  getUserPermissions,
  isRegistrationCurrentlyActive,
  saveHeroBannerConfig,
  signInWithGoogle,
  signOutAccount,
  subscribeAuthState,
  type HeroBannerConfig,
  type StaffRole,
} from '../lib/firebase';

const PRESET_BANNERS = [
  {
    label: 'IJSO 2026 Bangladesh Team Banner',
    url: BDJSO_MEDIA.heroMain,
    title: 'আইজেএসও ২০২৬-এ অংশগ্রহণকারী বাংলাদেশ দল',
    badge: 'Official Showcase · 23rd IJSO 2026',
  },
  {
    label: '23rd IJSO Press Conference Squad',
    url: BDJSO_MEDIA.ijsoTeamPhoto,
    title: '23rd International Junior Science Olympiad — Team Press Meet',
    badge: 'Sofia, Bulgaria · Dec 2–9, 2026',
  },
  {
    label: '12th BdJSO National Round Hall',
    url: BDJSO_MEDIA.heroNight,
    title: '12th Bangladesh Junior Science Olympiad National Round',
    badge: '12th BdJSO 2026 · National Finale',
  },
  {
    label: '22nd IJSO Sochi Medalists',
    url: BDJSO_MEDIA.ijso2025Team,
    title: 'Bangladesh Delegation at 22nd IJSO — 6 Global Medals',
    badge: '45 Total IJSO Medals',
  },
];

const ROUTE_OPTIONS: { value: PageRoute; label: string }[] = [
  { value: 'result', label: 'Results & Medal Records (/result)' },
  { value: 'events', label: 'Events & Noticeboard (/events)' },
  { value: 'preparation', label: 'Preparation Hub & Books (/preparation)' },
  { value: 'quiz-arena', label: 'Practice Quiz Arena (/quiz-arena)' },
  { value: 'ijso', label: 'International IJSO Page (/ijso)' },
  { value: 'executives', label: 'Executive Team & Join Team (/executives)' },
  { value: 'blog', label: 'Articles & Insights (/blog)' },
  { value: 'payment', label: 'Fee & Payment Gateway (/payment)' },
  { value: 'contact', label: 'Contact & Regional Desks (/contact)' },
];

async function compressBannerImageFile(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Invalid image file.'));
    image.src = dataUrl;
  });

  const maxWidth = 1440;
  const scale = img.width > maxWidth ? maxWidth / img.width : 1;
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas compression unsupported.');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  let quality = 0.84;
  let result = canvas.toDataURL('image/jpeg', quality);
  while (result.length > 390000 && quality > 0.35) {
    quality -= 0.12;
    result = canvas.toDataURL('image/jpeg', quality);
  }
  if (result.length > 440000) {
    throw new Error('Banner image is too large. Please use a smaller image or HTTPS link.');
  }
  return result;
}

export function HeroBannerAdminModal({
  open,
  onClose,
  currentConfig,
}: {
  open: boolean;
  onClose: () => void;
  currentConfig: HeroBannerConfig;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [canManageBanner, setCanManageBanner] = useState(false);
  const [staffRole, setStaffRole] = useState<StaffRole | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [form, setForm] = useState<HeroBannerConfig>(currentConfig);
  const [fallbackMode, setFallbackMode] = useState<'route' | 'url'>('route');
  const [saveBusy, setSaveBusy] = useState(false);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(currentConfig);
      setFallbackMode(
        /^https?:\/\//i.test(currentConfig.fallbackButtonTarget) ? 'url' : 'route',
      );
      setErrorMsg('');
      setSavedNotice(false);
    }
  }, [open, currentConfig]);

  useEffect(() => {
    return subscribeAuthState(async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const perms = await getUserPermissions(nextUser);
        setCanManageBanner(perms.isManagerOrAdmin);
        setStaffRole(perms.role);
      } else {
        setCanManageBanner(false);
        setStaffRole(null);
      }
    });
  }, []);

  if (!open) return null;

  async function handleGoogleSignIn() {
    setAuthBusy(true);
    setErrorMsg('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Google sign-in cancelled.',
      );
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadBusy(true);
    setErrorMsg('');
    try {
      const compressed = await compressBannerImageFile(file);
      setForm((prev) => ({ ...prev, bannerImageUrl: compressed }));
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not process image file.',
      );
    } finally {
      setUploadBusy(false);
      e.target.value = '';
    }
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!user || !canManageBanner) return;
    setSaveBusy(true);
    setErrorMsg('');
    setSavedNotice(false);
    try {
      await saveHeroBannerConfig(user, form);
      setSavedNotice(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to save banner settings.',
      );
    } finally {
      setSaveBusy(false);
    }
  }

  const previewRegActive = isRegistrationCurrentlyActive(form);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hero-admin-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-background p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              {staffRole === 'manager' ? 'Manager Controls' : 'Admin & Manager Controls'} · Hero 70% Banner &amp; Registration Window
            </p>
            <h2
              id="hero-admin-title"
              className="mt-1 font-display text-2xl font-bold text-foreground"
            >
              Manage Home Banner &amp; Registration
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <div className="flex items-center gap-2 rounded-full border border-border bg-muted/40 py-1 pr-2 pl-3 text-xs">
                <span className="max-w-[160px] truncate font-medium text-foreground">
                  {user.email}
                </span>
                {staffRole && (
                  <span className="rounded bg-primary/15 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-primary">
                    {staffRole}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => void signOutAccount()}
                  aria-label="Sign out"
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-background hover:text-foreground"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{authBusy ? 'Signing in...' : 'Staff Sign In'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close banner admin modal"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!user ? (
          <div className="mt-6 rounded-2xl border border-border bg-card p-8 text-center">
            <ShieldCheck className="mx-auto h-10 w-10 text-primary" />
            <h3 className="mt-3 font-display text-lg font-bold text-foreground">
              Admin / Manager Sign-In Required
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs text-muted-foreground">
              Sign in as an authorized BdJSO Admin or Manager to post a banner to the 70%
              Home Showcase, schedule Registration dates (with automatic expiry),
              or set the replacement link button when registration is closed.
            </p>
            <button
              type="button"
              disabled={authBusy}
              onClick={handleGoogleSignIn}
              className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2 text-xs font-bold text-primary-foreground hover:opacity-90"
            >
              <LogIn className="h-4 w-4" />
              <span>{authBusy ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>
          </div>
        ) : !canManageBanner ? (
          <div className="mt-6 rounded-2xl border border-rose-500/35 bg-rose-500/8 p-6 text-center text-xs">
            <div className="font-bold text-foreground">
              Signed in as {user.email} (Role: {staffRole ?? 'Participant'})
            </div>
            <p className="mt-1 text-muted-foreground">
              {staffRole
                ? 'Moderators manage quiz questions & grading only. Only Admins or Managers can edit Home banners or registration schedule.'
                : 'Participant accounts can register, participate in quizzes, and view the website only.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSave} className="mt-6 space-y-6">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-500"
              >
                {errorMsg}
              </div>
            )}

            {savedNotice && (
              <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Saved to Firestore! The Home 70% banner and registration
                  button state are now updated for all visitors.
                </span>
              </div>
            )}

            {/* Section 1: 70% Banner Post Settings */}
            <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
                  <ImagePlus className="h-4 w-4 text-primary" />
                  <span>70% Home Banner Showcase</span>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary hover:bg-primary/20">
                  {uploadBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  <span>{uploadBusy ? 'Compressing...' : 'Upload Banner Image'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap gap-1.5">
                {PRESET_BANNERS.map((preset) => (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        bannerImageUrl: preset.url,
                        bannerTitle: preset.title,
                        bannerBadge: preset.badge,
                      }))
                    }
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                      form.bannerImageUrl === preset.url
                        ? 'border-primary bg-primary/15 text-primary'
                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Live Preview */}
              <div className="overflow-hidden rounded-2xl border border-border bg-white/95 p-2">
                <img
                  src={form.bannerImageUrl}
                  alt="Hero Banner Preview"
                  className="max-h-52 w-full rounded-xl object-contain"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-foreground">
                    Banner Image URL or Local Asset Path *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.bannerImageUrl}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        bannerImageUrl: e.target.value,
                      }))
                    }
                    placeholder="https://... or /assets/bdjso/media/hero-main.jpg"
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Banner Caption Title (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={form.bannerTitle}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        bannerTitle: e.target.value,
                      }))
                    }
                    placeholder="e.g. আইজেএসও ২০২৬-এ অংশগ্রহণকারী বাংলাদেশ দল"
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Banner Badge / Tag (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={form.bannerBadge}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        bannerBadge: e.target.value,
                      }))
                    }
                    placeholder="e.g. Official Showcase · 2026"
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Admin Registration Schedule & Auto-Removal */}
            <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
                  <CalendarClock className="h-4 w-4 text-primary" />
                  <span>Registration Visibility &amp; Auto-Expiry Timer</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      registrationOpen: !prev.registrationOpen,
                    }))
                  }
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                    form.registrationOpen
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'border-border bg-muted text-muted-foreground'
                  }`}
                >
                  {form.registrationOpen ? (
                    <ToggleRight className="h-4 w-4" />
                  ) : (
                    <ToggleLeft className="h-4 w-4" />
                  )}
                  <span>
                    {form.registrationOpen
                      ? 'Registration Enabled'
                      : 'Registration Off (Closed)'}
                  </span>
                </button>
              </div>

              <div className="rounded-xl border border-border/70 bg-muted/40 px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-foreground">
                  Current Live Preview:{' '}
                </span>
                {previewRegActive ? (
                  <span className="font-bold text-emerald-500">
                    Registration button ACTIVE (auto-hides after End Date/Time)
                  </span>
                ) : (
                  <span className="font-bold text-amber-500">
                    Registration HIDDEN — showing alternative link button below
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Registration Starts At (Optional)
                  </label>
                  <input
                    type="datetime-local"
                    value={form.registrationStartsAt}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        registrationStartsAt: e.target.value,
                      }))
                    }
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Registration Ends At (Auto-Remove)
                  </label>
                  <input
                    type="datetime-local"
                    value={form.registrationEndsAt}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        registrationEndsAt: e.target.value,
                      }))
                    }
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Active Registration Button Text
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={form.registrationButtonLabel}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        registrationButtonLabel: e.target.value,
                      }))
                    }
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Fallback Button Link (Shown when Registration is Closed / Ended) */}
            <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
                  <Link2 className="h-4 w-4 text-primary" />
                  <span>
                    Replacement Link Button (Shown When Reg Time Is Closed)
                  </span>
                </div>

                <div className="inline-flex rounded-lg bg-muted p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      setFallbackMode('route');
                      if (/^https?:\/\//i.test(form.fallbackButtonTarget)) {
                        setForm((prev) => ({
                          ...prev,
                          fallbackButtonTarget: 'result',
                        }));
                      }
                    }}
                    className={`cursor-pointer rounded-md px-2.5 py-1 font-semibold ${
                      fallbackMode === 'route'
                        ? 'bg-background text-foreground shadow-xs'
                        : 'text-muted-foreground'
                    }`}
                  >
                    App Page
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFallbackMode('url');
                      if (!/^https?:\/\//i.test(form.fallbackButtonTarget)) {
                        setForm((prev) => ({
                          ...prev,
                          fallbackButtonTarget: 'https://online.bdjso.org',
                        }));
                      }
                    }}
                    className={`cursor-pointer rounded-md px-2.5 py-1 font-semibold ${
                      fallbackMode === 'url'
                        ? 'bg-background text-foreground shadow-xs'
                        : 'text-muted-foreground'
                    }`}
                  >
                    External URL
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Replacement Button Text *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={form.fallbackButtonLabel}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        fallbackButtonLabel: e.target.value,
                      }))
                    }
                    placeholder="e.g. View 2026 National Results"
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    {fallbackMode === 'route'
                      ? 'Destination Page *'
                      : 'Destination URL (https://...) *'}
                  </label>
                  {fallbackMode === 'route' ? (
                    <select
                      value={form.fallbackButtonTarget}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          fallbackButtonTarget: e.target.value,
                        }))
                      }
                      className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                    >
                      {ROUTE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="url"
                      required
                      value={form.fallbackButtonTarget}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          fallbackButtonTarget: e.target.value,
                        }))
                      }
                      placeholder="https://online.bdjso.org"
                      className="mt-1 min-h-[40px] w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => setForm(DEFAULT_HERO_BANNER_CONFIG)}
                className="cursor-pointer rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                Reset to Default Showcase
              </button>

              <button
                type="submit"
                disabled={saveBusy || uploadBusy}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-90 disabled:opacity-60"
              >
                {saveBusy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving to Firestore...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Publish Banner &amp; Settings</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
