import { showToast, store } from '../state';
import type { HistoricalDebate } from '../types';

export interface DebatePageOpts {
  debate: HistoricalDebate;
  onOpenDebates: () => void;
}

export function mountDebatePage(container: HTMLElement, opts: DebatePageOpts): () => void {
  const { debate } = opts;

  function render(): void {
    const voted = store.progress.debateVotes[debate.id];

    container.innerHTML = `
      <div class="lab3d-head">
        <div class="lab3d-badge" style="color:var(--seg-coral);">⚖️ 史學思辨</div>
        <button id="dp-all-debates" type="button" class="pill-chip is-gold" style="padding:5px 11px;font-size:var(--fs-xs);">⚖️ 思辨目錄</button>
      </div>

      <div class="stack-md" style="padding:4px 16px 16px;">
        <div>
          <h2 class="serif-title" style="margin:0;font-size:var(--fs-2xl);font-weight:800;line-height:1.4;">${debate.title}</h2>
          <p style="margin:8px 0 0;font-size:var(--body-size);line-height:var(--body-lh);color:var(--ink-muted);">${debate.context}</p>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
          ${debate.sides.map((s) => {
            const isMine = voted === s.id;
            return `
              <button type="button" data-dp-side="${s.id}"
                class="select-row ${isMine ? 'is-active' : ''}"
                aria-pressed="${isMine}"
                style="padding:14px;background:${isMine ? 'var(--gold-soft)' : 'var(--bg-2)'};display:flex;flex-direction:column;gap:6px;">
                <div class="flex-between" style="width:100%;gap:8px;">
                  <span style="font-size:var(--fs-sm);font-weight:800;color:${isMine ? 'var(--gold)' : 'var(--ink)'};">${s.label}</span>
                  ${isMine ? '<span class="sel-badge">已選</span>' : ''}
                </div>
                <div style="font-size:var(--fs-md);font-weight:800;line-height:1.48;">${s.thesis}</div>
                <div style="font-size:calc(var(--body-size) * 0.9);line-height:1.68;color:var(--ink-muted);">${s.evidence}</div>
              </button>
            `;
          }).join('')}
        </div>

        ${voted ? `
          <div style="padding:13px 15px;border-radius:16px;background:var(--ok-soft);font-size:calc(var(--body-size) * 0.92);line-height:1.72;">
            <strong style="color:var(--ok);">史學界點評</strong>：${debate.historianNote}
            <div style="font-size:var(--fs-xs);color:var(--ink-muted);margin-top:6px;">參考書目：${debate.source}</div>
          </div>
        ` : `
          <div class="story-note" style="text-align:center;">
            揀選其中一方立場，即刻解鎖史學界點評同參考書目。
          </div>
        `}
      </div>
    `;

    container.querySelector('#dp-all-debates')?.addEventListener('click', () => opts.onOpenDebates());
    container.querySelectorAll<HTMLButtonElement>('[data-dp-side]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(12);
        store.voteDebate(debate.id, b.dataset.dpSide as 'A' | 'B');
        showToast('已記錄你嘅史觀立場並解鎖史家點評！');
        render();
      });
    });
  }

  render();
  return () => {};
}
