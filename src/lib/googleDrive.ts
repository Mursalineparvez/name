export const DEFAULT_BDJSO_DRIVE_FOLDER_ID = '1NX2gpBfizb-qADM8_TlSWDa1vxTZ6WK3';
export const DEFAULT_BDJSO_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1NX2gpBfizb-qADM8_TlSWDa1vxTZ6WK3?usp=sharing';

export interface DriveImageFile {
  id: string;
  name: string;
  mimeType: string;
  thumbnailLink?: string;
  webViewLink?: string;
  createdTime?: string;
  size?: string;
  shared?: boolean;
  publicImageUrl: string;
}

export class DriveAuthExpiredError extends Error {
  constructor(
    message = 'Google Drive session expired. Please reconnect with Google.',
  ) {
    super(message);
    this.name = 'DriveAuthExpiredError';
  }
}

export function extractDriveFolderId(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return DEFAULT_BDJSO_DRIVE_FOLDER_ID;
  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/i);
  if (folderMatch?.[1]) return folderMatch[1];
  const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/i);
  if (idParamMatch?.[1]) return idParamMatch[1];
  return trimmed.replace(/[^a-zA-Z0-9_-]/g, '') || DEFAULT_BDJSO_DRIVE_FOLDER_ID;
}

export function extractDriveFileIdFromUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  const dMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/i);
  if (dMatch?.[1]) return dMatch[1];
  const idParam = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/i);
  if (idParam?.[1]) return idParam[1];
  return '';
}

export function buildDrivePublicImageUrl(fileId: string): string {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1600`;
}

export async function listDriveFolderImages(
  accessToken: string,
  folderIdInput: string = DEFAULT_BDJSO_DRIVE_FOLDER_ID,
): Promise<DriveImageFile[]> {
  const folderId = extractDriveFolderId(folderIdInput);
  const query = `'${folderId}' in parents and trashed = false and mimeType contains 'image/'`;
  const params = new URLSearchParams({
    q: query,
    fields:
      'files(id,name,mimeType,thumbnailLink,webViewLink,createdTime,size,shared)',
    orderBy: 'createdTime desc',
    pageSize: '60',
    supportsAllDrives: 'true',
    includeItemsFromAllDrives: 'true',
  });

  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (res.status === 401) {
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Could not load Google Drive folder (${res.status}). ${errText.slice(0, 140)}`,
    );
  }

  const data = (await res.json()) as {
    files?: {
      id: string;
      name: string;
      mimeType: string;
      thumbnailLink?: string;
      webViewLink?: string;
      createdTime?: string;
      size?: string;
      shared?: boolean;
    }[];
  };

  return (data.files ?? []).map((f) => ({
    ...f,
    publicImageUrl: buildDrivePublicImageUrl(f.id),
  }));
}

export async function uploadImageToDriveFolder(
  accessToken: string,
  folderIdInput: string,
  file: File,
  customFileName?: string,
): Promise<DriveImageFile> {
  const folderId = extractDriveFolderId(folderIdInput);
  const safeName =
    (customFileName?.trim() || file.name || `bdjso-${Date.now()}.jpg`).slice(
      0,
      140,
    );

  const metadata = {
    name: safeName,
    parents: [folderId],
    mimeType: file.type || 'image/jpeg',
  };

  const formData = new FormData();
  formData.append(
    'metadata',
    new Blob([JSON.stringify(metadata)], { type: 'application/json' }),
  );
  formData.append('file', file);

  const params = new URLSearchParams({
    uploadType: 'multipart',
    fields:
      'id,name,mimeType,thumbnailLink,webViewLink,createdTime,size,shared',
    supportsAllDrives: 'true',
  });

  const res = await fetch(
    `https://www.googleapis.com/upload/drive/v3/files?${params.toString()}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    },
  );

  if (res.status === 401) {
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Drive upload failed (${res.status}). Verify you have editor access to this folder. ${errText.slice(0, 140)}`,
    );
  }

  const uploaded = (await res.json()) as {
    id: string;
    name: string;
    mimeType: string;
    thumbnailLink?: string;
    webViewLink?: string;
    createdTime?: string;
    size?: string;
    shared?: boolean;
  };

  return {
    ...uploaded,
    publicImageUrl: buildDrivePublicImageUrl(uploaded.id),
  };
}

export async function makeDriveFilePublicReader(
  accessToken: string,
  fileId: string,
): Promise<void> {
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}/permissions?supportsAllDrives=true`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        role: 'reader',
        type: 'anyone',
      }),
    },
  );

  if (res.status === 401) {
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Could not update Drive file sharing (${res.status}). ${errText.slice(0, 120)}`,
    );
  }
}

export async function deleteDriveFile(
  accessToken: string,
  fileId: string,
): Promise<void> {
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?supportsAllDrives=true`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (res.status === 401) {
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(
      `Could not remove file from Drive (${res.status}). ${errText.slice(0, 120)}`,
    );
  }
}
