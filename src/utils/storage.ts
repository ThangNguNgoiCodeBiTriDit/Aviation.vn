import { ExamResult } from '../types/aviation';

const HISTORY_KEY = 'aeroexam_vn_history_v1';
const BOOKMARKS_KEY = 'aeroexam_vn_bookmarks_v1';
const PRACTICED_KEY = 'aeroexam_vn_practiced_v1';
const MASTERED_FLASHCARDS_KEY = 'aeroexam_vn_mastered_flashcards_v1';
const WATCHED_VIDEOS_KEY = 'aeroexam_vn_watched_videos_v1';

export interface PracticedRecord {
  selectedIndex: number;
  isCorrect: boolean;
}

export function loadExamHistory(): ExamResult[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveExamHistory(history: ExamResult[]): void {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadBookmarkedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveBookmarkedIds(ids: string[]): void {
  try {
    window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadPracticedMap(): Record<string, PracticedRecord> {
  try {
    const raw = window.localStorage.getItem(PRACTICED_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function savePracticedMap(map: Record<string, PracticedRecord>): void {
  try {
    window.localStorage.setItem(PRACTICED_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadMasteredFlashcardIds(): string[] {
  try {
    const raw = window.localStorage.getItem(MASTERED_FLASHCARDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveMasteredFlashcardIds(ids: string[]): void {
  try {
    window.localStorage.setItem(MASTERED_FLASHCARDS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadWatchedVideoIds(): string[] {
  try {
    const raw = window.localStorage.getItem(WATCHED_VIDEOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveWatchedVideoIds(ids: string[]): void {
  try {
    window.localStorage.setItem(WATCHED_VIDEOS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
