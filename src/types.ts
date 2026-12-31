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

export interface ChapterPage {
  kind: 'story' | 'lab' | 'debate' | 'quiz';
  heading: string;
  sublabel: string;
  debateId?: string;
  art?: string;
  artCaption?: string;
  /** Concise short-copy paragraph(s) — 1 focused insight per page (《互動物理學》 grammar) */
  paragraphs?: string[];
  callout?: { title: string; body: string; tone?: 'gold' | 'accent' | 'ok' };
  figureIds?: string[];
  crossLinks?: { label: string; threadId: string; polityId: string }[];
}

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  hint: string;
  explain: string;
}

export interface ArtifactPieceMesh {
  id: string;
  label: string;
  initYaw: number;
  initPitch: number;
  verts: Float32Array;
  vCount: number;
  lines: Float32Array;
  lCount: number;
  pivot: [number, number, number];
}

export interface ArtifactSpec {
  id: string;
  polityId: string;
  era: EraNum;
  name: string;
  eraTag: string;
  icon: string;
  material: string;
  desc: string;
  camZDone: number;
  camZWork: number;
  build: () => {
    texCanvas: HTMLCanvasElement;
    pieces: ArtifactPieceMesh[];
  };
}

export interface Chapter {
  id: string;
  era: EraNum;
  /** Strictly 1-to-1 with a polity in ERA_POLITIES — never shared across countries! */
  polityId: string;
  regionLabel: string;
  yearLabel: string;
  title: string;
  subtitle: string;
  heroArt: string;
  artifactId: string;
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
  portrait: string;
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
  unlockedArtifacts: string[];
}

export interface AiConfig {
  provider: 'gemini' | 'openai';
  apiKey: string;
  model: string;
}
