'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ImagePlus, Loader2, RefreshCw, Trash2 } from 'lucide-react';
import { compressStoryImage, validateImageFileClient } from '@/lib/herstory/image-utils';

export interface SelectedStoryImage {
  file: File;
  previewUrl: string;
  originalSizeBytes: number;
  compressedSizeBytes: number;
  width: number;
  height: number;
}

interface StoryImageUploaderProps {
  value: SelectedStoryImage | null;
  onChange: (image: SelectedStoryImage | null) => void;
  disabled?: boolean;
  photoUploadsEnabled: boolean | null;
}

function formatSizeKb(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function StoryImageUploader({
  value,
  onChange,
  disabled = false,
  photoUploadsEnabled,
}: StoryImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (value?.previewUrl) URL.revokeObjectURL(value.previewUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileSelect = async (fileList: FileList | null) => {
    setError(null);
    if (!fileList || fileList.length === 0) return;

    const rawFile = fileList[0];
    const validation = validateImageFileClient(rawFile);
    if (!validation.valid) {
      setError(validation.error || 'Please choose a valid image file.');
      if (inputRef.current) inputRef.current.value = '';
      return;
    }

    setProcessing(true);
    try {
      const compressed = await compressStoryImage(rawFile);
      if (value?.previewUrl) URL.revokeObjectURL(value.previewUrl);
      const previewUrl = URL.createObjectURL(compressed.file);
      onChange({
        file: compressed.file,
        previewUrl,
        originalSizeBytes: rawFile.size,
        compressedSizeBytes: compressed.file.size,
        width: compressed.width,
        height: compressed.height,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not prepare this image. Please try another photo.'
      );
    } finally {
      setProcessing(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleRemove = () => {
    if (value?.previewUrl) URL.revokeObjectURL(value.previewUrl);
    setError(null);
    onChange(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const openPicker = () => {
    if (disabled || processing) return;
    inputRef.current?.click();
  };

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={(e) => handleFileSelect(e.target.files)}
        disabled={disabled || processing || photoUploadsEnabled === false}
        className="sr-only"
        aria-label="Upload an optional photograph"
      />

      {photoUploadsEnabled === false && (
        <div className="rounded-lg border border-[#E5D7C2] bg-[#FAF6EE] px-4 py-3 text-xs leading-relaxed text-[#5E5242]">
          Optional photo uploads are currently turned off until Firebase Storage is
          configured for this site. You can still write and submit your complete story
          without a photograph.
        </div>
      )}

      {!value ? (
        <button
          type="button"
          onClick={openPicker}
          disabled={disabled || processing || photoUploadsEnabled === false}
          className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#C9D3CC] bg-[#FAF6EE]/55 px-6 py-8 text-center transition-colors hover:border-primary hover:bg-[#EBF2EE]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {processing ? (
            <>
              <Loader2 className="h-7 w-7 animate-spin text-primary" />
              <span className="mt-3 text-sm font-semibold text-[#1F2A24]">
                Optimizing your photograph...
              </span>
            </>
          ) : (
            <>
              <ImagePlus className="h-7 w-7 text-primary" />
              <span className="mt-3 text-sm font-semibold text-[#1F2A24]">
                Add a photograph to accompany your story (optional)
              </span>
              <span className="mt-1 text-xs text-[#647069]">
                JPG, PNG, or WebP · Max 2 MB · Automatically resized for fast loading
              </span>
            </>
          )}
        </button>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#DDD4C7] bg-white">
          <div className="relative aspect-[16/9] max-h-72 w-full bg-[#FAF6EE]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value.previewUrl}
              alt="Selected story cover preview"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#EAE2D6] px-4 py-3 bg-[#FAF6EE]/60">
            <div className="text-xs text-[#4F5B55]">
              <p className="text-xs font-semibold text-[#1F2A24] truncate max-w-[260px]">
                {value.file.name}
              </p>
              <p className="text-xs text-[#647069] tabular-nums">
                {value.width}×{value.height}px · {formatSizeKb(value.compressedSizeBytes)} (from{' '}
                {formatSizeKb(value.originalSizeBytes)})
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={openPicker}
                disabled={disabled || processing}
                className="h-9 rounded-lg border-[#C8D8CE] bg-white hover:bg-[#EBF2EE] text-[#284737] text-xs font-semibold"
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Replace Image
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRemove}
                disabled={disabled || processing}
                className="h-9 rounded-lg border-[#E4C9C9] bg-white hover:bg-[#FDF2F2] text-[#8E3232] text-xs font-semibold"
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                Remove Image
              </Button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs font-medium text-[#9A2E2E]">
          {error}
        </p>
      )}
    </div>
  );
}
