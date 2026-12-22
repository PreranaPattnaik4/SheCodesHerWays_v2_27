'use client';

import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  Bold,
  Heading2,
  Italic,
  List,
  ListOrdered,
  Redo2,
  Undo2,
} from 'lucide-react';
import { countWords, sanitizeStoryHtml } from '@/lib/herstory/sanitize';
import { HERSTORY_LIMITS } from '@/lib/herstory/types';
import { cn } from '@/lib/utils';

export interface StoryEditorHandle {
  undo: () => void;
  redo: () => void;
  clear: () => void;
  focus: () => void;
}

interface StoryEditorProps {
  value: string;
  onChange: (html: string) => void;
  disabled?: boolean;
  onHistoryChange?: (state: { canUndo: boolean; canRedo: boolean }) => void;
  placeholder?: string;
  minHeightClass?: string;
}

const MAX_HISTORY = 80;

export const StoryEditor = React.forwardRef<StoryEditorHandle, StoryEditorProps>(
  function StoryEditor(
    {
      value,
      onChange,
      disabled = false,
      onHistoryChange,
      placeholder = 'Begin writing your story here. Share your experiences, challenges, achievements, lessons and dreams...',
      minHeightClass = 'min-h-[300px]',
    },
    ref
  ) {
    const editorRef = useRef<HTMLDivElement>(null);
    const historyRef = useRef<string[]>([value || '']);
    const historyIndexRef = useRef<number>(0);
    const isApplyingHistoryRef = useRef(false);
    const lastSnapshotTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [canUndo, setCanUndo] = useState(false);
    const [canRedo, setCanRedo] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const wordCount = countWords(value);
    const isEmpty = wordCount === 0 && !value.replace(/<[^>]+>/g, '').trim();

    const syncHistoryFlags = () => {
      const nextCanUndo = historyIndexRef.current > 0;
      const nextCanRedo = historyIndexRef.current < historyRef.current.length - 1;
      setCanUndo(nextCanUndo);
      setCanRedo(nextCanRedo);
      onHistoryChange?.({ canUndo: nextCanUndo, canRedo: nextCanRedo });
    };

    const pushHistory = (html: string) => {
      const history = historyRef.current;
      const idx = historyIndexRef.current;
      if (history[idx] === html) return;

      const truncated = history.slice(0, idx + 1);
      truncated.push(html);
      if (truncated.length > MAX_HISTORY) truncated.shift();
      historyRef.current = truncated;
      historyIndexRef.current = truncated.length - 1;
      syncHistoryFlags();
    };

    const applyHtmlToDom = (html: string) => {
      const el = editorRef.current;
      if (!el) return;
      isApplyingHistoryRef.current = true;
      el.innerHTML = html;
      isApplyingHistoryRef.current = false;
    };

    useEffect(() => {
      const el = editorRef.current;
      if (!el || isApplyingHistoryRef.current) return;
      if (el.innerHTML !== value && document.activeElement !== el) {
        el.innerHTML = value;
      }
      if (!value && historyRef.current[historyIndexRef.current] !== '') {
        historyRef.current = [''];
        historyIndexRef.current = 0;
        syncHistoryFlags();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    useEffect(() => {
      return () => {
        if (lastSnapshotTimerRef.current) clearTimeout(lastSnapshotTimerRef.current);
      };
    }, []);

    const handleUndo = () => {
      if (historyIndexRef.current <= 0) return;
      historyIndexRef.current -= 1;
      const prevHtml = historyRef.current[historyIndexRef.current] ?? '';
      applyHtmlToDom(prevHtml);
      onChange(prevHtml);
      syncHistoryFlags();
      editorRef.current?.focus();
    };

    const handleRedo = () => {
      if (historyIndexRef.current >= historyRef.current.length - 1) return;
      historyIndexRef.current += 1;
      const nextHtml = historyRef.current[historyIndexRef.current] ?? '';
      applyHtmlToDom(nextHtml);
      onChange(nextHtml);
      syncHistoryFlags();
      editorRef.current?.focus();
    };

    const handleClear = () => {
      applyHtmlToDom('');
      historyRef.current = [''];
      historyIndexRef.current = 0;
      onChange('');
      syncHistoryFlags();
    };

    useImperativeHandle(ref, () => ({
      undo: handleUndo,
      redo: handleRedo,
      clear: handleClear,
      focus: () => editorRef.current?.focus(),
    }));

    const emitChange = (immediateHistory = false) => {
      const el = editorRef.current;
      if (!el || isApplyingHistoryRef.current) return;
      const currentHtml = el.innerHTML;
      onChange(currentHtml);

      if (lastSnapshotTimerRef.current) clearTimeout(lastSnapshotTimerRef.current);
      if (immediateHistory) {
        pushHistory(currentHtml);
      } else {
        lastSnapshotTimerRef.current = setTimeout(() => {
          pushHistory(currentHtml);
        }, 350);
      }
    };

    const execFormat = (command: string, commandValue?: string) => {
      if (disabled) return;
      const el = editorRef.current;
      if (!el) return;
      el.focus();
      try {
        document.execCommand(command, false, commandValue);
      } catch {
        // Ignore unsupported browser commands
      }
      emitChange(true);
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
      e.preventDefault();
      const htmlData = e.clipboardData.getData('text/html');
      const plainData = e.clipboardData.getData('text/plain');
      const safeHtml = htmlData
        ? sanitizeStoryHtml(htmlData)
        : sanitizeStoryHtml(plainData);
      if (!safeHtml) return;
      try {
        document.execCommand('insertHTML', false, safeHtml);
      } catch {
        document.execCommand('insertText', false, plainData);
      }
      emitChange(true);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };

    const toolbarButtons = [
      { label: 'Bold', icon: Bold, onClick: () => execFormat('bold') },
      { label: 'Italic', icon: Italic, onClick: () => execFormat('italic') },
      { label: 'Heading', icon: Heading2, onClick: () => execFormat('formatBlock', '<h2>') },
      { label: 'Bullet List', icon: List, onClick: () => execFormat('insertUnorderedList') },
      { label: 'Numbered List', icon: ListOrdered, onClick: () => execFormat('insertOrderedList') },
    ];

    return (
      <div
        className={cn(
          'overflow-hidden rounded-xl border bg-white transition-colors',
          isFocused ? 'border-primary ring-2 ring-primary/20' : 'border-[#DDD4C7]',
          disabled && 'opacity-70'
        )}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE2D6] bg-[#FAF6EE] px-3 py-2"
          role="toolbar"
          aria-label="Story text formatting"
        >
          <div className="flex flex-wrap items-center gap-1">
            {toolbarButtons.map(({ label, icon: Icon, onClick }) => (
              <button
                key={label}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={onClick}
                disabled={disabled}
                title={label}
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#35443C] transition-colors hover:bg-[#E4EDE7] hover:text-[#1F2A24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}

            <span className="mx-1 h-5 w-px bg-[#DDD4C7]" aria-hidden="true" />

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleUndo}
              disabled={disabled || !canUndo}
              title="Undo"
              aria-label="Undo"
              className="inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-xs font-medium text-[#35443C] transition-colors hover:bg-[#E4EDE7] hover:text-[#1F2A24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40"
            >
              <Undo2 className="h-4 w-4" />
              <span className="hidden sm:inline">Undo</span>
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleRedo}
              disabled={disabled || !canRedo}
              title="Redo"
              aria-label="Redo"
              className="inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-xs font-medium text-[#35443C] transition-colors hover:bg-[#E4EDE7] hover:text-[#1F2A24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40"
            >
              <Redo2 className="h-4 w-4" />
              <span className="hidden sm:inline">Redo</span>
            </button>
          </div>

          <p
            className={cn(
              'text-xs font-medium tabular-nums',
              wordCount > HERSTORY_LIMITS.CONTENT_MAX_WORDS
                ? 'text-[#8E2A2A] font-semibold'
                : wordCount >= 2000
                ? 'text-primary'
                : 'text-[#5E6B64]'
            )}
          >
            {wordCount.toLocaleString()} {wordCount === 1 ? 'word' : 'words'}
            <span className="text-[#8B948F]"> / {HERSTORY_LIMITS.CONTENT_MAX_WORDS.toLocaleString()} max</span>
          </p>
        </div>

        <div className="relative">
          {isEmpty && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 px-4 py-4 text-base leading-relaxed text-[#929A95]"
            >
              {placeholder}
            </div>
          )}
          <div
            ref={editorRef}
            contentEditable={!disabled}
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label="Your Story"
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
              setIsFocused(false);
              if (editorRef.current) pushHistory(editorRef.current.innerHTML);
            }}
            onInput={() => emitChange(false)}
            onPaste={handlePaste}
            onKeyDown={handleKeyDown}
            className={cn(
              minHeightClass,
              'w-full max-h-[600px] overflow-y-auto px-4 py-4 text-base leading-[1.8] text-[#1F2A24] outline-none',
              '[&_h2]:font-headline [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:mt-5 [&_h2]:mb-2 [&_h2]:text-[#1F2A24]',
              '[&_h3]:font-headline [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:text-[#1F2A24]',
              '[&_p]:my-2.5 [&_p]:text-base [&_p]:leading-[1.8]',
              '[&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6',
              '[&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6',
              '[&_li]:my-1 [&_li]:text-base [&_li]:leading-relaxed'
            )}
          />
        </div>
      </div>
    );
  }
);
