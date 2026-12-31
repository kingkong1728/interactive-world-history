import { APP_VERSION, checkAndUpdateApp } from '../engine/appUpdate';
import { CHAPTERS } from '../data/chapters';
import { ERAS, POLITY_MAP, THREADS } from '../data/polities';
import { showToast, store } from '../state';
import type { Chapter, ChapterPage, EraNum, FontScale, ThemeMode } from '../types';

// =========================================================================
// 1. CROSS-REGIONAL THREADS OVERVIEW MODAL
// =========================================================================
export function openThreadsModal(onJump: (tid: string, polityId?: string) => void): void {
  const dlg = document.getElementById('modal-threads') as HTMLDialogElement | null;
  if (!dlg) return;
  store.haptic(10);

  dlg.innerHTML = `
    <div class="dialog-surface">
      <div class="dialog-header">
        <h3 id="dlg-threads-title" class="serif-title" style="margin:0;font-size:var(--fs-xl);font-weight:700;">貫穿脈絡</h3>
        <button type="button" id="mth-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;" aria-label="關閉">✕</button>
      </div>
      <div class="dialog-body stack-sm">
        ${Object.values(THREADS).map((th) => `
          <button type="button" data-mth="${th.id}" class="select-row" style="padding:12px 13px;display:flex;flex-direction:column;gap:5px;">
            <div class="flex-between" style="width:100%;gap:8px;">
              <span style="font-size:var(--fs-md);font-weight:700;color:var(--gold);">${th.name}</span>
              <span class="font-mono" style="font-size:var(--fs-xs);color:var(--ink-muted);">E${th.era}</span>
            </div>
            <div style="font-size:var(--fs-xs);font-weight:700;color:var(--ink-muted);">
              ${th.nodes.map((id) => POLITY_MAP[id] ? POLITY_MAP[id].icon + POLITY_MAP[id].short : '').filter(Boolean).join(' · ')} →
            </div>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  dlg.querySelector('#mth-close')!.addEventListener('click', () => dlg.close());
  dlg.querySelectorAll<HTMLButtonElement>('[data-mth]').forEach((b) => {
    b.addEventListener('click', () => {
      dlg.close();
      onJump(b.dataset.mth!);
    });
  });
  dlg.showModal();
}

// =========================================================================
// 2. OPTIONAL BYO API KEY AI TUTOR MODAL (Incl. "穿越對話" Roleplay!)
// =========================================================================
interface ChatMsg { role: 'user' | 'assistant'; text: string; }
const tutorHistory: ChatMsg[] = [
  { role: 'assistant', text: '你好！想問任何歷史問題、核對史料，或者揀下面膠囊同歷史人物對話都可以。' }
];

export function openTutorModal(contextHint?: string, prefillPrompt?: string): void {
  const dlg = document.getElementById('modal-tutor') as HTMLDialogElement | null;
  if (!dlg) return;
  store.haptic(10);

  let showKeyBox = false;
  let sending = false;
  let inputVal = prefillPrompt || '';

  const quickPrompts = [
    { label: '🎭 同凱撒穿越對話', prompt: '請扮演前 49 年嘅凱撒，用香港廣東話回答：你跨過盧比孔河嗰一刻有冇驚過？' },
    { label: '🎭 同鄭和穿越對話', prompt: '請扮演 1433 年剛返抵南京嘅鄭和，用香港廣東話講下你對朝廷叫停下西洋嘅真實心情。' },
    { label: '🌍 點解前1177會崩潰？', prompt: '用簡單比喻解釋公元前 1177 年青銅時代系統崩潰，同現代全球供應鏈有咩相似？' },
    { label: '⚖️ 比較明治與晚清', prompt: '除咗政治體制，明治日本同晚清中國喺財政同教育上最大嘅三個差別係咩？' }
  ];

  async function sendMessage(text: string): Promise<void> {
    const q = text.trim();
    if (!q || sending) return;
    tutorHistory.push({ role: 'user', text: q });
    inputVal = '';
    sending = true;
    render();

    const cfg = store.ai;
    const sysPrompt = `你係《互動世界史》嘅權威歷史伴讀導師，用自然地道香港廣東話回答。嚴格遵守史實（區分學界共識與爭議，絕不引用偽史如《1421》）。${contextHint ? `讀者現正閱讀：${contextHint}。` : ''}`;

    if (!cfg.apiKey.trim()) {
      await new Promise((r) => setTimeout(r, 320));
      tutorHistory.push({
        role: 'assistant',
        text: `（離線示範）你問到「${q.slice(0, 28)}⋯」。撳右上角「🔑 設定 Key」輸入 Gemini 或 OpenAI Key 即可即時對話。`
      });
      sending = false;
      render();
      return;
    }

    try {
      let reply = '';
      if (cfg.provider === 'gemini') {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model || 'gemini-2.5-flash')}:generateContent?key=${encodeURIComponent(cfg.apiKey.trim())}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sysPrompt }] },
            contents: tutorHistory.slice(-8).map((m) => ({
              role: m.role === 'user' ? 'user' : 'model',
              parts: [{ text: m.text }]
            }))
          })
        });
        const data = await res.json();
        reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || data?.error?.message || '未能取得回覆，請檢查 API Key 或網絡。';
      } else {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey.trim()}` },
          body: JSON.stringify({
            model: cfg.model || 'gpt-4o-mini',
            messages: [
              { role: 'system', content: sysPrompt },
              ...tutorHistory.slice(-8).map((m) => ({ role: m.role, content: m.text }))
            ]
          })
        });
        const data = await res.json();
        reply = data?.choices?.[0]?.message?.content || data?.error?.message || '未能取得回覆，請檢查 API Key 或網絡。';
      }
      tutorHistory.push({ role: 'assistant', text: reply });
    } catch (err) {
      tutorHistory.push({ role: 'assistant', text: `連線失敗：${String(err)}` });
    } finally {
      sending = false;
      render();
    }
  }

  function render(): void {
    const hasKey = Boolean(store.ai.apiKey.trim());
    dlg!.innerHTML = `
      <div class="dialog-surface" style="height:82dvh;">
        <div class="dialog-header">
          <h3 id="dlg-tutor-title" class="serif-title" style="margin:0;font-size:var(--fs-xl);font-weight:700;">✦ AI 伴讀</h3>
          <div class="flex-row" style="gap:6px;">
            <button type="button" id="ai-toggle-key" class="icon-btn ${hasKey ? 'gold-edge' : ''}" style="font-size:var(--fs-xs);">🔑 ${hasKey ? '已設 Key' : 'Key'}</button>
            <button type="button" id="ai-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;" aria-label="關閉">✕</button>
          </div>
        </div>

        ${showKeyBox ? `
          <div style="padding:10px 16px;background:var(--bg);" class="stack-sm">
            <div style="font-size:var(--fs-sm);color:var(--ink-muted);">僅儲存在本機</div>
            <div class="flex-row" style="gap:6px;">
              <select id="ai-prov" style="padding:7px 8px;border-radius:10px;border:none;background:var(--bg-2);font-size:var(--fs-sm);">
                <option value="gemini" ${store.ai.provider === 'gemini' ? 'selected' : ''}>Gemini</option>
                <option value="openai" ${store.ai.provider === 'openai' ? 'selected' : ''}>OpenAI</option>
              </select>
              <input id="ai-key" type="password" value="${store.ai.apiKey}" placeholder="API Key⋯" style="flex:1;padding:7px 10px;border-radius:10px;border:none;background:var(--bg-2);font-size:var(--fs-sm);" />
              <button type="button" id="ai-save-key" class="icon-btn primary">儲存</button>
            </div>
          </div>
        ` : ''}

        <div id="ai-chat-log" class="dialog-body thin-scroll stack-sm" style="flex:1;">
          ${tutorHistory.map((m) => `
            <div style="max-width:88%;align-self:${m.role === 'user' ? 'flex-end' : 'flex-start'};padding:10px 13px;border-radius:15px;font-size:calc(var(--body-size) * 0.92);line-height:1.68;white-space:pre-wrap;background:${m.role === 'user' ? 'var(--accent)' : 'var(--bg)'};color:${m.role === 'user' ? '#fff' : 'var(--ink)'};">
              ${m.text}
            </div>
          `).join('')}
          ${sending ? `<div style="font-size:var(--fs-sm);color:var(--gold);padding:4px;">思考中⋯</div>` : ''}
        </div>

        <div style="padding:10px 14px 14px;background:var(--bg);" class="stack-sm">
          <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;" class="thin-scroll">
            ${quickPrompts.map((qp, i) => `
              <button type="button" data-qp="${i}" class="pill-chip is-live" style="font-size:var(--fs-xs);">${qp.label}</button>
            `).join('')}
          </div>
          <form id="ai-form" class="flex-row" style="gap:8px;">
            <input id="ai-input" type="text" value="${inputVal.replace(/"/g, '&quot;')}" placeholder="輸入問題⋯" style="flex:1;padding:10px 12px;border-radius:12px;border:none;background:var(--bg-2);font-size:var(--fs-md);" />
            <button type="submit" class="enter-btn" style="padding:10px 16px;" ${sending ? 'disabled' : ''}>送出</button>
          </form>
        </div>
      </div>
    `;

    dlg!.querySelector('#ai-close')!.addEventListener('click', () => dlg!.close());
    dlg!.querySelector('#ai-toggle-key')!.addEventListener('click', () => { showKeyBox = !showKeyBox; render(); });
    dlg!.querySelector('#ai-save-key')?.addEventListener('click', () => {
      const prov = (dlg!.querySelector('#ai-prov') as HTMLSelectElement).value as 'gemini' | 'openai';
      const key = (dlg!.querySelector('#ai-key') as HTMLInputElement).value;
      store.saveAiConfig({ provider: prov, apiKey: key, model: prov === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini' });
      showKeyBox = false;
      showToast('已儲存 API Key');
      render();
    });
    dlg!.querySelectorAll<HTMLButtonElement>('[data-qp]').forEach((b) => {
      b.addEventListener('click', () => sendMessage(quickPrompts[Number(b.dataset.qp)].prompt));
    });
    dlg!.querySelector('#ai-form')!.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (dlg!.querySelector('#ai-input') as HTMLInputElement).value;
      sendMessage(v);
    });

    const logEl = dlg!.querySelector('#ai-chat-log') as HTMLElement;
    logEl.scrollTop = logEl.scrollHeight;
  }

  render();
  dlg.showModal();
  if (prefillPrompt) {
    sendMessage(prefillPrompt);
  }
}

// =========================================================================
// 3. SETTINGS & PROGRESS BACKUP MODAL (Theme, 4-Level Font, Haptics, Backup)
// =========================================================================
const FONT_META: Record<FontScale, string> = {
  sm: '小 · 16px',
  md: '標準 · 18px',
  lg: '大 · 20px',
  xl: '特大 · 22px'
};

export function openSettingsModal(onChange?: () => void): void {
  const dlg = document.getElementById('modal-settings') as HTMLDialogElement | null;
  if (!dlg) return;
  store.haptic(10);

  let backupCode = '';

  function render(): void {
    const s = store.settings;
    dlg!.innerHTML = `
      <div class="dialog-surface">
        <div class="dialog-header">
          <h3 id="dlg-settings-title" class="serif-title" style="margin:0;font-size:var(--fs-xl);font-weight:700;">設定</h3>
          <button type="button" id="ms-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;" aria-label="關閉">✕</button>
        </div>

        <div class="dialog-body stack-md">
          <!-- Compact Theme + Haptics Single Row -->
          <div class="settings-quick-row">
            <button type="button" id="ms-theme-toggle" class="settings-quick-tile" aria-pressed="${s.theme === 'dark'}">
              <span>${s.theme === 'dark' ? '🌙 深夜' : '☀️ 暖紙'}</span>
              <span class="settings-switch ${s.theme === 'dark' ? 'is-gold' : ''}" aria-hidden="true"></span>
            </button>
            <button type="button" id="ms-haptics" class="settings-quick-tile" aria-pressed="${s.haptics}">
              <span>📳 震動</span>
              <span class="settings-switch ${s.haptics ? 'is-on' : ''}" aria-hidden="true"></span>
            </button>
          </div>

          <!-- 4-Level Font Scale + Live Preview -->
          <div class="stack-sm">
            <div style="font-size:var(--fs-sm);font-weight:700;color:var(--ink-muted);">字體大小</div>
            <div class="seg-tabs" role="group" aria-label="字體大小" style="grid-template-columns:repeat(4,1fr);background:var(--bg);">
              ${(['sm','md','lg','xl'] as FontScale[]).map((sc) => {
                const lbl = sc === 'sm' ? '小' : sc === 'md' ? '標準' : sc === 'lg' ? '大' : '特大';
                return `<button type="button" data-fs="${sc}" aria-pressed="${s.fontScale === sc}" class="${s.fontScale === sc ? 'is-active' : ''}">${lbl}</button>`;
              }).join('')}
            </div>
            <div class="font-preview-card" aria-live="polite">
              <div class="font-preview-meta">
                <span>閱讀預覽</span>
                <span id="ms-font-meta" class="font-mono">${FONT_META[s.fontScale]}</span>
              </div>
              <p class="font-preview-sample">公元前 1177 年，一場橫跨東地中海嘅危機改寫咗青銅時代嘅命運。</p>
            </div>
          </div>

          <!-- Pure Offline Export/Import Progress Backup Code -->
          <div class="codex-card stack-sm" style="background:var(--bg);">
            <div style="font-size:var(--fs-md);font-weight:700;color:var(--gold);">進度備份</div>
            <div class="flex-row" style="gap:8px;">
              <button type="button" id="ms-export" class="icon-btn gold-edge">📤 匯出</button>
              <button type="button" id="ms-import" class="icon-btn">📥 還原</button>
            </div>
            <textarea id="ms-backup-box" rows="2" placeholder="貼上備份碼⋯" style="width:100%;padding:8px 10px;border-radius:10px;border:none;background:var(--bg-2);font-family:var(--font-mono);font-size:var(--fs-xs);resize:none;">${backupCode}</textarea>
          </div>

          <!-- Share App Link & Update Version Row -->
          <div class="settings-quick-row">
            <button type="button" id="ms-share-app" class="icon-btn gold-edge" style="min-height:46px;border-radius:14px;justify-content:center;font-size:var(--fs-md);">🔗 分享 App</button>
            <button type="button" id="ms-check-update" class="icon-btn" style="min-height:46px;border-radius:14px;justify-content:center;font-size:var(--fs-md);">↻ 更新 · <span class="font-mono">${APP_VERSION}</span></button>
          </div>
        </div>
      </div>
    `;

    dlg!.querySelector('#ms-close')!.addEventListener('click', () => dlg!.close());
    dlg!.querySelector('#ms-theme-toggle')!.addEventListener('click', () => {
      store.haptic(8);
      const nextTheme: ThemeMode = store.settings.theme === 'dark' ? 'light' : 'dark';
      store.setTheme(nextTheme);
      render();
      onChange?.();
    });
    dlg!.querySelectorAll<HTMLButtonElement>('[data-fs]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(8);
        const sc = b.dataset.fs as FontScale;
        store.setFontScale(sc);
        dlg!.querySelectorAll<HTMLButtonElement>('[data-fs]').forEach((btn) => {
          const active = btn.dataset.fs === sc;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
        const metaEl = dlg!.querySelector('#ms-font-meta');
        if (metaEl) metaEl.textContent = FONT_META[sc];
      });
    });
    dlg!.querySelector('#ms-haptics')!.addEventListener('click', () => {
      const next = !store.settings.haptics;
      store.setHaptics(next);
      if (next) store.haptic(10);
      render();
    });
    dlg!.querySelector('#ms-export')!.addEventListener('click', async () => {
      backupCode = store.exportBackupCode();
      render();
      try { await navigator.clipboard.writeText(backupCode); showToast('已複製備份碼'); }
      catch { showToast('已產生備份碼'); }
    });
    dlg!.querySelector('#ms-import')!.addEventListener('click', () => {
      const val = (dlg!.querySelector('#ms-backup-box') as HTMLTextAreaElement).value;
      const res = store.importBackupCode(val);
      showToast(res.msg);
      if (res.ok) { render(); onChange?.(); }
    });
    dlg!.querySelector('#ms-share-app')!.addEventListener('click', async () => {
      store.haptic(8);
      const shareUrl = `${window.location.origin}${window.location.pathname}`;
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        try {
          await navigator.share({
            title: '《互動世界史》',
            text: '一部 3D 互動翻頁世界歷史書 PWA',
            url: shareUrl
          });
          return;
        } catch (err) {
          if (err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'AbortError') {
            return;
          }
        }
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('已複製 App 連結！');
      } catch {
        showToast(shareUrl);
      }
    });
    dlg!.querySelector('#ms-check-update')!.addEventListener('click', () => {
      dlg!.close();
      void checkAndUpdateApp({ source: 'button' });
    });
  }

  render();
  dlg.showModal();
}

// =========================================================================
// 4. READER POPUP TOC MODAL (Pages / All Chapters + Back to Atlas)
// =========================================================================
function tocDotColor(kind: ChapterPage['kind']): string {
  if (kind === 'lab') return 'var(--seg-purple)';
  if (kind === 'debate') return 'var(--seg-coral)';
  if (kind === 'quiz') return 'var(--seg-green)';
  return 'var(--seg-gold)';
}

function wireSheetDragDismiss(
  dlg: HTMLDialogElement,
  grabberSel: string
): void {
  const shell = dlg.querySelector('.rtoc-shell') as HTMLElement | null;
  const grabber = dlg.querySelector(grabberSel) as HTMLElement | null;
  const header = dlg.querySelector('.rtoc-header') as HTMLElement | null;
  const list = dlg.querySelector('.rtoc-list') as HTMLElement | null;
  if (!shell) return;

  let closing = false;
  let eligible = false;
  let dragging = false;
  let didDrag = false;
  let fromList = false;
  let startX = 0;
  let startY = 0;
  let curDy = 0;
  let t0 = 0;

  const closeWithSlide = () => {
    if (closing || !dlg.open) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { dlg.close(); return; }
    closing = true;
    shell.style.transition = 'transform 0.16s cubic-bezier(0.32, 0, 0.67, 0)';
    shell.style.transform = 'translate3d(0, 100%, 0)';
    window.setTimeout(() => {
      closing = false;
      shell.style.transition = '';
      shell.style.transform = '';
      if (dlg.open) dlg.close();
    }, 165);
  };

  shell.addEventListener('touchstart', (e: TouchEvent) => {
    if (closing || e.touches.length !== 1) { eligible = false; return; }
    const tgt = e.target as HTMLElement;
    const onGrab = Boolean(grabber?.contains(tgt));
    const onHead = Boolean(header?.contains(tgt) && !tgt.closest('button, a, input, select, textarea'));
    const onListTop = Boolean(list?.contains(tgt) && list.scrollTop <= 0 && !tgt.closest('input, select, textarea'));
    if (!onGrab && !onHead && !onListTop) { eligible = false; return; }
    eligible = true;
    dragging = false;
    didDrag = false;
    fromList = onListTop && !onGrab && !onHead;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    curDy = 0;
    t0 = performance.now();
  }, { passive: true });

  shell.addEventListener('touchmove', (e: TouchEvent) => {
    if (!eligible || closing || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    if (!dragging) {
      if (fromList && (dy < -2 || (list && list.scrollTop > 0))) { eligible = false; return; }
      if (dy > 6 && dy > Math.abs(dx) * 1.2) {
        dragging = true;
        didDrag = true;
        shell.style.transition = 'none';
      } else if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
        eligible = false;
        return;
      } else {
        return;
      }
    }
    if (e.cancelable) e.preventDefault();
    curDy = Math.max(0, dy);
    shell.style.transform = `translate3d(0, ${curDy}px, 0)`;
  }, { passive: false });

  const onEnd = () => {
    if (!eligible) return;
    eligible = false;
    if (!dragging) return;
    dragging = false;
    const vy = curDy / Math.max(16, performance.now() - t0);
    if (curDy >= 64 || (curDy >= 28 && vy >= 0.45)) {
      closeWithSlide();
    } else {
      shell.style.transition = 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)';
      shell.style.transform = 'translate3d(0, 0, 0)';
      window.setTimeout(() => {
        if (!closing && dlg.open && !dragging) {
          shell.style.transition = '';
          shell.style.transform = '';
        }
      }, 190);
    }
  };
  shell.addEventListener('touchend', onEnd, { passive: true });
  shell.addEventListener('touchcancel', onEnd, { passive: true });

  grabber?.addEventListener('click', () => {
    if (didDrag) { didDrag = false; return; }
    closeWithSlide();
  });
}

export function openReaderTocModal(opts: {
  chapter: Chapter;
  currentPageIdx: number;
  onJumpPage: (idx: number) => void;
  onSelectChapter: (chapterId: string) => void;
  onBackAtlas: (era: EraNum) => void;
}): void {
  const dlg = document.getElementById('modal-reader-toc') as HTMLDialogElement | null;
  if (!dlg) return;
  store.haptic(10);
  dlg.classList.add('rtoc-dialog');

  let tab: 'pages' | 'book' = 'pages';
  const { chapter, currentPageIdx } = opts;
  const curChIdx = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevCh = curChIdx > 0 ? CHAPTERS[curChIdx - 1] : null;
  const nextCh = curChIdx >= 0 && curChIdx < CHAPTERS.length - 1 ? CHAPTERS[curChIdx + 1] : null;

  function render(): void {
    const completedSet = new Set(store.progress.completedChapters);
    const completedCount = completedSet.size;

    const pagesHtml = chapter.pages.map((p, idx) => {
      const color = tocDotColor(p.kind);
      const isCur = idx === currentPageIdx;
      const safeTitle = p.kind === 'lab'
        ? '🧩 神秘文物修復'
        : p.kind === 'debate'
          ? '⚖️ 史學思辨'
          : p.kind === 'quiz'
            ? '🎲 趣味小挑戰'
            : (p.sublabel?.split('·').pop()?.trim() || p.heading);
      return `
        <button type="button" data-rtoc-pg="${idx}" class="select-row ${isCur ? 'is-active' : ''}" style="background:${isCur ? 'var(--gold-soft)' : 'var(--bg-2)'};padding:12px 13px;display:flex;align-items:center;gap:10px;flex-shrink:0;">
          <span style="width:9px;height:9px;border-radius:999px;background:${color};flex-shrink:0;"></span>
          <span class="truncate" style="min-width:0;flex:1;font-size:var(--fs-md);font-weight:700;color:${isCur ? 'var(--gold)' : 'var(--ink)'};">${idx + 1}. ${safeTitle}</span>
          ${isCur ? '<span class="sel-badge">目前</span>' : ''}
        </button>
      `;
    }).join('');

    const bookHtml = ([1, 2, 3, 4, 5, 6] as EraNum[]).map((era) => {
      const eraChapters = CHAPTERS.filter((c) => c.era === era);
      if (!eraChapters.length) return '';
      return `
        <div class="stack-sm" style="gap:6px;flex-shrink:0;">
          <div class="flex-between" style="padding:2px 4px;gap:8px;">
            <span class="serif-title" style="font-size:var(--fs-sm);font-weight:700;color:var(--gold);">E${era} · ${ERAS[era].name}</span>
            <span class="font-mono" style="font-size:var(--fs-xs);color:var(--ink-muted);">${ERAS[era].span}</span>
          </div>
          ${eraChapters.map((c) => {
            const pol = POLITY_MAP[c.polityId];
            const isCur = c.id === chapter.id;
            const isDone = completedSet.has(c.id);
            return `
              <button type="button" data-rtoc-ch="${c.id}" class="select-row ${isCur ? 'is-active' : ''}" style="background:${isCur ? 'var(--gold-soft)' : 'var(--bg-2)'};padding:12px 13px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="truncate" style="min-width:0;flex:1;font-size:var(--fs-md);font-weight:700;color:${isCur ? 'var(--gold)' : 'var(--ink)'};">${pol?.icon ?? '📜'} ${c.title}</span>
                ${isCur
                  ? '<span class="sel-badge">閱讀中</span>'
                  : `<span style="font-size:var(--fs-xs);font-weight:700;white-space:nowrap;color:${isDone ? 'var(--ok)' : 'var(--ink-muted)'};">${isDone ? '已讀' : '→'}</span>`}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    dlg!.innerHTML = `
      <div class="rtoc-shell">
        <button type="button" id="rtoc-grabber" class="rtoc-grabber" aria-label="下拉或輕按關閉目錄" title="下拉或輕按關閉">
          <span class="rtoc-grabber-bar" aria-hidden="true"></span>
        </button>

        <header class="rtoc-header">
          <div style="min-width:0;flex:1;">
            <h3 id="dlg-rtoc-title" class="serif-title truncate" style="margin:0;font-size:var(--fs-xl);font-weight:700;">${chapter.title}</h3>
            <div class="rtoc-sub">${tab === 'pages' ? `共 ${chapter.pages.length} 頁 · 點擊跳轉` : `全書 ${completedCount}/${CHAPTERS.length} 章已讀 · 點擊跳轉`}</div>
          </div>
          <button type="button" id="rtoc-close" class="icon-btn" style="border-radius:999px;width:34px;height:34px;padding:0;flex-shrink:0;" aria-label="關閉目錄">✕</button>
        </header>

        <div class="rtoc-tabs-wrap">
          <div class="seg-tabs" role="tablist" style="grid-template-columns:1fr 1fr;">
            <button type="button" role="tab" id="rtoc-tab-pages" aria-selected="${tab === 'pages'}" class="${tab === 'pages' ? 'is-active' : ''}" style="white-space:nowrap;">📄 本章 (${chapter.pages.length})</button>
            <button type="button" role="tab" id="rtoc-tab-book" aria-selected="${tab === 'book'}" class="${tab === 'book' ? 'is-active' : ''}" style="white-space:nowrap;">📚 全書 (${completedCount}/${CHAPTERS.length})</button>
          </div>
        </div>

        <div class="rtoc-list thin-scroll">
          ${tab === 'pages' ? pagesHtml : bookHtml}
        </div>

        <div class="rtoc-foot">
          <div class="rtoc-foot-pill">
            <button type="button" id="rtoc-prev-ch" class="rtoc-nav-side" ${prevCh ? `title="${prevCh.title}"` : 'disabled'}>← 上一章</button>
            <button type="button" id="rtoc-back-atlas" class="rtoc-nav-mid">🗺️ 返回輿圖</button>
            <button type="button" id="rtoc-next-ch" class="rtoc-nav-side" ${nextCh ? `title="${nextCh.title}"` : 'disabled'}>下一章 →</button>
          </div>
        </div>
      </div>
    `;

    dlg!.querySelector('#rtoc-close')!.addEventListener('click', () => dlg!.close());
    dlg!.querySelector('#rtoc-prev-ch')?.addEventListener('click', () => {
      if (!prevCh) return;
      store.haptic(8);
      dlg!.close();
      opts.onSelectChapter(prevCh.id);
    });
    dlg!.querySelector('#rtoc-back-atlas')!.addEventListener('click', () => {
      store.haptic(8);
      dlg!.close();
      opts.onBackAtlas(chapter.era);
    });
    dlg!.querySelector('#rtoc-next-ch')?.addEventListener('click', () => {
      if (!nextCh) return;
      store.haptic(8);
      dlg!.close();
      opts.onSelectChapter(nextCh.id);
    });
    dlg!.querySelector('#rtoc-tab-pages')!.addEventListener('click', () => { tab = 'pages'; render(); });
    dlg!.querySelector('#rtoc-tab-book')!.addEventListener('click', () => { tab = 'book'; render(); });

    dlg!.querySelectorAll<HTMLButtonElement>('[data-rtoc-pg]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.rtocPg);
        dlg!.close();
        opts.onJumpPage(idx);
      });
    });
    dlg!.querySelectorAll<HTMLButtonElement>('[data-rtoc-ch]').forEach((b) => {
      b.addEventListener('click', () => {
        const targetId = b.dataset.rtocCh!;
        dlg!.close();
        if (targetId !== chapter.id) opts.onSelectChapter(targetId);
      });
    });

    wireSheetDragDismiss(dlg!, '#rtoc-grabber');
  }

  render();
  dlg.showModal();
  const curRow = dlg.querySelector('.select-row.is-active');
  if (curRow) curRow.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
}

// =========================================================================
// 5. QUIZ STORY REVIEW POPUP (Bottom-Sheet Drawer — keeps quiz progress!)
// =========================================================================
export function openStoryReviewModal(chapter: Chapter, initialStoryIdx = 0): void {
  const dlg = document.getElementById('modal-story-review') as HTMLDialogElement | null;
  if (!dlg) return;
  const stories = chapter.pages.filter((p) => p.kind === 'story');
  if (!stories.length) return;
  store.haptic(10);
  dlg.classList.add('rtoc-dialog');

  let idx = Math.max(0, Math.min(stories.length - 1, initialStoryIdx));

  function render(): void {
    const p = stories[idx];
    dlg!.innerHTML = `
      <div class="rtoc-shell">
        <button type="button" id="srev-grabber" class="rtoc-grabber" aria-label="下拉或輕按關閉" title="下拉或輕按關閉">
          <span class="rtoc-grabber-bar" aria-hidden="true"></span>
        </button>

        <header class="rtoc-header">
          <div style="min-width:0;flex:1;">
            <h3 id="dlg-srev-title" class="serif-title truncate" style="margin:0;font-size:var(--fs-xl);font-weight:700;">🧭 相關故事重溫</h3>
            <div class="rtoc-sub">${chapter.title} · 故事 ${idx + 1}/${stories.length}</div>
          </div>
          <button type="button" id="srev-close" class="icon-btn" style="border-radius:999px;width:34px;height:34px;padding:0;flex-shrink:0;" aria-label="關閉">✕</button>
        </header>

        <div class="rtoc-tabs-wrap">
          <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;" class="thin-scroll">
            ${stories.map((st, si) => {
              const topic = st.sublabel?.split('·').pop()?.trim() || `故事 ${si + 1}`;
              const active = si === idx;
              return `<button type="button" data-srev-idx="${si}" class="pill-chip is-live ${active ? 'is-active' : ''}" aria-pressed="${active}">${si + 1}. ${topic}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="rtoc-list thin-scroll" style="gap:11px;">
          <div style="font-size:var(--fs-xs);color:var(--gold);font-weight:700;">${p.sublabel}</div>
          ${p.art ? `<img src="${p.art}" alt="${p.artCaption ?? p.heading}" style="width:100%;max-height:200px;object-fit:cover;object-position:center 45%;border-radius:14px;display:block;flex-shrink:0;" />` : ''}
          <h4 style="margin:0;font-size:var(--fs-lg);font-weight:800;line-height:1.4;color:var(--ink);">${p.heading}</h4>
          ${p.paragraphs?.length ? `
            <div style="font-size:var(--body-size);line-height:var(--body-lh);color:var(--ink-muted);display:flex;flex-direction:column;gap:0.75em;">
              ${p.paragraphs.map((para) => `<p style="margin:0;">${para}</p>`).join('')}
            </div>
          ` : ''}
          ${p.callout ? `
            <div class="story-note">
              <strong>${p.callout.title}</strong>：${p.callout.body}
            </div>
          ` : ''}
        </div>

        <div class="rtoc-foot">
          <div class="rtoc-foot-pill" style="justify-content:center;">
            <button type="button" id="srev-back" class="rtoc-nav-mid">返回測驗作答</button>
          </div>
        </div>
      </div>
    `;

    dlg!.querySelector('#srev-close')!.addEventListener('click', () => dlg!.close());
    dlg!.querySelector('#srev-back')!.addEventListener('click', () => dlg!.close());
    dlg!.querySelectorAll<HTMLButtonElement>('[data-srev-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(8);
        idx = Number(b.dataset.srevIdx);
        render();
      });
    });

    wireSheetDragDismiss(dlg!, '#srev-grabber');
    const activeChip = dlg!.querySelector('[data-srev-idx].is-active');
    if (activeChip) activeChip.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' as ScrollBehavior });
  }

  render();
  dlg.showModal();
}

