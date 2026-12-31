import { FIGURES, FIGURE_MAP } from '../data/figures';
import { ERAS } from '../data/polities';
import { store } from '../state';
import type { EraNum } from '../types';

export interface FiguresViewOpts {
  onBack: () => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenFigure: (figureId: string) => void;
}

export function mountFiguresView(root: HTMLElement, opts: FiguresViewOpts): () => void {
  let filterEra: number = 0;

  const ERA_SHORT: Record<EraNum, string> = {
    1: '遠古',
    2: '古典',
    3: '中古',
    4: '大航海',
    5: '工業',
    6: '現代',
  };

  function render(): void {
    const list = filterEra === 0 ? FIGURES : FIGURES.filter((f) => f.era === filterEra);
    root.innerHTML = `
      <div class="atlas-shell folio-next">
        <header class="top-bar">
          <button id="fig-back" type="button" class="icon-btn">← 輿圖</button>
          <div class="serif-title" style="font-weight:700;font-size:var(--fs-lg);letter-spacing:0.12em;">人物圖鑑</div>
          <span class="font-mono" style="font-size:var(--fs-sm);color:var(--gold);">${list.length} 位</span>
        </header>

        <div class="atlas-content thin-scroll">
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" data-fe="0" class="pill-chip is-live ${filterEra === 0 ? 'is-active' : ''}" aria-pressed="${filterEra === 0}">全部</button>
            ${([1, 2, 3, 4, 5, 6] as EraNum[]).map((e) => `
              <button type="button" data-fe="${e}" class="pill-chip is-live ${filterEra === e ? 'is-active' : ''}" aria-pressed="${filterEra === e}">${ERA_SHORT[e]}</button>
            `).join('')}
          </div>

          <div class="fig-list-grid">
            ${list.map((f) => `
              <article class="codex-card gold-bdr fig-list-card" data-open-fig="${f.id}" tabindex="0" role="button" aria-label="檢視 ${f.name} 詳情">
                <img src="${f.portrait}" alt="${f.name}" loading="lazy" class="fig-list-thumb" />
                <div class="fig-list-body">
                  <div class="flex-between" style="gap:6px;">
                    <div class="serif-title truncate" style="font-size:var(--fs-lg);font-weight:800;">${f.name}</div>
                    <span class="pill-chip is-gold" style="font-size:var(--fs-xs);padding:2px 8px;flex-shrink:0;">E${f.era}</span>
                  </div>
                  <div class="font-mono truncate" style="font-size:var(--fs-xs);color:var(--gold);">${f.lifespan} · ${f.origin}</div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelector('#fig-back')!.addEventListener('click', () => opts.onBack());
    root.querySelectorAll<HTMLButtonElement>('[data-fe]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(8);
        filterEra = Number(b.dataset.fe);
        render();
      });
    });
    root.querySelectorAll<HTMLElement>('[data-open-fig]').forEach((card) => {
      const open = () => opts.onOpenFigure(card.dataset.openFig!);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  render();
  return () => {};
}

export function openFigureModal(
  figureId: string,
  onRoleplay: (name: string, promptHint: string) => void,
  onOpenChapter?: (chapterId: string) => void
): void {
  const f = FIGURE_MAP[figureId];
  const dlg = document.getElementById('modal-figure') as HTMLDialogElement | null;
  if (!f || !dlg) return;
  store.haptic(10);

  dlg.innerHTML = `
    <div class="dialog-surface">
      <div class="dialog-header">
        <div style="min-width:0;">
          <div class="font-mono" style="font-size:var(--fs-xs);color:var(--gold);">E${f.era} · ${f.lifespan} · ${f.origin}</div>
          <h3 id="dlg-figure-title" class="serif-title" style="margin:3px 0 0;font-size:var(--fs-xl);font-weight:700;">${f.name}（${f.enName}）</h3>
        </div>
        <button type="button" id="mf-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;flex-shrink:0;" aria-label="關閉">✕</button>
      </div>
      <div class="dialog-body stack-md">
        <div class="fig-modal-hero-wrap">
          <img src="${f.portrait}" alt="${f.name}" class="fig-modal-hero" />
        </div>
        <div style="font-size:var(--fs-md);font-weight:700;color:var(--gold);line-height:1.5;">${f.role} — ${f.tagline}</div>
        <p style="margin:0;font-size:var(--body-size);line-height:var(--body-lh);">${f.bio}</p>
        <div class="codex-card" style="background:var(--bg);font-size:calc(var(--body-size) * 0.9);line-height:1.7;">
          <strong style="color:var(--accent);">歷史轉折點</strong>：${f.turningPoint}
        </div>
        <div class="stack-sm">
          <button type="button" id="mf-roleplay" class="enter-btn" style="width:100%;">
            🎭 同 ${f.name} 對話 →
          </button>
          ${f.relatedChapterId && onOpenChapter ? `
            <button type="button" id="mf-chapter" class="icon-btn gold-edge" style="width:100%;padding:10px 14px;border-radius:12px;">
              📖 閱讀章節 →
            </button>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  dlg.querySelector('#mf-close')!.addEventListener('click', () => dlg.close());
  dlg.querySelector('#mf-roleplay')!.addEventListener('click', () => {
    dlg.close();
    onRoleplay(f.name, f.aiPromptHint);
  });
  dlg.querySelector('#mf-chapter')?.addEventListener('click', () => {
    dlg.close();
    if (f.relatedChapterId) onOpenChapter?.(f.relatedChapterId);
  });
  dlg.showModal();
}
