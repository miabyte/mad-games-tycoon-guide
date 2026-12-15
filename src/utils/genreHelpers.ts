import type { GenreData } from '../types/genre';

export const SLIDER_MIN = 0;
export const SLIDER_MAX = 10;
export const PRIORITY_MAX = 50;

export function getSliderPercent(value: number): number {
  const clamped = Math.max(SLIDER_MIN, Math.min(SLIDER_MAX, value));
  return (clamped / SLIDER_MAX) * 100;
}

export function getPriorityBarPercent(value: number): number {
  const clamped = Math.max(0, Math.min(PRIORITY_MAX, value));
  return (clamped / PRIORITY_MAX) * 100;
}

export function splitSettingPoles(name: string): [string, string] {
  const parts = name.split(' & ');
  if (parts.length === 2) {
    return [parts[0].trim(), parts[1].trim()];
  }
  return [name, ''];
}

export function findGenreById(
  genres: readonly GenreData[],
  id: string
): GenreData {
  return genres.find((g) => g.id === id) ?? genres[0];
}

export function findGenreByName(
  genres: readonly GenreData[],
  name: string
): GenreData | undefined {
  const normalized = name.trim().toLowerCase();
  return genres.find((g) => g.name.toLowerCase() === normalized);
}

export function formatOldSystemValue(value: number): string {
  const offset = value - 5;
  if (offset > 0) return `+${offset}`;
  return String(offset);
}
