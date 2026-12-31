import './styles/tokens.css';
import './styles/base.css';
import './styles/cover-atlas.css';
import './styles/reader.css';
import './styles/lab3d.css';

import { attachDialogLightDismiss, store } from './state';
import { initAppUpdater } from './engine/appUpdate';
import { mountCoverView } from './components/CoverGlobe';
import { mountAtlasView } from './components/EraAtlas';
import { mountBookReader } from './components/BookReader';
import { mountVaultView } from './components/VaultView';
import { mountFiguresView, openFigureModal } from './components/FiguresView';
import { mountDebatesView } from './components/DebatesView';
import { openReaderTocModal, openSettingsModal, openStoryReviewModal, openTutorModal } from './components/Modals';
import { THREADS } from './data/polities';
import type { EraNum } from './types';

store.applySettings();

// Attach Safari <dialog> light-dismiss fallback to all modal dialogs
document.querySelectorAll<HTMLDialogElement>('dialog.codex-dialog').forEach(attachDialogLightDismiss);

// Initialize Service Worker & Pull-to-Refresh app updater
initAppUpdater();

const LEGACY_CHAPTER_REDIRECTS: Record<string, string> = {
  'ch1-bronze-1177': 'ch1-egypt-bronze',
  'ch5-meiji-qing': 'ch5-meiji',
  'ch6-coldwar-space': 'ch6-usa-space'
};

const viewRoot = document.getElementById('view-root') as HTMLElement;
let cleanupCurrent: (() => void) | null = null;

// Carry atlas state cleanly across route transitions (preserves returning era!)
let pendingAtlasEra: EraNum = 1;
let pendingAtlasThread: string | null | undefined = undefined;
let pendingAtlasPolity: string | null = null;

function navigate(hash: string): void {
  if (location.hash === hash) {
    renderRoute();
  } else {
    location.hash = hash;
  }
}

function jumpToThread(threadId: string, polityId?: string): void {
  const th = THREADS[threadId];
  if (th) pendingAtlasEra = th.era;
  pendingAtlasThread = threadId;
  pendingAtlasPolity = polityId ?? null;
  navigate('#/toc');
}

function renderRoute(): void {
  document.querySelectorAll<HTMLDialogElement>('dialog.codex-dialog[open]').forEach((d) => d.close());
  cleanupCurrent?.();
  cleanupCurrent = null;

  const raw = location.hash || '#/cover';

  if (raw.startsWith('#/ch/')) {
    const rawId = decodeURIComponent(raw.slice(5));
    const chId = LEGACY_CHAPTER_REDIRECTS[rawId] ?? rawId;
    cleanupCurrent = mountBookReader(viewRoot, {
      chapterId: chId,
      onBackAtlas: (era) => {
        pendingAtlasEra = era;
        navigate('#/toc');
      },
      onOpenChapter: (nextId) => navigate(`#/ch/${nextId}`),
      onOpenVault: () => navigate('#/vault'),
      onOpenDebates: () => navigate('#/debates'),
      onJumpThread: (tid, pid) => jumpToThread(tid, pid),
      onOpenFigure: (fid) =>
        openFigureModal(
          fid,
          (name, hint) => openTutorModal(`人物穿越對話：${name}`, hint),
          (nextChId) => navigate(`#/ch/${nextChId}`)
        ),
      onOpenToc: (chapter, currentPageIdx, onJumpPage) =>
        openReaderTocModal({
          chapter,
          currentPageIdx,
          onJumpPage,
          onSelectChapter: (nextId) => navigate(`#/ch/${nextId}`),
          onBackAtlas: (era) => {
            pendingAtlasEra = era;
            navigate('#/toc');
          }
        }),
      onReviewStory: (chapter, storyIdx) => openStoryReviewModal(chapter, storyIdx),
      onOpenTutor: (ctx) => openTutorModal(ctx),
      onOpenSettings: () => openSettingsModal()
    });
    return;
  }

  if (raw === '#/vault') {
    cleanupCurrent = mountVaultView(viewRoot, {
      onBack: () => navigate('#/toc'),
      onOpenChapter: (chId) => navigate(`#/ch/${chId}`)
    });
    return;
  }

  if (raw === '#/figures') {
    cleanupCurrent = mountFiguresView(viewRoot, {
      onBack: () => navigate('#/toc'),
      onOpenChapter: (chId) => navigate(`#/ch/${chId}`),
      onOpenFigure: (fid) =>
        openFigureModal(
          fid,
          (name, hint) => openTutorModal(`人物穿越對話：${name}`, hint),
          (chId) => navigate(`#/ch/${chId}`)
        )
    });
    return;
  }

  if (raw === '#/debates') {
    cleanupCurrent = mountDebatesView(viewRoot, {
      onBack: () => navigate('#/toc'),
      onOpenChapter: (chId) => navigate(`#/ch/${chId}`)
    });
    return;
  }

  if (raw === '#/toc') {
    cleanupCurrent = mountAtlasView(viewRoot, {
      initialEra: pendingAtlasEra,
      initialThreadId: pendingAtlasThread,
      initialPolityId: pendingAtlasPolity,
      onGoCover: () => navigate('#/cover'),
      onOpenChapter: (chId) => navigate(`#/ch/${chId}`),
      onOpenVault: () => navigate('#/vault'),
      onOpenFigures: () => navigate('#/figures'),
      onOpenDebates: () => navigate('#/debates'),
      onOpenSettings: () => openSettingsModal()
    });
    pendingAtlasThread = undefined;
    pendingAtlasPolity = null;
    return;
  }

  // Default: Cover 3D Time-Rewind Earth Globe
  cleanupCurrent = mountCoverView(viewRoot, {
    onEnterAtlas: (era) => {
      pendingAtlasEra = era;
      pendingAtlasThread = undefined;
      pendingAtlasPolity = null;
      navigate('#/toc');
    },
    onResumeChapter: (chId) => navigate(`#/ch/${LEGACY_CHAPTER_REDIRECTS[chId] ?? chId}`),
    onOpenSettings: () => openSettingsModal()
  });
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
