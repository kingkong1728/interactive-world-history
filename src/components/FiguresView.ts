import { FIGURES, FIGURE_MAP } from '../data/figures';
import { ERAS } from '../data/polities';
import { store } from '../state';
import type { EraNum } from '../types';

export interface FiguresViewOpts {
  onBack: () => void;
  onOpenChapter: (chapterId: string) => void;
  onRoleplayFigure: (figureName: string, promptHint: string) => void;
}

export function mountFiguresView(root: HTMLElement, opts: FiguresViewOpts): () => void {
  let filterEra: number = 0;

  function render(): void {
    const list = filterEra === 0 ? FIGURES : FIGURES.filter((f) => f.era === filterEra);
    root.innerHTML = `
      <div class="atlas-shell folio-next">
        <header class="top-bar">
          <button id="fig-back" type="button" class="icon-btn">← 返輿圖</button>
          <div class="serif-title" style="font-weight:700;font-size:16px;letter-spacing:0.12em;">👤 歷史人物圖鑑</div>
          <span class="font-mono" style="font-size:12px;color:var(--gold);">${list.length} 位</span>
        </header>

        <div class="atlas-content thin-scroll">
          <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;" class="thin-scroll">
            <button type="button" data-fe="0" class="pill-chip ${filterEra === 0 ? 'is-active' : ''}">全部時代</button>
            ${([1,2,3,4,5,6] as EraNum[]).map((e) => `
              <button type="button" data-fe="${e}" class="pill-chip ${filterEra === e ? 'is-active' : ''}">Era ${e} ${ERAS[e].name}</button>
            `).join('')}
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px;">
            ${list.map((f) => `
              <article class="codex-card gold-bdr stack-sm">
                <div class="flex-between" style="gap:8px;">
                  <div class="flex-row" style="gap:8px;">
                    <span style="width:40px;height:40px;border-radius:12px;background:var(--bg-2);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:20px;">${f.icon}</span>
                    <div>
                      <div class="serif-title" style="font-size:16.5px;font-weight:700;">${f.name}</div>
                      <div class="font-mono" style="font-size:11px;color:var(--gold);">${f.lifespan} · ${f.origin}</div>
                    </div>
                  </div>
                  <span class="pill-chip" style="font-size:11px;">E${f.era}</span>
                </div>

                <div style="font-size:12.5px;font-weight:700;color:var(--gold);">${f.role}</div>
                <p style="margin:0;font-size:13px;line-height:1.62;color:var(--ink-muted);">${f.bio}</p>
                <div style="padding:8px 10px;border-radius:10px;background:var(--bg-2);font-size:12px;line-height:1.55;">
                  <strong style="color:var(--accent);">轉折點</strong>：${f.turningPoint}
                </div>

                <div class="flex-row" style="gap:7px;padding-top:4px;flex-wrap:wrap;">
                  ${f.relatedChapterId ? `<button type="button" data-fch="${f.relatedChapterId}" class="pill-chip is-gold">📖 讀相關章節 →</button>` : ''}
                  <button type="button" data-frp="${f.id}" class="pill-chip is-active">🎭 同佢穿越對話</button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelector('#fig-back')!.addEventListener('click', () => opts.onBack());
    root.querySelectorAll<HTMLButtonElement>('[data-fe]').forEach((b) => {
      b.addEventListener('click', () => { store.haptic(8); filterEra = Number(b.dataset.fe); render(); });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-fch]').forEach((b) => {
      b.addEventListener('click', () => opts.onOpenChapter(b.dataset.fch!));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-frp]').forEach((b) => {
      b.addEventListener('click', () => {
        const f = FIGURE_MAP[b.dataset.frp!];
        if (f) opts.onRoleplayFigure(f.name, f.aiPromptHint);
      });
    });
  }

  render();
  return () => {};
}

export function openFigureModal(
  figureId: string,
  onRoleplay: (name: string, promptHint: string) => void
): void {
  const f = FIGURE_MAP[figureId];
  const dlg = document.getElementById('modal-figure') as HTMLDialogElement | null;
  if (!f || !dlg) return;
  store.haptic(10);

  dlg.innerHTML = `
    <div class="dialog-surface">
      <div class="dialog-header">
        <div>
          <div class="font-mono" style="font-size:11.5px;color:var(--gold);">ERA ${f.era} · ${f.lifespan} · ${f.origin}</div>
          <h3 id="dlg-figure-title" class="serif-title" style="margin:3px 0 0;font-size:20px;font-weight:700;">${f.icon} ${f.name}（${f.enName}）</h3>
        </div>
        <button type="button" id="mf-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;">✕</button>
      </div>
      <div class="dialog-body stack-md">
        <div style="font-size:13px;font-weight:700;color:var(--gold);">${f.role} — ${f.tagline}</div>
        <p style="margin:0;font-size:14px;line-height:1.72;">${f.bio}</p>
        <div class="codex-card" style="background:var(--bg);font-size:13px;line-height:1.65;">
          <strong style="color:var(--accent);">⚡ 歷史轉折點</strong>：${f.turningPoint}
        </div>
        <button type="button" id="mf-roleplay" class="enter-btn" style="width:100%;">
          🎭 開啟伴讀導師：同 ${f.name} 穿越對話 →
        </button>
      </div>
    </div>
  `;

  dlg.querySelector('#mf-close')!.addEventListener('click', () => dlg.close());
  dlg.querySelector('#mf-roleplay')!.addEventListener('click', () => {
    dlg.close();
    onRoleplay(f.name, f.aiPromptHint);
  });
  dlg.showModal();
}
