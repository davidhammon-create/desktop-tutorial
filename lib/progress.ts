const KEY = "ki-leitfaden-progress-v1";

export type ProgressMap = Record<string, boolean>;

export function loadProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as ProgressMap;
  } catch {
    return {};
  }
}

export const PROGRESS_EVENT = "ki-progress";

export function saveProgress(map: ProgressMap): void {
  window.localStorage.setItem(KEY, JSON.stringify(map));
  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export function toggleProgress(slug: string): ProgressMap {
  const next = { ...loadProgress(), [slug]: !loadProgress()[slug] };
  saveProgress(next);
  return next;
}
