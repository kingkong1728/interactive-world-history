import { showToast, store } from '../state';
import type { Chapter, QuizQuestion } from '../types';

export interface QuizPageOpts {
  chapter: Chapter;
  onJumpStory: () => void;
}

/**
 * Fun-only single-question quiz matching 《互動物理學》 layout:
 * - Strictly fun historical trivia (zero academic/deep-research track toggle!)
 * - 1..N circular question dots + redraw shuffle button
 * - Borderless elevated rounded option cards with radio indicators
 * - Single-row bottom action bar: 💡 hint + 🧭 jump to story + 核對答案 + 下一題 →
 */
export function mountQuizPage(container: HTMLElement, opts: QuizPageOpts): () => void {
  const { chapter } = opts;
  let order: QuizQuestion[] = [...chapter.quiz];
  let qIdx = 0;
  let picked: Record<number, number> = {};
  let checked: Record<number, boolean> = {};
  let hintOpen = false;
  const mastered = new Set<number>();

  function shuffleQuestions(): void {
    const copy = [...chapter.quiz];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    order = copy;
    qIdx = 0;
    picked = {};
    checked = {};
    hintOpen = false;
    mastered.clear();
    store.haptic(10);
    render();
  }

  function render(): void {
    const q = order[qIdx];
    const sel = picked[qIdx];
    const isChecked = !!checked[qIdx];
    const allChecked = order.every((_, i) => checked[i]);

    container.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-top-row">
          <div class="quiz-title-badge">🎲 趣味測驗</div>
          <span class="quiz-mastered">累計已掌握 ${mastered.size} / ${order.length}</span>
        </div>

        <div class="quiz-dots-row">
          ${order.map((item, i) => {
            const isCur = i === qIdx;
            const isOk = checked[i] && picked[i] === item.answer;
            const isBad = checked[i] && picked[i] !== item.answer;
            const cls = isCur ? 'is-cur' : isOk ? 'is-ok' : isBad ? 'is-bad' : '';
            return `<button type="button" data-qdot="${i}" class="quiz-dot ${cls}">${i + 1}</button>`;
          }).join('')}
          <button id="q-redraw" type="button" class="quiz-redraw-btn">🔄 重抽 ${order.length} 題</button>
        </div>

        <div class="quiz-question">${q.q}</div>

        <div class="quiz-opts">
          ${q.options.map((opt, oi) => {
            const isSel = sel === oi;
            let cls = '';
            if (isSel && !isChecked) cls = 'is-sel';
            else if (isChecked && oi === q.answer) cls = 'is-ok';
            else if (isChecked && isSel && oi !== q.answer) cls = 'is-bad';
            return `
              <button type="button" data-opt="${oi}" class="quiz-opt ${cls}">
                <span class="q-radio"></span>
                <span>${String.fromCharCode(65 + oi)}. ${opt}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="quiz-actions">
          <button id="q-hint" type="button" class="quiz-icon-btn" title="趣味提示">💡</button>
          <button id="q-jump" type="button" class="quiz-icon-btn" title="返回故事重溫">🧭</button>
          <button id="q-check" type="button" class="quiz-check-btn ${sel !== undefined && !isChecked ? 'is-ready' : ''}">
            ${isChecked ? '已核對' : '核對答案'}
          </button>
          <button id="q-next" type="button" class="quiz-next-btn">下一題 →</button>
        </div>

        ${hintOpen && !isChecked ? `
          <div class="quiz-feedback is-hint">💡 提示：${q.hint}</div>
        ` : ''}

        ${isChecked ? `
          <div class="quiz-feedback ${sel === q.answer ? 'is-ok' : 'is-bad'}">
            <strong style="color:${sel === q.answer ? 'var(--ok)' : 'var(--accent)'};">
              ${sel === q.answer ? '✓ 答啱喇！' : '✕ 差少少！'}
            </strong> ${q.explain}
          </div>
        ` : ''}

        ${allChecked ? `
          <div class="unlock-card" style="margin-top:4px;">
            <div style="font-size:13.5px;font-weight:800;color:var(--gold);">${chapter.trivia.title}</div>
            <div style="font-size:13px;line-height:1.65;color:var(--ink-muted);">${chapter.trivia.body}</div>
          </div>
        ` : ''}

        <details style="margin-top:4px;background:var(--bg-2);border-radius:14px;padding:10px 13px;">
          <summary style="font-size:12px;font-weight:700;color:var(--ink-muted);cursor:pointer;">📚 本章參考書目核對（點擊展開）</summary>
          <ul style="margin:8px 0 0;padding-left:18px;font-size:12px;line-height:1.65;color:var(--ink-muted);">
            ${chapter.bibliography.map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </details>
      </div>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-qdot]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(8);
        qIdx = Number(b.dataset.qdot);
        hintOpen = false;
        render();
      });
    });

    container.querySelector('#q-redraw')?.addEventListener('click', shuffleQuestions);

    container.querySelectorAll<HTMLButtonElement>('[data-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        if (checked[qIdx]) return;
        store.haptic(8);
        picked[qIdx] = Number(b.dataset.opt);
        render();
      });
    });

    container.querySelector('#q-hint')?.addEventListener('click', () => {
      store.haptic(8);
      hintOpen = !hintOpen;
      render();
    });

    container.querySelector('#q-jump')?.addEventListener('click', () => opts.onJumpStory());

    container.querySelector('#q-check')?.addEventListener('click', () => {
      if (picked[qIdx] === undefined || checked[qIdx]) return;
      store.haptic(14);
      checked[qIdx] = true;
      if (picked[qIdx] === q.answer) mastered.add(qIdx);
      if (order.every((_, i) => checked[i])) {
        store.completeChapter(chapter.id, mastered.size);
        showToast(`🎉 趣味測驗完成！答啱 ${mastered.size} / ${order.length} 題，解鎖歷史冷知識彩蛋！`);
      }
      render();
    });

    container.querySelector('#q-next')?.addEventListener('click', () => {
      store.haptic(8);
      qIdx = (qIdx + 1) % order.length;
      hintOpen = false;
      render();
    });
  }

  render();
  return () => {};
}
