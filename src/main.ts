import './styles/theme.css';
import { attachDialogLightDismiss, store } from './state';
import { mountCoverView } from './components/CoverGlobe';
import { mountAtlasView } from './components/EraAtlas';
import { mountBookReader } from './components/BookReader';
import { mountFiguresView, openFigureModal } from './components/FiguresView';
import { mountDebatesView } from './components/DebatesView';
import { openSettingsModal, openThreadsModal, openToolboxModal, openTutorModal } from './components/Modals';
import { THREADS } from './data/polities';
import type { EraNum } from './types';

store.applySettings();

// Attach Safari <dialog> light-dismiss fallback to all modal dialogs
document.querySelectorAll<HTMLDialogElement>('dialog.codex-dialog').forEach(attachDialogLightDismiss);

// Register Offline-First Service Worker (when served over HTTP/HTTPS)
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

const viewRoot = document.getElementById('view-root') as HTMLElement;
let cleanupCurrent: (() => void) | null = null;

// Carry atlas state cleanly across route transitions
let pendingAtlasEra: EraNum = 2;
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
  cleanupCurrent?.();
  cleanupCurrent = null;

  const raw = location.hash || '#/cover';

  if (raw.startsWith('#/ch/')) {
    const chId = decodeURIComponent(raw.slice(5));
    cleanupCurrent = mountBookReader(viewRoot, {
      chapterId: chId,
      onBackAtlas: () => navigate('#/toc'),
      onJumpThread: (tid, pid) => jumpToThread(tid, pid),
      onOpenFigure: (fid) => openFigureModal(fid, (name, hint) => openTutorModal(`人物穿越對話：${name}`, hint)),
      onOpenToolbox: () => openToolboxModal(),
      onOpenTutor: (ctx) => openTutorModal(ctx),
      onOpenSettings: () => openSettingsModal()
    });
    return;
  }

  if (raw === '#/figures') {
    cleanupCurrent = mountFiguresView(viewRoot, {
      onBack: () => navigate('#/toc'),
      onOpenChapter: (chId) => navigate(`#/ch/${chId}`),
      onRoleplayFigure: (name, hint) => openTutorModal(`人物穿越對話：${name}`, hint)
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
      onOpenFigures: () => navigate('#/figures'),
      onOpenDebates: () => navigate('#/debates'),
      onOpenToolbox: () => openToolboxModal(),
      onOpenTutor: () => openTutorModal('時代輿圖總覽'),
      onOpenSettings: () => openSettingsModal(),
      onOpenThreadsModal: (onJump) => openThreadsModal(onJump)
    });
    // Reset one-shot jump targets after mounting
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
    onResumeChapter: (chId) => navigate(`#/ch/${chId}`),
    onOpenSettings: () => openSettingsModal()
  });
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
