import { getArtifact, PLAYABLE_ARTIFACTS, UPCOMING_ARTIFACTS } from '../data/artifacts';
import { CHAPTER_BY_POLITY, CHAPTER_MAP } from '../data/chapters';
import { mountArtifactLab3D } from '../engine/artifact3d';
import { store } from '../state';
import type { EraNum } from '../types';
import { mountQuizPage } from './QuizPage';
import { mountStoryPage } from './StoryPage';

export interface BookReaderOpts {
  chapterId: string;
  onBackAtlas: (era: EraNum) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenVault: () => void;
  onJumpThread: (threadId: string, polityId: string) => void;
  onOpenFigure: (figureId: string) => void;
  onOpenToolbox: () => void;
  onOpenTutor: (chapterContext: string) => void;
  onOpenSettings: () => void;
}

const SEG_COLORS = [
  'var(--seg-gold)',
  'var(--seg-blue)',
  'var(--seg-coral)',
  'var(--seg-purple)',
  'var(--seg-green)'
];

export function mountBookReader(root: HTMLElement, opts: BookReaderOpts): () => void {
  const ch = CHAPTER_MAP[opts.chapterId];
  if (!ch) {
    opts.onBackAtlas(1);
    return () => {};
  }

  let pageIdx = Math.min(store.progress.lastPageMap[ch.id] ?? 0, ch.pages.length - 1);
  let turnDir: 'next' | 'prev' = 'next';
  let cleanupPage: (() => void) | null = null;

  const storyPagesTotal = ch.pages.filter((p) => p.kind === 'story').length;

  function render(): void {
    cleanupPage?.();
    cleanupPage = null;

    store.recordPage(ch.id, pageIdx);
    const page = ch.pages[pageIdx];
    const total = ch.pages.length;

    root.innerHTML = `
      <div class="atlas-shell">
        <!-- Slim Single-Row Header (matching 《互動物理學》) -->
        <header class="top-bar">
          <button id="rd-back" type="button" class="icon-btn">← 輿圖</button>
          <div class="truncate" style="text-align:center;flex:1;padding:0 6px;font-size:14px;font-weight:800;">
            ${ch.yearLabel} · ${ch.title}
          </div>
          <div class="flex-row" style="gap:5px;">
            <button id="rd-tutor" type="button" class="icon-btn gold-edge" title="AI 伴讀">✦ AI</button>
            <button id="rd-toolbox" type="button" class="icon-btn" title="中西年表">🧭</button>
            <button id="rd-settings" type="button" class="icon-btn" title="設定">⚙️</button>
          </div>
        </header>

        <!-- 5-Color Segmented Top Progress Bar (clickable!) -->
        <div class="reader-seg-bar" style="grid-template-columns:repeat(${total}, 1fr);">
          ${ch.pages.map((p, idx) => `
            <button
              type="button"
              data-seg="${idx}"
              class="reader-seg-item ${idx === pageIdx ? 'is-active' : ''}"
              style="background:${SEG_COLORS[idx % SEG_COLORS.length]};"
              aria-label="第 ${idx + 1} 頁：${p.heading}"
              title="${p.sublabel}"
            ></button>
          `).join('')}
        </div>

        <!-- Borderless Content Stage -->
        <div id="rd-scroll" class="reader-scroll thin-scroll">
          <div id="rd-stage" class="reader-stage ${turnDir === 'next' ? 'folio-next' : 'folio-prev'}"></div>
        </div>

        <!-- Floating Bottom Pill Footer -->
        <div class="float-footer-wrap">
          <div class="foot-pill">
            <button id="rd-prev" type="button" ${pageIdx === 0 ? 'disabled' : ''}>← 上一頁</button>
            <span class="foot-page-badge">${pageIdx + 1} / ${total}</span>
            <button id="rd-next" type="button" class="pill-next">
              ${pageIdx === total - 1 ? '完成返輿圖 ✓' : '下一頁 →'}
            </button>
          </div>
        </div>
      </div>
    `;

    const stage = root.querySelector('#rd-stage') as HTMLElement;

    if (page.kind === 'story') {
      const storyNum = ch.pages.slice(0, pageIdx + 1).filter((p) => p.kind === 'story').length;
      cleanupPage = mountStoryPage(stage, {
        page,
        storyNumber: storyNum,
        storyTotal: storyPagesTotal,
        onOpenFigure: opts.onOpenFigure,
        onJumpThread: opts.onJumpThread
      });
    } else if (page.kind === 'lab') {
      const artifact = getArtifact(ch.artifactId);
      if (artifact) {
        stage.innerHTML = `
          <div class="lab3d-head">
            <div class="lab3d-badge">${artifact.icon} 互動實驗室 · 3D 拼合</div>
            <button id="rd-vault-jump" type="button" class="pill-chip is-gold" style="padding:4px 10px;font-size:11.5px;">🏛️ 收藏館</button>
          </div>
          <div id="rd-lab3d-mount"></div>
        `;
        stage.querySelector('#rd-vault-jump')?.addEventListener('click', () => opts.onOpenVault());
        cleanupPage = mountArtifactLab3D(stage.querySelector('#rd-lab3d-mount') as HTMLElement, artifact, {
          onOpenVault: () => opts.onOpenVault()
        });
      } else {
        const up = UPCOMING_ARTIFACTS.find((u) => u.id === ch.artifactId);
        stage.innerHTML = `
          <div class="lab3d-head">
            <div class="lab3d-badge">🏺 互動實驗室 · 3D 文物精雕排期中</div>
            <button id="rd-vault-jump" type="button" class="pill-chip is-gold" style="padding:4px 10px;font-size:11.5px;">🏛️ 收藏館</button>
          </div>
          <div style="padding:10px 18px;" class="stack-md">
            <div class="codex-card gold-bdr stack-sm" style="padding:18px;background:linear-gradient(145deg,rgba(96,165,250,0.12),var(--bg-2));">
              <div style="font-size:36px;">${up?.icon ?? '🏺'}</div>
              <div style="font-size:18px;font-weight:800;">${up?.name ?? page.heading}</div>
              <div style="font-size:12.5px;color:var(--gold);font-weight:700;">🔨 ${up?.batchLabel ?? '下一批逐件度身訂造'}</div>
              <p style="margin:4px 0 0;font-size:13.5px;line-height:1.68;color:var(--ink-muted);">
                ${up?.teaser ?? '呢件文明專屬 3D 紋理文物模型正逐批精雕製作中，砌好後可 360° 細賞並解鎖入收藏館！'}
              </p>
            </div>
            <div class="stack-sm">
              <div style="font-size:12.5px;font-weight:700;color:var(--ink-muted);">✨ 想即刻試玩已完成嘅 3D 紋理文物拼合？</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${PLAYABLE_ARTIFACTS.map((a) => {
                  const targetCh = CHAPTER_BY_POLITY[a.polityId];
                  return targetCh ? `<button type="button" data-try-ch="${targetCh.id}" class="pill-chip is-gold">${a.icon} 試拼：${a.name} →</button>` : '';
                }).join('')}
              </div>
            </div>
          </div>
        `;
        stage.querySelector('#rd-vault-jump')?.addEventListener('click', () => opts.onOpenVault());
        stage.querySelectorAll<HTMLButtonElement>('[data-try-ch]').forEach((b) => {
          b.addEventListener('click', () => {
            const targetId = b.dataset.tryCh!;
            store.recordPage(targetId, 3);
            opts.onOpenChapter(targetId);
          });
        });
      }
    } else if (page.kind === 'quiz') {
      cleanupPage = mountQuizPage(stage, {
        chapter: ch,
        onJumpStory: () => goToPage(0)
      });
    }

    // Silently preload next story page image
    const nextPg = ch.pages[pageIdx + 1];
    if (nextPg?.art) {
      const pre = new Image();
      pre.src = nextPg.art;
    }

    // Wire Segmented Bar + Navigation
    root.querySelectorAll<HTMLButtonElement>('[data-seg]').forEach((b) => {
      b.addEventListener('click', () => goToPage(Number(b.dataset.seg)));
    });
    root.querySelector('#rd-back')!.addEventListener('click', () => opts.onBackAtlas(ch.era));
    root.querySelector('#rd-toolbox')!.addEventListener('click', () => opts.onOpenToolbox());
    root.querySelector('#rd-settings')!.addEventListener('click', () => opts.onOpenSettings());
    root.querySelector('#rd-tutor')!.addEventListener('click', () => {
      opts.onOpenTutor(`目前章節：《${ch.title}》（${ch.yearLabel}，${ch.regionLabel}）`);
    });
    root.querySelector('#rd-prev')!.addEventListener('click', () => goPage(-1));
    root.querySelector('#rd-next')!.addEventListener('click', () => {
      if (pageIdx === total - 1) {
        store.completeChapter(ch.id);
        opts.onBackAtlas(ch.era);
      } else {
        goPage(1);
      }
    });
  }

  function goToPage(targetIdx: number): void {
    if (targetIdx < 0 || targetIdx >= ch.pages.length || targetIdx === pageIdx) return;
    store.haptic(8);
    turnDir = targetIdx > pageIdx ? 'next' : 'prev';
    pageIdx = targetIdx;
    render();
    (root.querySelector('#rd-scroll') as HTMLElement | null)?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goPage(delta: number): void {
    goToPage(pageIdx + delta);
  }

  const onKey = (e: KeyboardEvent) => {
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') goPage(1);
    else if (e.key === 'ArrowLeft') goPage(-1);
  };

  window.addEventListener('keydown', onKey);
  render();

  return () => {
    cleanupPage?.();
    window.removeEventListener('keydown', onKey);
  };
}
