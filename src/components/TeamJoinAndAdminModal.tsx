import { useEffect, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  Clock,
  FolderKanban,
  Loader2,
  LogIn,
  LogOut,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
  XCircle,
} from 'lucide-react';
import {
  EXEC_GROUP_LABELS,
  EXEC_GROUP_ORDER,
  EXEC_YEARS,
  type ExecutiveGroup,
} from '../data/executivesData';
import {
  approveAndSaveExecutiveByAdmin,
  checkIsAdminUser,
  fetchAllTeamApplicationsForAdmin,
  fetchMyTeamApplications,
  rejectApplicationByAdmin,
  signInWithGoogle,
  signOutAccount,
  submitTeamApplication,
  subscribeAuthState,
  type ApplicationStatus,
  type TeamApplicationRecord,
} from '../lib/firebase';

export type TeamModalTab = 'apply' | 'admin';

const ROLE_PRESETS: Record<ExecutiveGroup, string[]> = {
  coordinators: ['Coordinator', 'Program Officer', 'Academic Advisor', 'Regional Coordinator'],
  core_team: ['Organizing Secretary', 'Core Team', 'Technical Coordinator', 'Media & Outreach'],
  volunteers: ['Volunteer', 'Academic Mentor', 'Campus Ambassador', 'Event Volunteer'],
};

interface AdminDraftEdits {
  category: ExecutiveGroup;
  role: string;
  year: number;
}

export function TeamJoinAndAdminModal({
  open,
  initialTab = 'apply',
  defaultYear = 2026,
  onClose,
  onExecutiveRosterUpdated,
}: {
  open: boolean;
  initialTab?: TeamModalTab;
  defaultYear?: number;
  onClose: () => void;
  onExecutiveRosterUpdated: () => Promise<void> | void;
}) {
  const [activeTab, setActiveTab] = useState<TeamModalTab>(initialTab);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  // Applicant Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institution, setInstitution] = useState('');
  const [department, setDepartment] = useState('');
  const [location, setLocation] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [requestedGroup, setRequestedGroup] = useState<ExecutiveGroup>('volunteers');
  const [requestedRole, setRequestedRole] = useState('Volunteer');
  const [year, setYear] = useState<number>(defaultYear);
  const [motivation, setMotivation] = useState('');
  const [submitBusy, setSubmitBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  // My Applications & Admin Queue State
  const [myApplications, setMyApplications] = useState<TeamApplicationRecord[]>([]);
  const [adminApps, setAdminApps] = useState<TeamApplicationRecord[]>([]);
  const [adminFilter, setAdminFilter] = useState<'all' | ApplicationStatus>('pending');
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, AdminDraftEdits>>({});

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    const unsub = subscribeAuthState(async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        setName((prev) => prev || nextUser.displayName || '');
        setEmail((prev) => prev || nextUser.email || '');
        const adminOk = await checkIsAdminUser(nextUser);
        setIsAdmin(adminOk);
      } else {
        setIsAdmin(false);
        setMyApplications([]);
        setAdminApps([]);
      }
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!open || !authReady || !user) return;
    let cancelled = false;

    async function loadData() {
      if (!user) return;
      if (activeTab === 'apply') {
        try {
          const mine = await fetchMyTeamApplications(user);
          if (!cancelled) setMyApplications(mine);
        } catch {
          // Non-blocking for applicant history
        }
      } else if (activeTab === 'admin' && isAdmin) {
        setAdminLoading(true);
        setAdminError('');
        try {
          const all = await fetchAllTeamApplicationsForAdmin();
          if (!cancelled) {
            setAdminApps(all);
            const initialDrafts: Record<string, AdminDraftEdits> = {};
            for (const app of all) {
              initialDrafts[app.id] = {
                category: app.assignedGroup,
                role: app.assignedRole,
                year: app.year,
              };
            }
            setDrafts(initialDrafts);
          }
        } catch (err) {
          if (!cancelled) {
            setAdminError(
              err instanceof Error
                ? 'Unable to load applications. Confirm admin permissions.'
                : 'Unable to load applications.',
            );
          }
        } finally {
          if (!cancelled) setAdminLoading(false);
        }
      }
    }

    void loadData();
    return () => {
      cancelled = true;
    };
  }, [open, authReady, user, activeTab, isAdmin]);

  if (!open) return null;

  async function handleGoogleSignIn() {
    setAuthBusy(true);
    setFormError('');
    setAdminError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Google sign-in was cancelled.',
      );
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleApplySubmit(e: FormEvent) {
    e.preventDefault();
    setFormError('');
    setSubmittedId(null);

    let activeUser = user;
    if (!activeUser) {
      setAuthBusy(true);
      try {
        activeUser = await signInWithGoogle();
      } catch {
        setFormError('Please sign in with Google to save your application to the database.');
        setAuthBusy(false);
        return;
      }
      setAuthBusy(false);
    }

    setSubmitBusy(true);
    try {
      const id = await submitTeamApplication(activeUser, {
        name,
        email,
        phone,
        institution,
        department,
        location,
        photoUrl,
        requestedGroup,
        requestedRole,
        year,
        motivation,
      });
      setSubmittedId(id);
      setMotivation('');
      setPhone('');
      setPhotoUrl('');
      const refreshed = await fetchMyTeamApplications(activeUser);
      setMyApplications(refreshed);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Could not save application.',
      );
    } finally {
      setSubmitBusy(false);
    }
  }

  async function handleApproveSave(app: TeamApplicationRecord) {
    if (!user || !isAdmin) return;
    const draft = drafts[app.id] ?? {
      category: app.assignedGroup,
      role: app.assignedRole,
      year: app.year,
    };
    setActionBusyId(app.id);
    setAdminError('');
    try {
      await approveAndSaveExecutiveByAdmin(
        user,
        app,
        draft.category,
        draft.role,
        draft.year,
      );
      const updatedList = await fetchAllTeamApplicationsForAdmin();
      setAdminApps(updatedList);
      await onExecutiveRosterUpdated();
    } catch (err) {
      setAdminError(
        err instanceof Error ? err.message : 'Failed to approve application.',
      );
    } finally {
      setActionBusyId(null);
    }
  }

  async function handleRejectOrRemove(app: TeamApplicationRecord) {
    if (!user || !isAdmin) return;
    setActionBusyId(app.id);
    setAdminError('');
    try {
      await rejectApplicationByAdmin(user, app);
      const updatedList = await fetchAllTeamApplicationsForAdmin();
      setAdminApps(updatedList);
      await onExecutiveRosterUpdated();
    } catch (err) {
      setAdminError(
        err instanceof Error ? err.message : 'Failed to update application status.',
      );
    } finally {
      setActionBusyId(null);
    }
  }

  const filteredAdminApps = adminApps.filter((a) =>
    adminFilter === 'all' ? true : a.status === adminFilter,
  );

  const pendingCount = adminApps.filter((a) => a.status === 'pending').length;
  const approvedCount = adminApps.filter((a) => a.status === 'approved').length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-team-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border bg-background p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              BdJSO Executive &amp; Volunteer Recruitment
            </p>
            <h2
              id="join-team-modal-title"
              className="mt-1 font-display text-2xl font-bold text-foreground"
            >
              Join BdJSO Team &amp; Admin Review
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <div className="flex items-center gap-2 rounded-full border border-border bg-muted/40 py-1 pr-2 pl-3 text-xs">
                <span className="max-w-[160px] truncate font-medium text-foreground">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={() => void signOutAccount()}
                  title="Sign out"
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
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground hover:border-primary/50 hover:text-primary"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{authBusy ? 'Signing in...' : 'Google Sign In'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close team modal"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Team Recruitment and Admin Tabs"
            className="inline-flex rounded-xl bg-muted p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'apply'}
              onClick={() => setActiveTab('apply')}
              className={`inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${
                activeTab === 'apply'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <UserPlus className="h-3.5 w-3.5 text-primary" />
              <span>Join BdJSO Team</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'admin'}
              onClick={() => setActiveTab('admin')}
              className={`inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${
                activeTab === 'admin'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span>Admin Approval Panel</span>
            </button>
          </div>

          <span className="font-mono text-[11px] text-muted-foreground">
            Saved in Cloud Database · Published by Category
          </span>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* TAB 1: JOIN BDJSO TEAM APPLICATION FORM                          */}
        {/* ---------------------------------------------------------------- */}
        {activeTab === 'apply' && (
          <div className="mt-6 space-y-6">
            {submittedId && (
              <div className="flex items-start gap-3 rounded-2xl border border-primary/40 bg-primary/10 p-4 text-xs text-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="font-bold text-foreground">
                    Application Saved to Database ({submittedId})
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    Your details have been submitted for review. Once a BdJSO admin
                    approves and assigns your category, your profile card and
                    unique Executive link will appear live on the Executive page.
                  </p>
                </div>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-500"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleApplySubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="team-name"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Full Name *
                  </label>
                  <input
                    id="team-name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tasnim Rahman"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="team-email"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Email Address *
                  </label>
                  <input
                    id="team-email"
                    type="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="team-phone"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="team-phone"
                    type="tel"
                    required
                    maxLength={24}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="team-location"
                    className="block text-xs font-semibold text-foreground"
                  >
                    District / Location
                  </label>
                  <input
                    id="team-location"
                    type="text"
                    maxLength={120}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Dhaka / Rajshahi / Sylhet"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="team-institution"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Institution / University / School *
                  </label>
                  <input
                    id="team-institution"
                    type="text"
                    required
                    maxLength={160}
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g. BUET / University of Dhaka / Notre Dame College"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="team-dept"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Department / Class
                  </label>
                  <input
                    id="team-dept"
                    type="text"
                    maxLength={100}
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. EEE / Physics / Class 11"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="team-category"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Preferred Team Category *
                  </label>
                  <select
                    id="team-category"
                    value={requestedGroup}
                    onChange={(e) => {
                      const nextGroup = e.target.value as ExecutiveGroup;
                      setRequestedGroup(nextGroup);
                      setRequestedRole(ROLE_PRESETS[nextGroup][0]);
                    }}
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  >
                    {EXEC_GROUP_ORDER.map((g) => (
                      <option key={g} value={g}>
                        {EXEC_GROUP_LABELS[g]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="col-span-2">
                    <label
                      htmlFor="team-role"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Requested Role *
                    </label>
                    <input
                      id="team-role"
                      type="text"
                      required
                      maxLength={100}
                      value={requestedRole}
                      onChange={(e) => setRequestedRole(e.target.value)}
                      placeholder="Volunteer / Mentor"
                      className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="team-year"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Year *
                    </label>
                    <select
                      id="team-year"
                      value={year}
                      onChange={(e) => setYear(Number(e.target.value))}
                      className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-2.5 py-2 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                    >
                      {EXEC_YEARS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="team-photo"
                  className="block text-xs font-semibold text-foreground"
                >
                  Portrait Photo URL (Optional HTTPS Link)
                </label>
                <input
                  id="team-photo"
                  type="url"
                  maxLength={500}
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="https://drive.google.com/thumbnail?id=...&sz=w1000"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="team-motivation"
                  className="block text-xs font-semibold text-foreground"
                >
                  Experience &amp; Why You Want to Join BdJSO Team *
                </label>
                <textarea
                  id="team-motivation"
                  required
                  rows={3}
                  minLength={10}
                  maxLength={600}
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="Briefly share your Olympiad, mentoring, organizing, or volunteer background..."
                  className="mt-1.5 w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <p className="text-[11px] text-muted-foreground">
                  Phone numbers stay private inside your application and are masked
                  if approved on the Executive directory.
                </p>
                <button
                  type="submit"
                  disabled={submitBusy || authBusy}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-95 disabled:opacity-70 whitespace-nowrap"
                >
                  {submitBusy ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Saving to Database...</span>
                    </>
                  ) : user ? (
                    <>
                      <UserPlus className="h-4 w-4" />
                      <span>Submit Application</span>
                    </>
                  ) : (
                    <>
                      <LogIn className="h-4 w-4" />
                      <span>Sign in with Google &amp; Submit</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Applicant's Own Submitted Records */}
            {user && myApplications.length > 0 && (
              <div className="border-t border-border pt-5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Your Submitted Team Applications ({myApplications.length})
                </h3>
                <div className="mt-3 space-y-2.5">
                  {myApplications.map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-xs"
                    >
                      <div>
                        <div className="font-bold text-foreground">
                          {app.name} ·{' '}
                          <span className="text-primary">{app.assignedRole}</span>
                        </div>
                        <div className="mt-0.5 text-muted-foreground">
                          Category: {EXEC_GROUP_LABELS[app.assignedGroup]} · Year{' '}
                          {app.year}
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase ${
                          app.status === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : app.status === 'rejected'
                              ? 'bg-rose-500/15 text-rose-500'
                              : 'bg-amber-500/15 text-amber-500'
                        }`}
                      >
                        {app.status === 'approved' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : app.status === 'rejected' ? (
                          <XCircle className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        <span>{app.status}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* TAB 2: ADMIN APPROVAL & CATEGORY CONSOLE                         */}
        {/* ---------------------------------------------------------------- */}
        {activeTab === 'admin' && (
          <div className="mt-6 space-y-5">
            {!user ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center">
                <ShieldCheck className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                  Admin Sign-In Required
                </h3>
                <p className="mx-auto mt-1 max-w-md text-xs text-muted-foreground">
                  Sign in with an authorized BdJSO administrator Google account to
                  review applications, assign categories (Secretariat, Organizing
                  Secretary, Volunteers &amp; Mentors), and publish approved members.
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
            ) : !isAdmin ? (
              <div className="rounded-2xl border border-rose-500/35 bg-rose-500/8 p-6 text-center text-xs">
                <div className="font-bold text-foreground">
                  Signed in as {user.email}
                </div>
                <p className="mt-1 text-muted-foreground">
                  This account does not have BdJSO Admin privileges to approve
                  team members or manage executive categories.
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'pending', label: `Pending (${pendingCount})` },
                        { id: 'approved', label: `Approved (${approvedCount})` },
                        { id: 'rejected', label: 'Rejected' },
                        { id: 'all', label: `All (${adminApps.length})` },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setAdminFilter(f.id)}
                        className={`min-h-[34px] cursor-pointer rounded-full border px-3.5 py-1 font-mono text-xs font-semibold transition-colors ${
                          adminFilter === f.id
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-card text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Admin: {user.email}</span>
                  </span>
                </div>

                {adminError && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-500"
                  >
                    {adminError}
                  </div>
                )}

                {adminLoading ? (
                  <div className="flex items-center justify-center gap-2 py-14 text-xs text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    <span>Loading applications from Firestore...</span>
                  </div>
                ) : filteredAdminApps.length === 0 ? (
                  <div className="rounded-2xl border border-border bg-card py-12 text-center text-xs text-muted-foreground">
                    No applications found in this view.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredAdminApps.map((app) => {
                      const draft = drafts[app.id] ?? {
                        category: app.assignedGroup,
                        role: app.assignedRole,
                        year: app.year,
                      };
                      const busy = actionBusyId === app.id;

                      return (
                        <div
                          key={app.id}
                          className="rounded-2xl border border-border bg-card p-5 space-y-4"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="font-display text-base font-bold text-foreground">
                                  {app.name}
                                </h4>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                                    app.status === 'approved'
                                      ? 'bg-emerald-500/15 text-emerald-500'
                                      : app.status === 'rejected'
                                        ? 'bg-rose-500/15 text-rose-500'
                                        : 'bg-amber-500/15 text-amber-500'
                                  }`}
                                >
                                  {app.status}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-muted-foreground">
                                {app.institution}
                                {app.department ? ` · ${app.department}` : ''}
                                {app.location ? ` · ${app.location}` : ''}
                              </p>
                              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                                {app.email} · {app.phone}
                              </p>
                            </div>

                            {app.photoUrl && (
                              <img
                                src={app.photoUrl}
                                alt={app.name}
                                referrerPolicy="no-referrer"
                                className="h-14 w-14 rounded-xl border border-border object-cover object-top"
                              />
                            )}
                          </div>

                          <p className="rounded-xl bg-muted/40 px-3.5 py-2.5 text-xs leading-relaxed text-foreground">
                            {app.motivation}
                          </p>

                          {/* Admin Category Assignment Controls */}
                          <div className="grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-12 sm:items-end">
                            <div className="sm:col-span-4">
                              <label className="flex items-center gap-1 text-[11px] font-semibold text-foreground">
                                <FolderKanban className="h-3 w-3 text-primary" />
                                <span>Assign Category</span>
                              </label>
                              <select
                                value={draft.category}
                                onChange={(e) =>
                                  setDrafts((prev) => ({
                                    ...prev,
                                    [app.id]: {
                                      ...draft,
                                      category: e.target.value as ExecutiveGroup,
                                    },
                                  }))
                                }
                                className="mt-1 min-h-[38px] w-full rounded-xl border border-input bg-background px-3 py-1.5 text-xs font-semibold text-foreground focus:border-primary focus:outline-none"
                              >
                                {EXEC_GROUP_ORDER.map((g) => (
                                  <option key={g} value={g}>
                                    {EXEC_GROUP_LABELS[g]}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="sm:col-span-4">
                              <label className="block text-[11px] font-semibold text-foreground">
                                Role Title
                              </label>
                              <input
                                type="text"
                                maxLength={100}
                                value={draft.role}
                                onChange={(e) =>
                                  setDrafts((prev) => ({
                                    ...prev,
                                    [app.id]: { ...draft, role: e.target.value },
                                  }))
                                }
                                className="mt-1 min-h-[38px] w-full rounded-xl border border-input bg-background px-3 py-1.5 text-xs text-foreground focus:border-primary focus:outline-none"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-[11px] font-semibold text-foreground">
                                Year
                              </label>
                              <select
                                value={draft.year}
                                onChange={(e) =>
                                  setDrafts((prev) => ({
                                    ...prev,
                                    [app.id]: {
                                      ...draft,
                                      year: Number(e.target.value),
                                    },
                                  }))
                                }
                                className="mt-1 min-h-[38px] w-full rounded-xl border border-input bg-background px-2.5 py-1.5 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                              >
                                {EXEC_YEARS.map((y) => (
                                  <option key={y} value={y}>
                                    {y}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="flex items-center gap-2 sm:col-span-2 sm:justify-end">
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void handleApproveSave(app)}
                                className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60 whitespace-nowrap sm:flex-none"
                              >
                                {busy ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                )}
                                <span>
                                  {app.status === 'approved'
                                    ? 'Save'
                                    : 'Approve'}
                                </span>
                              </button>

                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void handleRejectOrRemove(app)}
                                title={
                                  app.status === 'approved'
                                    ? 'Remove from Executive page'
                                    : 'Reject application'
                                }
                                aria-label="Reject or remove member"
                                className="inline-flex h-[38px] w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:border-rose-500/40 hover:text-rose-500 disabled:opacity-60"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
