import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { ExecutiveGroup, ExecutivePerson } from '../data/executivesData';
import type { YearlyStageType } from '../data/bdjsoYearlyBlogData';
import type {
  Discipline,
  OlympiadCategory,
  QuestionLanguage,
  QuizQuestion,
  QuizQuestionType,
  QuizTrack,
} from '../data/bdjsoData';
import { detectCategoryFromClass } from '../data/bangladeshGeoData';
import type {
  ClientParticipationTelemetry,
  TelemetryDeviceType,
  TelemetryLocationSource,
} from './clientTelemetry';

const app = initializeApp(firebaseConfig);
const configuredDbId = (firebaseConfig as { firestoreDatabaseId?: string })
  .firestoreDatabaseId;
export const db = getFirestore(
  app,
  configuredDbId || 'ai-studio-bdjsobangladeshj-cd4c9b43-bf02-4bb7-a468-e6d1ddeef5a5',
);
export const auth = getAuth(app);

export const GOOGLE_DRIVE_SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.readonly',
] as const;

export const GOOGLE_GMAIL_SCOPES = [
  'https://www.googleapis.com/auth/gmail.send',
] as const;

let cachedDriveAccessToken: string | null = null;
let cachedGmailAccessToken: string | null = null;
let isDriveSigningIn = false;
let isGmailSigningIn = false;

onAuthStateChanged(auth, (user) => {
  if (!user) {
    cachedDriveAccessToken = null;
    cachedGmailAccessToken = null;
  }
});

export const BOOTSTRAPPED_ADMIN_EMAIL = 'mursalineparvez@gmail.com';

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export type ApplicationStatus = 'pending' | 'approved' | 'rejected';

export interface TeamApplicationRecord {
  id: string;
  applicantUid: string;
  name: string;
  email: string;
  phone: string;
  institution: string;
  department: string;
  location: string;
  permanentAddress: string;
  dateOfBirth: string;
  photoUrl: string;
  requestedGroup: ExecutiveGroup;
  requestedRole: string;
  assignedGroup: ExecutiveGroup;
  assignedRole: string;
  year: number;
  motivation: string;
  status: ApplicationStatus;
  reviewedByUid: string;
  reviewedByEmail: string;
  createdAtMs: number;
}

export interface ApprovedExecutiveRecord {
  id: string;
  applicationId: string;
  applicantUid: string;
  name: string;
  photoUrl: string;
  avatarSeed: number;
  maskedPhone: string;
  institution: string;
  department: string;
  isOrganization: boolean;
  email: string;
  location: string;
  role: string;
  group: ExecutiveGroup;
  year: number;
  approvedByUid: string;
}

export function maskPhoneForPublic(phone: string): string {
  const cleaned = phone.replace(/\s+/g, '');
  if (cleaned.length <= 4) return cleaned;
  return `${cleaned.slice(0, Math.min(8, cleaned.length - 3))}***`;
}

function sanitizeSafeHttpsUrl(raw: string): string {
  const trimmed = raw.trim().slice(0, 500);
  if (!trimmed) return '';
  return /^https:\/\/.+/i.test(trimmed) ? trimmed : '';
}

function sanitizeSafeAvatarUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (
    /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed) &&
    trimmed.length <= 350000
  ) {
    return trimmed;
  }
  if (/^\/assets\/.+/i.test(trimmed) && trimmed.length <= 500) {
    return trimmed;
  }
  if (/^https:\/\/.+/i.test(trimmed) && trimmed.length <= 500) {
    return trimmed;
  }
  return '';
}

function toTimestampMs(val: unknown): number {
  if (
    val &&
    typeof val === 'object' &&
    'toMillis' in val &&
    typeof (val as { toMillis: () => number }).toMillis === 'function'
  ) {
    return (val as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

export function formatFirebaseAuthError(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const code = String((err as { code?: string }).code ?? '');
    if (code === 'auth/operation-not-allowed') {
      return 'Email & Password authentication is not enabled yet in Firebase Console. Please enable Authentication -> Sign-in method -> Email/Password first.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account with this email is already registered. Switch to Login to sign in with your password.';
    }
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      return 'Incorrect email or password. Please check your credentials and try again.';
    }
    if (code === 'auth/weak-password') {
      return 'Password is too weak. Use at least 6 characters.';
    }
    if (code === 'auth/invalid-email') {
      return 'Please enter a valid email address.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Too many attempts. Please wait a moment and try again.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Sign-in window was closed before finishing.';
    }
  }
  return err instanceof Error ? err.message : 'Authentication failed. Please try again.';
}

export async function registerParticipantWithEmailAndPassword(params: {
  email: string;
  password: string;
  displayName?: string;
}): Promise<User> {
  const cleanEmail = params.email.trim().toLowerCase().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (params.password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  try {
    const cred = await createUserWithEmailAndPassword(
      auth,
      cleanEmail,
      params.password,
    );
    const cleanName = (params.displayName ?? '').trim().slice(0, 100);
    if (cleanName) {
      await updateProfile(cred.user, { displayName: cleanName }).catch(() => {
        // Non-fatal profile name sync
      });
    }
    void sendEmailVerification(cred.user).catch(() => {
      // Non-fatal background verification email
    });
    return cred.user;
  } catch (err) {
    throw new Error(formatFirebaseAuthError(err));
  }
}

export async function signInParticipantWithEmailAndPassword(params: {
  email: string;
  password: string;
}): Promise<User> {
  const cleanEmail = params.email.trim().toLowerCase().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!params.password) {
    throw new Error('Please enter your password.');
  }
  try {
    const cred = await signInWithEmailAndPassword(
      auth,
      cleanEmail,
      params.password,
    );
    return cred.user;
  } catch (err) {
    throw new Error(formatFirebaseAuthError(err));
  }
}

export async function sendParticipantPasswordReset(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Enter your registered email address first to receive a reset link.');
  }
  try {
    await sendPasswordResetEmail(auth, cleanEmail);
  } catch (err) {
    throw new Error(formatFirebaseAuthError(err));
  }
}

export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signInWithGoogleForDrive(): Promise<{
  user: User;
  accessToken: string;
}> {
  const provider = new GoogleAuthProvider();
  for (const scope of GOOGLE_DRIVE_SCOPES) {
    provider.addScope(scope);
  }
  provider.setCustomParameters({ prompt: 'consent select_account' });
  try {
    isDriveSigningIn = true;
    const cred = await signInWithPopup(auth, provider);
    const oauthCred = GoogleAuthProvider.credentialFromResult(cred);
    if (!oauthCred?.accessToken) {
      throw new Error(
        'Google Drive permission token was not granted. Please approve Drive access and try again.',
      );
    }
    cachedDriveAccessToken = oauthCred.accessToken;
    return { user: cred.user, accessToken: oauthCred.accessToken };
  } finally {
    isDriveSigningIn = false;
  }
}

export async function signInWithGoogleForGmail(): Promise<{
  user: User;
  accessToken: string;
}> {
  const provider = new GoogleAuthProvider();
  for (const scope of GOOGLE_GMAIL_SCOPES) {
    provider.addScope(scope);
  }
  provider.setCustomParameters({ prompt: 'consent select_account' });
  try {
    isGmailSigningIn = true;
    const cred = await signInWithPopup(auth, provider);
    const oauthCred = GoogleAuthProvider.credentialFromResult(cred);
    if (!oauthCred?.accessToken) {
      throw new Error(
        'Gmail sending permission token was not granted. Please approve Gmail access and try again.',
      );
    }
    cachedGmailAccessToken = oauthCred.accessToken;
    return { user: cred.user, accessToken: oauthCred.accessToken };
  } finally {
    isGmailSigningIn = false;
  }
}

export function getCachedDriveAccessToken(): string | null {
  return cachedDriveAccessToken;
}

export function getCachedGmailAccessToken(): string | null {
  return cachedGmailAccessToken;
}

export function isDriveAuthInProgress(): boolean {
  return isDriveSigningIn;
}

export function isGmailAuthInProgress(): boolean {
  return isGmailSigningIn;
}

export function clearCachedDriveAccessToken(): void {
  cachedDriveAccessToken = null;
}

export function clearCachedGmailAccessToken(): void {
  cachedGmailAccessToken = null;
}

export async function signOutAccount(): Promise<void> {
  cachedDriveAccessToken = null;
  cachedGmailAccessToken = null;
  await signOut(auth);
}

export function subscribeAuthState(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export type StaffRole = 'admin' | 'manager' | 'moderator';
export type AccountRole = StaffRole | 'participant';

export interface StaffPermissions {
  role: StaffRole | null;
  accountRole: AccountRole;
  isParticipantOnly: boolean;
  isStaff: boolean;
  isAdmin: boolean;
  isManagerOrAdmin: boolean;
  isQuizStaff: boolean;
}

export interface StaffMemberRecord {
  uid: string;
  email: string;
  role: StaffRole;
  addedBy: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface StaffInviteRecord {
  email: string;
  role: StaffRole;
  addedBy: string;
  addedByEmail: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export function normalizeStaffRole(raw: unknown): StaffRole {
  const val = String(raw ?? '').trim().toLowerCase();
  if (val === 'moderator') return 'moderator';
  if (val === 'manager') return 'manager';
  return 'admin';
}

export function getPermissionsForRole(role: StaffRole | null): StaffPermissions {
  return {
    role,
    accountRole: role ?? 'participant',
    isParticipantOnly: role === null,
    isStaff: role !== null,
    isAdmin: role === 'admin',
    isManagerOrAdmin: role === 'admin' || role === 'manager',
    isQuizStaff: role === 'admin' || role === 'manager' || role === 'moderator',
  };
}

export async function getUserStaffRole(
  user: User | null,
): Promise<StaffRole | null> {
  if (!user) return null;
  const emailLower = (user.email ?? '').trim().toLowerCase();
  if (
    user.emailVerified &&
    emailLower === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
  ) {
    return 'admin';
  }

  try {
    const adminRef = doc(db, 'admins', user.uid);
    const adminSnap = await getDoc(adminRef);

    if (user.emailVerified && emailLower) {
      try {
        const inviteRef = doc(db, 'staffInvites', emailLower);
        const inviteSnap = await getDoc(inviteRef);
        if (inviteSnap.exists()) {
          const inviteData = inviteSnap.data();
          const claimedRole = normalizeStaffRole(inviteData.role);
          const addedBy = String(inviteData.addedBy ?? user.uid).slice(0, 128);
          const batch = writeBatch(db);
          if (adminSnap.exists()) {
            batch.update(adminRef, {
              email: emailLower,
              role: claimedRole,
              addedBy,
              updatedAt: serverTimestamp(),
            });
          } else {
            batch.set(adminRef, {
              uid: user.uid,
              email: emailLower,
              role: claimedRole,
              addedBy,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
          batch.delete(inviteRef);
          await batch.commit();
          return claimedRole;
        }
      } catch {
        // Ignore invite claim errors; fall through to existing role doc
      }
    }

    if (adminSnap.exists()) {
      const data = adminSnap.data();
      return normalizeStaffRole('role' in data ? data.role : 'admin');
    }
    return null;
  } catch {
    return null;
  }
}

export async function getUserPermissions(
  user: User | null,
): Promise<StaffPermissions> {
  const role = await getUserStaffRole(user);
  return getPermissionsForRole(role);
}

export async function checkIsAdminUser(user: User | null): Promise<boolean> {
  const role = await getUserStaffRole(user);
  return role === 'admin';
}

export async function fetchStaffDirectory(): Promise<{
  members: StaffMemberRecord[];
  invites: StaffInviteRecord[];
}> {
  try {
    const [adminsSnap, invitesSnap] = await Promise.all([
      getDocs(query(collection(db, 'admins'), limit(100))),
      getDocs(query(collection(db, 'staffInvites'), limit(100))),
    ]);

    const members: StaffMemberRecord[] = adminsSnap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        uid: String(d.uid ?? docSnap.id),
        email: String(d.email ?? ''),
        role: normalizeStaffRole('role' in d ? d.role : 'admin'),
        addedBy: String(d.addedBy ?? ''),
        createdAtMs: toTimestampMs(d.createdAt),
        updatedAtMs: toTimestampMs(d.updatedAt ?? d.createdAt),
      };
    });

    const invites: StaffInviteRecord[] = invitesSnap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        email: String(d.email ?? docSnap.id),
        role: normalizeStaffRole(d.role),
        addedBy: String(d.addedBy ?? ''),
        addedByEmail: String(d.addedByEmail ?? ''),
        createdAtMs: toTimestampMs(d.createdAt),
        updatedAtMs: toTimestampMs(d.updatedAt ?? d.createdAt),
      };
    });

    members.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
    invites.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
    return { members, invites };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export async function assignStaffRole(
  adminUser: User,
  params: {
    uid?: string;
    email: string;
    role: StaffRole;
  },
): Promise<{ mode: 'direct'; email: string; role: StaffRole }> {
  if (!adminUser || !adminUser.email) {
    throw new Error('Admin session required to assign roles.');
  }
  const emailLower = params.email.trim().toLowerCase().slice(0, 120);
  if (!emailLower || !emailLower.includes('@') || emailLower.length < 3) {
    throw new Error('Please enter a valid account email address.');
  }
  if (emailLower === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
    throw new Error('The primary bootstrapped Admin account cannot be modified.');
  }

  const targetUid = sanitizeOptionalDocId(params.uid);
  if (!targetUid) {
    throw new Error(
      'This user must register as a Participant first before an Admin can assign a Manager or Moderator role.',
    );
  }

  const role: StaffRole = normalizeStaffRole(params.role);
  const path = `admins/${targetUid}`;
  try {
    const participantSnap = await getDoc(doc(db, 'quizParticipants', targetUid));
    if (!participantSnap.exists()) {
      throw new Error(
        'This user has not registered as a Participant yet. Every user must register as a Participant before role assignment.',
      );
    }

    const adminRef = doc(db, 'admins', targetUid);
    const existing = await getDoc(adminRef);
    const inviteRef = doc(db, 'staffInvites', emailLower);
    const existingInvite = await getDoc(inviteRef);
    const batch = writeBatch(db);
    if (existing.exists()) {
      batch.update(adminRef, {
        email: emailLower,
        role,
        addedBy: adminUser.uid,
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(adminRef, {
        uid: targetUid,
        email: emailLower,
        role,
        addedBy: adminUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    if (existingInvite.exists()) {
      batch.delete(inviteRef);
    }
    await batch.commit();
    return { mode: 'direct', email: emailLower, role };
  } catch (error) {
    if (error instanceof Error && !error.message.startsWith('{')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeStaffRole(uid: string): Promise<void> {
  const cleanUid = sanitizeOptionalDocId(uid);
  if (!cleanUid) throw new Error('Invalid staff UID.');
  const path = `admins/${cleanUid}`;
  try {
    await deleteDoc(doc(db, 'admins', cleanUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function revokeStaffInvite(email: string): Promise<void> {
  const emailLower = email.trim().toLowerCase();
  if (!emailLower) throw new Error('Invalid invite email.');
  const path = `staffInvites/${emailLower}`;
  try {
    await deleteDoc(doc(db, 'staffInvites', emailLower));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface SubmitTeamApplicationInput {
  name: string;
  email: string;
  phone: string;
  institution: string;
  department: string;
  location: string;
  permanentAddress: string;
  dateOfBirth: string;
  photoUrl: string;
  requestedRole: string;
  year: number;
  motivation: string;
}

export async function submitTeamApplication(
  user: User,
  input: SubmitTeamApplicationInput,
): Promise<string> {
  if (!user) {
    throw new Error('Please sign in before submitting your application.');
  }

  const appId = `app_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `teamApplications/${appId}`;

  const cleanName = input.name.trim().slice(0, 100);
  const cleanEmail = input.email.trim().slice(0, 120);
  const cleanPhone = input.phone.trim().slice(0, 24);
  const cleanInst = input.institution.trim().slice(0, 160);
  const cleanDept = input.department.trim().slice(0, 100);
  const cleanLoc = input.location.trim().slice(0, 120);
  const cleanPermAddr = input.permanentAddress.trim().slice(0, 240);
  const cleanDob = input.dateOfBirth.trim().slice(0, 20);
  const cleanPhoto = sanitizeSafeHttpsUrl(input.photoUrl);
  const cleanRole = input.requestedRole.trim().slice(0, 100) || 'Volunteer';
  const cleanMotivation = input.motivation.trim().slice(0, 600);
  const cleanYear = Math.min(2030, Math.max(2015, Math.round(input.year)));

  if (cleanName.length < 2 || cleanInst.length < 2 || cleanPhone.length < 6) {
    throw new Error('Please complete Name, Phone Number, and Institution.');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cleanDob)) {
    throw new Error('Please enter a valid Date of Birth.');
  }
  if (cleanPermAddr.length < 4) {
    throw new Error('Please enter your Permanent Address (minimum 4 characters).');
  }
  if (cleanMotivation.length < 10) {
    throw new Error('Please write at least 10 characters about your interest & experience.');
  }
  if (input.photoUrl.trim() && !cleanPhoto) {
    throw new Error('Portrait URL must start with https:// (or leave blank).');
  }

  try {
    await setDoc(doc(db, 'teamApplications', appId), {
      applicantUid: user.uid,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      institution: cleanInst,
      department: cleanDept,
      location: cleanLoc,
      permanentAddress: cleanPermAddr,
      dateOfBirth: cleanDob,
      photoUrl: cleanPhoto,
      requestedGroup: 'volunteers',
      requestedRole: cleanRole,
      assignedGroup: 'volunteers',
      assignedRole: cleanRole,
      year: cleanYear,
      motivation: cleanMotivation,
      status: 'pending',
      reviewedByUid: '',
      reviewedByEmail: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return appId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

function mapApplicationDoc(id: string, d: Record<string, unknown>): TeamApplicationRecord {
  return {
    id,
    applicantUid: String(d.applicantUid ?? ''),
    name: String(d.name ?? ''),
    email: String(d.email ?? ''),
    phone: String(d.phone ?? ''),
    institution: String(d.institution ?? ''),
    department: String(d.department ?? ''),
    location: String(d.location ?? ''),
    permanentAddress: String(d.permanentAddress ?? ''),
    dateOfBirth: String(d.dateOfBirth ?? ''),
    photoUrl: String(d.photoUrl ?? ''),
    requestedGroup: (d.requestedGroup as ExecutiveGroup) ?? 'volunteers',
    requestedRole: String(d.requestedRole ?? 'Volunteer'),
    assignedGroup: (d.assignedGroup as ExecutiveGroup) ?? 'volunteers',
    assignedRole: String(d.assignedRole ?? 'Volunteer'),
    year: Number(d.year ?? 2026),
    motivation: String(d.motivation ?? ''),
    status: (d.status as ApplicationStatus) ?? 'pending',
    reviewedByUid: String(d.reviewedByUid ?? ''),
    reviewedByEmail: String(d.reviewedByEmail ?? ''),
    createdAtMs: toTimestampMs(d.createdAt),
  };
}

export async function fetchMyTeamApplications(
  user: User,
): Promise<TeamApplicationRecord[]> {
  const path = 'teamApplications';
  try {
    const q = query(
      collection(db, path),
      where('applicantUid', '==', user.uid),
      limit(25),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => mapApplicationDoc(docSnap.id, docSnap.data()))
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllTeamApplicationsForAdmin(): Promise<
  TeamApplicationRecord[]
> {
  const path = 'teamApplications';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => mapApplicationDoc(docSnap.id, docSnap.data()));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchApprovedExecutiveMembers(): Promise<
  ApprovedExecutiveRecord[]
> {
  const path = 'executiveMembers';
  try {
    const q = query(collection(db, path), limit(150));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        applicationId: String(d.applicationId ?? docSnap.id),
        applicantUid: String(d.applicantUid ?? ''),
        name: String(d.name ?? ''),
        photoUrl: String(d.photoUrl ?? ''),
        avatarSeed: Number(d.avatarSeed ?? 42),
        maskedPhone: String(d.maskedPhone ?? ''),
        institution: String(d.institution ?? ''),
        department: String(d.department ?? ''),
        isOrganization: Boolean(d.isOrganization),
        email: String(d.email ?? ''),
        location: String(d.location ?? ''),
        role: String(d.role ?? 'Volunteer'),
        group: (d.group as ExecutiveGroup) ?? 'volunteers',
        year: Number(d.year ?? 2026),
        approvedByUid: String(d.approvedByUid ?? ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function approveAndSaveExecutiveByAdmin(
  adminUser: User,
  application: TeamApplicationRecord,
  category: ExecutiveGroup,
  roleTitle: string,
  targetYear: number,
): Promise<void> {
  const cleanRole = roleTitle.trim().slice(0, 100) || application.requestedRole;
  const cleanYear = Math.min(2030, Math.max(2015, Math.round(targetYear)));
  const appRef = doc(db, 'teamApplications', application.id);
  const memberRef = doc(db, 'executiveMembers', application.id);

  try {
    const existingMember = await getDoc(memberRef);
    const batch = writeBatch(db);

    batch.update(appRef, {
      status: 'approved',
      assignedGroup: category,
      assignedRole: cleanRole,
      year: cleanYear,
      reviewedByUid: adminUser.uid,
      reviewedByEmail: (adminUser.email ?? BOOTSTRAPPED_ADMIN_EMAIL).slice(0, 120),
      updatedAt: serverTimestamp(),
    });

    if (existingMember.exists()) {
      batch.update(memberRef, {
        group: category,
        role: cleanRole,
        year: cleanYear,
        photoUrl: sanitizeSafeHttpsUrl(application.photoUrl),
        approvedByUid: adminUser.uid,
        updatedAt: serverTimestamp(),
      });
    } else {
      const seed = Math.abs(
        application.name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0),
      ) % 900;

      batch.set(memberRef, {
        applicationId: application.id,
        applicantUid: application.applicantUid,
        name: application.name.slice(0, 100),
        photoUrl: sanitizeSafeHttpsUrl(application.photoUrl),
        avatarSeed: seed,
        maskedPhone: maskPhoneForPublic(application.phone),
        institution: application.institution.slice(0, 160),
        department: application.department.slice(0, 100),
        isOrganization: false,
        email: application.email.slice(0, 120),
        location: application.location.slice(0, 120),
        role: cleanRole,
        group: category,
        year: cleanYear,
        approvedByUid: adminUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `teamApplications/${application.id}`);
  }
}

export async function rejectApplicationByAdmin(
  adminUser: User,
  application: TeamApplicationRecord,
): Promise<void> {
  const appRef = doc(db, 'teamApplications', application.id);
  const memberRef = doc(db, 'executiveMembers', application.id);

  try {
    const existingMember = await getDoc(memberRef);
    const batch = writeBatch(db);
    batch.update(appRef, {
      status: 'rejected',
      reviewedByUid: adminUser.uid,
      reviewedByEmail: (adminUser.email ?? BOOTSTRAPPED_ADMIN_EMAIL).slice(0, 120),
      updatedAt: serverTimestamp(),
    });
    if (existingMember.exists()) {
      batch.delete(memberRef);
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `teamApplications/${application.id}`);
  }
}

export async function updateApprovedMemberCategory(
  adminUser: User,
  memberId: string,
  category: ExecutiveGroup,
  roleTitle: string,
  year: number,
): Promise<void> {
  const memberRef = doc(db, 'executiveMembers', memberId);
  try {
    await updateDoc(memberRef, {
      group: category,
      role: roleTitle.trim().slice(0, 100) || 'Volunteer',
      year: Math.min(2030, Math.max(2015, Math.round(year))),
      approvedByUid: adminUser.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `executiveMembers/${memberId}`);
  }
}

export async function promoteOrUpdateExecutiveMemberByAdmin(
  adminUser: User,
  person: ExecutivePerson,
  category: ExecutiveGroup,
  roleTitle: string,
  targetYear: number,
): Promise<void> {
  const cleanRole = roleTitle.trim().slice(0, 100) || 'Volunteer';
  const cleanYear = Math.min(2030, Math.max(2015, Math.round(targetYear)));
  const memberRef = doc(db, 'executiveMembers', person.id);
  const path = `executiveMembers/${person.id}`;

  try {
    const existing = await getDoc(memberRef);
    const cleanPhoto = sanitizeSafeHttpsUrl(person.photo ?? '');
    if (existing.exists()) {
      await updateDoc(memberRef, {
        group: category,
        role: cleanRole,
        year: cleanYear,
        photoUrl: cleanPhoto,
        approvedByUid: adminUser.uid,
        updatedAt: serverTimestamp(),
      });
    } else {
      const safeInst =
        person.institution && person.institution.trim().length >= 2
          ? person.institution.trim().slice(0, 160)
          : 'Society for the Popularization of Science, Bangladesh (SPSB)';
      await setDoc(memberRef, {
        applicationId: person.id,
        applicantUid: `roster_${person.id}`.slice(0, 128),
        name: person.name.slice(0, 100),
        photoUrl: cleanPhoto,
        avatarSeed: Math.min(10000, Math.max(0, Math.round(person.avatarSeed))),
        maskedPhone: (person.maskedPhone ?? '').slice(0, 24),
        institution: safeInst,
        department: (person.department ?? '').slice(0, 100),
        isOrganization: Boolean(person.isOrganization),
        email: (person.email ?? '').slice(0, 120),
        location: (person.location ?? '').slice(0, 120),
        role: cleanRole,
        group: category,
        year: cleanYear,
        approvedByUid: adminUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function revertRosterPromotionByAdmin(memberId: string): Promise<void> {
  const path = `executiveMembers/${memberId}`;
  try {
    await deleteDoc(doc(db, 'executiveMembers', memberId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

function makeInstitutionDocId(name: string): string {
  const asciiSlug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 80);
  if (asciiSlug.length >= 2) return `inst_${asciiSlug}`;
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return `inst_${hash.toString(36)}`;
}

export async function fetchCustomInstitutions(): Promise<string[]> {
  try {
    const q = query(collection(db, 'institutions'), limit(300));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => String(d.data().name ?? '').trim())
      .filter((n) => n.length >= 2);
  } catch {
    return [];
  }
}

export async function saveCustomInstitution(
  user: User,
  rawName: string,
): Promise<string> {
  const cleanName = rawName.trim().slice(0, 160);
  if (cleanName.length < 2) {
    throw new Error('Institution name must be at least 2 characters.');
  }
  const instId = makeInstitutionDocId(cleanName);
  const instRef = doc(db, 'institutions', instId);
  try {
    const existing = await getDoc(instRef);
    if (!existing.exists()) {
      await setDoc(instRef, {
        name: cleanName,
        addedByUid: user.uid,
        createdAt: serverTimestamp(),
      });
    }
    return cleanName;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `institutions/${instId}`);
  }
}

export function approvedRecordToExecutivePerson(
  rec: ApprovedExecutiveRecord,
): ExecutivePerson {
  return {
    id: rec.id,
    name: rec.name,
    photo: rec.photoUrl || null,
    avatarSeed: rec.avatarSeed,
    maskedPhone: rec.maskedPhone || null,
    institution: rec.institution || null,
    department: rec.department || null,
    isOrganization: rec.isOrganization,
    email: rec.email || null,
    location: rec.location || null,
    history: [
      {
        year: rec.year,
        role: rec.role,
        group: rec.group,
      },
    ],
  };
}

export interface HeroBannerConfig {
  bannerImageUrl: string;
  bannerTitle: string;
  bannerBadge: string;
  bannerLinkUrl: string;
  registrationOpen: boolean;
  registrationStartsAt: string;
  registrationEndsAt: string;
  registrationButtonLabel: string;
  fallbackButtonLabel: string;
  fallbackButtonTarget: string;
  updatedByEmail?: string;
}

export const DEFAULT_HERO_BANNER_CONFIG: HeroBannerConfig = {
  bannerImageUrl: '/assets/bdjso/media/hero-main.jpg',
  bannerTitle: 'আইজেএসও ২০২৬-এ অংশগ্রহণকারী বাংলাদেশ দল',
  bannerBadge: 'Official Showcase · 23rd IJSO 2026',
  bannerLinkUrl: 'ijso',
  registrationOpen: false,
  registrationStartsAt: '',
  registrationEndsAt: '',
  registrationButtonLabel: 'Register Free for BdJSO 2026',
  fallbackButtonLabel: 'View 2026 National Results',
  fallbackButtonTarget: 'result',
};

export function isRegistrationCurrentlyActive(
  config: HeroBannerConfig,
  nowMs: number = Date.now(),
): boolean {
  if (!config.registrationOpen) return false;
  if (config.registrationStartsAt) {
    const startMs = Date.parse(config.registrationStartsAt);
    if (!Number.isNaN(startMs) && nowMs < startMs) return false;
  }
  if (config.registrationEndsAt) {
    const endMs = Date.parse(config.registrationEndsAt);
    if (!Number.isNaN(endMs) && nowMs > endMs) return false;
  }
  return true;
}

function mapHeroBannerDoc(d: Record<string, unknown>): HeroBannerConfig {
  const rawImg = String(d.bannerImageUrl ?? '').trim();
  return {
    bannerImageUrl: rawImg || DEFAULT_HERO_BANNER_CONFIG.bannerImageUrl,
    bannerTitle: String(d.bannerTitle ?? DEFAULT_HERO_BANNER_CONFIG.bannerTitle),
    bannerBadge: String(d.bannerBadge ?? DEFAULT_HERO_BANNER_CONFIG.bannerBadge),
    bannerLinkUrl: String(d.bannerLinkUrl ?? ''),
    registrationOpen: Boolean(d.registrationOpen),
    registrationStartsAt: String(d.registrationStartsAt ?? ''),
    registrationEndsAt: String(d.registrationEndsAt ?? ''),
    registrationButtonLabel:
      String(d.registrationButtonLabel ?? '').trim() ||
      DEFAULT_HERO_BANNER_CONFIG.registrationButtonLabel,
    fallbackButtonLabel:
      String(d.fallbackButtonLabel ?? '').trim() ||
      DEFAULT_HERO_BANNER_CONFIG.fallbackButtonLabel,
    fallbackButtonTarget:
      String(d.fallbackButtonTarget ?? '').trim() ||
      DEFAULT_HERO_BANNER_CONFIG.fallbackButtonTarget,
    updatedByEmail: d.updatedByEmail ? String(d.updatedByEmail) : undefined,
  };
}

export function subscribeHeroBannerConfig(
  callback: (config: HeroBannerConfig) => void,
): () => void {
  const ref = doc(db, 'siteConfig', 'heroBanner');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        callback(mapHeroBannerDoc(snap.data()));
      } else {
        callback(DEFAULT_HERO_BANNER_CONFIG);
      }
    },
    () => {
      callback(DEFAULT_HERO_BANNER_CONFIG);
    },
  );
}

function sanitizeBannerImageUrl(raw: string): string {
  const trimmed = raw.trim().slice(0, 450000);
  if (
    /^https:\/\/.+/i.test(trimmed) ||
    trimmed.startsWith('/assets/') ||
    /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(trimmed)
  ) {
    return trimmed;
  }
  return '';
}

export async function saveHeroBannerConfig(
  adminUser: User,
  input: HeroBannerConfig,
): Promise<void> {
  const cleanBannerUrl = sanitizeBannerImageUrl(input.bannerImageUrl);
  if (!cleanBannerUrl) {
    throw new Error(
      'Banner image must be an https:// URL, local /assets/... path, or uploaded image.',
    );
  }
  const cleanRegLabel =
    input.registrationButtonLabel.trim().slice(0, 80) ||
    DEFAULT_HERO_BANNER_CONFIG.registrationButtonLabel;
  const cleanFallbackLabel =
    input.fallbackButtonLabel.trim().slice(0, 80) ||
    DEFAULT_HERO_BANNER_CONFIG.fallbackButtonLabel;
  const cleanFallbackTarget =
    input.fallbackButtonTarget.trim().slice(0, 500) || 'result';

  const path = 'siteConfig/heroBanner';
  try {
    await setDoc(doc(db, 'siteConfig', 'heroBanner'), {
      bannerImageUrl: cleanBannerUrl,
      bannerTitle: input.bannerTitle.trim().slice(0, 160),
      bannerBadge: input.bannerBadge.trim().slice(0, 80),
      bannerLinkUrl: input.bannerLinkUrl.trim().slice(0, 500),
      registrationOpen: Boolean(input.registrationOpen),
      registrationStartsAt: input.registrationStartsAt.trim().slice(0, 40),
      registrationEndsAt: input.registrationEndsAt.trim().slice(0, 40),
      registrationButtonLabel: cleanRegLabel,
      fallbackButtonLabel: cleanFallbackLabel,
      fallbackButtonTarget: cleanFallbackTarget,
      updatedByUid: adminUser.uid,
      updatedByEmail: (adminUser.email ?? BOOTSTRAPPED_ADMIN_EMAIL).slice(0, 120),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface BlogDispatchRecord {
  dispatchId: string;
  year: string;
  eventDate: string;
  dateLabel: string;
  edition: string;
  stage: YearlyStageType;
  stageBn: string;
  title: string;
  titleBn: string;
  venueOrScope: string;
  sourceLabel: string;
  sourceUrl: string;
  imageUrl: string;
  driveFileId: string;
  excerpt: string;
  highlights: string[];
  fullStory: string[];
  overridesStaticId: string;
  authorUid: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SaveBlogDispatchInput {
  dispatchId?: string;
  year: string;
  eventDate: string;
  dateLabel: string;
  edition: string;
  stage: YearlyStageType;
  title: string;
  titleBn: string;
  venueOrScope: string;
  sourceLabel: string;
  sourceUrl: string;
  imageUrl: string;
  driveFileId: string;
  excerpt: string;
  highlights: string[];
  fullStory: string[];
  overridesStaticId?: string;
}

const STAGE_BN_MAP: Record<YearlyStageType, string> = {
  National: 'জাতীয় পর্ব',
  Regional: 'আঞ্চলিক পর্ব',
  'School Olympiad': 'স্কুল অলিম্পিয়াড',
  Activation: 'অ্যাক্টিভেশন',
};

function sanitizeBlogMediaUrl(raw: string): string {
  const trimmed = raw.trim().slice(0, 500);
  if (!trimmed) return '';
  if (/^https:\/\/.+/i.test(trimmed) || trimmed.startsWith('/assets/')) {
    return trimmed;
  }
  return '';
}

function sanitizeOptionalDocId(raw: string | undefined): string {
  const cleaned = (raw ?? '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  return cleaned;
}

function mapBlogDispatchDoc(
  id: string,
  d: Record<string, unknown>,
): BlogDispatchRecord {
  const rawStage = String(d.stage ?? 'National') as YearlyStageType;
  const stage: YearlyStageType =
    rawStage === 'National' ||
    rawStage === 'Regional' ||
    rawStage === 'School Olympiad' ||
    rawStage === 'Activation'
      ? rawStage
      : 'National';
  const highlights = Array.isArray(d.highlights)
    ? d.highlights
        .filter((item): item is string => typeof item === 'string')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 8)
    : [];
  const fullStory = Array.isArray(d.fullStory)
    ? d.fullStory
        .filter((item): item is string => typeof item === 'string')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 20)
    : [];

  return {
    dispatchId: id,
    year: String(d.year ?? '2026'),
    eventDate: String(d.eventDate ?? '2026-01-01'),
    dateLabel: String(d.dateLabel ?? ''),
    edition: String(d.edition ?? '12th BdJSO'),
    stage,
    stageBn: String(d.stageBn ?? STAGE_BN_MAP[stage]),
    title: String(d.title ?? ''),
    titleBn: String(d.titleBn ?? ''),
    venueOrScope: String(d.venueOrScope ?? ''),
    sourceLabel: String(d.sourceLabel ?? 'BdJSO Official Facebook'),
    sourceUrl: String(d.sourceUrl ?? ''),
    imageUrl: String(d.imageUrl ?? ''),
    driveFileId: String(d.driveFileId ?? ''),
    excerpt: String(d.excerpt ?? ''),
    highlights,
    fullStory: fullStory.length > 0 ? fullStory : [String(d.excerpt ?? '')],
    overridesStaticId: String(d.overridesStaticId ?? ''),
    authorUid: String(d.authorUid ?? ''),
    createdAtMs: toTimestampMs(d.createdAt),
    updatedAtMs: toTimestampMs(d.updatedAt),
  };
}

export function subscribeBlogDispatches(
  callback: (items: BlogDispatchRecord[]) => void,
  onError?: (err: unknown) => void,
): () => void {
  const path = 'blogDispatches';
  const q = query(collection(db, path), orderBy('eventDate', 'desc'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const records = snap.docs.map((docSnap) =>
        mapBlogDispatchDoc(docSnap.id, docSnap.data()),
      );
      callback(records);
    },
    (error) => {
      onError?.(error);
    },
  );
}

export async function saveBlogDispatch(
  adminUser: User,
  input: SaveBlogDispatchInput,
): Promise<string> {
  if (!adminUser) {
    throw new Error('Staff session required.');
  }

  const rawDate = input.eventDate.trim().slice(0, 10);
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(rawDate)) {
    throw new Error('Event Date must be in YYYY-MM-DD format.');
  }
  const derivedYear = input.year.trim().slice(0, 4) || rawDate.slice(0, 4);
  if (!/^20[1-3][0-9]$/.test(derivedYear)) {
    throw new Error('Year must be between 2010 and 2039.');
  }

  const cleanTitle = input.title.trim().slice(0, 180);
  const cleanTitleBn = input.titleBn.trim().slice(0, 180);
  const cleanDateLabel = input.dateLabel.trim().slice(0, 80);
  const cleanEdition = input.edition.trim().slice(0, 60);
  const cleanVenue = input.venueOrScope.trim().slice(0, 180);
  const cleanSourceLabel =
    input.sourceLabel.trim().slice(0, 80) || 'BdJSO Official Facebook';
  const cleanSourceUrl = sanitizeSafeHttpsUrl(input.sourceUrl);
  const cleanImageUrl = sanitizeBlogMediaUrl(input.imageUrl);
  const cleanDriveFileId = sanitizeOptionalDocId(input.driveFileId);
  const cleanOverridesId = sanitizeOptionalDocId(input.overridesStaticId);
  const cleanHighlights = input.highlights
    .map((h) => h.trim().slice(0, 240))
    .filter(Boolean)
    .slice(0, 8);
  const cleanFullStory = input.fullStory
    .map((p) => p.trim().slice(0, 2000))
    .filter(Boolean)
    .slice(0, 20);
  const cleanExcerpt =
    input.excerpt.trim().slice(0, 600) ||
    (cleanFullStory[0] ?? cleanTitle).slice(0, 600);

  if (cleanTitle.length < 3) {
    throw new Error('Event title must be at least 3 characters.');
  }
  if (cleanDateLabel.length < 2 || cleanEdition.length < 2 || cleanVenue.length < 2) {
    throw new Error('Please fill in Date Label, Edition, and Venue / Scope.');
  }
  if (cleanExcerpt.length < 10) {
    throw new Error('Excerpt must be at least 10 characters.');
  }
  if (cleanFullStory.length === 0) {
    throw new Error('Please provide the event post content.');
  }
  if (input.sourceUrl.trim() && !cleanSourceUrl) {
    throw new Error('Facebook / Source URL must begin with https:// (or leave blank).');
  }
  if (input.imageUrl.trim() && !cleanImageUrl) {
    throw new Error('Image URL must begin with https:// or /assets/ (or pick from Google Drive).');
  }

  const stage: YearlyStageType = input.stage;
  const stageBn = STAGE_BN_MAP[stage];
  const dispatchId =
    sanitizeOptionalDocId(input.dispatchId) ||
    `post_${derivedYear}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  const docRef = doc(db, 'blogDispatches', dispatchId);
  const path = `blogDispatches/${dispatchId}`;

  try {
    const existing = await getDoc(docRef);
    if (existing.exists()) {
      await updateDoc(docRef, {
        year: derivedYear,
        eventDate: rawDate,
        dateLabel: cleanDateLabel,
        edition: cleanEdition,
        stage,
        stageBn,
        title: cleanTitle,
        titleBn: cleanTitleBn,
        venueOrScope: cleanVenue,
        sourceLabel: cleanSourceLabel,
        sourceUrl: cleanSourceUrl,
        imageUrl: cleanImageUrl,
        driveFileId: cleanDriveFileId,
        excerpt: cleanExcerpt,
        highlights: cleanHighlights,
        fullStory: cleanFullStory,
        overridesStaticId: cleanOverridesId,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        dispatchId,
        year: derivedYear,
        eventDate: rawDate,
        dateLabel: cleanDateLabel,
        edition: cleanEdition,
        stage,
        stageBn,
        title: cleanTitle,
        titleBn: cleanTitleBn,
        venueOrScope: cleanVenue,
        sourceLabel: cleanSourceLabel,
        sourceUrl: cleanSourceUrl,
        imageUrl: cleanImageUrl,
        driveFileId: cleanDriveFileId,
        excerpt: cleanExcerpt,
        highlights: cleanHighlights,
        fullStory: cleanFullStory,
        overridesStaticId: cleanOverridesId,
        authorUid: adminUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return dispatchId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteBlogDispatch(dispatchId: string): Promise<void> {
  const cleanId = sanitizeOptionalDocId(dispatchId);
  if (!cleanId) throw new Error('Invalid dispatch ID.');
  const path = `blogDispatches/${cleanId}`;
  try {
    await deleteDoc(doc(db, 'blogDispatches', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export type QuizParticipantStatus = 'active' | 'blocked';
export type QuizGender = 'Male' | 'Female' | 'Other';
export type QuizMedium = 'Bangla Medium' | 'English Version' | 'English Medium';

export const BANGLADESH_DIVISIONS = [
  'Dhaka',
  'Chattogram',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Sylhet',
  'Rangpur',
  'Mymensingh',
] as const;

export type BangladeshDivision = (typeof BANGLADESH_DIVISIONS)[number];

export interface QuizParticipantRecord {
  uid: string;
  username: string;
  name: string;
  email: string;
  mobile: string;
  gender: QuizGender;
  dateOfBirth: string;
  address: string;
  division: BangladeshDivision;
  district: string;
  thana: string;
  areaName: string;
  studentClass: string;
  school: string;
  bio: string;
  avatarUrl: string;
  category: OlympiadCategory;
  medium: QuizMedium;
  questionLanguage: QuestionLanguage;
  role: 'Participant';
  status: QuizParticipantStatus;
  confirmed: boolean;
  loginCount: number;
  lastLoginAtMs: number;
  totalAttempted: number;
  totalCorrect: number;
  adminRemark: string;
  resultApproved: boolean;
  resultApprovedAt: string;
  resultApprovedByEmail: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SaveQuizParticipantInput {
  username?: string;
  name: string;
  mobile: string;
  gender: QuizGender;
  dateOfBirth: string;
  division: BangladeshDivision;
  district: string;
  thana: string;
  areaName: string;
  studentClass: string;
  school: string;
  bio: string;
  avatarUrl: string;
  category: OlympiadCategory;
  medium?: QuizMedium;
  questionLanguage: QuestionLanguage;
  telemetry?: ClientParticipationTelemetry;
}

export function hasCompleteQuizParticipantProfile(
  record: QuizParticipantRecord | null,
): boolean {
  if (!record) return false;
  return (
    record.studentClass.trim().length >= 1 &&
    record.school.trim().length >= 2 &&
    record.district.trim().length >= 2 &&
    record.thana.trim().length >= 2 &&
    record.areaName.trim().length >= 2 &&
    BANGLADESH_DIVISIONS.includes(record.division)
  );
}

export type QuizReviewStatus = 'auto' | 'pending' | 'graded';

export interface QuizAttemptRecord {
  questionId: string;
  uid: string;
  track: QuizTrack;
  category: OlympiadCategory;
  selectedIndex: number;
  questionType?: QuizQuestionType;
  writtenAnswer?: string;
  reviewStatus?: QuizReviewStatus;
  isCorrect: boolean;
  gradedByUid?: string;
  moderatorNote?: string;
  answeredAtMs: number;
}

export interface QuizTelemetryRecord extends ClientParticipationTelemetry {
  entryId: string;
  uid: string;
  questionId: string;
  track: QuizTrack;
  category: OlympiadCategory;
  capturedAtMs: number;
}

/**
 * Returns the 4-digit YYMM code based on Bangladesh Standard Time (Asia/Dhaka).
 * Example: December 2026 -> "2612", January 2027 -> "2701".
 */
export function getDhakaYearMonthCode(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka',
    year: '2-digit',
    month: '2-digit',
  }).formatToParts(date);
  const yy = parts.find((p) => p.type === 'year')?.value ?? '26';
  const mm = parts.find((p) => p.type === 'month')?.value ?? '01';
  return `${yy}${mm}`;
}

export function formatQuizParticipantId(period: string, seq: number): string {
  return `${period}${String(seq).padStart(4, '0')}`;
}

export function suggestParticipantUsername(uid: string): string {
  const period = getDhakaYearMonthCode();
  let hash = 0;
  for (let i = 0; i < uid.length; i += 1) {
    hash = (hash * 31 + uid.charCodeAt(i)) % 9999;
  }
  return formatQuizParticipantId(period, hash + 1);
}

export async function previewNextQuizParticipantId(): Promise<string> {
  const period = getDhakaYearMonthCode();
  try {
    const snap = await getDoc(doc(db, 'quizCounters', period));
    const lastSeq = snap.exists() ? Number(snap.data().lastSeq ?? 0) : 0;
    const nextSeq = Math.min(9999, Math.max(1, lastSeq + 1));
    return formatQuizParticipantId(period, nextSeq);
  } catch {
    return `${period}••••`;
  }
}

function normalizeBangladeshDivision(raw: unknown): BangladeshDivision {
  const val = String(raw ?? '').trim();
  const matched = BANGLADESH_DIVISIONS.find(
    (div) => div.toLowerCase() === val.toLowerCase(),
  );
  return matched ?? 'Dhaka';
}

function normalizeQuestionLanguage(raw: unknown): QuestionLanguage {
  return String(raw ?? '').trim() === 'English' ? 'English' : 'Bangla';
}

function normalizeQuizMedium(raw: unknown): QuizMedium {
  const val = String(raw ?? '').trim();
  if (val === 'English Version' || val === 'English Medium') {
    return val;
  }
  return 'Bangla Medium';
}

function mapQuizParticipantDoc(
  uid: string,
  data: Record<string, unknown>,
): QuizParticipantRecord {
  const rawGender = String(data.gender ?? 'Male');
  const gender: QuizGender =
    rawGender === 'Female' || rawGender === 'Other' ? rawGender : 'Male';
  const rawCategory = String(data.category ?? 'Junior');
  const category: OlympiadCategory =
    rawCategory === 'Primary' || rawCategory === 'Secondary'
      ? rawCategory
      : 'Junior';
  const rawStatus = String(data.status ?? 'active');
  const status: QuizParticipantStatus =
    rawStatus === 'blocked' ? 'blocked' : 'active';
  const medium = normalizeQuizMedium(data.medium);
  const questionLanguage = normalizeQuestionLanguage(data.questionLanguage);

  const division = normalizeBangladeshDivision(data.division);
  const district = String(data.district ?? '');
  const thana = String(data.thana ?? '');
  const areaName = String(data.areaName ?? '');
  const combinedAddress =
    String(data.address ?? '').trim() ||
    [areaName, thana, district, division].filter(Boolean).join(', ');

  return {
    uid: String(data.uid ?? uid),
    username: String(data.username ?? suggestParticipantUsername(uid)),
    name: String(data.name ?? ''),
    email: String(data.email ?? ''),
    mobile: String(data.mobile ?? ''),
    gender,
    dateOfBirth: String(data.dateOfBirth ?? ''),
    address: combinedAddress,
    division,
    district,
    thana,
    areaName,
    studentClass: String(data.studentClass ?? ''),
    school: String(data.school ?? ''),
    bio: String(data.bio ?? ''),
    avatarUrl: String(data.avatarUrl ?? ''),
    category,
    medium,
    questionLanguage,
    role: 'Participant',
    status,
    confirmed: Boolean(data.confirmed ?? true),
    loginCount: Math.max(1, Number(data.loginCount ?? 1)),
    lastLoginAtMs: toTimestampMs(data.lastLoginAt),
    totalAttempted: Math.max(0, Number(data.totalAttempted ?? 0)),
    totalCorrect: Math.max(0, Number(data.totalCorrect ?? 0)),
    adminRemark: String(data.adminRemark ?? ''),
    resultApproved: Boolean(data.resultApproved),
    resultApprovedAt: String(data.resultApprovedAt ?? '').slice(0, 40),
    resultApprovedByEmail: String(data.resultApprovedByEmail ?? '').slice(0, 120),
    createdAtMs: toTimestampMs(data.createdAt),
    updatedAtMs: toTimestampMs(data.updatedAt),
  };
}

export async function fetchMyQuizParticipant(
  user: User,
): Promise<QuizParticipantRecord | null> {
  const path = `quizParticipants/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'quizParticipants', user.uid));
    if (!snap.exists()) return null;
    return mapQuizParticipantDoc(snap.id, snap.data());
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function subscribeMyQuizParticipant(
  uid: string,
  onData: (record: QuizParticipantRecord | null) => void,
): () => void {
  const ref = doc(db, 'quizParticipants', uid);
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      onData(mapQuizParticipantDoc(snap.id, snap.data()));
    },
    () => {
      // Ignore transient listener disconnect; initial fetch already handled errors
    },
  );
}

export async function saveMyQuizParticipant(
  user: User,
  input: SaveQuizParticipantInput,
): Promise<QuizParticipantRecord> {
  if (!user || !user.email) {
    throw new Error('Please provide your account email and sign in first.');
  }

  const cleanEmail = user.email.trim().toLowerCase().slice(0, 120);
  const cleanName = input.name.trim().slice(0, 100);
  const cleanMobile = input.mobile.trim().slice(0, 24);
  const cleanDob = input.dateOfBirth.trim().slice(0, 10);
  const cleanDivision = normalizeBangladeshDivision(input.division);
  const cleanDistrict = input.district.trim().slice(0, 80);
  const cleanThana = input.thana.trim().slice(0, 80);
  const cleanAreaName = input.areaName.trim().slice(0, 160);
  const cleanStudentClass = input.studentClass.trim().slice(0, 40);
  const cleanSchool = input.school.trim().slice(0, 160);
  const cleanAddress = [cleanAreaName, cleanThana, cleanDistrict, cleanDivision]
    .filter(Boolean)
    .join(', ')
    .slice(0, 240);
  const cleanBio = input.bio.trim().slice(0, 400);
  const cleanAvatarUrl = sanitizeSafeAvatarUrl(input.avatarUrl);
  const gender: QuizGender =
    input.gender === 'Female' || input.gender === 'Other' ? input.gender : 'Male';
  const medium = normalizeQuizMedium(input.medium);
  const questionLanguage = normalizeQuestionLanguage(input.questionLanguage);
  const derivedCategory = detectCategoryFromClass(cleanStudentClass);
  if (!derivedCategory) {
    throw new Error(
      'Please enter a valid Class (e.g. Class 3–5 for Primary, Class 6–8 for Junior, Class 9–11 or SSC for Secondary) so your category can be auto-selected.',
    );
  }
  const category: OlympiadCategory = derivedCategory;

  if (cleanName.length < 2) {
    throw new Error('Full Name must be at least 2 characters.');
  }
  if (cleanMobile.length < 6) {
    throw new Error('Please enter a valid mobile number (at least 6 characters).');
  }
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(cleanDob)) {
    throw new Error('Please select your valid Date Of Birth.');
  }
  if (cleanStudentClass.length < 1) {
    throw new Error('Please enter your Class (e.g. Class 8, Class 10, SSC).');
  }
  if (cleanSchool.length < 2) {
    throw new Error('Please enter your School / Institution name.');
  }
  if (cleanDistrict.length < 2) {
    throw new Error('Please select your District.');
  }
  if (cleanThana.length < 2) {
    throw new Error('Please select your Thana / Upazila.');
  }
  if (cleanAreaName.length < 2) {
    throw new Error('Please enter your Area.');
  }
  if (input.avatarUrl.trim() && !cleanAvatarUrl) {
    throw new Error(
      'Profile photo must be a valid uploaded image or an https:// image URL.',
    );
  }

  const docRef = doc(db, 'quizParticipants', user.uid);
  const path = `quizParticipants/${user.uid}`;

  try {
    let isNewAccount = false;
    const existing = await getDoc(docRef);
    if (existing.exists()) {
      if (existing.data().status === 'blocked') {
        throw new Error(
          'Your quiz account is currently blocked by an administrator and cannot be modified.',
        );
      }
      await updateDoc(docRef, {
        name: cleanName,
        mobile: cleanMobile,
        gender,
        dateOfBirth: cleanDob,
        address: cleanAddress,
        division: cleanDivision,
        district: cleanDistrict,
        thana: cleanThana,
        areaName: cleanAreaName,
        studentClass: cleanStudentClass,
        school: cleanSchool,
        bio: cleanBio,
        avatarUrl: cleanAvatarUrl,
        category,
        medium,
        questionLanguage,
        confirmed: Boolean(user.emailVerified || existing.data().confirmed),
        updatedAt: serverTimestamp(),
      });
    } else {
      isNewAccount = true;
      const period = getDhakaYearMonthCode();
      const counterRef = doc(db, 'quizCounters', period);
      const maxSkipAttempts = 50;
      let reserved = false;
      let lastReserveError: unknown = null;

      for (let skipOffset = 0; skipOffset < maxSkipAttempts; skipOffset += 1) {
        try {
          await runTransaction(db, async (tx) => {
            const [participantSnap, counterSnap] = await Promise.all([
              tx.get(docRef),
              tx.get(counterRef),
            ]);

            if (participantSnap.exists()) {
              throw new Error(
                'Your quiz account was already created. Please refresh the page.',
              );
            }

            const currentSeq = counterSnap.exists()
              ? Number(counterSnap.data().lastSeq ?? 0)
              : 0;
            const nextSeq = currentSeq + 1 + skipOffset;
            if (nextSeq > 9999) {
              throw new Error(
                `Monthly participant ID limit (9,999) reached for ${period}. Please try again next month.`,
              );
            }

            const assignedId = formatQuizParticipantId(period, nextSeq);
            const idLockRef = doc(db, 'quizUserIds', assignedId);
            let idTaken = false;
            try {
              const idLockSnap = await tx.get(idLockRef);
              idTaken = idLockSnap.exists();
            } catch (lockErr) {
              const lockCode =
                typeof lockErr === 'object' && lockErr !== null && 'code' in lockErr
                  ? String((lockErr as { code?: string }).code ?? '')
                  : '';
              if (lockCode === 'permission-denied') {
                idTaken = true;
              } else {
                throw lockErr;
              }
            }
            if (idTaken) {
              throw new Error('USER_ID_ALREADY_TAKEN');
            }

            tx.set(counterRef, {
              period,
              lastSeq: nextSeq,
              updatedAt: serverTimestamp(),
            });

            tx.set(idLockRef, {
              participantId: assignedId,
              uid: user.uid,
              period,
              seq: nextSeq,
              createdAt: serverTimestamp(),
            });

            tx.set(docRef, {
              uid: user.uid,
              username: assignedId,
              name: cleanName,
              email: cleanEmail,
              mobile: cleanMobile,
              gender,
              dateOfBirth: cleanDob,
              address: cleanAddress,
              division: cleanDivision,
              district: cleanDistrict,
              thana: cleanThana,
              areaName: cleanAreaName,
              studentClass: cleanStudentClass,
              school: cleanSchool,
              bio: cleanBio,
              avatarUrl: cleanAvatarUrl,
              category,
              medium,
              questionLanguage,
              role: 'Participant',
              status: 'active',
              confirmed: Boolean(user.emailVerified),
              loginCount: 1,
              lastLoginAt: serverTimestamp(),
              totalAttempted: 0,
              totalCorrect: 0,
              resultApproved: false,
              resultApprovedAt: '',
              resultApprovedByEmail: '',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          });
          reserved = true;
          break;
        } catch (txErr) {
          const msg = txErr instanceof Error ? txErr.message : String(txErr);
          const code =
            typeof txErr === 'object' && txErr !== null && 'code' in txErr
              ? String((txErr as { code?: string }).code ?? '')
              : '';
          if (msg === 'USER_ID_ALREADY_TAKEN' || code === 'already-exists') {
            lastReserveError = txErr;
            continue;
          }
          throw txErr;
        }
      }

      if (!reserved) {
        throw (
          lastReserveError ??
          new Error('Could not reserve a unique Participant ID. Please try again.')
        );
      }
    }

    if (input.telemetry) {
      try {
        const telBatch = writeBatch(db);
        if (isNewAccount) {
          telBatch.set(
            doc(db, 'quizParticipants', user.uid, 'staffTelemetry', 'registration'),
            buildTelemetryWritePayload(
              'registration',
              user.uid,
              'registration',
              'weekly',
              category,
              input.telemetry,
            ),
          );
        }
        telBatch.set(
          doc(db, 'quizParticipants', user.uid, 'staffTelemetry', 'latest'),
          buildTelemetryWritePayload(
            'latest',
            user.uid,
            'registration',
            'weekly',
            category,
            input.telemetry,
          ),
        );
        await telBatch.commit();
      } catch {
        // Non-fatal: never block registration save if telemetry sub-write fails
      }
    }

    const refreshed = await getDoc(docRef);
    if (!refreshed.exists()) {
      throw new Error('Failed to load saved quiz participant account.');
    }
    return mapQuizParticipantDoc(refreshed.id, refreshed.data());
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function recordQuizLoginBump(
  uid: string,
  currentLoginCount: number,
): Promise<QuizParticipantRecord | null> {
  const docRef = doc(db, 'quizParticipants', uid);
  try {
    await updateDoc(docRef, {
      loginCount: currentLoginCount + 1,
      lastLoginAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const refreshed = await getDoc(docRef);
    return refreshed.exists()
      ? mapQuizParticipantDoc(refreshed.id, refreshed.data())
      : null;
  } catch {
    return null;
  }
}

export async function fetchMyQuizAttempts(
  uid: string,
): Promise<QuizAttemptRecord[]> {
  const path = `quizParticipants/${uid}/attempts`;
  try {
    const q = query(
      collection(db, 'quizParticipants', uid, 'attempts'),
      limit(200),
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      const rawTrack = String(d.track ?? 'weekly');
      const track: QuizTrack = rawTrack === 'monthly' ? 'monthly' : 'weekly';
      const rawCat = String(d.category ?? 'Junior');
      const category: OlympiadCategory =
        rawCat === 'Primary' || rawCat === 'Secondary' ? rawCat : 'Junior';
      const rawQType = String(d.questionType ?? 'mcq');
      const questionType: QuizQuestionType =
        rawQType === 'written' ? 'written' : 'mcq';
      const rawReview = String(d.reviewStatus ?? '');
      const reviewStatus: QuizReviewStatus | undefined =
        rawReview === 'pending' || rawReview === 'graded' || rawReview === 'auto'
          ? rawReview
          : questionType === 'written'
            ? d.gradedByUid
              ? 'graded'
              : 'pending'
            : undefined;
      return {
        questionId: String(d.questionId ?? docSnap.id),
        uid: String(d.uid ?? uid),
        track,
        category,
        selectedIndex: Math.min(3, Math.max(0, Number(d.selectedIndex ?? 0))),
        questionType,
        writtenAnswer:
          typeof d.writtenAnswer === 'string' ? d.writtenAnswer : undefined,
        reviewStatus,
        isCorrect: Boolean(d.isCorrect),
        gradedByUid: d.gradedByUid ? String(d.gradedByUid) : undefined,
        moderatorNote: d.moderatorNote ? String(d.moderatorNote) : undefined,
        answeredAtMs: toTimestampMs(d.answeredAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function buildTelemetryWritePayload(
  entryId: string,
  uid: string,
  questionId: string,
  track: QuizTrack,
  category: OlympiadCategory,
  telemetry: ClientParticipationTelemetry,
) {
  const source: TelemetryLocationSource =
    telemetry.locationSource === 'gps' || telemetry.locationSource === 'ip'
      ? telemetry.locationSource
      : 'timezone';
  const deviceType: TelemetryDeviceType =
    telemetry.deviceType === 'Mobile' || telemetry.deviceType === 'Tablet'
      ? telemetry.deviceType
      : 'Desktop';
  const lat = Number(telemetry.latitude);
  const lon = Number(telemetry.longitude);
  const safeLat = Number.isFinite(lat)
    ? Math.max(-90, Math.min(90, Number(lat.toFixed(4))))
    : 0;
  const safeLon = Number.isFinite(lon)
    ? Math.max(-180, Math.min(180, Number(lon.toFixed(4))))
    : 0;

  return {
    entryId,
    uid,
    questionId,
    track,
    category,
    locationLabel: String(telemetry.locationLabel ?? '').trim().slice(0, 200),
    city: String(telemetry.city ?? '').trim().slice(0, 100),
    region: String(telemetry.region ?? '').trim().slice(0, 100),
    country: String(telemetry.country ?? '').trim().slice(0, 100),
    timezone: String(telemetry.timezone ?? '').trim().slice(0, 80),
    locationSource: source,
    latitude: safeLat,
    longitude: safeLon,
    deviceType,
    osName: String(telemetry.osName ?? '').trim().slice(0, 60),
    browserName: String(telemetry.browserName ?? '').trim().slice(0, 60),
    screenSize: String(telemetry.screenSize ?? '').trim().slice(0, 30),
    deviceSummary: String(telemetry.deviceSummary ?? '').trim().slice(0, 180),
    capturedAt: serverTimestamp(),
  };
}

export async function recordMyQuizAttempt(params: {
  uid: string;
  questionId: string;
  track: QuizTrack;
  category: OlympiadCategory;
  selectedIndex: number;
  questionType?: QuizQuestionType;
  writtenAnswer?: string;
  reviewStatus?: QuizReviewStatus;
  isCorrect: boolean;
  nextTotalAttempted: number;
  nextTotalCorrect: number;
  telemetry?: ClientParticipationTelemetry;
}): Promise<void> {
  const cleanQId = sanitizeOptionalDocId(params.questionId);
  if (!cleanQId) throw new Error('Invalid quiz question identifier.');
  const qType: QuizQuestionType =
    params.questionType === 'written' ? 'written' : 'mcq';
  const cleanWritten = (params.writtenAnswer ?? '').trim().slice(0, 3000);
  if (qType === 'written' && cleanWritten.length < 1) {
    throw new Error('Please write your answer before submitting.');
  }

  const attemptPayload: Record<string, unknown> = {
    questionId: cleanQId,
    uid: params.uid,
    track: params.track,
    category: params.category,
    selectedIndex:
      qType === 'written'
        ? 0
        : Math.min(3, Math.max(0, Math.round(params.selectedIndex))),
    questionType: qType,
    isCorrect: qType === 'written' ? false : Boolean(params.isCorrect),
    reviewStatus:
      qType === 'written' ? 'pending' : (params.reviewStatus ?? 'auto'),
    answeredAt: serverTimestamp(),
  };
  if (qType === 'written') {
    attemptPayload.writtenAnswer = cleanWritten;
  }

  const path = `quizParticipants/${params.uid}/attempts/${cleanQId}`;
  try {
    const batch = writeBatch(db);
    batch.set(
      doc(db, 'quizParticipants', params.uid, 'attempts', cleanQId),
      attemptPayload,
    );
    batch.update(doc(db, 'quizParticipants', params.uid), {
      totalAttempted: Math.max(0, Math.round(params.nextTotalAttempted)),
      totalCorrect: Math.min(
        Math.max(0, Math.round(params.nextTotalAttempted)),
        Math.max(0, Math.round(params.nextTotalCorrect)),
      ),
      updatedAt: serverTimestamp(),
    });
    if (params.telemetry) {
      batch.set(
        doc(db, 'quizParticipants', params.uid, 'staffTelemetry', cleanQId),
        buildTelemetryWritePayload(
          cleanQId,
          params.uid,
          cleanQId,
          params.track,
          params.category,
          params.telemetry,
        ),
      );
      batch.set(
        doc(db, 'quizParticipants', params.uid, 'staffTelemetry', 'latest'),
        buildTelemetryWritePayload(
          'latest',
          params.uid,
          cleanQId,
          params.track,
          params.category,
          params.telemetry,
        ),
      );
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function mapQuizTelemetryDoc(
  entryId: string,
  uid: string,
  d: Record<string, unknown>,
): QuizTelemetryRecord {
  const rawTrack = String(d.track ?? 'weekly');
  const track: QuizTrack = rawTrack === 'monthly' ? 'monthly' : 'weekly';
  const rawCat = String(d.category ?? 'Junior');
  const category: OlympiadCategory =
    rawCat === 'Primary' || rawCat === 'Secondary' ? rawCat : 'Junior';
  const rawSource = String(d.locationSource ?? 'timezone');
  const locationSource: TelemetryLocationSource =
    rawSource === 'gps' || rawSource === 'ip' ? rawSource : 'timezone';
  const rawDevice = String(d.deviceType ?? 'Desktop');
  const deviceType: TelemetryDeviceType =
    rawDevice === 'Mobile' || rawDevice === 'Tablet' ? rawDevice : 'Desktop';

  return {
    entryId: String(d.entryId ?? entryId),
    uid: String(d.uid ?? uid),
    questionId: String(d.questionId ?? entryId),
    track,
    category,
    locationLabel: String(d.locationLabel ?? ''),
    city: String(d.city ?? ''),
    region: String(d.region ?? ''),
    country: String(d.country ?? ''),
    timezone: String(d.timezone ?? ''),
    locationSource,
    latitude: Number(d.latitude ?? 0),
    longitude: Number(d.longitude ?? 0),
    deviceType,
    osName: String(d.osName ?? ''),
    browserName: String(d.browserName ?? ''),
    screenSize: String(d.screenSize ?? ''),
    deviceSummary: String(d.deviceSummary ?? ''),
    capturedAtMs: toTimestampMs(d.capturedAt),
  };
}

export async function fetchParticipantTelemetryForStaff(
  uid: string,
): Promise<QuizTelemetryRecord[]> {
  const path = `quizParticipants/${uid}/staffTelemetry`;
  try {
    const snap = await getDocs(
      query(
        collection(db, 'quizParticipants', uid, 'staffTelemetry'),
        limit(200),
      ),
    );
    const records: QuizTelemetryRecord[] = snap.docs.map((docSnap) =>
      mapQuizTelemetryDoc(docSnap.id, uid, docSnap.data()),
    );
    records.sort((a, b) => b.capturedAtMs - a.capturedAtMs);
    return records;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchLatestTelemetryForStaffUsers(
  uids: string[],
): Promise<Record<string, QuizTelemetryRecord>> {
  const result: Record<string, QuizTelemetryRecord> = {};
  const uniqueUids = Array.from(new Set(uids.filter(Boolean))).slice(0, 100);
  const chunkSize = 10;

  for (let i = 0; i < uniqueUids.length; i += chunkSize) {
    const batchUids = uniqueUids.slice(i, i + chunkSize);
    await Promise.all(
      batchUids.map(async (uid) => {
        try {
          const latestSnap = await getDoc(
            doc(db, 'quizParticipants', uid, 'staffTelemetry', 'latest'),
          );
          if (latestSnap.exists()) {
            result[uid] = mapQuizTelemetryDoc(
              latestSnap.id,
              uid,
              latestSnap.data(),
            );
            return;
          }
          const anySnap = await getDocs(
            query(
              collection(db, 'quizParticipants', uid, 'staffTelemetry'),
              limit(1),
            ),
          );
          if (!anySnap.empty) {
            const first = anySnap.docs[0];
            result[uid] = mapQuizTelemetryDoc(first.id, uid, first.data());
          }
        } catch {
          // Skip transient per-user telemetry lookup failures
        }
      }),
    );
  }

  return result;
}

export async function resetMyQuizAttempts(
  uid: string,
  questionIds: string[],
): Promise<void> {
  const path = `quizParticipants/${uid}`;
  try {
    const batch = writeBatch(db);
    for (const qId of questionIds.slice(0, 200)) {
      const cleanQId = sanitizeOptionalDocId(qId);
      if (cleanQId) {
        batch.delete(doc(db, 'quizParticipants', uid, 'attempts', cleanQId));
      }
    }
    batch.update(doc(db, 'quizParticipants', uid), {
      totalAttempted: 0,
      totalCorrect: 0,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAllQuizParticipantsForAdmin(): Promise<
  QuizParticipantRecord[]
> {
  const path = 'quizParticipants';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) =>
      mapQuizParticipantDoc(docSnap.id, docSnap.data()),
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateQuizParticipantStatusByAdmin(
  uid: string,
  status: QuizParticipantStatus,
): Promise<void> {
  const path = `quizParticipants/${uid}`;
  try {
    await updateDoc(doc(db, 'quizParticipants', uid), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteQuizParticipantByAdmin(uid: string): Promise<void> {
  const path = `quizParticipants/${uid}`;
  try {
    const [attemptsSnap, telemetrySnap] = await Promise.all([
      getDocs(query(collection(db, 'quizParticipants', uid, 'attempts'), limit(200))),
      getDocs(
        query(collection(db, 'quizParticipants', uid, 'staffTelemetry'), limit(200)),
      ),
    ]);
    const batch = writeBatch(db);
    for (const attemptDoc of attemptsSnap.docs) {
      batch.delete(attemptDoc.ref);
    }
    for (const telemetryDoc of telemetrySnap.docs) {
      batch.delete(telemetryDoc.ref);
    }
    batch.delete(doc(db, 'quizParticipants', uid));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateQuizParticipantRemarkByAdmin(
  uid: string,
  remark: string,
): Promise<void> {
  const path = `quizParticipants/${uid}`;
  const cleanRemark = remark.trim().slice(0, 600);
  try {
    await updateDoc(doc(db, 'quizParticipants', uid), {
      adminRemark: cleanRemark,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateQuizParticipantInfoByManager(
  uid: string,
  input: SaveQuizParticipantInput,
): Promise<QuizParticipantRecord> {
  const cleanName = input.name.trim().slice(0, 100);
  const cleanMobile = input.mobile.trim().slice(0, 24);
  const cleanDob = input.dateOfBirth.trim().slice(0, 10);
  const cleanDivision = normalizeBangladeshDivision(input.division);
  const cleanDistrict = input.district.trim().slice(0, 80);
  const cleanThana = input.thana.trim().slice(0, 80);
  const cleanAreaName = input.areaName.trim().slice(0, 160);
  const cleanStudentClass = input.studentClass.trim().slice(0, 40);
  const cleanSchool = input.school.trim().slice(0, 160);
  const cleanAddress = [cleanAreaName, cleanThana, cleanDistrict, cleanDivision]
    .filter(Boolean)
    .join(', ')
    .slice(0, 240);
  const cleanBio = input.bio.trim().slice(0, 400);
  const cleanAvatarUrl = sanitizeSafeAvatarUrl(input.avatarUrl);
  const gender: QuizGender =
    input.gender === 'Female' || input.gender === 'Other' ? input.gender : 'Male';
  const medium = normalizeQuizMedium(input.medium);
  const questionLanguage = normalizeQuestionLanguage(input.questionLanguage);
  const category: OlympiadCategory =
    input.category === 'Primary' || input.category === 'Secondary'
      ? input.category
      : detectCategoryFromClass(cleanStudentClass) ?? 'Junior';

  if (cleanName.length < 2) {
    throw new Error('Full Name must be at least 2 characters.');
  }
  if (cleanMobile.length < 6) {
    throw new Error('Mobile number must be at least 6 characters.');
  }
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(cleanDob)) {
    throw new Error('Date of birth must be in YYYY-MM-DD format.');
  }
  if (cleanStudentClass.length < 1) {
    throw new Error('Class cannot be empty.');
  }
  if (cleanSchool.length < 2) {
    throw new Error('School / Institution must be at least 2 characters.');
  }
  if (cleanDistrict.length < 2 || cleanThana.length < 2 || cleanAreaName.length < 2) {
    throw new Error('District, Thana / Upazila, and Area must be completed.');
  }
  if (input.avatarUrl.trim() && !cleanAvatarUrl) {
    throw new Error(
      'Profile photo must be an uploaded image or start with https:// (or leave blank).',
    );
  }

  const docRef = doc(db, 'quizParticipants', uid);
  const path = `quizParticipants/${uid}`;
  try {
    await updateDoc(docRef, {
      name: cleanName,
      mobile: cleanMobile,
      gender,
      dateOfBirth: cleanDob,
      address: cleanAddress,
      division: cleanDivision,
      district: cleanDistrict,
      thana: cleanThana,
      areaName: cleanAreaName,
      studentClass: cleanStudentClass,
      school: cleanSchool,
      bio: cleanBio,
      avatarUrl: cleanAvatarUrl,
      category,
      medium,
      questionLanguage,
      updatedAt: serverTimestamp(),
    });
    const refreshed = await getDoc(docRef);
    if (!refreshed.exists()) {
      throw new Error('Participant record not found after update.');
    }
    return mapQuizParticipantDoc(refreshed.id, refreshed.data());
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function markQuizAttemptByStaff(params: {
  staffUser: User;
  participantUid: string;
  questionId: string;
  track: QuizTrack;
  category: OlympiadCategory;
  selectedIndex: number;
  isCorrect: boolean;
  moderatorNote?: string;
  nextTotalAttempted: number;
  nextTotalCorrect: number;
}): Promise<void> {
  const cleanQId = sanitizeOptionalDocId(params.questionId);
  if (!cleanQId) throw new Error('Invalid question ID.');
  const safeAttempted = Math.min(5000, Math.max(0, Math.round(params.nextTotalAttempted)));
  const safeCorrect = Math.min(
    safeAttempted,
    Math.max(0, Math.round(params.nextTotalCorrect)),
  );
  const cleanNote = (params.moderatorNote ?? '').trim().slice(0, 300);

  const path = `quizParticipants/${params.participantUid}/attempts/${cleanQId}`;
  try {
    const attemptRef = doc(
      db,
      'quizParticipants',
      params.participantUid,
      'attempts',
      cleanQId,
    );
    const participantRef = doc(db, 'quizParticipants', params.participantUid);
    const existingSnap = await getDoc(attemptRef);

    const batch = writeBatch(db);
    if (existingSnap.exists()) {
      batch.update(attemptRef, {
        selectedIndex: Math.min(3, Math.max(0, Math.round(params.selectedIndex))),
        isCorrect: Boolean(params.isCorrect),
        reviewStatus: 'graded',
        gradedByUid: params.staffUser.uid,
        moderatorNote: cleanNote,
        answeredAt: serverTimestamp(),
      });
    } else {
      batch.set(attemptRef, {
        questionId: cleanQId,
        uid: params.participantUid,
        track: params.track,
        category: params.category,
        selectedIndex: Math.min(3, Math.max(0, Math.round(params.selectedIndex))),
        isCorrect: Boolean(params.isCorrect),
        reviewStatus: 'graded',
        gradedByUid: params.staffUser.uid,
        moderatorNote: cleanNote,
        answeredAt: serverTimestamp(),
      });
    }
    batch.update(participantRef, {
      totalAttempted: safeAttempted,
      totalCorrect: safeCorrect,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateParticipantScoreByStaff(params: {
  participantUid: string;
  totalAttempted: number;
  totalCorrect: number;
  adminRemark?: string;
}): Promise<void> {
  const safeAttempted = Math.min(5000, Math.max(0, Math.round(params.totalAttempted)));
  const safeCorrect = Math.min(
    safeAttempted,
    Math.max(0, Math.round(params.totalCorrect)),
  );
  const path = `quizParticipants/${params.participantUid}`;
  const payload: Record<string, unknown> = {
    totalAttempted: safeAttempted,
    totalCorrect: safeCorrect,
    updatedAt: serverTimestamp(),
  };
  if (params.adminRemark !== undefined) {
    payload.adminRemark = params.adminRemark.trim().slice(0, 600);
  }
  try {
    await updateDoc(doc(db, 'quizParticipants', params.participantUid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function approveQuizParticipantResultByStaff(params: {
  staffUser: User;
  participantUid: string;
  approved: boolean;
  adminRemark?: string;
  totalAttempted?: number;
  totalCorrect?: number;
}): Promise<{
  resultApproved: boolean;
  resultApprovedAt: string;
  resultApprovedByEmail: string;
}> {
  if (!params.staffUser || !params.staffUser.email) {
    throw new Error('Admin, Manager, or Moderator session required.');
  }
  const path = `quizParticipants/${params.participantUid}`;
  const approvedAt = params.approved ? new Date().toISOString().slice(0, 40) : '';
  const approvedByEmail = params.approved
    ? params.staffUser.email.slice(0, 120)
    : '';
  const payload: Record<string, unknown> = {
    resultApproved: params.approved,
    resultApprovedAt: approvedAt,
    resultApprovedByEmail: approvedByEmail,
    updatedAt: serverTimestamp(),
  };
  if (params.adminRemark !== undefined) {
    payload.adminRemark = params.adminRemark.trim().slice(0, 600);
  }
  if (params.totalAttempted !== undefined && params.totalCorrect !== undefined) {
    const safeAttempted = Math.min(5000, Math.max(0, Math.round(params.totalAttempted)));
    const safeCorrect = Math.min(
      safeAttempted,
      Math.max(0, Math.round(params.totalCorrect)),
    );
    payload.totalAttempted = safeAttempted;
    payload.totalCorrect = safeCorrect;
  }
  try {
    await updateDoc(doc(db, 'quizParticipants', params.participantUid), payload);
    return {
      resultApproved: params.approved,
      resultApprovedAt: approvedAt,
      resultApprovedByEmail: approvedByEmail,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export interface QuizSettingsRecord {
  durationMinutes: number;
  startsAt: string;
  endsAt: string;
  resultsPublished: boolean;
  publishedAt: string;
  adminComment: string;
  updatedByUid: string;
  updatedByEmail: string;
  updatedAtMs: number;
}

export const DEFAULT_QUIZ_SETTINGS: QuizSettingsRecord = {
  durationMinutes: 5,
  startsAt: '',
  endsAt: '',
  resultsPublished: false,
  publishedAt: '',
  adminComment: '',
  updatedByUid: '',
  updatedByEmail: '',
  updatedAtMs: 0,
};

export interface QuizWindowState {
  status: 'open' | 'upcoming' | 'ended';
  startsAtMs: number | null;
  endsAtMs: number | null;
}

function parseScheduleMs(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const parsed = Date.parse(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

export function getQuizWindowState(
  settings: QuizSettingsRecord,
  nowMs: number = Date.now(),
): QuizWindowState {
  const startsAtMs = parseScheduleMs(settings.startsAt);
  const endsAtMs = parseScheduleMs(settings.endsAt);

  if (startsAtMs !== null && nowMs < startsAtMs) {
    return { status: 'upcoming', startsAtMs, endsAtMs };
  }
  if (endsAtMs !== null && nowMs > endsAtMs) {
    return { status: 'ended', startsAtMs, endsAtMs };
  }
  return { status: 'open', startsAtMs, endsAtMs };
}

function mapQuizSettingsDoc(data: Record<string, unknown>): QuizSettingsRecord {
  const rawDuration = Number(data.durationMinutes ?? 5);
  const durationMinutes = Number.isFinite(rawDuration)
    ? Math.min(180, Math.max(1, Math.round(rawDuration)))
    : 5;
  return {
    durationMinutes,
    startsAt: String(data.startsAt ?? '').slice(0, 40),
    endsAt: String(data.endsAt ?? '').slice(0, 40),
    resultsPublished: Boolean(data.resultsPublished),
    publishedAt: String(data.publishedAt ?? '').slice(0, 40),
    adminComment: String(data.adminComment ?? '').slice(0, 1000),
    updatedByUid: String(data.updatedByUid ?? ''),
    updatedByEmail: String(data.updatedByEmail ?? ''),
    updatedAtMs: toTimestampMs(data.updatedAt),
  };
}

export function subscribeQuizSettings(
  onData: (settings: QuizSettingsRecord) => void,
): () => void {
  const ref = doc(db, 'siteConfig', 'quizSettings');
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onData(DEFAULT_QUIZ_SETTINGS);
        return;
      }
      onData(mapQuizSettingsDoc(snap.data()));
    },
    () => {
      onData(DEFAULT_QUIZ_SETTINGS);
    },
  );
}

export interface SaveQuizSettingsInput {
  durationMinutes: number;
  startsAt: string;
  endsAt: string;
  resultsPublished: boolean;
  publishedAt?: string;
  adminComment: string;
}

export async function saveQuizSettings(
  adminUser: User,
  input: SaveQuizSettingsInput,
): Promise<QuizSettingsRecord> {
  if (!adminUser || !adminUser.email) {
    throw new Error('Staff session required to update quiz settings.');
  }

  const durationMinutes = Math.min(
    180,
    Math.max(1, Math.round(Number(input.durationMinutes) || 5)),
  );
  const startsAt = input.startsAt.trim().slice(0, 40);
  const endsAt = input.endsAt.trim().slice(0, 40);
  const startsAtMs = parseScheduleMs(startsAt);
  const endsAtMs = parseScheduleMs(endsAt);
  if (startsAtMs !== null && endsAtMs !== null && endsAtMs <= startsAtMs) {
    throw new Error('End time must be after Start time.');
  }

  const resultsPublished = Boolean(input.resultsPublished);
  const publishedAt = resultsPublished
    ? (input.publishedAt?.trim() || new Date().toISOString()).slice(0, 40)
    : '';
  const adminComment = input.adminComment.trim().slice(0, 1000);

  const path = 'siteConfig/quizSettings';
  try {
    await setDoc(doc(db, 'siteConfig', 'quizSettings'), {
      durationMinutes,
      startsAt,
      endsAt,
      resultsPublished,
      publishedAt,
      adminComment,
      updatedByUid: adminUser.uid,
      updatedByEmail: adminUser.email.slice(0, 120),
      updatedAt: serverTimestamp(),
    });
    return {
      durationMinutes,
      startsAt,
      endsAt,
      resultsPublished,
      publishedAt,
      adminComment,
      updatedByUid: adminUser.uid,
      updatedByEmail: adminUser.email.slice(0, 120),
      updatedAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface CustomQuizQuestionRecord extends QuizQuestion {
  createdByUid: string;
  createdAtMs: number;
  updatedAtMs: number;
  isCustom: true;
}

export interface SaveQuizQuestionInput {
  id?: string;
  track: QuizTrack;
  category: OlympiadCategory;
  discipline: Discipline;
  yearTag: string;
  questionType?: QuizQuestionType;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  modelAnswer?: string;
  explanation: string;
}

function mapQuizQuestionDoc(
  docId: string,
  data: Record<string, unknown>,
): CustomQuizQuestionRecord {
  const rawTrack = String(data.track ?? 'weekly');
  const track: QuizTrack = rawTrack === 'monthly' ? 'monthly' : 'weekly';
  const rawCategory = String(data.category ?? 'Junior');
  const category: OlympiadCategory =
    rawCategory === 'Primary' || rawCategory === 'Secondary'
      ? rawCategory
      : 'Junior';
  const rawDiscipline = String(data.discipline ?? 'Physics');
  const discipline: Discipline =
    rawDiscipline === 'Chemistry' || rawDiscipline === 'Biology'
      ? rawDiscipline
      : 'Physics';
  const questionType: QuizQuestionType =
    data.questionType === 'written' ? 'written' : 'mcq';
  const rawOptions = Array.isArray(data.options) ? data.options : [];
  const options: [string, string, string, string] = [
    String(rawOptions[0] ?? 'Option A'),
    String(rawOptions[1] ?? 'Option B'),
    String(rawOptions[2] ?? 'Option C'),
    String(rawOptions[3] ?? 'Option D'),
  ];
  const rawCorrect = Number(data.correctIndex ?? 0);
  const correctIndex = Number.isFinite(rawCorrect)
    ? Math.min(3, Math.max(0, Math.round(rawCorrect)))
    : 0;
  const modelAnswer =
    typeof data.modelAnswer === 'string' && data.modelAnswer.trim()
      ? data.modelAnswer
      : undefined;

  return {
    id: String(data.questionId ?? docId),
    track,
    category,
    discipline,
    yearTag: String(data.yearTag ?? 'Admin Question'),
    questionType,
    prompt: String(data.prompt ?? ''),
    options,
    correctIndex,
    modelAnswer,
    explanation: String(data.explanation ?? ''),
    createdByUid: String(data.createdByUid ?? ''),
    createdAtMs: toTimestampMs(data.createdAt),
    updatedAtMs: toTimestampMs(data.updatedAt),
    isCustom: true,
  };
}

export function subscribeCustomQuizQuestions(
  onData: (questions: CustomQuizQuestionRecord[]) => void,
): () => void {
  const q = query(
    collection(db, 'quizQuestions'),
    orderBy('createdAt', 'asc'),
    limit(200),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((docSnap) =>
        mapQuizQuestionDoc(docSnap.id, docSnap.data()),
      );
      onData(list);
    },
    () => {
      onData([]);
    },
  );
}

export async function saveCustomQuizQuestion(
  adminUser: User,
  input: SaveQuizQuestionInput,
): Promise<CustomQuizQuestionRecord> {
  if (!adminUser) {
    throw new Error('Staff session required to manage quiz questions.');
  }

  const questionType: QuizQuestionType =
    input.questionType === 'written' ? 'written' : 'mcq';
  const prompt = input.prompt.trim().slice(0, 1000);
  if (prompt.length < 5) {
    throw new Error('Question prompt must be at least 5 characters.');
  }
  const yearTag = (input.yearTag.trim() || (questionType === 'written' ? 'Written Quiz' : 'Admin Quiz')).slice(0, 60);
  const options: [string, string, string, string] =
    questionType === 'written'
      ? ['Written', 'Written', 'Written', 'Written']
      : [
          input.options[0].trim().slice(0, 300),
          input.options[1].trim().slice(0, 300),
          input.options[2].trim().slice(0, 300),
          input.options[3].trim().slice(0, 300),
        ];
  if (questionType === 'mcq' && options.some((opt) => opt.length < 1)) {
    throw new Error('All 4 answer options are required for MCQ questions.');
  }
  const correctIndex =
    questionType === 'written'
      ? 0
      : Math.min(3, Math.max(0, Math.round(input.correctIndex)));
  const modelAnswer = (input.modelAnswer ?? '').trim().slice(0, 2000);
  const explanation = input.explanation.trim().slice(0, 1500);
  const track: QuizTrack = input.track === 'monthly' ? 'monthly' : 'weekly';
  const category: OlympiadCategory =
    input.category === 'Primary' || input.category === 'Secondary'
      ? input.category
      : 'Junior';
  const discipline: Discipline =
    input.discipline === 'Chemistry' || input.discipline === 'Biology'
      ? input.discipline
      : 'Physics';

  const existingCleanId = input.id ? sanitizeOptionalDocId(input.id) : '';
  const questionId =
    existingCleanId ||
    `q_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const ref = doc(db, 'quizQuestions', questionId);
  const path = `quizQuestions/${questionId}`;

  try {
    if (existingCleanId) {
      await updateDoc(ref, {
        track,
        category,
        discipline,
        yearTag,
        questionType,
        prompt,
        options,
        correctIndex,
        modelAnswer,
        explanation,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        questionId,
        track,
        category,
        discipline,
        yearTag,
        questionType,
        prompt,
        options,
        correctIndex,
        modelAnswer,
        explanation,
        createdByUid: adminUser.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return {
      id: questionId,
      track,
      category,
      discipline,
      yearTag,
      questionType,
      prompt,
      options,
      correctIndex,
      modelAnswer: modelAnswer || undefined,
      explanation,
      createdByUid: adminUser.uid,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
      isCustom: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCustomQuizQuestion(
  questionId: string,
): Promise<void> {
  const cleanId = sanitizeOptionalDocId(questionId);
  if (!cleanId) throw new Error('Invalid question ID.');
  const path = `quizQuestions/${cleanId}`;
  try {
    await deleteDoc(doc(db, 'quizQuestions', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}



