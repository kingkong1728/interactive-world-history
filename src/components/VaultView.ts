import { ARTIFACT_MAP, PLAYABLE_ARTIFACTS, UPCOMING_ARTIFACTS } from '../data/artifacts';
import { CHAPTER_BY_POLITY } from '../data/chapters';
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
        <header class="top-bar has-border">
          <button id="vt-back" type="button" class="icon-btn">← 輿圖</button>
          <div class="serif-title truncate" style="font-weight:700;font-size:15.5px;letter-spacing:0.10em;">🏛️ 文明 3D 收藏館</div>
          <span class="pill-chip is-gold" style="font-size:11.5px;">已收藏 ${unlocked.size} / ${totalCount}</span>
        </header>

        <div class="atlas-content thin-scroll" style="gap:14px;">
          ${inspectId && ARTIFACT_MAP[inspectId] ? `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="font-size:14px;font-weight:800;color:var(--gold);">✨ 360° 細賞展品：${ARTIFACT_MAP[inspectId].name}</div>
              <button id="vt-close-inspect" type="button" class="pill-chip">收起展台 ✕</button>
            </div>
            <div id="vt-showcase-mount"></div>
          ` : `
            <div class="story-note">
              <strong>🏛️ 你嘅個人世界史博物館</strong>：喺章節互動實驗室完成 3D 文物拼合後，文物會永久珍藏喺度，隨時可以打開用手指 360° 自由細賞！
            </div>
          `}

          <div class="vault-grid">
            ${PLAYABLE_ARTIFACTS.map((a) => {
              const isOk = unlocked.has(a.id);
              const ch = CHAPTER_BY_POLITY[a.polityId];
              return `
                <button type="button" class="vault-card ${isOk ? 'is-unlocked' : ''}" data-play-art="${a.id}" data-ch-id="${ch?.id ?? ''}">
                  <div class="flex-between">
                    <span style="font-size:28px;filter:${isOk ? 'none' : 'grayscale(1) opacity(0.5)'};">${a.icon}</span>
                    <span style="font-size:11px;font-weight:800;color:${isOk ? 'var(--ok)' : 'var(--accent-2)'};">
                      ${isOk ? '✓ 360° 細賞' : '去拼合 →'}
                    </span>
                  </div>
                  <div style="font-size:14px;font-weight:800;color:var(--ink);">${a.name}</div>
                  <div style="font-size:11.5px;font-weight:700;color:var(--gold);">${a.eraTag.split('·').slice(0, 2).join('·')}</div>
                  <div style="font-size:12px;line-height:1.5;color:var(--ink-muted);">${a.desc.slice(0, 44)}…</div>
                </button>
              `;
            }).join('')}

            ${UPCOMING_ARTIFACTS.map((u) => `
              <div class="vault-card is-upcoming">
                <div class="flex-between">
                  <span style="font-size:26px;filter:grayscale(1) opacity(0.45);">${u.icon}</span>
                  <span style="font-size:10.5px;font-weight:700;color:var(--ink-muted);">🔨 ${u.batchLabel}</span>
                </div>
                <div style="font-size:13.5px;font-weight:800;color:var(--ink);">${u.name}</div>
                <div style="font-size:11.5px;font-weight:700;color:var(--gold);">${u.eraLabel}</div>
                <div style="font-size:11.5px;line-height:1.48;color:var(--ink-muted);">${u.teaser}</div>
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
          // Jump straight to the chapter's 3D lab page (page index 3)
          store.recordPage(chId, 3);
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
