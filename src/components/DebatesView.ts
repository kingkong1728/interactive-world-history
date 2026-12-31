import { CHAPTER_MAP } from '../data/chapters';
import { DEBATES } from '../data/debates';
import { ERAS } from '../data/polities';
import { store } from '../state';
import type { EraNum } from '../types';

export interface DebatesViewOpts {
  onBack: () => void;
  onOpenChapter: (chapterId: string) => void;
}

const ERA_SHORT: Record<EraNum, string> = {
  1: '遠古',
  2: '古典',
  3: '中古',
  4: '大航海',
  5: '工業',
  6: '現代'
};

export function mountDebatesView(root: HTMLElement, opts: DebatesViewOpts): () => void {
  let filterEra = 0;

  function render(): void {
    const votedCount = Object.keys(store.progress.debateVotes).length;
    const list = filterEra === 0 ? DEBATES : DEBATES.filter((d) => d.era === filterEra);

    root.innerHTML = `
      <div class="atlas-shell folio-next">
        <header class="top-bar">
          <button id="deb-back" type="button" class="icon-btn">← 輿圖</button>
          <div class="serif-title" style="font-weight:700;font-size:var(--fs-lg);letter-spacing:0.12em;">思辨廳</div>
          <span class="font-mono" style="font-size:var(--fs-sm);color:var(--gold);">${votedCount}/${DEBATES.length}</span>
        </header>

        <div class="atlas-content thin-scroll" style="max-width:860px;">
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" data-de="0" class="pill-chip is-live ${filterEra === 0 ? 'is-active' : ''}" aria-pressed="${filterEra === 0}">全部</button>
            ${([1, 2, 3, 4, 5, 6] as EraNum[]).map((e) => `
              <button type="button" data-de="${e}" class="pill-chip is-live ${filterEra === e ? 'is-active' : ''}" aria-pressed="${filterEra === e}">${ERA_SHORT[e]}</button>
            `).join('')}
          </div>

          <div class="stack-sm">
            ${list.map((d) => {
              const voted = Boolean(store.progress.debateVotes[d.id]);
              return `
                <button type="button" data-open-deb="${d.relatedChapterId ?? ''}" class="select-row" style="padding:14px 15px;display:flex;flex-direction:column;gap:6px;">
                  <div class="flex-between" style="width:100%;gap:8px;">
                    <span class="font-mono" style="font-size:var(--fs-xs);font-weight:700;color:var(--gold);">E${d.era} · ${ERAS[d.era].name}</span>
                    <span style="font-size:var(--fs-xs);font-weight:700;white-space:nowrap;color:${voted ? 'var(--ok)' : 'var(--ink-muted)'};">${voted ? '已表態' : '→'}</span>
                  </div>
                  <div class="serif-title" style="font-size:var(--fs-lg);font-weight:700;line-height:1.42;color:var(--ink);text-align:left;">${d.title}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelector('#deb-back')!.addEventListener('click', () => opts.onBack());
    root.querySelectorAll<HTMLButtonElement>('[data-de]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(8);
        filterEra = Number(b.dataset.de);
        render();
      });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-open-deb]').forEach((b) => {
      b.addEventListener('click', () => {
        const chId = b.dataset.openDeb;
        if (!chId) return;
        store.haptic(10);
        const ch = CHAPTER_MAP[chId];
        const debIdx = ch ? ch.pages.findIndex((p) => p.kind === 'debate') : -1;
        if (debIdx >= 0) store.recordPage(chId, debIdx);
        opts.onOpenChapter(chId);
      });
    });
  }

  render();
  return () => {};
}
