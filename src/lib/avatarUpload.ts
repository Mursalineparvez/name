const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const MAX_INPUT_BYTES = 12 * 1024 * 1024;
const TARGET_MAX_DIMENSION = 256;
const MAX_DATA_URL_LENGTH = 290000;

export async function compressAvatarImageFile(file: File): Promise<string> {
  if (!ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
    throw new Error('Please choose a valid image file (JPG, PNG, WEBP, or GIF).');
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error('Profile photo file is too large (max 12 MB).');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(new Error('Could not read the selected image file.'));
      el.src = objectUrl;
    });

    const srcW = Math.max(1, img.naturalWidth || img.width);
    const srcH = Math.max(1, img.naturalHeight || img.height);
    const scale = Math.min(1, TARGET_MAX_DIMENSION / Math.max(srcW, srcH));
    const width = Math.max(1, Math.round(srcW * scale));
    const height = Math.max(1, Math.round(srcH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Unable to initialize image compressor.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    const qualities = [0.85, 0.72, 0.58];
    for (const quality of qualities) {
      const jpegData = canvas.toDataURL('image/jpeg', quality);
      if (jpegData.length <= MAX_DATA_URL_LENGTH) {
        return jpegData;
      }
    }

    throw new Error(
      'Compressed profile image is still too large. Please pick a smaller photo.',
    );
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
