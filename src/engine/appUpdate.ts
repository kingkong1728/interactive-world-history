import { showToast, store } from '../state';

/** Must match CACHE_NAME = 'iwh-codex-<APP_VERSION>' in public/sw.js (checked by scripts/check.mjs). */
export const APP_VERSION = 'v11';

const PTR_READY_PX = 60;
const PTR_MAX_PX = 96;
const PTR_BASE_OFFSET_PX = -52;

let isUpdating = false;
let initialized = false;
let ptrHideTimer: number | null = null;

function getPtrEls(): { pill: HTMLElement | null; spinner: HTMLElement | null; label: HTMLElement | null } {
  const pill = document.getElementById('ptr-indicator');
  return {
    pill,
    spinner: pill?.querySelector('.ptr-spinner') as HTMLElement | null,
    label: pill?.querySelector('.ptr-label') as HTMLElement | null
  };
}

function setPtrVisual(visible: boolean, opts: { pullPx?: number; ready?: boolean; loading?: boolean; status?: boolean; text?: string } = {}): void {
  const { pill, spinner, label } = getPtrEls();
  if (!pill) return;

  if (ptrHideTimer !== null) {
    window.clearTimeout(ptrHideTimer);
    ptrHideTimer = null;
  }

  if (visible) {
    pill.hidden = false;
  }

  pill.classList.toggle('is-visible', visible);
  pill.classList.toggle('is-ready', Boolean(opts.ready));
  pill.classList.toggle('is-loading', Boolean(opts.loading));
  pill.setAttribute('aria-hidden', visible ? 'false' : 'true');

  if (label && opts.text) label.textContent = opts.text;

  if (!visible) {
    pill.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease';
    pill.style.transform = `translate(-50%, ${PTR_BASE_OFFSET_PX - 24}px)`;
    if (spinner) spinner.style.transform = '';
    ptrHideTimer = window.setTimeout(() => {
      if (!pill.classList.contains('is-visible')) pill.hidden = true;
      ptrHideTimer = null;
    }, 240);
    return;
  }

  if (opts.loading || opts.status) {
    pill.style.transition = 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease';
    pill.style.transform = 'translate(-50%, 14px)';
    if (spinner) spinner.style.transform = '';
    return;
  }

  const dist = opts.pullPx ?? 0;
  pill.style.transition = 'none';
  pill.style.transform = `translate(-50%, ${Math.round(dist + PTR_BASE_OFFSET_PX)}px)`;
  if (spinner) {
    const deg = Math.round((dist / PTR_READY_PX) * 260);
    spinner.style.transform = `rotate(${deg}deg)`;
  }
}

function revealUpdateBanner(): void {
  const banner = document.getElementById('sw-update-banner');
  if (!banner) return;
  banner.hidden = false;
  banner.classList.remove('hidden');
}

function waitForWorkerTransition(worker: ServiceWorker, timeoutMs: number): Promise<void> {
  return new Promise((resolve) => {
    if (worker.state === 'installed' || worker.state === 'activated' || worker.state === 'redundant') {
      resolve();
      return;
    }
    const timer = window.setTimeout(() => {
      worker.removeEventListener('statechange', onState);
      resolve();
    }, timeoutMs);
    const onState = () => {
      if (worker.state === 'installed' || worker.state === 'activated' || worker.state === 'redundant') {
        window.clearTimeout(timer);
        worker.removeEventListener('statechange', onState);
        resolve();
      }
    };
    worker.addEventListener('statechange', onState);
  });
}

export async function checkAndUpdateApp(opts: { source?: 'ptr' | 'button' | 'banner' } = {}): Promise<void> {
  if (isUpdating) return;
  isUpdating = true;
  store.haptic(opts.source === 'ptr' ? 14 : 10);

  const banner = document.getElementById('sw-update-banner');
  if (banner) {
    banner.classList.add('hidden');
    banner.hidden = true;
  }
  setPtrVisual(true, { loading: true, text: '正在檢查並更新 App⋯' });

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    setPtrVisual(true, { status: true, ready: false, text: '📡 離線模式，已保留本機版本' });
    await new Promise((r) => window.setTimeout(r, 1200));
    setPtrVisual(false);
    isUpdating = false;
    return;
  }

  try {
    let reg: ServiceWorkerRegistration | undefined;
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.update().catch(() => {});
      }
    }

    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 6000);
    let res: Response;
    try {
      res = await fetch(`./sw.js?_iwh_check=${Date.now()}`, {
        cache: 'no-store',
        signal: ctrl.signal
      });
    } finally {
      window.clearTimeout(timer);
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const swText = await res.text();
    const remoteVer = swText.match(/CACHE_NAME\s*=\s*'iwh-codex-([^']+)'/)?.[1] ?? APP_VERSION;
    const hasPendingSw = Boolean(reg && (reg.installing || reg.waiting));

    // In Vite dev / test-build preview, always flush stale caches and reload to pull latest local edits
    if ((import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV) {
      if (reg?.waiting) {
        reg.waiting.postMessage('SKIP_WAITING');
      } else if (reg?.installing) {
        const worker = reg.installing;
        await waitForWorkerTransition(worker, 1200);
        if (worker.state === 'installed') worker.postMessage('SKIP_WAITING');
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k.startsWith('iwh-codex-')).map((k) => caches.delete(k)));
      }
      setPtrVisual(true, { loading: true, ready: true, text: '✨ 測試預覽已同步最新版本，重新載入中⋯' });
      await new Promise((r) => window.setTimeout(r, 260));
      window.location.reload();
      return;
    }

    // Already on the latest version: show crisp inline confirmation without reloading the page!
    if (remoteVer === APP_VERSION && !hasPendingSw) {
      setPtrVisual(true, { status: true, ready: true, text: `✓ 已是最新版本 (${APP_VERSION})` });
      await new Promise((r) => window.setTimeout(r, 1300));
      setPtrVisual(false);
      isUpdating = false;
      return;
    }

    // New version detected: promote waiting/installing worker, clear stale caches, then reload once
    if (reg?.waiting) {
      reg.waiting.postMessage('SKIP_WAITING');
    } else if (reg?.installing) {
      const worker = reg.installing;
      await waitForWorkerTransition(worker, 1200);
      if (worker.state === 'installed') worker.postMessage('SKIP_WAITING');
    }

    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('iwh-codex-')).map((k) => caches.delete(k)));
    }

    setPtrVisual(true, { loading: true, ready: true, text: `✨ 發現新版本 ${remoteVer}，更新中⋯` });
    await new Promise((r) => window.setTimeout(r, 280));
    window.location.reload();
  } catch {
    showToast('未能連線伺服器，已保留目前離線版本');
    setPtrVisual(false);
    isUpdating = false;
  }
}

export function initAppUpdater(): void {
  if (initialized) return;
  initialized = true;

  // Bind clickable update banner
  const banner = document.getElementById('sw-update-banner');
  banner?.addEventListener('click', () => {
    void checkAndUpdateApp({ source: 'banner' });
  });

  // Register Service Worker & detect newly installed versions
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    let activeReg: ServiceWorkerRegistration | undefined;
    let reloading = false;
    const hadController = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloading) return;
      reloading = true;
      window.location.reload();
    });

    const quietCheck = () => {
      activeReg?.update().catch(() => {});
    };

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        activeReg = reg;
        if (reg.waiting && navigator.serviceWorker.controller) {
          revealUpdateBanner();
        }
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              revealUpdateBanner();
            }
          });
        });
      }).catch(() => {});
    });

    window.addEventListener('online', quietCheck);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') quietCheck();
    });
  }

  // Global Pull-to-Refresh touch gesture handler
  let tracking = false;
  let engaged = false;
  let startX = 0;
  let startY = 0;
  let pullDist = 0;
  let readyHapticFired = false;
  let activeScroller: HTMLElement | null = null;

  const isIgnoredTarget = (target: HTMLElement): boolean => {
    if (target.closest('.atlas-map-box, .atlas-hud-wrap, .lab3d-stage, input, textarea, select, [data-no-ptr]')) {
      return true;
    }
    if (document.querySelector('.polity-sheet.is-open') && !target.closest('.top-bar')) {
      return true;
    }
    return false;
  };

  const resetGesture = (hideIndicator: boolean) => {
    tracking = false;
    engaged = false;
    pullDist = 0;
    readyHapticFired = false;
    activeScroller = null;
    if (hideIndicator && !isUpdating) {
      setPtrVisual(false);
    }
  };

  window.addEventListener('touchstart', (e: TouchEvent) => {
    if (isUpdating || e.touches.length !== 1) return;
    if (document.querySelector('dialog[open]')) return;
    const target = e.target instanceof Element ? (e.target as HTMLElement) : null;
    if (!target || isIgnoredTarget(target)) return;

    const scroller = target.closest('.reader-scroll, .atlas-content') as HTMLElement | null;
    const touch = e.touches[0];

    if (scroller) {
      if (scroller.scrollTop > 1) return;
    } else {
      const allowedArea =
        Boolean(target.closest('.top-bar, .cover-hud-top, .cover-bottom-dock')) ||
        (Boolean(target.closest('#cover-canvas')) && touch.clientY <= window.innerHeight * 0.55);
      if (!allowedArea) return;
    }

    tracking = true;
    engaged = false;
    startX = touch.clientX;
    startY = touch.clientY;
    pullDist = 0;
    readyHapticFired = false;
    activeScroller = scroller;
  }, { passive: true });

  window.addEventListener('touchmove', (e: TouchEvent) => {
    if (!tracking || isUpdating || e.touches.length !== 1) return;
    if (activeScroller && activeScroller.scrollTop > 1) {
      resetGesture(true);
      return;
    }

    const touch = e.touches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;

    if (!engaged) {
      if (Math.abs(dx) > 10 && Math.abs(dx) >= Math.abs(dy)) {
        resetGesture(false);
        return;
      }
      if (dy < 0) {
        resetGesture(false);
        return;
      }
      if (dy > 12 && dy > Math.abs(dx) * 1.45) {
        engaged = true;
      } else {
        return;
      }
    }

    if (dy <= 12) {
      pullDist = 0;
      setPtrVisual(false);
      return;
    }

    e.preventDefault();
    pullDist = Math.min(PTR_MAX_PX, (dy - 12) * 0.52);
    const isReady = pullDist >= PTR_READY_PX;
    if (isReady && !readyHapticFired) {
      readyHapticFired = true;
      store.haptic(10);
    } else if (!isReady) {
      readyHapticFired = false;
    }

    setPtrVisual(true, {
      pullPx: pullDist,
      ready: isReady,
      text: isReady ? '放手即刻更新至最新版本' : '下拉檢查並更新 App'
    });
  }, { passive: false });

  window.addEventListener('touchend', () => {
    if (!tracking) return;
    const shouldTrigger = engaged && pullDist >= PTR_READY_PX;
    resetGesture(!shouldTrigger);
    if (shouldTrigger) {
      void checkAndUpdateApp({ source: 'ptr' });
    }
  });

  window.addEventListener('touchcancel', () => {
    if (tracking) resetGesture(true);
  });
}
