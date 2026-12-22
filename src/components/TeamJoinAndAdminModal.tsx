import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FolderKanban,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
  XCircle,
} from 'lucide-react';
import { BD_INSTITUTIONS_SEED } from '../data/bdInstitutionsData';
import {
  EXEC_GROUP_LABELS,
  EXEC_GROUP_ORDER,
  EXEC_YEARS,
  EXECUTIVE_PEOPLE,
  mergeExecutivesWithOverrides,
  type ExecutiveGroup,
  type ExecutivePerson,
} from '../data/executivesData';
import {
  approveAndSaveExecutiveByAdmin,
  approvedRecordToExecutivePerson,
  fetchAllTeamApplicationsForAdmin,
  fetchApprovedExecutiveMembers,
  fetchCustomInstitutions,
  fetchMyTeamApplications,
  getUserPermissions,
  promoteOrUpdateExecutiveMemberByAdmin,
  rejectApplicationByAdmin,
  revertRosterPromotionByAdmin,
  saveCustomInstitution,
  signInWithGoogle,
  signOutAccount,
  submitTeamApplication,
  subscribeAuthState,
  type ApplicationStatus,
  type ApprovedExecutiveRecord,
  type StaffRole,
  type TeamApplicationRecord,
} from '../lib/firebase';

export type TeamModalTab = 'apply' | 'admin';

const VOLUNTEER_ROLES = [
  'Volunteer',
  'Academic Mentor',
  'Campus Ambassador',
  'Event Volunteer',
];

const ROLE_PRESETS: Record<ExecutiveGroup, string[]> = {
  coordinators: [
    'Coordinator',
    'Program Officer',
    'Academic Advisor',
    'Regional Coordinator',
  ],
  core_team: [
    'Organizing Secretary',
    'Core Team',
    'Technical Coordinator',
    'Media & Outreach',
  ],
  volunteers: VOLUNTEER_ROLES,
};

const CUSTOM_INST_STORAGE_KEY = 'bdjso_custom_institutions_v1';

function loadCachedCustomInstitutions(): string[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_INST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string' && x.trim().length >= 2)
      : [];
  } catch {
    return [];
  }
}

function cacheCustomInstitutionLocally(name: string): void {
  try {
    const current = loadCachedCustomInstitutions();
    if (!current.some((x) => x.toLowerCase() === name.toLowerCase())) {
      window.localStorage.setItem(
        CUSTOM_INST_STORAGE_KEY,
        JSON.stringify([...current, name]),
      );
    }
  } catch {
    // Non-blocking storage fallback
  }
}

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
  const [adminSubTab, setAdminSubTab] = useState<'applications' | 'promote'>('applications');
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [staffRole, setStaffRole] = useState<StaffRole | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Applicant Form State (always Volunteers & Mentors track; only Admin assigns higher categories)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [location, setLocation] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [institution, setInstitution] = useState('');
  const [department, setDepartment] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [requestedRole, setRequestedRole] = useState(VOLUNTEER_ROLES[0]);
  const [year, setYear] = useState<number>(defaultYear);
  const [motivation, setMotivation] = useState('');
  const [submitBusy, setSubmitBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  // Searchable Bangladesh Institution Directory + User-Added Custom Colleges/Universities
  const [cloudInstitutions, setCloudInstitutions] = useState<string[]>([]);
  const [localCustomInstitutions, setLocalCustomInstitutions] = useState<string[]>(() =>
    loadCachedCustomInstitutions(),
  );
  const [instDropdownOpen, setInstDropdownOpen] = useState(false);
  const [instAddedNotice, setInstAddedNotice] = useState<string | null>(null);
  const [addingInstBusy, setAddingInstBusy] = useState(false);
  const instContainerRef = useRef<HTMLDivElement>(null);

  // My Applications & Admin Queue State
  const [myApplications, setMyApplications] = useState<TeamApplicationRecord[]>([]);
  const [adminApps, setAdminApps] = useState<TeamApplicationRecord[]>([]);
  const [approvedOverrides, setApprovedOverrides] = useState<ApprovedExecutiveRecord[]>([]);
  const [adminFilter, setAdminFilter] = useState<'all' | ApplicationStatus>('pending');
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, AdminDraftEdits>>({});

  // Admin Roster Promotion Controls
  const [promoteYear, setPromoteYear] = useState<number>(defaultYear);
  const [promoteSearch, setPromoteSearch] = useState('');
  const [promoteGroupFilter, setPromoteGroupFilter] = useState<'volunteers' | 'all'>('volunteers');
  const [rosterDrafts, setRosterDrafts] = useState<Record<string, AdminDraftEdits>>({});
  const [rosterSavedId, setRosterSavedId] = useState<string | null>(null);

  const staticIdsSet = useMemo(
    () => new Set(EXECUTIVE_PEOPLE.map((p) => p.id)),
    [],
  );

  // Unified deduplicated list of all Bangladesh Universities & Colleges + Custom Added Ones
  const allInstitutions = useMemo(() => {
    const map = new Map<string, string>();
    const rosterInsts = EXECUTIVE_PEOPLE.map((p) => p.institution ?? '').filter(
      (i) => i.trim().length >= 2,
    );
    for (const raw of [
      ...BD_INSTITUTIONS_SEED,
      ...rosterInsts,
      ...cloudInstitutions,
      ...localCustomInstitutions,
    ]) {
      const clean = raw.trim();
      if (clean.length < 2) continue;
      const key = clean.toLowerCase();
      if (!map.has(key)) {
        map.set(key, clean);
      }
    }
    return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
  }, [cloudInstitutions, localCustomInstitutions]);

  const filteredInstitutions = useMemo(() => {
    const q = institution.trim().toLowerCase();
    if (!q) return allInstitutions.slice(0, 120);
    const terms = q.split(/\s+/).filter(Boolean);
    return allInstitutions
      .filter((inst) => {
        const lower = inst.toLowerCase();
        return terms.every((t) => lower.includes(t));
      })
      .slice(0, 80);
  }, [allInstitutions, institution]);

  const exactInstitutionExists = useMemo(() => {
    const q = institution.trim().toLowerCase();
    if (q.length < 2) return true;
    return allInstitutions.some((inst) => inst.toLowerCase() === q);
  }, [allInstitutions, institution]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (!open) return;
    void fetchCustomInstitutions().then((items) => {
      if (items.length > 0) setCloudInstitutions(items);
    });
  }, [open]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        instContainerRef.current &&
        !instContainerRef.current.contains(e.target as Node)
      ) {
        setInstDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    const unsub = subscribeAuthState(async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        setName((prev) => prev || nextUser.displayName || '');
        setEmail((prev) => prev || nextUser.email || '');
        const perms = await getUserPermissions(nextUser);
        setIsAdmin(perms.isManagerOrAdmin);
        setStaffRole(perms.role);
      } else {
        setIsAdmin(false);
        setStaffRole(null);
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
          const [all, overrides] = await Promise.all([
            fetchAllTeamApplicationsForAdmin(),
            fetchApprovedExecutiveMembers(),
          ]);
          if (!cancelled) {
            setAdminApps(all);
            setApprovedOverrides(overrides);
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

  // Combined roster entries for Admin Volunteer/Mentor Promotion tab
  const mergedRosterPeople = useMemo(() => {
    const dynamicPeople = approvedOverrides.map(approvedRecordToExecutivePerson);
    return mergeExecutivesWithOverrides(dynamicPeople);
  }, [approvedOverrides]);

  const overrideMap = useMemo(
    () => new Map(approvedOverrides.map((o) => [o.id, o])),
    [approvedOverrides],
  );

  const promotableRosterList = useMemo(() => {
    const q = promoteSearch.trim().toLowerCase();
    const entries: Array<{
      person: ExecutivePerson;
      group: ExecutiveGroup;
      role: string;
      year: number;
      hasOverride: boolean;
      isStaticMember: boolean;
    }> = [];

    for (const person of mergedRosterPeople) {
      const entry = person.history.find((h) => h.year === promoteYear);
      if (!entry) continue;
      if (promoteGroupFilter === 'volunteers' && entry.group !== 'volunteers') {
        continue;
      }
      if (q) {
        const hay = `${person.name} ${person.institution ?? ''} ${entry.role} ${EXEC_GROUP_LABELS[entry.group]}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      entries.push({
        person,
        group: entry.group,
        role: entry.role,
        year: entry.year,
        hasOverride: overrideMap.has(person.id),
        isStaticMember: staticIdsSet.has(person.id),
      });
    }
    return entries;
  }, [
    mergedRosterPeople,
    promoteYear,
    promoteGroupFilter,
    promoteSearch,
    overrideMap,
    staticIdsSet,
  ]);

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

  async function handleAddCustomInstitutionToList() {
    const clean = institution.trim().slice(0, 160);
    if (clean.length < 2) return;
    setAddingInstBusy(true);
    setInstAddedNotice(null);
    cacheCustomInstitutionLocally(clean);
    setLocalCustomInstitutions(loadCachedCustomInstitutions());
    setInstitution(clean);
    setInstDropdownOpen(false);
    if (user?.emailVerified) {
      try {
        await saveCustomInstitution(user, clean);
        setCloudInstitutions((prev) =>
          prev.some((x) => x.toLowerCase() === clean.toLowerCase())
            ? prev
            : [...prev, clean],
        );
      } catch {
        // Already cached locally and will retry on submit
      }
    }
    setInstAddedNotice(`Added "${clean}" to Bangladesh Institution List`);
    setAddingInstBusy(false);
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
        setFormError(
          'Please sign in with Google to save your application to the database.',
        );
        setAuthBusy(false);
        return;
      }
      setAuthBusy(false);
    }

    setSubmitBusy(true);
    try {
      const cleanInst = institution.trim().slice(0, 160);
      if (cleanInst.length >= 2 && !exactInstitutionExists) {
        cacheCustomInstitutionLocally(cleanInst);
        setLocalCustomInstitutions(loadCachedCustomInstitutions());
        try {
          await saveCustomInstitution(activeUser, cleanInst);
          setCloudInstitutions((prev) =>
            prev.some((x) => x.toLowerCase() === cleanInst.toLowerCase())
              ? prev
              : [...prev, cleanInst],
          );
        } catch {
          // Non-blocking: local cache already saved
        }
      }

      const id = await submitTeamApplication(activeUser, {
        name,
        email,
        phone,
        institution: cleanInst,
        department,
        location,
        permanentAddress,
        dateOfBirth,
        photoUrl,
        requestedRole,
        year,
        motivation,
      });
      setSubmittedId(id);
      setMotivation('');
      setPhone('');
      setPhotoUrl('');
      setPermanentAddress('');
      setDateOfBirth('');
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
      const [updatedList, updatedOverrides] = await Promise.all([
        fetchAllTeamApplicationsForAdmin(),
        fetchApprovedExecutiveMembers(),
      ]);
      setAdminApps(updatedList);
      setApprovedOverrides(updatedOverrides);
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
      const [updatedList, updatedOverrides] = await Promise.all([
        fetchAllTeamApplicationsForAdmin(),
        fetchApprovedExecutiveMembers(),
      ]);
      setAdminApps(updatedList);
      setApprovedOverrides(updatedOverrides);
      await onExecutiveRosterUpdated();
    } catch (err) {
      setAdminError(
        err instanceof Error
          ? err.message
          : 'Failed to update application status.',
      );
    } finally {
      setActionBusyId(null);
    }
  }

  async function handlePromoteRosterMember(
    person: ExecutivePerson,
    currentGroup: ExecutiveGroup,
    currentRole: string,
    currentYear: number,
  ) {
    if (!user || !isAdmin) return;
    const draft = rosterDrafts[person.id] ?? {
      category: currentGroup,
      role: currentRole,
      year: currentYear,
    };
    setActionBusyId(person.id);
    setAdminError('');
    setRosterSavedId(null);
    try {
      await promoteOrUpdateExecutiveMemberByAdmin(
        user,
        person,
        draft.category,
        draft.role,
        draft.year,
      );
      const updatedOverrides = await fetchApprovedExecutiveMembers();
      setApprovedOverrides(updatedOverrides);
      setRosterSavedId(person.id);
      await onExecutiveRosterUpdated();
    } catch (err) {
      setAdminError(
        err instanceof Error
          ? err.message
          : 'Failed to promote or update member category.',
      );
    } finally {
      setActionBusyId(null);
    }
  }

  async function handleRevertRosterOverride(memberId: string) {
    if (!user || !isAdmin) return;
    setActionBusyId(memberId);
    setAdminError('');
    try {
      await revertRosterPromotionByAdmin(memberId);
      const updatedOverrides = await fetchApprovedExecutiveMembers();
      setApprovedOverrides(updatedOverrides);
      await onExecutiveRosterUpdated();
    } catch (err) {
      setAdminError(
        err instanceof Error ? err.message : 'Failed to revert category change.',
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
  const maxDobDate = new Date().toISOString().split('T')[0];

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
            {(!user || isAdmin) && (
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
                <span>Team Review Console</span>
              </button>
            )}
          </div>

          <span className="font-mono text-[11px] text-muted-foreground">
            Saved in Cloud Database · Category Assigned by Admin Only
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
                    Your Volunteer/Mentor application has been saved for review.
                    Only a BdJSO Admin can approve your entry and assign or
                    promote you to Organizing Secretary or Secretariat.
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
                    htmlFor="team-dob"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Date of Birth *
                  </label>
                  <input
                    id="team-dob"
                    type="date"
                    required
                    min="1950-01-01"
                    max={maxDobDate}
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="team-location"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Present District / Location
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

                {/* Searchable Bangladesh Colleges & Universities Combobox */}
                <div ref={instContainerRef} className="relative sm:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="team-institution"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Institution / College / University (Bangladesh List) *
                    </label>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {allInstitutions.length} colleges &amp; universities loaded
                    </span>
                  </div>

                  <div className="relative mt-1.5">
                    <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="team-institution"
                      type="text"
                      required
                      autoComplete="off"
                      maxLength={160}
                      value={institution}
                      onFocus={() => setInstDropdownOpen(true)}
                      onChange={(e) => {
                        setInstitution(e.target.value);
                        setInstDropdownOpen(true);
                        setInstAddedNotice(null);
                      }}
                      placeholder="Search or type your Bangladesh college / university name..."
                      className="min-h-[42px] w-full rounded-xl border border-input bg-card pr-10 pl-10 text-sm text-foreground focus:border-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setInstDropdownOpen((o) => !o)}
                      aria-label="Toggle Bangladesh colleges and universities list"
                      className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          instDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {instAddedNotice && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>{instAddedNotice}</span>
                    </p>
                  )}

                  {instDropdownOpen && (
                    <div className="absolute right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                      <div className="max-h-60 overflow-y-auto p-1.5">
                        {filteredInstitutions.length > 0 ? (
                          filteredInstitutions.map((item) => {
                            const selected =
                              item.toLowerCase() === institution.trim().toLowerCase();
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => {
                                  setInstitution(item);
                                  setInstDropdownOpen(false);
                                  setInstAddedNotice(null);
                                }}
                                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                                  selected
                                    ? 'bg-primary/12 font-semibold text-primary'
                                    : 'text-foreground hover:bg-muted'
                                }`}
                              >
                                <span className="truncate">{item}</span>
                                {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                              </button>
                            );
                          })
                        ) : (
                          <div className="px-3 py-2 text-xs text-muted-foreground">
                            No existing institution matched &ldquo;{institution.trim()}&rdquo;.
                          </div>
                        )}

                        {!exactInstitutionExists && institution.trim().length >= 2 && (
                          <button
                            type="button"
                            disabled={addingInstBusy}
                            onClick={() => void handleAddCustomInstitutionToList()}
                            className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-xl border border-dashed border-primary/50 bg-primary/8 px-3 py-2.5 text-left text-xs font-bold text-primary hover:bg-primary/15"
                          >
                            <Plus className="h-4 w-4 shrink-0" />
                            <span className="truncate">
                              Add &ldquo;{institution.trim()}&rdquo; to Bangladesh Institution List
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Permanent Address */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="team-perm-address"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Permanent Address *
                  </label>
                  <input
                    id="team-perm-address"
                    type="text"
                    required
                    minLength={4}
                    maxLength={240}
                    value={permanentAddress}
                    onChange={(e) => setPermanentAddress(e.target.value)}
                    placeholder="House / Village, Road, Post Office, Upazila / Thana, District"
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                {/* Locked Track Display (Only Admin assigns Organizing Secretary / Secretariat) */}
                <div>
                  <span className="block text-xs font-semibold text-foreground">
                    Joining Track (Admin Managed)
                  </span>
                  <div className="mt-1.5 flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-border bg-muted/50 px-3.5 py-2 text-sm text-foreground">
                    <span className="font-semibold">
                      {EXEC_GROUP_LABELS.volunteers}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                      <Lock className="h-2.5 w-2.5" />
                      <span>Admin Only Promotion</span>
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Only BdJSO Admin can assign or promote a member to Organizing
                    Secretary or Secretariat.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="col-span-2">
                    <label
                      htmlFor="team-role"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Applying Role *
                    </label>
                    <select
                      id="team-role"
                      value={requestedRole}
                      onChange={(e) => setRequestedRole(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full rounded-xl border border-input bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                    >
                      {VOLUNTEER_ROLES.map((roleOpt) => (
                        <option key={roleOpt} value={roleOpt}>
                          {roleOpt}
                        </option>
                      ))}
                    </select>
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
                  Phone, Date of Birth, and Permanent Address stay private inside
                  your application for Admin verification only.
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
        {/* TAB 2: ADMIN APPROVAL, CATEGORY & VOLUNTEER PROMOTION CONSOLE    */}
        {/* ---------------------------------------------------------------- */}
        {activeTab === 'admin' && (
          <div className="mt-6 space-y-5">
            {!user ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center">
                <ShieldCheck className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                  Admin or Manager Sign-In Required
                </h3>
                <p className="mx-auto mt-1 max-w-md text-xs text-muted-foreground">
                  Sign in with an authorized BdJSO Admin or Manager account to
                  review applications, assign categories (Secretariat, Organizing
                  Secretary, Volunteers &amp; Mentors), and promote Volunteers or
                  Mentors.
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
                  This account does not have BdJSO Admin or Manager privileges to approve
                  team members, assign categories, or promote Volunteers/Mentors.
                </p>
              </div>
            ) : (
              <>
                {/* Admin Sub-Navigation */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-muted/40 p-2">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAdminSubTab('applications')}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        adminSubTab === 'applications'
                          ? 'bg-background text-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      <span>Applications Queue ({adminApps.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminSubTab('promote')}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        adminSubTab === 'promote'
                          ? 'bg-background text-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
                      <span>Promote Volunteer / Mentor</span>
                    </button>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2 font-mono text-[11px] font-semibold text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>
                      {staffRole === 'manager' ? 'Manager' : 'Admin'}: {user.email}
                    </span>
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
                    <span>Loading records from Firestore...</span>
                  </div>
                ) : adminSubTab === 'applications' ? (
                  /* -------------------- SUB-TAB A: APPLICATIONS -------------------- */
                  <div className="space-y-4">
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

                    {filteredAdminApps.length === 0 ? (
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
                              className="space-y-4 rounded-2xl border border-border bg-card p-5"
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
                                  {(app.dateOfBirth || app.permanentAddress) && (
                                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-foreground/85">
                                      {app.dateOfBirth && (
                                        <span className="inline-flex items-center gap-1">
                                          <Calendar className="h-3 w-3 text-primary" />
                                          <span>DOB: {app.dateOfBirth}</span>
                                        </span>
                                      )}
                                      {app.permanentAddress && (
                                        <span className="inline-flex items-center gap-1">
                                          <MapPin className="h-3 w-3 text-rose-500" />
                                          <span>Permanent: {app.permanentAddress}</span>
                                        </span>
                                      )}
                                    </div>
                                  )}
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
                                    <span>Assign Category (Admin Only)</span>
                                  </label>
                                  <select
                                    value={draft.category}
                                    onChange={(e) => {
                                      const nextCat = e.target.value as ExecutiveGroup;
                                      setDrafts((prev) => ({
                                        ...prev,
                                        [app.id]: {
                                          ...draft,
                                          category: nextCat,
                                          role: ROLE_PRESETS[nextCat][0],
                                        },
                                      }));
                                    }}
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
                  </div>
                ) : (
                  /* -------------------- SUB-TAB B: PROMOTE VOLUNTEER / MENTOR -------------------- */
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-primary/25 bg-primary/6 px-4 py-3 text-xs text-foreground">
                      Only Admin can promote an existing{' '}
                      <span className="font-bold">Volunteer or Mentor</span> to{' '}
                      <span className="font-bold text-primary">
                        Organizing Secretary
                      </span>{' '}
                      or{' '}
                      <span className="font-bold text-primary">Secretariat</span>.
                      Changes are saved in Firestore and immediately update the
                      Executive roster.
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="relative flex-1 min-w-[200px]">
                        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                        <input
                          type="search"
                          value={promoteSearch}
                          onChange={(e) => setPromoteSearch(e.target.value)}
                          placeholder="Search Volunteer / Mentor by name or institution..."
                          className="min-h-[38px] w-full rounded-xl border border-input bg-card pr-3 pl-9 text-xs text-foreground focus:border-primary focus:outline-none"
                        />
                      </div>

                      <select
                        value={promoteGroupFilter}
                        onChange={(e) =>
                          setPromoteGroupFilter(
                            e.target.value as 'volunteers' | 'all',
                          )
                        }
                        aria-label="Filter roster category"
                        className="min-h-[38px] rounded-xl border border-input bg-card px-3 py-1.5 text-xs font-semibold text-foreground focus:border-primary focus:outline-none"
                      >
                        <option value="volunteers">
                          Volunteers &amp; Mentors Only
                        </option>
                        <option value="all">All Executive Categories</option>
                      </select>

                      <select
                        value={promoteYear}
                        onChange={(e) => setPromoteYear(Number(e.target.value))}
                        aria-label="Select roster year"
                        className="min-h-[38px] rounded-xl border border-input bg-card px-3 py-1.5 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                      >
                        {EXEC_YEARS.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>

                    {promotableRosterList.length === 0 ? (
                      <div className="rounded-2xl border border-border bg-card py-12 text-center text-xs text-muted-foreground">
                        No matching members found for {promoteYear}.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {promotableRosterList.map(
                          ({
                            person,
                            group,
                            role,
                            year: itemYear,
                            hasOverride,
                            isStaticMember,
                          }) => {
                            const draft = rosterDrafts[person.id] ?? {
                              category: group,
                              role,
                              year: itemYear,
                            };
                            const busy = actionBusyId === person.id;

                            return (
                              <div
                                key={`${person.id}-${itemYear}`}
                                className="rounded-2xl border border-border bg-card p-4 space-y-3"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="font-display text-sm font-bold text-foreground">
                                        {person.name}
                                      </span>
                                      <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[10px] font-semibold text-foreground">
                                        Current: {EXEC_GROUP_LABELS[group]} · {role}
                                      </span>
                                      {hasOverride && isStaticMember && (
                                        <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-primary">
                                          Admin Promoted
                                        </span>
                                      )}
                                    </div>
                                    {person.institution && (
                                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                                        {person.institution}
                                        {person.department
                                          ? ` · ${person.department}`
                                          : ''}
                                      </p>
                                    )}
                                  </div>

                                  {rosterSavedId === person.id && (
                                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-emerald-500">
                                      <CheckCircle2 className="h-3.5 w-3.5" />
                                      <span>Saved to {EXEC_GROUP_LABELS[group]}</span>
                                    </span>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 gap-2.5 border-t border-border/70 pt-3 sm:grid-cols-12 sm:items-end">
                                  <div className="sm:col-span-5">
                                    <label className="block text-[11px] font-semibold text-foreground">
                                      New Category (Only Admin)
                                    </label>
                                    <select
                                      value={draft.category}
                                      onChange={(e) => {
                                        const nextCat =
                                          e.target.value as ExecutiveGroup;
                                        setRosterDrafts((prev) => ({
                                          ...prev,
                                          [person.id]: {
                                            ...draft,
                                            category: nextCat,
                                            role: ROLE_PRESETS[nextCat][0],
                                          },
                                        }));
                                      }}
                                      className="mt-1 min-h-[36px] w-full rounded-xl border border-input bg-background px-3 py-1 text-xs font-semibold text-foreground focus:border-primary focus:outline-none"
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
                                        setRosterDrafts((prev) => ({
                                          ...prev,
                                          [person.id]: {
                                            ...draft,
                                            role: e.target.value,
                                          },
                                        }))
                                      }
                                      className="mt-1 min-h-[36px] w-full rounded-xl border border-input bg-background px-3 py-1 text-xs text-foreground focus:border-primary focus:outline-none"
                                    />
                                  </div>

                                  <div className="flex items-center gap-2 sm:col-span-3 sm:justify-end">
                                    <button
                                      type="button"
                                      disabled={busy}
                                      onClick={() =>
                                        void handlePromoteRosterMember(
                                          person,
                                          group,
                                          role,
                                          itemYear,
                                        )
                                      }
                                      className="inline-flex min-h-[36px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary px-3.5 py-1 text-xs font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60 whitespace-nowrap sm:flex-none"
                                    >
                                      {busy ? (
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                      ) : (
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                      )}
                                      <span>Save Category</span>
                                    </button>

                                    {hasOverride && isStaticMember && (
                                      <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() =>
                                          void handleRevertRosterOverride(person.id)
                                        }
                                        title="Revert back to original category"
                                        aria-label="Revert promotion"
                                        className="inline-flex h-[36px] w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:border-amber-500/40 hover:text-amber-500 disabled:opacity-60"
                                      >
                                        <RotateCcw className="h-3.5 w-3.5" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          },
                        )}
                      </div>
                    )}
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
