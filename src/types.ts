export type ThemeMode = 'dark' | 'light';
export type FontScale = 'sm' | 'md' | 'lg' | 'xl';
export type EraNum = 1 | 2 | 3 | 4 | 5 | 6;
export type TintKey = 'crimson' | 'gold' | 'teal' | 'indigo' | 'emerald' | 'amber' | 'slate';

export interface PolityStoryRef {
  chapterId?: string;
  live: boolean;
  title: string;
  hook: string;
}

export interface Polity {
  id: string;
  era: EraNum;
  landLine: string;
  icon: string;
  name: string;
  short: string;
  reg: string;
  subtitle: string;
  blocks: string[];
  lon: number;
  lat: number;
  tint: TintKey;
  isEmpire?: boolean;
  focal?: boolean;
  live: boolean;
  stories: PolityStoryRef[];
}

export interface LandLine {
  id: string;
  label: string;
  hiddenInIndex?: boolean;
  chain: string[];
}

export interface CrossThread {
  id: string;
  era: EraNum;
  name: string;
  summary: string;
  nodes: string[];
  arcs: [string, string][];
}

export interface EraMeta {
  era: EraNum;
  name: string;
  span: string;
  cam: { lon: number; lat: number; zoom: number };
}

export interface Hotspot {
  x: number;
  y: number;
  n: string;
  title: string;
  desc: string;
}

export interface ChapterPage {
  kind: 'hero' | 'story' | 'lab' | 'quiz';
  heading: string;
  sublabel: string;
  art: string;
  artCaption: string;
  paragraphs?: string[];
  callout?: { title: string; body: string; tone?: 'gold' | 'accent' | 'ok' };
  figureIds?: string[];
  crossLinks?: { label: string; threadId: string; polityId: string }[];
}

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export type LabType =
  | 'artifact-tablet'
  | 'dilemma-rubicon'
  | 'baghdad-network'
  | 'dilemma-ming'
  | 'meiji-qing-compare'
  | 'coldwar-factions';

export interface Chapter {
  id: string;
  era: EraNum;
  polityId: string;
  regionLabel: string;
  yearLabel: string;
  title: string;
  subtitle: string;
  heroArt: string;
  heroCaption: string;
  hotspots: Hotspot[];
  labType: LabType;
  labTitle: string;
  labSubtitle: string;
  pages: ChapterPage[];
  quiz: QuizQuestion[];
  trivia: { title: string; body: string };
  bibliography: string[];
  threadId?: string;
}

export interface HistoricalFigure {
  id: string;
  name: string;
  enName: string;
  era: EraNum;
  lifespan: string;
  origin: string;
  icon: string;
  role: string;
  tagline: string;
  bio: string;
  turningPoint: string;
  relatedChapterId?: string;
  relatedPolityId?: string;
  aiPromptHint: string;
}

export interface DebateSide {
  id: 'A' | 'B';
  label: string;
  thesis: string;
  evidence: string;
}

export interface HistoricalDebate {
  id: string;
  era: EraNum;
  title: string;
  context: string;
  sides: [DebateSide, DebateSide];
  historianNote: string;
  source: string;
  relatedChapterId?: string;
}

export interface AppSettings {
  theme: ThemeMode;
  fontScale: FontScale;
  haptics: boolean;
}

export interface UserProgress {
  completedChapters: string[];
  lastChapterId: string | null;
  lastPageMap: Record<string, number>;
  quizScores: Record<string, number>;
  debateVotes: Record<string, 'A' | 'B'>;
  unlockedTrivias: string[];
}

export interface AiConfig {
  provider: 'gemini' | 'openai';
  apiKey: string;
  model: string;
}
