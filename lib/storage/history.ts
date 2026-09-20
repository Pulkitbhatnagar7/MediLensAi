/**
 * Local history management for MediLens AI.
 * Uses localStorage ONLY — no server storage of health data.
 */

import { HistoryItem } from '@/lib/types';

const HISTORY_KEY = 'medilens_prediction_history';
const MAX_HISTORY_ITEMS = 20;

/**
 * Helper to safely access localStorage in client environments.
 */
function getStorage(): Storage | null {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

/**
 * Load prediction history from localStorage.
 * Returns empty array if unavailable or corrupted.
 */
export function loadHistory(): HistoryItem[] {
  const storage = getStorage();
  if (!storage) return [];

  try {
    const raw = storage.getItem(HISTORY_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      storage.removeItem(HISTORY_KEY);
      return [];
    }

    return parsed.filter(
      (item): item is HistoryItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.timestamp === 'string' &&
        Array.isArray(item.selectedSymptoms) &&
        Array.isArray(item.topMatches)
    );
  } catch {
    try {
      storage.removeItem(HISTORY_KEY);
    } catch {}
    return [];
  }
}

/**
 * Save a prediction result to history.
 */
export function saveToHistory(item: HistoryItem): void {
  const storage = getStorage();
  if (!storage) return;

  try {
    const existing = loadHistory();
    const updated = [item, ...existing.filter((h) => h.id !== item.id)].slice(0, MAX_HISTORY_ITEMS);
    storage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    console.warn('MediLens: Could not save to history.');
  }
}

/**
 * Delete a single history item by ID.
 */
export function deleteHistoryItem(id: string): void {
  const storage = getStorage();
  if (!storage) return;

  try {
    const existing = loadHistory();
    const updated = existing.filter((item) => item.id !== id);
    storage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {}
}

/**
 * Clear all prediction history.
 */
export function clearHistory(): void {
  const storage = getStorage();
  if (!storage) return;

  try {
    storage.removeItem(HISTORY_KEY);
  } catch {}
}

/**
 * Get count of history items.
 */
export function getHistoryCount(): number {
  return loadHistory().length;
}
