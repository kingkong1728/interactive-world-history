import { showToast, store } from '../state';
import type { Chapter, QuizQuestion } from '../types';

export interface QuizPageOpts {
  chapter: Chapter;
  onReviewStory: (storyIdx: number) => void;
}

function findBestStoryIndex(chapter: Chapter, q: QuizQuestion, fallbackIdx: number): number {
  const stories = chapter.pages.filter((p) => p.kind === 'story');
  if (!stories.length) return 0;

  const queryText = `${q.q} ${q.hint} ${q.explain}`.replace(/[\s，。？！、：；「」『』（）()—·,.?!:;'"]/g, '');
  const bigrams = new Set<string>();
  for (let i = 0; i < queryText.length - 1; i++) {
    bigrams.add(queryText.slice(i, i + 2));
  }

  let bestIdx = -1;
  let bestScore = 0;
  stories.forEach((p, idx) => {
    const body = `${p.sublabel} ${p.heading} ${(p.paragraphs ?? []).join(' ')} ${p.callout?.body ?? ''}`;
    let score = 0;
    bigrams.forEach((bg) => {
      if (body.includes(bg)) score++;
    });
    if (score > bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
  });

  return bestScore > 0 ? bestIdx : (fallbackIdx % stories.length);
}

/**
 * Fun-only single-question quiz matching 《互動物理學》 layout:
 * - Strictly fun historical trivia (zero academic/deep-research track toggle!)
 * - 1..N circular question dots
 * - Borderless elevated rounded option cards with radio indicators
 * - Single-row bottom action bar: 💡 hint + 🧭 story review popup + 核對答案 + 下一題 →
 */
export function mountQuizPage(container: HTMLElement, opts: QuizPageOpts): () => void {
  const { chapter } = opts;
  const order: QuizQuestion[] = chapter.quiz;
  let qIdx = 0;
  const picked: Record<number, number> = {};
  const checked: Record<number, boolean> = {};
  let hintOpen = false;
  const mastered = new Set<number>();

  function render(): void {
    const q = order[qIdx];
    const sel = picked[qIdx];
    const isChecked = !!checked[qIdx];
    const allChecked = order.every((_, i) => checked[i]);

    container.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-top-row">
          <div class="quiz-title-badge">🎲 趣味測驗</div>
          <span class="quiz-mastered">${mastered.size} / ${order.length}</span>
        </div>

        <div class="quiz-dots-row">
          ${order.map((item, i) => {
            const isCur = i === qIdx;
            const isOk = checked[i] && picked[i] === item.answer;
            const isBad = checked[i] && picked[i] !== item.answer;
            const cls = isCur ? 'is-cur' : isOk ? 'is-ok' : isBad ? 'is-bad' : '';
            return `<button type="button" data-qdot="${i}" class="quiz-dot ${cls}">${i + 1}</button>`;
          }).join('')}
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
          <button id="q-hint" type="button" class="quiz-icon-btn" title="趣味提示" aria-label="趣味提示">💡</button>
          <button id="q-jump" type="button" class="quiz-icon-btn" title="查看相關故事" aria-label="查看相關故事">🧭</button>
          <button id="q-check" type="button" class="quiz-check-btn ${sel !== undefined && !isChecked ? 'is-ready' : ''}">
            ${isChecked ? '已核對' : '核對答案'}
          </button>
          <button id="q-next" type="button" class="quiz-next-btn">下一題 →</button>
        </div>

        ${hintOpen && !isChecked ? `
          <div class="quiz-feedback is-hint">💡 ${q.hint}</div>
        ` : ''}

        ${isChecked ? `
          <div class="quiz-feedback ${sel === q.answer ? 'is-ok' : 'is-bad'}">
            <strong style="color:${sel === q.answer ? 'var(--ok)' : 'var(--accent)'};">
              ${sel === q.answer ? '答啱喇！' : '差少少！'}
            </strong> ${q.explain}
          </div>
        ` : ''}

        ${allChecked ? `
          <div class="unlock-card" style="margin-top:4px;">
            <div style="font-size:var(--fs-md);font-weight:800;color:var(--gold);">${chapter.trivia.title}</div>
            <div style="font-size:calc(var(--body-size) * 0.9);line-height:1.7;color:var(--ink-muted);">${chapter.trivia.body}</div>
          </div>
        ` : ''}

        <details style="margin-top:4px;background:var(--bg-2);border-radius:14px;padding:10px 13px;">
          <summary style="font-size:var(--fs-sm);font-weight:700;color:var(--ink-muted);cursor:pointer;">📚 參考書目</summary>
          <ul style="margin:8px 0 0;padding-left:18px;font-size:var(--fs-sm);line-height:1.68;color:var(--ink-muted);">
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

    container.querySelector('#q-jump')?.addEventListener('click', () => {
      store.haptic(8);
      opts.onReviewStory(findBestStoryIndex(chapter, q, qIdx));
    });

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
