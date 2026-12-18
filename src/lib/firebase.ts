import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { ExecutiveGroup, ExecutivePerson } from '../data/executivesData';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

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

export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

export function subscribeAuthState(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export async function checkIsAdminUser(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    // Non-admins cleanly return false if rule lookup denies or fails
    return false;
  }
}

export interface SubmitTeamApplicationInput {
  name: string;
  email: string;
  phone: string;
  institution: string;
  department: string;
  location: string;
  photoUrl: string;
  requestedGroup: ExecutiveGroup;
  requestedRole: string;
  year: number;
  motivation: string;
}

export async function submitTeamApplication(
  user: User,
  input: SubmitTeamApplicationInput,
): Promise<string> {
  if (!user.emailVerified) {
    throw new Error('Please sign in with a verified Google account before submitting.');
  }

  const appId = `app_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `teamApplications/${appId}`;

  const cleanName = input.name.trim().slice(0, 100);
  const cleanEmail = input.email.trim().slice(0, 120);
  const cleanPhone = input.phone.trim().slice(0, 24);
  const cleanInst = input.institution.trim().slice(0, 160);
  const cleanDept = input.department.trim().slice(0, 100);
  const cleanLoc = input.location.trim().slice(0, 120);
  const cleanPhoto = sanitizeSafeHttpsUrl(input.photoUrl);
  const cleanRole = input.requestedRole.trim().slice(0, 100);
  const cleanMotivation = input.motivation.trim().slice(0, 600);
  const cleanYear = Math.min(2030, Math.max(2015, Math.round(input.year)));

  if (cleanName.length < 2 || cleanInst.length < 2 || cleanPhone.length < 6) {
    throw new Error('Please complete Name, Phone Number, and Institution.');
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
      photoUrl: cleanPhoto,
      requestedGroup: input.requestedGroup,
      requestedRole: cleanRole,
      assignedGroup: input.requestedGroup,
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
