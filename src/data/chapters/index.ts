import type { Chapter } from '../../types';
import { DEBATE_BY_CHAPTER } from '../debates';
import { ERA1_CHAPTERS } from './era1';
import { ERA2_CHAPTERS } from './era2';
import { ERA3_CHAPTERS } from './era3';
import { ERA4_CHAPTERS } from './era4';
import { ERA5_CHAPTERS } from './era5';
import { ERA6_CHAPTERS } from './era6';

const RAW_CHAPTERS: Chapter[] = [
  ...ERA1_CHAPTERS,
  ...ERA2_CHAPTERS,
  ...ERA3_CHAPTERS,
  ...ERA4_CHAPTERS,
  ...ERA5_CHAPTERS,
  ...ERA6_CHAPTERS
];

export const CHAPTERS: Chapter[] = RAW_CHAPTERS.map((ch) => {
  const deb = DEBATE_BY_CHAPTER[ch.id];
  if (!deb || ch.pages.some((p) => p.kind === 'debate')) return ch;
  const debatePage = {
    kind: 'debate' as const,
    heading: deb.title,
    sublabel: '史學思辨',
    debateId: deb.id
  };
  const quizIdx = ch.pages.findIndex((p) => p.kind === 'quiz');
  const pages = [...ch.pages];
  if (quizIdx >= 0) pages.splice(quizIdx, 0, debatePage);
  else pages.push(debatePage);
  return { ...ch, pages };
});

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
);

/**
 * Strictly 1-to-1 polityId -> Chapter lookup (verified by scripts/check.mjs).
 */
export const CHAPTER_BY_POLITY: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.polityId, c])
);
