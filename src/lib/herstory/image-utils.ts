import { HERSTORY_LIMITS } from './types';

export interface ValidatedImageResult {
  valid: boolean;
  error?: string;
  extension?: 'jpg' | 'png' | 'webp';
  mimeType?: 'image/jpeg' | 'image/png' | 'image/webp';
}

export function validateImageFileClient(file: File): ValidatedImageResult {
  if (!file) {
    return { valid: false, error: 'No image file selected.' };
  }

  const lowerName = file.name.toLowerCase();
  const hasAllowedExt = HERSTORY_LIMITS.ALLOWED_IMAGE_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  const isAllowedMime = (HERSTORY_LIMITS.ALLOWED_IMAGE_TYPES as readonly string[]).includes(
    file.type
  );

  if (!hasAllowedExt || !isAllowedMime) {
    return {
      valid: false,
      error: 'Please upload a JPG, JPEG, PNG, or WebP photograph.',
    };
  }

  if (file.size === 0) {
    return { valid: false, error: 'The selected image file is empty.' };
  }

  if (file.size > HERSTORY_LIMITS.IMAGE_MAX_BYTES) {
    return {
      valid: false,
      error: 'Please choose a photo smaller than 2 MB.',
    };
  }

  const mimeMap: Record<string, 'jpg' | 'png' | 'webp'> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
  };

  return {
    valid: true,
    extension: mimeMap[file.type] || 'jpg',
    mimeType: file.type as 'image/jpeg' | 'image/png' | 'image/webp',
  };
}

export function validateImageMagicBytes(buffer: Uint8Array): ValidatedImageResult {
  if (!buffer || buffer.length < 12) {
    return { valid: false, error: 'Invalid or corrupted image file.' };
  }

  if (buffer.length > HERSTORY_LIMITS.IMAGE_MAX_BYTES) {
    return { valid: false, error: 'Image must be 2 MB or smaller.' };
  }

  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, extension: 'jpg', mimeType: 'image/jpeg' };
  }

  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { valid: true, extension: 'png', mimeType: 'image/png' };
  }

  const riff =
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46;
  const webp =
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50;
  if (riff && webp) {
    return { valid: true, extension: 'webp', mimeType: 'image/webp' };
  }

  return {
    valid: false,
    error: 'Only genuine JPG, PNG, and WebP photographs are allowed.',
  };
}

export async function compressStoryImage(file: File): Promise<{
  file: File;
  width: number;
  height: number;
}> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        URL.revokeObjectURL(objectUrl);

        const maxWidth = HERSTORY_LIMITS.IMAGE_MAX_WIDTH;
        let targetWidth = img.naturalWidth || img.width;
        let targetHeight = img.naturalHeight || img.height;

        if (targetWidth <= 0 || targetHeight <= 0) {
          reject(new Error('Could not read image dimensions.'));
          return;
        }

        if (targetWidth > maxWidth) {
          const ratio = maxWidth / targetWidth;
          targetWidth = maxWidth;
          targetHeight = Math.round(targetHeight * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Unable to process image in this browser.'));
          return;
        }

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        const preferredMime =
          file.type === 'image/png'
            ? 'image/jpeg'
            : file.type === 'image/webp'
            ? 'image/webp'
            : 'image/jpeg';
        const ext = preferredMime === 'image/webp' ? 'webp' : 'jpg';

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Image compression failed.'));
              return;
            }
            const baseName =
              file.name
                .replace(/\.[^.]+$/, '')
                .replace(/[^a-zA-Z0-9_-]/g, '-')
                .slice(0, 40) || 'story-photo';
            const compressed = new File([blob], `${baseName}.${ext}`, {
              type: preferredMime,
              lastModified: Date.now(),
            });
            resolve({
              file: compressed,
              width: targetWidth,
              height: targetHeight,
            });
          },
          preferredMime,
          0.82
        );
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err instanceof Error ? err : new Error('Failed to compress image.'));
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('This file could not be read as an image.'));
    };

    img.src = objectUrl;
  });
}
