import type { AiConfig, AppSettings, FontScale, ThemeMode, UserProgress } from './types';

// Semantic localStorage keys (AI keys strictly isolated from progress export/import!)
const KEY_SETTINGS = 'iwh_settings_v1';
const KEY_PROGRESS = 'iwh_progress_v1';
const KEY_AI_CFG   = 'iwh_ai_config_isolated_v1';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  fontScale: 'md',
  haptics: true
};

const DEFAULT_PROGRESS: UserProgress = {
  completedChapters: [],
  lastChapterId: null,
  lastPageMap: {},
  quizScores: {},
  debateVotes: {},
  unlockedTrivias: [],
  unlockedArtifacts: []
};

const DEFAULT_AI: AiConfig = {
  provider: 'gemini',
  apiKey: '',
  model: 'gemini-2.5-flash'
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    return { ...structuredClone(fallback), ...JSON.parse(raw) };
  } catch {
    return structuredClone(fallback);
  }
}

function safeWrite<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota / private mode errors gracefully
  }
}

export const store = {
  settings: safeRead<AppSettings>(KEY_SETTINGS, DEFAULT_SETTINGS),
  progress: safeRead<UserProgress>(KEY_PROGRESS, DEFAULT_PROGRESS),
  ai: safeRead<AiConfig>(KEY_AI_CFG, DEFAULT_AI),

  applySettings(): void {
    document.documentElement.setAttribute('data-theme', this.settings.theme);
    document.documentElement.setAttribute('data-font', this.settings.fontScale);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', this.settings.theme === 'dark' ? '#0A0F1A' : '#FBF9F4');
    }
  },

  setTheme(theme: ThemeMode): void {
    this.settings.theme = theme;
    safeWrite(KEY_SETTINGS, this.settings);
    this.applySettings();
  },

  setFontScale(scale: FontScale): void {
    this.settings.fontScale = scale;
    safeWrite(KEY_SETTINGS, this.settings);
    this.applySettings();
  },

  setHaptics(on: boolean): void {
    this.settings.haptics = on;
    safeWrite(KEY_SETTINGS, this.settings);
  },

  haptic(ms = 12): void {
    if (this.settings.haptics && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try { navigator.vibrate(ms); } catch { /* noop */ }
    }
  },

  recordPage(chapterId: string, pageIdx: number): void {
    this.progress.lastChapterId = chapterId;
    this.progress.lastPageMap[chapterId] = pageIdx;
    safeWrite(KEY_PROGRESS, this.progress);
  },

  unlockArtifact(artifactId: string): boolean {
    if (!this.progress.unlockedArtifacts) this.progress.unlockedArtifacts = [];
    const isNew = !this.progress.unlockedArtifacts.includes(artifactId);
    if (isNew) {
      this.progress.unlockedArtifacts.push(artifactId);
      safeWrite(KEY_PROGRESS, this.progress);
    }
    return isNew;
  },

  hasArtifact(artifactId: string): boolean {
    return (this.progress.unlockedArtifacts ?? []).includes(artifactId);
  },

  completeChapter(chapterId: string, score?: number): void {
    if (!this.progress.completedChapters.includes(chapterId)) {
      this.progress.completedChapters.push(chapterId);
    }
    if (typeof score === 'number') {
      this.progress.quizScores[chapterId] = Math.max(this.progress.quizScores[chapterId] ?? 0, score);
    }
    if (!this.progress.unlockedTrivias.includes(chapterId)) {
      this.progress.unlockedTrivias.push(chapterId);
    }
    safeWrite(KEY_PROGRESS, this.progress);
  },

  voteDebate(debateId: string, side: 'A' | 'B'): void {
    this.progress.debateVotes[debateId] = side;
    safeWrite(KEY_PROGRESS, this.progress);
  },

  saveAiConfig(cfg: AiConfig): void {
    this.ai = { ...cfg };
    safeWrite(KEY_AI_CFG, this.ai);
  },

  clearAiKey(): void {
    this.ai.apiKey = '';
    safeWrite(KEY_AI_CFG, this.ai);
  },

  exportBackupCode(): string {
    const payload = {
      v: 2,
      ts: Date.now(),
      settings: this.settings,
      progress: this.progress
    };
    const json = JSON.stringify(payload);
    return 'IWH1:' + btoa(unescape(encodeURIComponent(json)));
  },

  importBackupCode(code: string): { ok: boolean; msg: string } {
    try {
      const trimmed = code.trim();
      const rawB64 = trimmed.startsWith('IWH1:') ? trimmed.slice(5) : trimmed;
      const json = decodeURIComponent(escape(atob(rawB64)));
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== 'object' || !parsed.progress) {
        return { ok: false, msg: '備份碼格式唔正確，請檢查有冇漏貼字元。' };
      }
      if (parsed.settings) {
        this.settings = { ...DEFAULT_SETTINGS, ...parsed.settings };
        safeWrite(KEY_SETTINGS, this.settings);
        this.applySettings();
      }
      this.progress = { ...DEFAULT_PROGRESS, ...parsed.progress };
      safeWrite(KEY_PROGRESS, this.progress);
      return { ok: true, msg: '已成功還原閱讀進度、3D 收藏品同設定！' };
    } catch {
      return { ok: false, msg: '無法解析備份碼，請確認係由《互動世界史》匯出。' };
    }
  },

  resetProgress(): void {
    this.progress = structuredClone(DEFAULT_PROGRESS);
    safeWrite(KEY_PROGRESS, this.progress);
  }
};

let toastTimer: number | null = null;
export function showToast(msg: string): void {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-show');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('is-show'), 2400);
}

export function attachDialogLightDismiss(dlg: HTMLDialogElement): void {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  dlg.addEventListener('click', (e) => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    if (!(r.top <= e.clientY && e.clientY <= r.bottom && r.left <= e.clientX && e.clientX <= r.right)) {
      dlg.close();
    }
  });
}
