import { FIGURE_MAP } from '../data/figures';
import type { ChapterPage } from '../types';

export interface StoryPageOpts {
  page: ChapterPage;
  storyNumber: number;
  storyTotal: number;
  onOpenFigure: (figureId: string) => void;
  onJumpThread: (threadId: string, polityId: string) => void;
}

export function mountStoryPage(container: HTMLElement, opts: StoryPageOpts): () => void {
  const { page, storyNumber, storyTotal } = opts;
  const figures = (page.figureIds ?? [])
    .map((fid) => FIGURE_MAP[fid])
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  container.innerHTML = `
    <div class="story-head">
      <div class="story-badge">故事 ${storyNumber}/${storyTotal}</div>
      <div class="story-meta">${page.sublabel}</div>
    </div>

    ${figures.length ? `
      <div class="story-figures">
        ${figures.map((f) => `<button type="button" data-fig="${f.id}" class="fig-chip"><img src="${f.portrait}" alt="" class="fig-chip-avatar" loading="lazy" /><span>${f.name}</span></button>`).join('')}
      </div>
    ` : ''}

    ${page.art ? `
      <div class="story-bleed">
        <div class="story-fade-top"></div>
        <img src="${page.art}" alt="${page.artCaption ?? page.heading}" draggable="false" />
        <div class="story-fade-bot"></div>
      </div>
    ` : ''}

    <div class="story-copy">
      <h2 class="story-title">${page.heading}</h2>

      ${page.paragraphs?.length ? `
        <div class="story-prose">
          ${page.paragraphs.map((p) => `<p>${p}</p>`).join('')}
        </div>
      ` : ''}

      ${page.callout ? `
        <div class="story-note">
          <strong>${page.callout.title}</strong>：${page.callout.body}
        </div>
      ` : ''}

      ${page.crossLinks?.length ? `
        <div style="display:flex;flex-wrap:wrap;gap:7px;padding-top:2px;">
          ${page.crossLinks.map((cl) => `
            <button type="button" data-cl-th="${cl.threadId}" data-cl-pol="${cl.polityId}" class="pill-chip is-gold">${cl.label}</button>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;

  container.querySelectorAll<HTMLButtonElement>('[data-fig]').forEach((b) => {
    b.addEventListener('click', () => opts.onOpenFigure(b.dataset.fig!));
  });
  container.querySelectorAll<HTMLButtonElement>('[data-cl-th]').forEach((b) => {
    b.addEventListener('click', () => opts.onJumpThread(b.dataset.clTh!, b.dataset.clPol!));
  });

  return () => {};
}
