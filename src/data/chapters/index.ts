import type { Chapter } from '../../types';
import { ERA1_CHAPTERS } from './era1';
import { ERA2_CHAPTERS } from './era2';
import { ERA3_CHAPTERS } from './era3';
import { ERA4_CHAPTERS } from './era4';
import { ERA5_CHAPTERS } from './era5';
import { ERA6_CHAPTERS } from './era6';

export const CHAPTERS: Chapter[] = [
  ...ERA1_CHAPTERS,
  ...ERA2_CHAPTERS,
  ...ERA3_CHAPTERS,
  ...ERA4_CHAPTERS,
  ...ERA5_CHAPTERS,
  ...ERA6_CHAPTERS
];

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
);

/**
 * Strictly 1-to-1 polityId -> Chapter lookup (verified by scripts/check.mjs).
 */
export const CHAPTER_BY_POLITY: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.polityId, c])
);
