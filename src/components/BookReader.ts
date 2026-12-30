import { CHAPTER_MAP } from '../data/chapters';
import { FIGURE_MAP } from '../data/figures';
import { showToast, store } from '../state';
import { mountInteractiveLab } from './InteractiveLabs';

export interface BookReaderOpts {
  chapterId: string;
  onBackAtlas: () => void;
  onJumpThread: (threadId: string, polityId: string) => void;
  onOpenFigure: (figureId: string) => void;
  onOpenToolbox: () => void;
  onOpenTutor: (chapterContext: string) => void;
  onOpenSettings: () => void;
}

export function mountBookReader(root: HTMLElement, opts: BookReaderOpts): () => void {
  const ch = CHAPTER_MAP[opts.chapterId];
  if (!ch) {
    opts.onBackAtlas();
    return () => {};
  }

  let pageIdx = Math.min(store.progress.lastPageMap[ch.id] ?? 0, ch.pages.length - 1);
  let activeHs = 0;
  let turnDir: 'next' | 'prev' = 'next';
  const quizAnswers: Record<number, number> = {};
  let quizSubmitted = false;

  function render(): void {
    store.recordPage(ch.id, pageIdx);
    const page = ch.pages[pageIdx];
    const total = ch.pages.length;
    const isCompleted = store.progress.completedChapters.includes(ch.id);

    root.innerHTML = `
      <div class="atlas-shell">
        <!-- Minimalist Single-Row Top Bar -->
        <header class="top-bar">
          <button id="rd-back" type="button" class="icon-btn">← 輿圖</button>
          <div style="text-align:center;min-width:0;flex:1;padding:0 6px;">
            <div class="truncate" style="font-size:11.5px;font-weight:700;color:var(--gold);">${ch.regionLabel} · ${ch.yearLabel}</div>
            <div class="truncate" style="font-size:13px;font-weight:700;">${ch.title}</div>
          </div>
          <div class="flex-row" style="gap:5px;">
            <button id="rd-tutor" type="button" class="icon-btn gold-edge" title="伴讀導師">✨ 問史</button>
            <button id="rd-toolbox" type="button" class="icon-btn" title="中西年表">🧭</button>
            <button id="rd-settings" type="button" class="icon-btn" title="字體與主題">⚙️</button>
          </div>
        </header>

        <!-- Chapter Reader Scroll Area (Single-Page Mobile / 2-Page Spread iPad/Desktop!) -->
        <div id="rd-scroll" class="reader-scroll thin-scroll">
          <div class="book-stage spread-grid ${turnDir === 'next' ? 'folio-next' : 'folio-prev'}">

            <!-- LEFT PAGE OF SPREAD (Independent Unobstructed Artwork per Page — Museum Detail Tabs Below) -->
            <div class="spread-left">
              ${page.kind === 'hero' ? `
                <div class="hero-wrap">
                  <img src="${page.art}" alt="${page.artCaption}" />
                  <div style="position:absolute;inset:auto 0 0 0;height:36px;background:linear-gradient(180deg,transparent,var(--bg));pointer-events:none;"></div>
                </div>
                <div style="padding:0 16px;margin-top:-6px;position:relative;z-index:12;">
                  <div class="codex-card gold-bdr stack-sm" style="padding:11px 13px;box-shadow:0 8px 24px rgba(0,0,0,0.26);gap:8px;">
                    <div class="flex-between" style="gap:8px;">
                      <span style="font-size:11.5px;font-weight:700;color:var(--gold);letter-spacing:0.06em;">🖼️ 畫作細節考據</span>
                      <span style="font-size:11px;color:var(--ink-muted);">點擊切換解讀</span>
                    </div>
                    <div class="exhibit-tabs">
                      ${ch.hotspots.map((h, i) => `
                        <button type="button" data-hs="${i}" class="pill-chip ${i === activeHs ? 'is-active' : ''}" style="font-size:11.5px;padding:4px 10px;">
                          ${h.title.replace(/（[^）]*）/g, '')}
                        </button>
                      `).join('')}
                    </div>
                    <div style="font-size:12.5px;line-height:1.6;">
                      <strong style="color:var(--gold);">${ch.hotspots[activeHs].title}</strong>：${ch.hotspots[activeHs].desc}
                    </div>
                  </div>
                </div>
              ` : `
                <div style="padding:16px 16px 0;" class="stack-md">
                  <figure class="page-art-figure">
                    <div class="page-art-wrap">
                      <img src="${page.art}" alt="${page.artCaption}" />
                    </div>
                    <figcaption class="page-art-caption">
                      <div class="font-mono" style="font-size:11px;color:var(--gold);letter-spacing:0.06em;">${page.sublabel}</div>
                      <div style="font-size:12.5px;line-height:1.52;color:var(--ink-muted);margin-top:3px;">${page.artCaption}</div>
                    </figcaption>
                  </figure>
                  ${page.kind === 'lab' ? `
                    <div class="codex-card" style="font-size:12.5px;line-height:1.6;color:var(--ink-muted);">
                      <strong style="color:var(--gold);">🔬 實驗室玩法</strong>：${ch.labSubtitle}
                    </div>
                  ` : ''}
                  ${page.kind === 'quiz' ? `
                    <div class="codex-card gold-bdr stack-sm">
                      <div style="font-size:12.5px;font-weight:700;color:var(--gold);">📚 本章權威學術書目核對</div>
                      <ul style="margin:0;padding-left:18px;font-size:12px;line-height:1.65;color:var(--ink-muted);">
                        ${ch.bibliography.map((b) => `<li>${b}</li>`).join('')}
                      </ul>
                    </div>
                  ` : ''}
                </div>
              `}
            </div>

            <!-- RIGHT PAGE OF SPREAD (Story Prose / Interactive Lab / Quiz) -->
            <div class="spread-right" style="padding:18px 18px 12px;">
              <div class="stack-md">
                <div>
                  <div class="flex-between" style="font-size:11.5px;font-family:var(--font-mono);color:var(--gold);margin-bottom:5px;">
                    <span>${page.sublabel}</span>
                    <span>第 ${pageIdx + 1} / ${total} 頁</span>
                  </div>
                  <h1 class="serif-title" style="margin:0;font-size:23px;font-weight:900;line-height:1.38;">${page.heading}</h1>
                </div>

                ${page.paragraphs ? `
                  <div class="story-prose">
                    ${page.paragraphs.map((p, idx) => `<p class="${page.kind === 'hero' && idx === 0 ? 'drop-cap' : ''}">${p}</p>`).join('')}
                  </div>
                ` : ''}

                ${page.figureIds?.length ? `
                  <div class="codex-card stack-sm" style="padding:11px 13px;">
                    <div style="font-size:12px;font-weight:700;color:var(--ink-muted);">👤 本章關鍵歷史人物（點擊開人物圖鑑）</div>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;">
                      ${page.figureIds.map((fid) => {
                        const f = FIGURE_MAP[fid];
                        return f ? `<button type="button" data-fig="${f.id}" class="fig-chip">${f.icon} ${f.name} · ${f.role}</button>` : '';
                      }).join('')}
                    </div>
                  </div>
                ` : ''}

                ${page.callout ? `
                  <div class="codex-card ${page.callout.tone === 'accent' ? '' : 'gold-bdr'}" style="border-left:3.5px solid ${page.callout.tone === 'accent' ? 'var(--accent)' : 'var(--gold)'};font-size:13px;line-height:1.68;">
                    <div style="font-weight:700;color:${page.callout.tone === 'accent' ? 'var(--accent)' : 'var(--gold)'};margin-bottom:4px;">${page.callout.title}</div>
                    <div style="color:var(--ink-muted);">${page.callout.body}</div>
                  </div>
                ` : ''}

                ${page.crossLinks?.length ? `
                  <div class="codex-card gold-bdr stack-sm">
                    <div style="font-size:12.5px;font-weight:700;color:var(--gold);">🔗 跨地區連鎖脈絡：一撳跳返時代輿圖睇對岸局勢</div>
                    <div style="display:flex;flex-wrap:wrap;gap:7px;">
                      ${page.crossLinks.map((cl) => `
                        <button type="button" data-cl-th="${cl.threadId}" data-cl-pol="${cl.polityId}" class="pill-chip is-gold">${cl.label}</button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                ${page.kind === 'lab' ? `<div id="lab-mount"></div>` : ''}

                ${page.kind === 'quiz' ? renderQuizHTML(isCompleted) : ''}
              </div>
            </div>

          </div>
        </div>

        <!-- Floating Bottom Pill Footer (《互動物理學》 Minimalist Pattern) -->
        <div class="float-footer-wrap">
          <div class="foot-pill">
            <button id="rd-prev" type="button" ${pageIdx === 0 ? 'disabled' : ''}>‹ 上頁</button>
            <span class="foot-page-badge">p.${pageIdx + 1} / ${total}</span>
            <button id="rd-next" type="button" class="pill-next">
              ${pageIdx === total - 1 ? '完成返輿圖 ✓' : '下頁 ›'}
            </button>
          </div>
        </div>
      </div>
    `;

    // Mount Interactive Lab if on Lab page
    if (page.kind === 'lab') {
      const labEl = root.querySelector('#lab-mount') as HTMLElement;
      mountInteractiveLab(labEl, ch.labType);
    }

    // Silently preload next page's independent artwork for instant page flips
    const nextPg = ch.pages[pageIdx + 1];
    if (nextPg?.art) {
      const pre = new Image();
      pre.src = nextPg.art;
    }

    // Wire Hotspot Pins
    root.querySelectorAll<HTMLButtonElement>('[data-hs]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(10);
        activeHs = Number(b.dataset.hs);
        render();
      });
    });

    // Wire Figure Medallions
    root.querySelectorAll<HTMLButtonElement>('[data-fig]').forEach((b) => {
      b.addEventListener('click', () => opts.onOpenFigure(b.dataset.fig!));
    });

    // Wire Cross-Border Map Jumps
    root.querySelectorAll<HTMLButtonElement>('[data-cl-th]').forEach((b) => {
      b.addEventListener('click', () => opts.onJumpThread(b.dataset.clTh!, b.dataset.clPol!));
    });

    // Wire Quiz Interactions
    root.querySelectorAll<HTMLButtonElement>('[data-q-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        if (quizSubmitted) return;
        store.haptic(10);
        quizAnswers[Number(b.dataset.qIdx)] = Number(b.dataset.optIdx);
        render();
      });
    });
    root.querySelector('#btn-submit-quiz')?.addEventListener('click', () => {
      store.haptic(16);
      quizSubmitted = true;
      let correct = 0;
      ch.quiz.forEach((q, idx) => { if (quizAnswers[idx] === q.answer) correct++; });
      store.completeChapter(ch.id, correct);
      showToast(`🎉 測驗完成！答啱 ${correct} / ${ch.quiz.length} 題，已解鎖歷史彩蛋！`);
      render();
    });

    // Navigation buttons
    root.querySelector('#rd-back')!.addEventListener('click', () => opts.onBackAtlas());
    root.querySelector('#rd-toolbox')!.addEventListener('click', () => opts.onOpenToolbox());
    root.querySelector('#rd-settings')!.addEventListener('click', () => opts.onOpenSettings());
    root.querySelector('#rd-tutor')!.addEventListener('click', () => {
      opts.onOpenTutor(`目前章節：《${ch.title}》（${ch.yearLabel}，${ch.regionLabel}）`);
    });

    root.querySelector('#rd-prev')!.addEventListener('click', () => goPage(-1));
    root.querySelector('#rd-next')!.addEventListener('click', () => {
      if (pageIdx === total - 1) {
        store.completeChapter(ch.id);
        opts.onBackAtlas();
      } else {
        goPage(1);
      }
    });
  }

  function renderQuizHTML(isCompleted: boolean): string {
    const answeredAll = ch.quiz.every((_, i) => typeof quizAnswers[i] === 'number');
    let score = 0;
    if (quizSubmitted) ch.quiz.forEach((q, i) => { if (quizAnswers[i] === q.answer) score++; });

    return `
      <div class="stack-md">
        ${ch.quiz.map((q, qi) => `
          <div class="codex-card stack-sm">
            <div style="font-size:14px;font-weight:700;line-height:1.55;">Q${qi + 1}. ${q.q}</div>
            <div class="stack-sm" style="gap:6px;">
              ${q.options.map((opt, oi) => {
                const picked = quizAnswers[qi] === oi;
                let border = picked ? 'var(--gold)' : 'var(--border-soft)';
                let bg = picked ? 'rgba(228,183,96,0.14)' : 'var(--bg-2)';
                if (quizSubmitted) {
                  if (oi === q.answer) { border = 'var(--ok)'; bg = 'rgba(88,200,148,0.18)'; }
                  else if (picked) { border = 'var(--accent)'; bg = 'rgba(217,88,67,0.18)'; }
                }
                return `
                  <button type="button" data-q-idx="${qi}" data-opt-idx="${oi}" style="text-align:left;padding:9px 12px;border-radius:11px;border:1px solid ${border};background:${bg};font-size:13px;line-height:1.5;">
                    ${String.fromCharCode(65 + oi)}. ${opt}
                  </button>
                `;
              }).join('')}
            </div>
            ${quizSubmitted ? `
              <div style="font-size:12.5px;line-height:1.6;padding:8px 10px;border-radius:10px;background:var(--bg-2);color:var(--ink-muted);">
                <strong style="color:${quizAnswers[qi] === q.answer ? 'var(--ok)' : 'var(--accent)'};">
                  ${quizAnswers[qi] === q.answer ? '✓ 答啱！' : '✕ 參考解析：'}
                </strong>${q.explain}
              </div>
            ` : ''}
          </div>
        `).join('')}

        ${!quizSubmitted ? `
          <button id="btn-submit-quiz" type="button" class="enter-btn" ${answeredAll ? '' : 'style="opacity:0.65;"'}>
            提交答案並解鎖歷史冷知識彩蛋 ✨
          </button>
        ` : `
          <div class="codex-card gold-bdr stack-sm" style="background:linear-gradient(145deg,rgba(228,183,96,0.14),rgba(88,200,148,0.08));">
            <div class="flex-between">
              <span style="font-size:13.5px;font-weight:700;color:var(--gold);">${ch.trivia.title}</span>
              <span class="font-mono" style="font-size:12px;color:var(--ok);">得分 ${score}/${ch.quiz.length}</span>
            </div>
            <div style="font-size:13px;line-height:1.68;">${ch.trivia.body}</div>
          </div>
        `}

        ${!quizSubmitted && isCompleted ? `
          <div class="codex-card" style="font-size:12.5px;color:var(--ok);">
            ✓ 你之前已經完成過呢一章！重新作答可以再溫習一次。
          </div>
        ` : ''}
      </div>
    `;
  }

  function goPage(delta: number): void {
    const next = pageIdx + delta;
    if (next < 0 || next >= ch.pages.length) return;
    store.haptic(10);
    turnDir = delta > 0 ? 'next' : 'prev';
    pageIdx = next;
    render();
    (root.querySelector('#rd-scroll') as HTMLElement | null)?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Keyboard arrow turning & swipe gesture
  const onKey = (e: KeyboardEvent) => {
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') goPage(1);
    else if (e.key === 'ArrowLeft') goPage(-1);
  };
  let touchX = 0;
  let touchY = 0;
  const onTouchStart = (e: TouchEvent) => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0) goPage(1);
      else goPage(-1);
    }
  };

  window.addEventListener('keydown', onKey);
  root.addEventListener('touchstart', onTouchStart, { passive: true });
  root.addEventListener('touchend', onTouchEnd, { passive: true });

  render();

  return () => {
    window.removeEventListener('keydown', onKey);
    root.removeEventListener('touchstart', onTouchStart);
    root.removeEventListener('touchend', onTouchEnd);
  };
}
