import { DEBATES } from '../data/debates';
import { ERAS } from '../data/polities';
import { showToast, store } from '../state';

export interface DebatesViewOpts {
  onBack: () => void;
  onOpenChapter: (chapterId: string) => void;
}

export function mountDebatesView(root: HTMLElement, opts: DebatesViewOpts): () => void {
  function render(): void {
    root.innerHTML = `
      <div class="atlas-shell folio-next">
        <header class="top-bar">
          <button id="deb-back" type="button" class="icon-btn">← 輿圖</button>
          <div class="serif-title" style="font-weight:700;font-size:var(--fs-lg);letter-spacing:0.12em;">思辨廳</div>
          <span class="font-mono" style="font-size:var(--fs-sm);color:var(--gold);">${Object.keys(store.progress.debateVotes).length}/${DEBATES.length}</span>
        </header>

        <div class="atlas-content thin-scroll" style="max-width:860px;">
          ${DEBATES.map((d) => {
            const voted = store.progress.debateVotes[d.id];
            return `
              <article class="codex-card gold-bdr stack-md">
                <div>
                  <div class="font-mono" style="font-size:var(--fs-xs);color:var(--gold);">E${d.era} · ${ERAS[d.era].name}</div>
                  <h2 class="serif-title" style="margin:4px 0 0;font-size:var(--fs-xl);font-weight:700;line-height:1.4;">${d.title}</h2>
                  <p style="margin:6px 0 0;font-size:calc(var(--body-size) * 0.9);line-height:1.68;color:var(--ink-muted);">${d.context}</p>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
                  ${d.sides.map((s) => {
                    const isMine = voted === s.id;
                    return `
                      <button type="button" data-deb="${d.id}" data-side="${s.id}"
                        class="select-row ${isMine ? 'is-active' : ''}"
                        aria-pressed="${isMine}"
                        style="padding:12px;background:${isMine ? 'var(--gold-soft)' : 'var(--bg)'};display:flex;flex-direction:column;gap:5px;">
                        <div class="flex-between" style="width:100%;gap:8px;">
                          <span style="font-size:var(--fs-sm);font-weight:700;color:${isMine ? 'var(--gold)' : 'var(--ink)'};">${s.label}</span>
                          ${isMine ? '<span class="sel-badge">已選</span>' : ''}
                        </div>
                        <div style="font-size:var(--fs-md);font-weight:700;">${s.thesis}</div>
                        <div style="font-size:var(--fs-sm);line-height:1.62;color:var(--ink-muted);">${s.evidence}</div>
                      </button>
                    `;
                  }).join('')}
                </div>

                ${voted ? `
                  <div style="padding:11px 13px;border-radius:12px;background:var(--ok-soft);font-size:calc(var(--body-size) * 0.9);line-height:1.7;">
                    <strong style="color:var(--ok);">史學界點評</strong>：${d.historianNote}
                    <div style="font-size:var(--fs-xs);color:var(--ink-muted);margin-top:4px;">參考書目：${d.source}</div>
                  </div>
                ` : ''}

                ${d.relatedChapterId ? `
                  <div class="flex-between">
                    <button type="button" data-dch="${d.relatedChapterId}" class="pill-chip is-gold">📖 閱讀相關章節 →</button>
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    root.querySelector('#deb-back')!.addEventListener('click', () => opts.onBack());
    root.querySelectorAll<HTMLButtonElement>('[data-deb]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(12);
        store.voteDebate(b.dataset.deb!, b.dataset.side as 'A' | 'B');
        showToast('已記錄你嘅史觀立場並解鎖史家點評！');
        render();
      });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-dch]').forEach((b) => {
      b.addEventListener('click', () => opts.onOpenChapter(b.dataset.dch!));
    });
  }

  render();
  return () => {};
}
