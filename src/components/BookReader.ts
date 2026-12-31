import { getArtifact, PLAYABLE_ARTIFACTS } from '../data/artifacts';
import { CHAPTER_BY_POLITY, CHAPTER_MAP } from '../data/chapters';
import { DEBATE_BY_CHAPTER, DEBATE_MAP } from '../data/debates';
import { POLITY_MAP } from '../data/polities';
import { mountArtifactLab3D } from '../engine/artifact3d';
import { showToast, store } from '../state';
import type { Chapter, ChapterPage, EraNum } from '../types';
import { mountDebatePage } from './DebatePage';
import { mountQuizPage } from './QuizPage';
import { mountStoryPage } from './StoryPage';

export interface BookReaderOpts {
  chapterId: string;
  onBackAtlas: (era: EraNum) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenVault: () => void;
  onOpenDebates: () => void;
  onJumpThread: (threadId: string, polityId: string) => void;
  onOpenFigure: (figureId: string) => void;
  onOpenToc: (chapter: Chapter, currentPageIdx: number, onJumpPage: (idx: number) => void) => void;
  onReviewStory: (chapter: Chapter, storyIdx: number) => void;
  onOpenTutor: (chapterContext: string) => void;
  onOpenSettings: () => void;
}

const KIND_META: Record<ChapterPage['kind'], { label: string; color: string }> = {
  story:  { label: '歷史故事', color: 'var(--seg-gold)' },
  lab:    { label: '神秘文物修復', color: 'var(--seg-purple)' },
  debate: { label: '史學思辨', color: 'var(--seg-coral)' },
  quiz:   { label: '趣味測驗', color: 'var(--seg-green)' }
};

interface SegGroup {
  kind: ChapterPage['kind'];
  indices: number[];
}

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

    const segGroups: SegGroup[] = [];
    ch.pages.forEach((p, idx) => {
      const prev = segGroups[segGroups.length - 1];
      if (prev && prev.kind === p.kind) {
        prev.indices.push(idx);
      } else {
        segGroups.push({ kind: p.kind, indices: [idx] });
      }
    });

    const segHTML = segGroups.map((g, gi) => {
      const meta = KIND_META[g.kind];
      const firstIdx = g.indices[0];
      const lastIdx = g.indices[g.indices.length - 1];
      const isCurrent = pageIdx >= firstIdx && pageIdx <= lastIdx;
      const isPassed = pageIdx > lastIdx;
      const doneCount = isPassed ? g.indices.length : isCurrent ? (pageIdx - firstIdx + 1) : 0;
      const pct = Math.round((doneCount / g.indices.length) * 100);
      const label = `${meta.label}（${doneCount}/${g.indices.length} 頁）`;
      return `
        <button
          type="button"
          data-seg-group="${gi}"
          class="reader-seg-group ${isCurrent ? 'is-current' : ''} ${isPassed ? 'is-passed' : ''}"
          style="flex:${g.indices.length};--seg-col:${meta.color};"
          aria-label="${label}"
          title="${label}"
        ><span class="reader-seg-fill" style="width:${pct}%;"></span></button>
      `;
    }).join('');

    root.innerHTML = `
      <div class="atlas-shell">
        <!-- Slim Single-Row Header (full left-aligned chapter title) -->
        <header class="top-bar">
          <div class="truncate serif-title" style="flex:1;min-width:0;font-size:var(--fs-lg);font-weight:800;letter-spacing:0.02em;">
            ${ch.title}
          </div>
          <div class="flex-row" style="gap:2px;flex-shrink:0;">
            <button id="rd-tutor" type="button" class="icon-btn is-ghost is-gold" style="font-size:21px;" title="AI 伴讀" aria-label="AI 伴讀">✦</button>
            <button id="rd-settings" type="button" class="icon-btn is-ghost" style="font-size:20px;" title="設定" aria-label="設定">⚙️</button>
          </div>
        </header>

        <!-- Content-Type Grouped Progress Bar (clickable!) -->
        <div class="reader-seg-bar">
          ${segHTML}
        </div>

        <!-- Borderless Content Stage -->
        <div id="rd-scroll" class="reader-scroll thin-scroll">
          <div id="rd-stage" class="reader-stage ${turnDir === 'next' ? 'folio-next' : 'folio-prev'}"></div>
        </div>

        <!-- Floating Bottom Pill Footer -->
        <div class="float-footer-wrap">
          <div class="foot-pill">
            <button id="rd-prev" type="button" ${pageIdx === 0 ? 'disabled' : ''}>← 上一頁</button>
            <button id="rd-toc-btn" type="button" class="foot-page-btn" aria-label="開啟章節目錄">
              <span aria-hidden="true">☰</span>
              <span>${pageIdx + 1} / ${total}</span>
            </button>
            <button id="rd-next" type="button" class="pill-next">
              ${pageIdx === total - 1 ? '完成返輿圖' : '下一頁 →'}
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
            <div class="lab3d-badge">🧩 互動實驗室 · 神秘文物修復</div>
            <button id="rd-vault-jump" type="button" class="pill-chip is-gold" style="padding:5px 11px;font-size:var(--fs-xs);">🏛️ 收藏館</button>
          </div>
          <div id="rd-lab3d-mount"></div>
        `;
        stage.querySelector('#rd-vault-jump')?.addEventListener('click', () => opts.onOpenVault());
        cleanupPage = mountArtifactLab3D(stage.querySelector('#rd-lab3d-mount') as HTMLElement, artifact, {
          onOpenVault: () => opts.onOpenVault()
        });
      } else {
        stage.innerHTML = `
          <div class="lab3d-head">
            <div class="lab3d-badge">🧩 互動實驗室 · 神秘文物修復</div>
            <button id="rd-vault-jump" type="button" class="pill-chip is-gold" style="padding:5px 11px;font-size:var(--fs-xs);">🏛️ 收藏館</button>
          </div>
          <div style="padding:10px 18px;" class="stack-md">
            <div class="codex-card gold-bdr stack-sm" style="padding:18px;background:linear-gradient(145deg,rgba(96,165,250,0.12),var(--bg-2));">
              <div style="font-size:34px;">🔒</div>
              <div style="font-size:var(--fs-xl);font-weight:800;">3D 文物精雕排期中</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${PLAYABLE_ARTIFACTS.map((a) => {
                const targetCh = CHAPTER_BY_POLITY[a.polityId];
                if (!targetCh) return '';
                const polShort = POLITY_MAP[a.polityId]?.short ?? '神秘文明';
                const btnLabel = store.hasArtifact(a.id)
                  ? `${a.icon} ${a.name} →`
                  : `${polShort}修復 →`;
                return `<button type="button" data-try-ch="${targetCh.id}" class="pill-chip is-gold">${btnLabel}</button>`;
              }).join('')}
            </div>
          </div>
        `;
        stage.querySelector('#rd-vault-jump')?.addEventListener('click', () => opts.onOpenVault());
        stage.querySelectorAll<HTMLButtonElement>('[data-try-ch]').forEach((b) => {
          b.addEventListener('click', () => {
            const targetId = b.dataset.tryCh!;
            const targetCh = CHAPTER_MAP[targetId];
            const labIdx = targetCh ? targetCh.pages.findIndex((p) => p.kind === 'lab') : -1;
            if (labIdx >= 0) store.recordPage(targetId, labIdx);
            opts.onOpenChapter(targetId);
          });
        });
      }
    } else if (page.kind === 'debate') {
      const debate = (page.debateId ? DEBATE_MAP[page.debateId] : undefined) ?? DEBATE_BY_CHAPTER[ch.id];
      if (debate) {
        cleanupPage = mountDebatePage(stage, {
          debate,
          onOpenDebates: opts.onOpenDebates
        });
      }
    } else if (page.kind === 'quiz') {
      cleanupPage = mountQuizPage(stage, {
        chapter: ch,
        onReviewStory: (storyIdx) => opts.onReviewStory(ch, storyIdx)
      });
    }

    // Silently preload next story page image
    const nextPg = ch.pages[pageIdx + 1];
    if (nextPg?.art) {
      const pre = new Image();
      pre.src = nextPg.art;
    }

    // Wire Grouped Progress Bar + Navigation
    root.querySelectorAll<HTMLButtonElement>('[data-seg-group]').forEach((b) => {
      b.addEventListener('click', (e) => {
        const g = segGroups[Number(b.dataset.segGroup)];
        if (!g || !g.indices.length) return;
        if (g.indices.length === 1) {
          goToPage(g.indices[0]);
          return;
        }
        const firstIdx = g.indices[0];
        const lastIdx = g.indices[g.indices.length - 1];
        const inGroup = pageIdx >= firstIdx && pageIdx <= lastIdx;
        if (!inGroup) {
          goToPage(firstIdx);
          return;
        }
        const rect = b.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
        const pos = Math.min(g.indices.length - 1, Math.max(0, Math.floor(ratio * g.indices.length)));
        goToPage(g.indices[pos]);
      });
    });
    root.querySelector('#rd-settings')!.addEventListener('click', () => opts.onOpenSettings());
    root.querySelector('#rd-tutor')!.addEventListener('click', () => {
      opts.onOpenTutor(`目前章節：《${ch.title}》（${ch.yearLabel}，${ch.regionLabel}）`);
    });
    root.querySelector('#rd-toc-btn')!.addEventListener('click', () => {
      opts.onOpenToc(ch, pageIdx, (idx) => goToPage(idx));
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
    const scroller = root.querySelector('#rd-scroll') as HTMLElement | null;
    if (scroller) scroller.scrollTop = 0;
  }

  function goPage(delta: number): void {
    goToPage(pageIdx + delta);
  }

  const onKey = (e: KeyboardEvent) => {
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') goPage(1);
    else if (e.key === 'ArrowLeft') goPage(-1);
  };

  // Horizontal touch swipe page-turning (attached once to root to avoid listener leaks)
  let swActive = false;
  let swSx = 0;
  let swSy = 0;
  let swSt = 0;
  let swLastDx = 0;
  let swAxis: 'none' | 'h' | 'v' = 'none';
  let swStage: HTMLElement | null = null;
  let swSnapTimer: number | null = null;

  function hasHorizontalScrollParent(el: HTMLElement | null): boolean {
    let cur: HTMLElement | null = el;
    while (cur && cur !== root) {
      if (cur.scrollWidth > cur.clientWidth + 4) {
        const ox = getComputedStyle(cur).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function clearSwipeVisual(stage: HTMLElement | null, animateBack: boolean): void {
    if (swSnapTimer) {
      window.clearTimeout(swSnapTimer);
      swSnapTimer = null;
    }
    if (!stage) return;
    if (animateBack) {
      stage.style.transition = 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)';
      stage.style.transform = 'translate3d(0, 0, 0)';
      swSnapTimer = window.setTimeout(() => {
        stage.style.transition = '';
        stage.style.transform = '';
        stage.classList.remove('is-swiping');
        swSnapTimer = null;
      }, 210);
    } else {
      stage.style.transition = '';
      stage.style.transform = '';
      stage.classList.remove('is-swiping');
    }
  }

  const onTouchStart = (e: TouchEvent) => {
    if (e.touches.length !== 1) return;
    if (document.querySelector('dialog[open]')) return;
    const target = e.target instanceof Element ? (e.target as HTMLElement) : null;
    if (!target) return;
    if (target.closest('.lab3d-stage, .top-bar, .reader-seg-bar, .float-footer-wrap, input, textarea, select, a, [data-no-swipe]')) {
      return;
    }
    if (hasHorizontalScrollParent(target)) return;

    const touch = e.touches[0];
    if (touch.clientX <= 28 || touch.clientX >= window.innerWidth - 28) return;
    swActive = true;
    swSx = touch.clientX;
    swSy = touch.clientY;
    swSt = performance.now();
    swLastDx = 0;
    swAxis = 'none';
    swStage = null;
  };

  const onTouchMove = (e: TouchEvent) => {
    if (!swActive || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - swSx;
    const dy = touch.clientY - swSy;

    if (swAxis === 'none') {
      if (Math.hypot(dx, dy) < 10) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.2) {
        swAxis = 'h';
        swStage = root.querySelector('#rd-stage') as HTMLElement | null;
        if (swStage) {
          if (swSnapTimer) {
            window.clearTimeout(swSnapTimer);
            swSnapTimer = null;
          }
          swStage.classList.remove('folio-next', 'folio-prev');
          swStage.classList.add('is-swiping');
        }
      } else {
        swAxis = 'v';
        return;
      }
    }

    if (swAxis !== 'h') return;
    e.preventDefault();
    swLastDx = dx;
    if (swStage) {
      const canTurn = (dx < 0 && pageIdx < ch.pages.length - 1) || (dx > 0 && pageIdx > 0);
      const tx = canTurn
        ? Math.max(-110, Math.min(110, dx * 0.45))
        : Math.sign(dx) * Math.min(28, Math.abs(dx) * 0.16);
      swStage.style.transition = 'none';
      swStage.style.transform = `translate3d(${tx}px, 0, 0)`;
    }
  };

  const finishSwipe = (isCancel: boolean) => {
    if (!swActive) return;
    const axis = swAxis;
    const dx = swLastDx;
    const dt = Math.max(1, performance.now() - swSt);
    const stage = swStage;
    swActive = false;
    swAxis = 'none';
    swLastDx = 0;
    swStage = null;

    if (axis !== 'h') return;
    const vx = dx / dt;
    const shouldTurn = !isCancel && (Math.abs(dx) >= 48 || (Math.abs(dx) >= 26 && Math.abs(vx) >= 0.35));
    if (shouldTurn) {
      if (dx < 0) {
        if (pageIdx < ch.pages.length - 1) {
          clearSwipeVisual(stage, false);
          goPage(1);
          return;
        }
        clearSwipeVisual(stage, true);
        showToast('已經係本章最後一頁，撳右下角「完成返輿圖」');
        return;
      }
      if (dx > 0) {
        if (pageIdx > 0) {
          clearSwipeVisual(stage, false);
          goPage(-1);
          return;
        }
        clearSwipeVisual(stage, true);
        return;
      }
    }
    clearSwipeVisual(stage, true);
  };

  const onTouchEnd = () => finishSwipe(false);
  const onTouchCancel = () => finishSwipe(true);

  window.addEventListener('keydown', onKey);
  root.addEventListener('touchstart', onTouchStart, { passive: true });
  root.addEventListener('touchmove', onTouchMove, { passive: false });
  root.addEventListener('touchend', onTouchEnd);
  root.addEventListener('touchcancel', onTouchCancel);
  render();

  return () => {
    if (swSnapTimer) window.clearTimeout(swSnapTimer);
    cleanupPage?.();
    window.removeEventListener('keydown', onKey);
    root.removeEventListener('touchstart', onTouchStart);
    root.removeEventListener('touchmove', onTouchMove);
    root.removeEventListener('touchend', onTouchEnd);
    root.removeEventListener('touchcancel', onTouchCancel);
  };
}
