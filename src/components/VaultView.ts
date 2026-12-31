import { ARTIFACT_MAP, PLAYABLE_ARTIFACTS, UPCOMING_ARTIFACTS } from '../data/artifacts';
import { CHAPTER_BY_POLITY } from '../data/chapters';
import { POLITY_MAP } from '../data/polities';
import { mountArtifactLab3D } from '../engine/artifact3d';
import { store } from '../state';

export interface VaultViewOpts {
  onBack: () => void;
  onOpenChapter: (chapterId: string) => void;
}

export function mountVaultView(root: HTMLElement, opts: VaultViewOpts): () => void {
  let inspectId: string | null = null;
  let cleanup3D: (() => void) | null = null;

  function render(): void {
    cleanup3D?.();
    cleanup3D = null;

    const unlocked = new Set(store.progress.unlockedArtifacts ?? []);
    const totalCount = PLAYABLE_ARTIFACTS.length + UPCOMING_ARTIFACTS.length;

    root.innerHTML = `
      <div class="atlas-shell folio-next">
        <header class="top-bar">
          <button id="vt-back" type="button" class="icon-btn">← 輿圖</button>
          <div class="serif-title truncate" style="font-weight:700;font-size:var(--fs-lg);letter-spacing:0.10em;">收藏館</div>
          <span class="pill-chip is-gold font-mono" style="font-size:var(--fs-xs);">${unlocked.size} / ${totalCount}</span>
        </header>

        <div class="atlas-content thin-scroll" style="gap:14px;">
          ${inspectId && ARTIFACT_MAP[inspectId] ? `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="font-size:var(--fs-md);font-weight:800;color:var(--gold);">${ARTIFACT_MAP[inspectId].name}</div>
              <button id="vt-close-inspect" type="button" class="pill-chip">收起 ✕</button>
            </div>
            <div id="vt-showcase-mount"></div>
          ` : ''}

          <div class="vault-grid">
            ${PLAYABLE_ARTIFACTS.map((a) => {
              const isOk = unlocked.has(a.id);
              const ch = CHAPTER_BY_POLITY[a.polityId];
              const polShort = POLITY_MAP[a.polityId]?.short ?? '';
              if (isOk) {
                return `
                  <button type="button" class="vault-card is-unlocked" data-play-art="${a.id}" data-ch-id="${ch?.id ?? ''}">
                    <div class="flex-between">
                      <span style="font-size:28px;">${a.icon}</span>
                      <span style="font-size:var(--fs-xs);font-weight:800;color:var(--ok);">360° 細賞</span>
                    </div>
                    <div style="font-size:var(--fs-md);font-weight:800;color:var(--ink);">${a.name}</div>
                    <div style="font-size:var(--fs-xs);font-weight:700;color:var(--gold);">${a.eraTag.split('·').slice(0, 2).join('·')}</div>
                  </button>
                `;
              }
              return `
                <button type="button" class="vault-card" data-play-art="${a.id}" data-ch-id="${ch?.id ?? ''}">
                  <div class="flex-between">
                    <span style="font-size:26px;opacity:0.7;">🔒</span>
                    <span style="font-size:var(--fs-xs);font-weight:800;color:var(--gold);">去修復 →</span>
                  </div>
                  <div style="font-size:var(--fs-md);font-weight:800;color:var(--ink);">未知出土文物</div>
                  <div style="font-size:var(--fs-xs);font-weight:700;color:var(--gold);">E${a.era} · ${polShort}</div>
                </button>
              `;
            }).join('')}

            ${UPCOMING_ARTIFACTS.map((u) => `
              <div class="vault-card is-upcoming">
                <div class="flex-between">
                  <span style="font-size:26px;opacity:0.5;">🔒</span>
                  <span style="font-size:var(--fs-xs);font-weight:700;color:var(--ink-muted);">${u.batchLabel}</span>
                </div>
                <div style="font-size:var(--fs-md);font-weight:800;color:var(--ink);">神秘文明文物</div>
                <div style="font-size:var(--fs-xs);font-weight:700;color:var(--gold);">${u.eraLabel}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    if (inspectId && ARTIFACT_MAP[inspectId]) {
      const mountEl = root.querySelector('#vt-showcase-mount') as HTMLElement;
      cleanup3D = mountArtifactLab3D(mountEl, ARTIFACT_MAP[inspectId], { showcaseOnly: true });
      root.querySelector('#vt-close-inspect')?.addEventListener('click', () => {
        inspectId = null;
        render();
      });
    }

    root.querySelector('#vt-back')!.addEventListener('click', () => opts.onBack());
    root.querySelectorAll<HTMLButtonElement>('[data-play-art]').forEach((b) => {
      b.addEventListener('click', () => {
        const aid = b.dataset.playArt!;
        const chId = b.dataset.chId;
        if (unlocked.has(aid)) {
          store.haptic(10);
          inspectId = aid;
          render();
        } else if (chId) {
          store.haptic(10);
          const ch = Object.values(CHAPTER_BY_POLITY).find((c) => c.id === chId);
          const labIdx = ch ? ch.pages.findIndex((p) => p.kind === 'lab') : -1;
          if (labIdx >= 0) store.recordPage(chId, labIdx);
          opts.onOpenChapter(chId);
        }
      });
    });
  }

  render();

  return () => {
    cleanup3D?.();
  };
}
