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
          <button id="deb-back" type="button" class="icon-btn">← 返輿圖</button>
          <div class="serif-title" style="font-weight:700;font-size:16px;letter-spacing:0.12em;">⚖️ 歷史思辨廳</div>
          <span class="font-mono" style="font-size:12px;color:var(--gold);">${Object.keys(store.progress.debateVotes).length}/${DEBATES.length} 已表態</span>
        </header>

        <div class="atlas-content thin-scroll" style="max-width:860px;">
          <div class="codex-card" style="font-size:13px;line-height:1.65;color:var(--ink-muted);">
            歷史唔止背年份，更重要係睇清唔同史家點解會有唔同解讀！選出你最信服嘅立場，解鎖史學界點評與出處。
          </div>

          ${DEBATES.map((d) => {
            const voted = store.progress.debateVotes[d.id];
            return `
              <article class="codex-card gold-bdr stack-md">
                <div>
                  <div class="font-mono" style="font-size:11.5px;color:var(--gold);">ERA ${d.era} · ${ERAS[d.era].name}</div>
                  <h2 class="serif-title" style="margin:4px 0 0;font-size:18px;font-weight:700;line-height:1.4;">${d.title}</h2>
                  <p style="margin:6px 0 0;font-size:13px;line-height:1.6;color:var(--ink-muted);">${d.context}</p>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
                  ${d.sides.map((s) => {
                    const isMine = voted === s.id;
                    return `
                      <button type="button" data-deb="${d.id}" data-side="${s.id}"
                        style="text-align:left;padding:12px;border-radius:14px;border:1.5px solid ${isMine ? 'var(--gold)' : 'var(--border-soft)'};background:${isMine ? 'rgba(228,183,96,0.14)' : 'var(--bg-2)'};display:flex;flex-direction:column;gap:5px;">
                        <div class="flex-between">
                          <span style="font-size:12.5px;font-weight:700;color:${isMine ? 'var(--gold)' : 'var(--ink)'};">${s.label}</span>
                          ${isMine ? '<span style="font-size:11px;font-weight:700;color:var(--gold);">✓ 你嘅立場</span>' : '<span style="font-size:11px;color:var(--ink-muted);">點擊支持</span>'}
                        </div>
                        <div style="font-size:13.5px;font-weight:700;">${s.thesis}</div>
                        <div style="font-size:12px;line-height:1.58;color:var(--ink-muted);">${s.evidence}</div>
                      </button>
                    `;
                  }).join('')}
                </div>

                ${voted ? `
                  <div style="padding:11px 13px;border-radius:12px;background:var(--bg-2);border-left:3px solid var(--ok);font-size:12.5px;line-height:1.65;">
                    <strong style="color:var(--ok);">📚 史學界綜合點評</strong>：${d.historianNote}
                    <div style="font-size:11.5px;color:var(--ink-muted);margin-top:4px;">參考書目：${d.source}</div>
                  </div>
                ` : ''}

                ${d.relatedChapterId ? `
                  <div class="flex-between">
                    <button type="button" data-dch="${d.relatedChapterId}" class="pill-chip is-gold">📖 深入閱讀相關章節 →</button>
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
