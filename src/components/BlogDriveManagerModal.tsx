import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FolderOpen,
  Globe,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Share2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  BDJSO_YEARLY_ARCHIVES,
  YEARLY_STAGE_ORDER,
  type YearlyStageDispatch,
  type YearlyStageType,
} from '../data/bdjsoYearlyBlogData';
import {
  CURATED_BLOG_POSTS,
} from '../data/curatedBlogPostsData';
import {
  ALL_BDJSO_EVENTS,
  type BdjsoArchiveEvent,
} from '../data/eventsArchiveData';
import {
  clearCachedDriveAccessToken,
  deleteBlogDispatch,
  getCachedDriveAccessToken,
  getUserPermissions,
  saveBlogDispatch,
  signInWithGoogleForDrive,
  signOutAccount,
  subscribeAuthState,
  type BlogDispatchRecord,
} from '../lib/firebase';
import {
  buildDrivePublicImageUrl,
  DEFAULT_BDJSO_DRIVE_FOLDER_URL,
  deleteDriveFile,
  DriveAuthExpiredError,
  extractDriveFileIdFromUrl,
  extractDriveFolderId,
  listDriveFolderImages,
  makeDriveFilePublicReader,
  uploadImageToDriveFolder,
  type DriveImageFile,
} from '../lib/googleDrive';

interface BlogDriveManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  customDispatches: BlogDispatchRecord[];
  initialEditStaticDispatch?: YearlyStageDispatch | null;
  initialEditSavedDispatch?: BlogDispatchRecord | null;
}

type ConfirmActionState =
  | {
      type: 'make-drive-public';
      file: DriveImageFile;
    }
  | {
      type: 'delete-drive-file';
      file: DriveImageFile;
    }
  | {
      type: 'sync-archive-to-drive';
      photoCount: number;
      eventCount: number;
    }
  | {
      type: 'overwrite-dispatch';
      summaryLabel: string;
    }
  | {
      type: 'delete-dispatch';
      dispatchId: string;
      title: string;
    }
  | null;

interface DispatchFormState {
  editingDispatchId: string;
  overridesStaticId: string;
  eventDate: string;
  year: string;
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
  highlightsText: string;
  fullStoryText: string;
}

function getEditionOrdinalForYear(yearNum: number): string {
  const num = yearNum - 2014;
  if (num < 1) return `${yearNum} BdJSO`;
  const mod100 = num % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${num}th BdJSO`;
  switch (num % 10) {
    case 1:
      return `${num}st BdJSO`;
    case 2:
      return `${num}nd BdJSO`;
    case 3:
      return `${num}rd BdJSO`;
    default:
      return `${num}th BdJSO`;
  }
}

function formatDateLabelFromIso(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (Number.isNaN(dt.getTime())) return isoDate;
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function guessIsoDateFromLabel(year: string, label: string): string {
  const match = label.match(
    /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})/i,
  );
  if (match) {
    const months: Record<string, string> = {
      jan: '01',
      feb: '02',
      mar: '03',
      apr: '04',
      may: '05',
      jun: '06',
      jul: '07',
      aug: '08',
      sep: '09',
      oct: '10',
      nov: '11',
      dec: '12',
    };
    const m = months[match[1].slice(0, 3).toLowerCase()] ?? '08';
    const d = match[2].padStart(2, '0');
    return `${year}-${m}-${d}`;
  }
  return `${year}-08-15`;
}

function createBlankForm(): DispatchFormState {
  const defaultDate = '2026-08-28';
  return {
    editingDispatchId: '',
    overridesStaticId: '',
    eventDate: defaultDate,
    year: '2026',
    dateLabel: 'Aug 28, 2026',
    edition: '12th BdJSO',
    stage: 'National',
    title: '',
    titleBn: '',
    venueOrScope: '',
    sourceLabel: 'BdJSO Official Facebook',
    sourceUrl: 'https://www.facebook.com/bdjso',
    imageUrl: '',
    driveFileId: '',
    excerpt: '',
    highlightsText: '',
    fullStoryText: '',
  };
}

function formFromSavedDispatch(rec: BlogDispatchRecord): DispatchFormState {
  return {
    editingDispatchId: rec.dispatchId,
    overridesStaticId: rec.overridesStaticId || '',
    eventDate: rec.eventDate || `${rec.year}-08-15`,
    year: rec.year,
    dateLabel: rec.dateLabel,
    edition: rec.edition,
    stage: rec.stage,
    title: rec.title,
    titleBn: rec.titleBn,
    venueOrScope: rec.venueOrScope,
    sourceLabel: rec.sourceLabel,
    sourceUrl: rec.sourceUrl || 'https://www.facebook.com/bdjso',
    imageUrl: rec.imageUrl,
    driveFileId: rec.driveFileId,
    excerpt: rec.excerpt,
    highlightsText: rec.highlights.join('\n'),
    fullStoryText: rec.fullStory.join('\n\n'),
  };
}

function compactParagraphsForFirestore(paragraphs: string[]): string[] {
  const clean = paragraphs.map((p) => p.trim()).filter(Boolean);
  if (clean.length === 0) return [];
  if (clean.length <= 20) return clean.map((p) => p.slice(0, 2000));

  const targetCount = 20;
  const chunkSize = Math.ceil(clean.length / targetCount);
  const compacted: string[] = [];
  for (let i = 0; i < clean.length; i += chunkSize) {
    compacted.push(clean.slice(i, i + chunkSize).join('\n\n').slice(0, 2000));
  }
  return compacted.slice(0, 20);
}

function mapArchiveCategoryToStage(
  category: BdjsoArchiveEvent['category'],
): YearlyStageType {
  switch (category) {
    case 'IJSO':
    case 'National & Camp':
      return 'National';
    case 'Regional & Online':
      return 'Regional';
    case 'School Olympiad':
      return 'School Olympiad';
    case 'Preparation Workshop':
    default:
      return 'Activation';
  }
}

function formFromStaticDispatch(item: YearlyStageDispatch): DispatchFormState {
  return {
    editingDispatchId: `static_${item.id}`,
    overridesStaticId: item.id,
    eventDate: guessIsoDateFromLabel(item.year, item.dateLabel),
    year: item.year,
    dateLabel: item.dateLabel,
    edition: item.edition,
    stage: item.stage,
    title: item.title,
    titleBn: item.titleBn,
    venueOrScope: item.venueOrScope,
    sourceLabel: item.sourceLabel,
    sourceUrl: item.sourceUrl,
    imageUrl: item.imageUrl ?? '',
    driveFileId: extractDriveFileIdFromUrl(item.imageUrl ?? ''),
    excerpt: item.excerpt,
    highlightsText: item.highlights.join('\n'),
    fullStoryText: item.fullStory.join('\n\n'),
  };
}

function formFromArchiveEvent(ev: BdjsoArchiveEvent): DispatchFormState {
  const stage = mapArchiveCategoryToStage(ev.category);
  return {
    editingDispatchId: `static_${ev.id}`,
    overridesStaticId: ev.id,
    eventDate: ev.date,
    year: ev.year,
    dateLabel: formatDateLabelFromIso(ev.date) || ev.date,
    edition: ev.year === '2026' ? '12th BdJSO' : '11th BdJSO',
    stage,
    title: ev.title,
    titleBn: '',
    venueOrScope: ev.location || 'Bangladesh',
    sourceLabel: 'BdJSO Official Facebook & Archive',
    sourceUrl: ev.postUrl || 'https://www.facebook.com/bdjso',
    imageUrl: ev.imageUrl ?? '',
    driveFileId: extractDriveFileIdFromUrl(ev.imageUrl ?? ''),
    excerpt: ev.summary,
    highlightsText: [`${ev.category} · ${ev.location || 'Bangladesh'}`].join(
      '\n',
    ),
    fullStoryText: ev.paragraphs.join('\n\n'),
  };
}

export function BlogDriveManagerModal({
  isOpen,
  onClose,
  customDispatches,
  initialEditStaticDispatch,
  initialEditSavedDispatch,
}: BlogDriveManagerModalProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [driveToken, setDriveToken] = useState<string | null>(() =>
    getCachedDriveAccessToken(),
  );
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isConnectingGoogle, setIsConnectingGoogle] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [folderUrlInput, setFolderUrlInput] = useState(
    DEFAULT_BDJSO_DRIVE_FOLDER_URL,
  );
  const [driveFiles, setDriveFiles] = useState<DriveImageFile[]>([]);
  const [isLoadingDrive, setIsLoadingDrive] = useState(false);
  const [driveError, setDriveError] = useState<string | null>(null);
  const [driveNeedsReauth, setDriveNeedsReauth] = useState(false);
  const [isUploadingToDrive, setIsUploadingToDrive] = useState(false);
  const [driveUploadFeedback, setDriveUploadFeedback] = useState<string | null>(
    null,
  );

  const [form, setForm] = useState<DispatchFormState>(createBlankForm);
  const [dateLabelManuallyEdited, setDateLabelManuallyEdited] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isSavingDispatch, setIsSavingDispatch] = useState(false);
  const [isMutatingDrive, setIsMutatingDrive] = useState(false);
  const [batchSyncStatus, setBatchSyncStatus] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmActionState>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const needsAuth = !user || !isAdmin || !driveToken;

  const staticDispatchList = useMemo(
    () =>
      BDJSO_YEARLY_ARCHIVES.flatMap((ed) =>
        ed.stages.map((st) => ({
          ...st,
        })),
      ),
    [],
  );

  const uniqueArchiveLocalAssets = useMemo(() => {
    const assetSet = new Set<string>();
    for (const cp of CURATED_BLOG_POSTS) {
      if (cp.imageUrl && cp.imageUrl.startsWith('/assets/')) {
        assetSet.add(cp.imageUrl);
      }
    }
    for (const st of staticDispatchList) {
      if (st.imageUrl && st.imageUrl.startsWith('/assets/')) {
        assetSet.add(st.imageUrl);
      }
    }
    for (const ev of ALL_BDJSO_EVENTS) {
      if (ev.imageUrl && ev.imageUrl.startsWith('/assets/')) {
        assetSet.add(ev.imageUrl);
      }
    }
    return Array.from(assetSet);
  }, [staticDispatchList]);

  const prevIsOpenRef = useRef(false);

  // Sync incoming edit target only when modal opens or target explicitly changes
  useEffect(() => {
    const justOpened = isOpen && !prevIsOpenRef.current;
    prevIsOpenRef.current = isOpen;
    if (!justOpened) return;

    setFormError(null);
    setFormSuccess(null);
    if (initialEditSavedDispatch) {
      setForm(formFromSavedDispatch(initialEditSavedDispatch));
      setDateLabelManuallyEdited(true);
    } else if (initialEditStaticDispatch) {
      const existingOverride = customDispatches.find(
        (d) => d.overridesStaticId === initialEditStaticDispatch.id,
      );
      if (existingOverride) {
        setForm(formFromSavedDispatch(existingOverride));
      } else {
        setForm(formFromStaticDispatch(initialEditStaticDispatch));
      }
      setDateLabelManuallyEdited(true);
    } else {
      setForm(createBlankForm());
      setDateLabelManuallyEdited(false);
    }
  }, [isOpen, initialEditStaticDispatch, initialEditSavedDispatch, customDispatches]);

  // Monitor auth & admin status
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setIsCheckingAuth(true);
    const unsub = subscribeAuthState(async (nextUser) => {
      if (!active) return;
      setUser(nextUser);
      const token = getCachedDriveAccessToken();
      setDriveToken(token);
      if (nextUser) {
        const perms = await getUserPermissions(nextUser);
        if (!active) return;
        setIsAdmin(perms.isManagerOrAdmin);
      } else {
        setIsAdmin(false);
        setDriveFiles([]);
      }
      setIsCheckingAuth(false);
    });
    return () => {
      active = false;
      unsub();
    };
  }, [isOpen]);

  const loadDriveImages = useCallback(
    async (tokenOverride?: string, folderOverride?: string) => {
      const activeToken = tokenOverride ?? driveToken;
      if (!activeToken) return;
      setIsLoadingDrive(true);
      setDriveError(null);
      setDriveNeedsReauth(false);
      try {
        const files = await listDriveFolderImages(
          activeToken,
          folderOverride ?? folderUrlInput,
        );
        setDriveFiles(files);
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          clearCachedDriveAccessToken();
          setDriveToken(null);
          setDriveNeedsReauth(true);
          setDriveError(
            'Google Drive session expired. Please reconnect with Google to continue.',
          );
        } else {
          setDriveError(
            err instanceof Error
              ? err.message
              : 'Could not read images from the Google Drive folder.',
          );
        }
      } finally {
        setIsLoadingDrive(false);
      }
    },
    [driveToken, folderUrlInput],
  );

  useEffect(() => {
    if (!isOpen || !user || !isAdmin || !driveToken) return;
    void loadDriveImages(driveToken, folderUrlInput);
  }, [isOpen, user, isAdmin, driveToken, loadDriveImages, folderUrlInput]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmAction) {
          setConfirmAction(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, confirmAction, onClose]);

  const handleConnectGoogleDrive = async () => {
    setIsConnectingGoogle(true);
    setAuthNotice(null);
    setDriveNeedsReauth(false);
    try {
      const { user: signedUser, accessToken } = await signInWithGoogleForDrive();
      setUser(signedUser);
      const perms = await getUserPermissions(signedUser);
      const adminOk = perms.isManagerOrAdmin;
      setIsAdmin(adminOk);
      setDriveToken(accessToken);
      if (!adminOk) {
        setAuthNotice(
          `Signed in as ${signedUser.email ?? 'this account'}, which does not have BdJSO Admin or Manager publishing access.`,
        );
      } else {
        await loadDriveImages(accessToken, folderUrlInput);
      }
    } catch (err) {
      setAuthNotice(
        err instanceof Error
          ? err.message
          : 'Google sign-in was cancelled or blocked. Allow pop-ups and try again.',
      );
    } finally {
      setIsConnectingGoogle(false);
    }
  };

  const handleSignOut = async () => {
    await signOutAccount();
    setUser(null);
    setIsAdmin(false);
    setDriveToken(null);
    setDriveFiles([]);
    setAuthNotice(null);
  };

  const handleUploadPhoto = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!driveToken) {
      setDriveNeedsReauth(true);
      setDriveError('Please connect Google Drive before uploading photos.');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setDriveError('Only image files (JPG, PNG, WebP) can be uploaded.');
      return;
    }

    setIsUploadingToDrive(true);
    setDriveError(null);
    setDriveUploadFeedback(null);
    try {
      const ext = file.name.includes('.')
        ? file.name.slice(file.name.lastIndexOf('.'))
        : '.jpg';
      const safeSlug = form.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 40);
      const cleanDate = form.eventDate || '2026-08-28';
      const suggestedName = safeSlug
        ? `bdjso-${cleanDate}-${safeSlug}${ext}`
        : `bdjso-${cleanDate}-${Date.now()}${ext}`;

      const uploaded = await uploadImageToDriveFolder(
        driveToken,
        folderUrlInput,
        file,
        suggestedName,
      );

      setDriveFiles((prev) => [uploaded, ...prev]);
      setForm((prev) => ({
        ...prev,
        imageUrl: uploaded.publicImageUrl,
        driveFileId: uploaded.id,
      }));
      setDriveUploadFeedback(
        `Uploaded "${uploaded.name}" to Google Drive & linked to this event. Click "Share Public" below if visitors need public access.`,
      );
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        clearCachedDriveAccessToken();
        setDriveToken(null);
        setDriveNeedsReauth(true);
        setDriveError(err.message);
      } else {
        setDriveError(
          err instanceof Error
            ? err.message
            : 'Failed to upload image to Google Drive.',
        );
      }
    } finally {
      setIsUploadingToDrive(false);
    }
  };

  const handleSelectDrivePhoto = (file: DriveImageFile) => {
    setForm((prev) => ({
      ...prev,
      imageUrl: file.publicImageUrl || buildDrivePublicImageUrl(file.id),
      driveFileId: file.id,
    }));
    setDriveUploadFeedback(
      `Selected "${file.name}".${file.shared ? '' : ' Note: click "Share Public" on this photo so public blog readers can load it.'}`,
    );
  };

  const handleImageUrlInputChange = (val: string) => {
    const extractedId = extractDriveFileIdFromUrl(val);
    if (
      extractedId &&
      (val.includes('drive.google.com/file/d/') ||
        val.includes('drive.google.com/open'))
    ) {
      setForm((prev) => ({
        ...prev,
        imageUrl: buildDrivePublicImageUrl(extractedId),
        driveFileId: extractedId,
      }));
      return;
    }
    setForm((prev) => ({
      ...prev,
      imageUrl: val,
      driveFileId: extractedId || prev.driveFileId,
    }));
  };

  const handleEventDateChange = (nextDate: string) => {
    const yearMatch = nextDate.match(/^(\d{4})-\d{2}-\d{2}$/);
    const nextYear = yearMatch?.[1] ?? form.year;
    const yrNum = Number(nextYear);
    setForm((prev) => ({
      ...prev,
      eventDate: nextDate,
      year: nextYear,
      dateLabel: dateLabelManuallyEdited
        ? prev.dateLabel
        : formatDateLabelFromIso(nextDate) || prev.dateLabel,
      edition:
        yrNum >= 2015 && yrNum <= 2035
          ? getEditionOrdinalForYear(yrNum)
          : prev.edition,
    }));
  };

  const handleSelectExistingPost = (value: string) => {
    setFormError(null);
    setFormSuccess(null);
    if (!value || value === 'NEW') {
      setForm(createBlankForm());
      setDateLabelManuallyEdited(false);
      return;
    }
    if (value.startsWith('saved:')) {
      const id = value.slice(6);
      const found = customDispatches.find((d) => d.dispatchId === id);
      if (found) {
        setForm(formFromSavedDispatch(found));
        setDateLabelManuallyEdited(true);
      }
      return;
    }
    if (value.startsWith('static:')) {
      const id = value.slice(7);
      const existingOverride = customDispatches.find(
        (d) => d.overridesStaticId === id,
      );
      if (existingOverride) {
        setForm(formFromSavedDispatch(existingOverride));
        setDateLabelManuallyEdited(true);
        return;
      }
      const foundStatic = staticDispatchList.find((s) => s.id === id);
      if (foundStatic) {
        setForm(formFromStaticDispatch(foundStatic));
        setDateLabelManuallyEdited(true);
        return;
      }
      const foundArchive = ALL_BDJSO_EVENTS.find((ev) => ev.id === id);
      if (foundArchive) {
        setForm(formFromArchiveEvent(foundArchive));
        setDateLabelManuallyEdited(true);
      }
    }
  };

  const parseFormArrays = () => {
    const rawStory = form.fullStoryText.trim();
    const storyParagraphs = rawStory.includes('\n\n')
      ? rawStory
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean)
      : rawStory
          .split('\n')
          .map((p) => p.trim())
          .filter(Boolean);

    const highlights = form.highlightsText
      .split('\n')
      .map((line) => line.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean)
      .slice(0, 8);

    const cleanStory =
      storyParagraphs.length > 0
        ? compactParagraphsForFirestore(storyParagraphs)
        : form.excerpt.trim()
          ? [form.excerpt.trim().slice(0, 2000)]
          : [];

    const derivedExcerpt =
      form.excerpt.trim() || (cleanStory[0] ?? '').slice(0, 560);

    return { cleanStory, highlights, derivedExcerpt };
  };

  const executeSaveDispatch = async () => {
    if (!user || !isAdmin) {
      setFormError('Signed-in BdJSO Admin or Manager required to save dispatches.');
      return;
    }
    const { cleanStory, highlights, derivedExcerpt } = parseFormArrays();

    setIsSavingDispatch(true);
    setFormError(null);
    setFormSuccess(null);
    try {
      const savedId = await saveBlogDispatch(user, {
        dispatchId: form.editingDispatchId || undefined,
        year: form.year,
        eventDate: form.eventDate,
        dateLabel: form.dateLabel,
        edition: form.edition,
        stage: form.stage,
        title: form.title,
        titleBn: form.titleBn,
        venueOrScope: form.venueOrScope,
        sourceLabel: form.sourceLabel,
        sourceUrl: form.sourceUrl,
        imageUrl: form.imageUrl,
        driveFileId: form.driveFileId,
        excerpt: derivedExcerpt,
        highlights,
        fullStory: cleanStory,
        overridesStaticId: form.overridesStaticId || undefined,
      });
      setForm((prev) => ({
        ...prev,
        editingDispatchId: savedId,
      }));
      setFormSuccess(
        `Saved "${form.title}" (${form.eventDate}) to the BdJSO Blog archive.`,
      );
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Could not publish this dispatch. Please verify all required fields.',
      );
    } finally {
      setIsSavingDispatch(false);
    }
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const { cleanStory, derivedExcerpt } = parseFormArrays();
    if (form.title.trim().length < 3) {
      setFormError('Please enter an Event Title (at least 3 characters).');
      return;
    }
    if (form.venueOrScope.trim().length < 2) {
      setFormError('Please enter a Venue / District / Scope.');
      return;
    }
    if (cleanStory.length === 0 || derivedExcerpt.length < 10) {
      setFormError(
        'Please paste the Facebook event post content or an excerpt (at least 10 characters).',
      );
      return;
    }

    const isExistingSaved = Boolean(
      form.editingDispatchId &&
        customDispatches.some((d) => d.dispatchId === form.editingDispatchId),
    );
    if (isExistingSaved || form.overridesStaticId) {
      setConfirmAction({
        type: 'overwrite-dispatch',
        summaryLabel: `${form.title.trim()} (${form.dateLabel || form.eventDate})`,
      });
      return;
    }

    void executeSaveDispatch();
  };

  const handleConfirmProceed = async () => {
    if (!confirmAction) return;
    const action = confirmAction;

    if (action.type === 'overwrite-dispatch') {
      setConfirmAction(null);
      await executeSaveDispatch();
      return;
    }

    if (action.type === 'delete-dispatch') {
      setIsSavingDispatch(true);
      setFormError(null);
      try {
        await deleteBlogDispatch(action.dispatchId);
        setConfirmAction(null);
        setForm(createBlankForm());
        setDateLabelManuallyEdited(false);
        setFormSuccess(`Removed "${action.title}" from saved blog dispatches.`);
      } catch (err) {
        setFormError(
          err instanceof Error ? err.message : 'Failed to delete dispatch.',
        );
        setConfirmAction(null);
      } finally {
        setIsSavingDispatch(false);
      }
      return;
    }

    if (!driveToken) {
      setConfirmAction(null);
      setDriveNeedsReauth(true);
      setDriveError('Google Drive authorization expired. Please reconnect.');
      return;
    }

    if (action.type === 'make-drive-public') {
      setIsMutatingDrive(true);
      setDriveError(null);
      try {
        await makeDriveFilePublicReader(driveToken, action.file.id);
        setDriveFiles((prev) =>
          prev.map((f) => (f.id === action.file.id ? { ...f, shared: true } : f)),
        );
        setDriveUploadFeedback(
          `"${action.file.name}" is now publicly readable (Anyone with link) for blog visitors.`,
        );
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          clearCachedDriveAccessToken();
          setDriveToken(null);
          setDriveNeedsReauth(true);
        }
        setDriveError(
          err instanceof Error
            ? err.message
            : 'Could not update Google Drive file permissions.',
        );
      } finally {
        setIsMutatingDrive(false);
        setConfirmAction(null);
      }
      return;
    }

    if (action.type === 'delete-drive-file') {
      setIsMutatingDrive(true);
      setDriveError(null);
      try {
        await deleteDriveFile(driveToken, action.file.id);
        setDriveFiles((prev) => prev.filter((f) => f.id !== action.file.id));
        if (form.driveFileId === action.file.id) {
          setForm((prev) => ({ ...prev, imageUrl: '', driveFileId: '' }));
        }
        setDriveUploadFeedback(
          `Deleted "${action.file.name}" from Google Drive.`,
        );
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          clearCachedDriveAccessToken();
          setDriveToken(null);
          setDriveNeedsReauth(true);
        }
        setDriveError(
          err instanceof Error
            ? err.message
            : 'Could not delete Google Drive file.',
        );
      } finally {
        setIsMutatingDrive(false);
        setConfirmAction(null);
      }
      return;
    }

    if (action.type === 'sync-archive-to-drive' && user && isAdmin) {
      setConfirmAction(null);
      setIsMutatingDrive(true);
      setDriveError(null);
      setDriveUploadFeedback(null);
      try {
        const assetToDrive = new Map<string, DriveImageFile>();
        const existingByName = new Map(
          driveFiles.map((f) => [f.name.toLowerCase(), f]),
        );

        for (let i = 0; i < uniqueArchiveLocalAssets.length; i += 1) {
          const assetPath = uniqueArchiveLocalAssets[i];
          const fileName =
            assetPath.split('/').pop() || `bdjso-photo-${i + 1}.jpg`;
          setBatchSyncStatus(
            `Uploading photo ${i + 1} of ${uniqueArchiveLocalAssets.length} to Google Drive (${fileName})...`,
          );

          let driveFile = existingByName.get(fileName.toLowerCase());
          if (!driveFile) {
            const imgRes = await fetch(assetPath);
            if (!imgRes.ok) continue;
            const blob = await imgRes.blob();
            const fileObj = new File([blob], fileName, {
              type: blob.type || 'image/jpeg',
            });
            driveFile = await uploadImageToDriveFolder(
              driveToken,
              folderUrlInput,
              fileObj,
              fileName,
            );
          }

          if (!driveFile.shared) {
            await makeDriveFilePublicReader(driveToken, driveFile.id);
            driveFile = { ...driveFile, shared: true };
          }
          assetToDrive.set(assetPath, driveFile);
        }

        // Link Drive photo URLs to matching archive events in Firestore
        const targets: Array<{
          dispatchId: string;
          overridesStaticId: string;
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
          excerpt: string;
          highlights: string[];
          fullStory: string[];
          assetPath: string;
        }> = [];

        for (const st of staticDispatchList) {
          if (!st.imageUrl || !assetToDrive.has(st.imageUrl)) continue;
          const existing = customDispatches.find(
            (d) => d.overridesStaticId === st.id,
          );
          if (existing?.driveFileId) continue;
          const safeDate = guessIsoDateFromLabel(st.year, st.dateLabel);
          targets.push({
            dispatchId: existing?.dispatchId ?? `static_${st.id}`,
            overridesStaticId: st.id,
            year: st.year,
            eventDate: safeDate,
            dateLabel: st.dateLabel,
            edition: st.edition,
            stage: st.stage,
            title: st.title,
            titleBn: st.titleBn,
            venueOrScope: st.venueOrScope,
            sourceLabel: st.sourceLabel,
            sourceUrl: st.sourceUrl,
            excerpt:
              st.excerpt.trim().length >= 10
                ? st.excerpt
                : st.title.padEnd(10, '.'),
            highlights: st.highlights.slice(0, 8),
            fullStory: compactParagraphsForFirestore(st.fullStory),
            assetPath: st.imageUrl,
          });
        }

        for (const ev of ALL_BDJSO_EVENTS) {
          if (!ev.imageUrl || !assetToDrive.has(ev.imageUrl)) continue;
          const existing = customDispatches.find(
            (d) => d.overridesStaticId === ev.id,
          );
          if (existing?.driveFileId) continue;
          const stage = mapArchiveCategoryToStage(ev.category);
          targets.push({
            dispatchId: existing?.dispatchId ?? `static_${ev.id}`,
            overridesStaticId: ev.id,
            year: ev.year,
            eventDate: ev.date,
            dateLabel: formatDateLabelFromIso(ev.date) || ev.date,
            edition: ev.year === '2026' ? '12th BdJSO' : '11th BdJSO',
            stage,
            title: ev.title,
            titleBn: '',
            venueOrScope: ev.location || 'Bangladesh',
            sourceLabel: 'BdJSO Official Facebook & Archive',
            sourceUrl: ev.postUrl || 'https://www.facebook.com/bdjso',
            excerpt:
              ev.summary.trim().length >= 10
                ? ev.summary
                : ev.title.padEnd(10, '.'),
            highlights: [`${ev.category} · ${ev.location || 'Bangladesh'}`],
            fullStory: compactParagraphsForFirestore(ev.paragraphs),
            assetPath: ev.imageUrl,
          });
        }

        for (let i = 0; i < targets.length; i += 5) {
          const chunk = targets.slice(i, i + 5);
          setBatchSyncStatus(
            `Linking Google Drive URLs to blog posts (${Math.min(i + chunk.length, targets.length)} / ${targets.length})...`,
          );
          await Promise.all(
            chunk.map(async (item) => {
              const df = assetToDrive.get(item.assetPath);
              if (!df) return;
              await saveBlogDispatch(user, {
                dispatchId: item.dispatchId,
                overridesStaticId: item.overridesStaticId,
                year: item.year,
                eventDate: item.eventDate,
                dateLabel: item.dateLabel,
                edition: item.edition,
                stage: item.stage,
                title: item.title,
                titleBn: item.titleBn,
                venueOrScope: item.venueOrScope,
                sourceLabel: item.sourceLabel,
                sourceUrl: item.sourceUrl,
                imageUrl: df.publicImageUrl,
                driveFileId: df.id,
                excerpt: item.excerpt,
                highlights: item.highlights,
                fullStory:
                  item.fullStory.length > 0 ? item.fullStory : [item.excerpt],
              });
            }),
          );
        }

        await loadDriveImages(driveToken, folderUrlInput);
        setDriveUploadFeedback(
          `Synced ${assetToDrive.size} photos into your Google Drive folder and linked ${targets.length} dated blog events!`,
        );
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          clearCachedDriveAccessToken();
          setDriveToken(null);
          setDriveNeedsReauth(true);
        }
        setDriveError(
          err instanceof Error
            ? err.message
            : 'Batch Google Drive sync encountered an error.',
        );
      } finally {
        setBatchSyncStatus(null);
        setIsMutatingDrive(false);
      }
    }
  };

  if (!isOpen) return null;

  const activeFolderId = extractDriveFolderId(folderUrlInput);
  const canDeleteCurrentSaved = Boolean(
    form.editingDispatchId &&
      customDispatches.some((d) => d.dispatchId === form.editingDispatchId),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-drive-manager-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-4 sm:px-7">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
              <FolderOpen className="h-3.5 w-3.5" />
              <span>BdJSO Blog Archive &amp; Google Drive Manager</span>
            </div>
            <h3
              id="blog-drive-manager-title"
              className="mt-1 font-display text-lg font-bold text-foreground sm:text-xl"
            >
              Add Facebook Event Posts &amp; Link Drive Photography
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <div className="hidden items-center gap-2 rounded-xl border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground sm:flex">
                <span className="max-w-[180px] truncate font-medium text-foreground">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex cursor-pointer items-center gap-1 font-semibold text-primary hover:underline"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close blog manager"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {isCheckingAuth ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm font-medium text-muted-foreground">
                Checking Google account and Google Drive authorization...
              </p>
            </div>
          ) : user && !isAdmin ? (
            <div className="mx-auto my-8 max-w-lg rounded-2xl border border-border bg-background p-7 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Lock className="h-6 w-6" />
              </div>
              <h4 className="mt-4 font-display text-lg font-bold text-foreground">
                Admin or Manager Access Required
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                You are signed in as{' '}
                <span className="font-semibold text-foreground">
                  {user.email}
                </span>
                . Only authorized BdJSO Admins or Managers can upload photos to the shared
                Google Drive archive or publish blog event dispatches.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-5 py-2 text-xs font-semibold text-foreground hover:border-primary"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Switch Google Account</span>
                </button>
              </div>
            </div>
          ) : needsAuth ? (
            <div className="mx-auto my-6 max-w-xl rounded-3xl border border-border bg-background p-7 sm:p-9">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <FolderOpen className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Google Drive &amp; Blog Publishing
                  </span>
                  <h4 className="mt-1 font-display text-xl font-bold text-foreground">
                    Connect Google Drive to Add Event Photos &amp; Posts
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Connecting your authorized Google account grants permission
                    for{' '}
                    <span className="font-semibold text-foreground">
                      Google Drive
                    </span>{' '}
                    so you can upload the best photos directly into your BdJSO
                    Drive archive folder (
                    <span className="font-mono text-xs">
                      1NX2gpBfizb-qADM8_TlSWDa1vxTZ6WK3
                    </span>
                    ), browse folder images, and attach them to chronological
                    posts from{' '}
                    <span className="font-semibold text-foreground">
                      facebook.com/bdjso
                    </span>
                    .
                  </p>
                </div>
              </div>

              {authNotice && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-600 dark:text-red-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{authNotice}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleConnectGoogleDrive}
                  disabled={isConnectingGoogle}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl border border-[#747775]/40 bg-white px-5 py-2.5 text-sm font-medium text-[#1f1f1f] shadow-sm transition hover:bg-[#f8f9fa] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isConnectingGoogle ? (
                    <Loader2 className="h-5 w-5 animate-spin text-[#4285F4]" />
                  ) : (
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      className="h-5 w-5 shrink-0"
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                      <path fill="none" d="M0 0h48v48H0z" />
                    </svg>
                  )}
                  <span>
                    {isConnectingGoogle
                      ? 'Connecting Google Drive...'
                      : 'Sign in with Google'}
                  </span>
                </button>

                <a
                  href={DEFAULT_BDJSO_DRIVE_FOLDER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <span>Open Target Drive Folder</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Pane: Google Drive Folder Browser & Uploader */}
              <div className="flex flex-col rounded-2xl border border-border bg-background p-4 sm:p-5 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="font-display text-sm font-bold text-foreground">
                      1. Google Drive Photo Vault
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Upload best event photo &amp; click to attach it to your post.
                    </p>
                  </div>
                  <a
                    href={`https://drive.google.com/drive/folders/${activeFolderId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 font-mono text-[11px] font-semibold text-primary hover:border-primary/50"
                  >
                    <span>Drive</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {/* Folder Link Input & Actions */}
                <div className="mt-3 space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={folderUrlInput}
                      onChange={(e) => setFolderUrlInput(e.target.value)}
                      placeholder="Google Drive folder URL or ID"
                      aria-label="Google Drive folder link or ID"
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => void loadDriveImages()}
                      disabled={isLoadingDrive}
                      className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground hover:border-primary disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${isLoadingDrive ? 'animate-spin' : ''}`}
                      />
                      <span>Sync</span>
                    </button>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleUploadPhoto}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploadingToDrive || isMutatingDrive}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isUploadingToDrive ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Uploading Best Photo to Drive...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" />
                        <span>Upload Best Photo to Drive Folder</span>
                      </>
                    )}
                  </button>

                  {uniqueArchiveLocalAssets.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmAction({
                          type: 'sync-archive-to-drive',
                          photoCount: uniqueArchiveLocalAssets.length,
                          eventCount: ALL_BDJSO_EVENTS.length,
                        })
                      }
                      disabled={isMutatingDrive || isUploadingToDrive}
                      className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-[11px] font-bold text-primary transition hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {batchSyncStatus ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span className="truncate">{batchSyncStatus}</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5" />
                          <span>
                            Sync {uniqueArchiveLocalAssets.length} Archive
                            Photos to Drive &amp; Link
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {driveUploadFeedback && (
                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{driveUploadFeedback}</span>
                  </div>
                )}

                {driveError && (
                  <div className="mt-3 space-y-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-300">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{driveError}</span>
                    </div>
                    {driveNeedsReauth && (
                      <button
                        type="button"
                        onClick={handleConnectGoogleDrive}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-red-700"
                      >
                        Reconnect Google Drive
                      </button>
                    )}
                  </div>
                )}

                {/* Drive Images Grid */}
                <div className="mt-4 flex-1 overflow-y-auto pr-1">
                  {isLoadingDrive ? (
                    <div className="grid grid-cols-2 gap-3">
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <div
                          key={idx}
                          className="h-36 animate-pulse rounded-xl border border-border bg-card"
                        />
                      ))}
                    </div>
                  ) : driveFiles.length === 0 ? (
                    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 p-6 text-center">
                      <ImagePlus className="h-8 w-8 text-muted-foreground" />
                      <p className="mt-2.5 text-xs font-semibold text-foreground">
                        No photos in this Drive folder yet
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        Click &ldquo;Upload Best Photo to Drive Folder&rdquo; above to
                        store an event photo and link it directly to your post.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {driveFiles.map((file) => {
                        const isSelected =
                          form.driveFileId === file.id ||
                          form.imageUrl === file.publicImageUrl;
                        return (
                          <div
                            key={file.id}
                            className={`flex flex-col overflow-hidden rounded-xl border bg-card transition ${
                              isSelected
                                ? 'border-primary ring-2 ring-primary/30'
                                : 'border-border'
                            }`}
                          >
                            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                              <img
                                src={file.thumbnailLink || file.publicImageUrl}
                                alt={file.name}
                                referrerPolicy="no-referrer"
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                              <span
                                className={`absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                                  file.shared
                                    ? 'bg-emerald-600/90 text-white'
                                    : 'bg-black/70 text-white/90'
                                }`}
                              >
                                {file.shared ? (
                                  <>
                                    <Globe className="h-2.5 w-2.5" />
                                    <span>Public</span>
                                  </>
                                ) : (
                                  <>
                                    <Lock className="h-2.5 w-2.5" />
                                    <span>Private</span>
                                  </>
                                )}
                              </span>
                            </div>

                            <div className="flex flex-1 flex-col justify-between p-2.5">
                              <p
                                className="truncate text-[11px] font-semibold text-foreground"
                                title={file.name}
                              >
                                {file.name}
                              </p>

                              <div className="mt-2 flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleSelectDrivePhoto(file)}
                                  className={`min-h-[30px] flex-1 cursor-pointer rounded-lg px-2 text-[11px] font-bold transition ${
                                    isSelected
                                      ? 'bg-primary text-primary-foreground'
                                      : 'border border-border bg-background text-foreground hover:border-primary'
                                  }`}
                                >
                                  {isSelected ? 'Selected' : 'Use Photo'}
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmAction({
                                      type: 'make-drive-public',
                                      file,
                                    })
                                  }
                                  disabled={isMutatingDrive}
                                  title="Make public link for blog readers"
                                  aria-label={`Make ${file.name} public`}
                                  className="inline-flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary"
                                >
                                  <Share2 className="h-3.5 w-3.5" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmAction({
                                      type: 'delete-drive-file',
                                      file,
                                    })
                                  }
                                  disabled={isMutatingDrive}
                                  title="Delete photo from Google Drive"
                                  aria-label={`Delete ${file.name} from Drive`}
                                  className="inline-flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:border-red-500 hover:text-red-500"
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
              </div>

              {/* Right Pane: Chronological Event & Facebook Post Editor */}
              <form
                onSubmit={handleSubmitForm}
                className="flex flex-col space-y-4 rounded-2xl border border-border bg-background p-4 sm:p-5 lg:col-span-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
                  <div>
                    <h4 className="font-display text-sm font-bold text-foreground">
                      2. Event Post Details (Sorted by Date &amp; Year)
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Add a new post from facebook.com/bdjso or attach Drive photos to any archive year.
                    </p>
                  </div>
                  <a
                    href="https://www.facebook.com/bdjso"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:border-primary/50"
                  >
                    <span>Open fb.com/bdjso</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Quick Mode Bar */}
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => handleSelectExistingPost('NEW')}
                    className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition ${
                      !form.editingDispatchId
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-foreground hover:border-primary'
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>New Facebook Event</span>
                  </button>

                  <select
                    aria-label="Edit existing saved or archive event"
                    value={
                      form.editingDispatchId
                        ? customDispatches.some(
                            (d) => d.dispatchId === form.editingDispatchId,
                          )
                          ? `saved:${form.editingDispatchId}`
                          : form.overridesStaticId
                            ? `static:${form.overridesStaticId}`
                            : 'NEW'
                        : 'NEW'
                    }
                    onChange={(e) => handleSelectExistingPost(e.target.value)}
                    className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                  >
                    <option value="NEW">
                      — Select an existing event to edit / add photo —
                    </option>
                    {customDispatches.length > 0 && (
                      <optgroup label="Published Custom Events">
                        {customDispatches.map((d) => (
                          <option
                            key={d.dispatchId}
                            value={`saved:${d.dispatchId}`}
                          >
                            [{d.eventDate}] {d.title}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    <optgroup label="2026–2015 Annual Stage Summaries">
                      {staticDispatchList.map((s) => (
                        <option key={s.id} value={`static:${s.id}`}>
                          [{s.year} · {s.stage}] {s.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={`All ${ALL_BDJSO_EVENTS.length} Dated Event Posts (2026–2025)`}>
                      {ALL_BDJSO_EVENTS.map((ev) => (
                        <option key={ev.id} value={`static:${ev.id}`}>
                          [{ev.date}] {ev.title}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {/* Date, Year, Edition, Stage */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="block space-y-1">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      <Calendar className="h-3 w-3 text-primary" />
                      Event Date *
                    </span>
                    <input
                      type="date"
                      required
                      value={form.eventDate}
                      onChange={(e) => handleEventDateChange(e.target.value)}
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Year *
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={4}
                      pattern="^20[1-3][0-9]$"
                      value={form.year}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, year: e.target.value }))
                      }
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Display Date *
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={form.dateLabel}
                      onChange={(e) => {
                        setDateLabelManuallyEdited(true);
                        setForm((prev) => ({
                          ...prev,
                          dateLabel: e.target.value,
                        }));
                      }}
                      placeholder="Oct 18, 2024"
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Stage *
                    </span>
                    <select
                      value={form.stage}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          stage: e.target.value as YearlyStageType,
                        }))
                      }
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    >
                      {YEARLY_STAGE_ORDER.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Titles & Edition */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className="block space-y-1 sm:col-span-2">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Event Headline (English) *
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={180}
                      value={form.title}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, title: e.target.value }))
                      }
                      placeholder="e.g. Dhaka Regional Science Olympiad at Udayan School"
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Edition *
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={form.edition}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, edition: e.target.value }))
                      }
                      placeholder="12th BdJSO"
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      শিরোনাম (বাংলা — Optional)
                    </span>
                    <input
                      type="text"
                      maxLength={180}
                      value={form.titleBn}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, titleBn: e.target.value }))
                      }
                      placeholder="ঢাকা আঞ্চলিক পর্ব ও স্কুল অলিম্পিয়াড"
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Venue / District / Scope *
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={180}
                      value={form.venueOrScope}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          venueOrScope: e.target.value,
                        }))
                      }
                      placeholder="e.g. IUBAT Uttara, Dhaka"
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>

                {/* Facebook Post Link & Drive Photo URL */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Facebook Post URL
                    </span>
                    <input
                      type="url"
                      maxLength={500}
                      value={form.sourceUrl}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          sourceUrl: e.target.value,
                        }))
                      }
                      placeholder="https://www.facebook.com/bdjso/posts/..."
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Best Photo URL (Auto-filled from Drive)
                    </span>
                    <input
                      type="text"
                      maxLength={500}
                      value={form.imageUrl}
                      onChange={(e) => handleImageUrlInputChange(e.target.value)}
                      placeholder="Click Use Photo on left or paste Drive / HTTPS image link"
                      className="min-h-[40px] w-full rounded-xl border border-border bg-card px-3 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>

                {form.imageUrl && (
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-2.5">
                    <img
                      src={form.imageUrl}
                      alt="Selected event cover preview"
                      referrerPolicy="no-referrer"
                      className="h-16 w-28 shrink-0 rounded-lg border border-border object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-foreground">
                        Linked Event Cover Preview
                      </p>
                      <p className="truncate font-mono text-[10px] text-muted-foreground">
                        {form.imageUrl}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          imageUrl: '',
                          driveFileId: '',
                        }))
                      }
                      className="cursor-pointer rounded-lg border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {/* Facebook Post Text */}
                <label className="block space-y-1">
                  <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                    Facebook Post Content / Full Story *
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={form.fullStoryText}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        fullStoryText: e.target.value,
                      }))
                    }
                    placeholder="Paste the exact event post text from facebook.com/bdjso here. Blank lines create clean paragraphs."
                    className="w-full rounded-xl border border-border bg-card p-3 text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Card Excerpt (Optional — auto-derived)
                    </span>
                    <textarea
                      rows={2}
                      maxLength={600}
                      value={form.excerpt}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                      }
                      placeholder="Short 1–2 line summary for the card..."
                      className="w-full rounded-xl border border-border bg-card p-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-muted-foreground">
                      Key Highlights (One per line, max 8)
                    </span>
                    <textarea
                      rows={2}
                      value={form.highlightsText}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          highlightsText: e.target.value,
                        }))
                      }
                      placeholder="400+ participants&#10;Held at IUBAT Uttara campus"
                      className="w-full rounded-xl border border-border bg-card p-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>

                {formError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-300">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                {formSuccess && (
                  <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{formSuccess}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <div>
                    {canDeleteCurrentSaved && (
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmAction({
                            type: 'delete-dispatch',
                            dispatchId: form.editingDispatchId,
                            title: form.title,
                          })
                        }
                        disabled={isSavingDispatch}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-500/20 dark:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete Saved Post</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSavingDispatch}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSavingDispatch ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Publishing...</span>
                      </>
                    ) : (
                      <span>
                        {canDeleteCurrentSaved || form.overridesStaticId
                          ? 'Update Event on Blog'
                          : 'Publish Event to Blog'}
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Mandatory Explicit Confirmation Dialog for Mutating / Destructive Operations */}
        {confirmAction && (
          <div
            role="alertdialog"
            aria-modal="true"
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl">
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    confirmAction.type === 'delete-drive-file' ||
                    confirmAction.type === 'delete-dispatch'
                      ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                      : 'bg-primary/15 text-primary'
                  }`}
                >
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="font-display text-base font-bold text-foreground">
                    {confirmAction.type === 'make-drive-public' &&
                      'Make Google Drive Photo Public?'}
                    {confirmAction.type === 'delete-drive-file' &&
                      'Delete Photo from Google Drive?'}
                    {confirmAction.type === 'sync-archive-to-drive' &&
                      'Sync Archive Photos to Google Drive?'}
                    {confirmAction.type === 'overwrite-dispatch' &&
                      'Update Existing Blog Event?'}
                    {confirmAction.type === 'delete-dispatch' &&
                      'Delete Published Blog Event?'}
                  </h5>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {confirmAction.type === 'make-drive-public' &&
                      `This updates sharing permissions on Google Drive so anyone with the link can view "${confirmAction.file.name}" publicly on the BdJSO Blog.`}
                    {confirmAction.type === 'delete-drive-file' &&
                      `Are you sure you want to delete "${confirmAction.file.name}" from Google Drive? This action removes the image from the Drive folder and cannot be undone.`}
                    {confirmAction.type === 'sync-archive-to-drive' &&
                      `This will upload up to ${confirmAction.photoCount} unique event photos into your Google Drive folder (${activeFolderId}), set public reader sharing so visitors see them clearly, and link their Google Drive URLs across matching BdJSO blog posts.`}
                    {confirmAction.type === 'overwrite-dispatch' &&
                      `Are you sure you want to overwrite and publish changes to "${confirmAction.summaryLabel}" on the public BdJSO Blog archive?`}
                    {confirmAction.type === 'delete-dispatch' &&
                      `Are you sure you want to delete "${confirmAction.title}" from the blog archive?`}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmAction(null)}
                  disabled={isMutatingDrive || isSavingDispatch}
                  className="min-h-[40px] cursor-pointer rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:border-primary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleConfirmProceed()}
                  disabled={isMutatingDrive || isSavingDispatch}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white disabled:opacity-60 ${
                    confirmAction.type === 'delete-drive-file' ||
                    confirmAction.type === 'delete-dispatch'
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-primary text-primary-foreground hover:opacity-95'
                  }`}
                >
                  {(isMutatingDrive || isSavingDispatch) && (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  )}
                  <span>
                    {confirmAction.type === 'delete-drive-file' ||
                    confirmAction.type === 'delete-dispatch'
                      ? 'Confirm Delete'
                      : 'Confirm & Proceed'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
