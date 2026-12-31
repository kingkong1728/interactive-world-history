import { APP_VERSION, checkAndUpdateApp } from '../engine/appUpdate';
import { CHAPTERS } from '../data/chapters';
import { ERAS, POLITY_MAP, THREADS } from '../data/polities';
import { showToast, store } from '../state';
import type { Chapter, EraNum, FontScale, ThemeMode } from '../types';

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
        <h3 id="dlg-threads-title" class="serif-title" style="margin:0;font-size:18px;font-weight:700;">貫穿脈絡</h3>
        <button type="button" id="mth-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;" aria-label="關閉">✕</button>
      </div>
      <div class="dialog-body stack-sm">
        ${Object.values(THREADS).map((th) => `
          <button type="button" data-mth="${th.id}" class="select-row" style="padding:12px 13px;display:flex;flex-direction:column;gap:5px;">
            <div class="flex-between" style="width:100%;gap:8px;">
              <span style="font-size:14.5px;font-weight:700;color:var(--gold);">${th.name}</span>
              <span class="font-mono" style="font-size:11.5px;color:var(--ink-muted);">E${th.era}</span>
            </div>
            <div style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">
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
// 2. TWO-TAB HISTORY TOOLBOX (Sync Year Converter + East-West Timeline)
// =========================================================================
interface SyncAnchor {
  min: number;
  max: number;
  china: string;
  west: string;
  mideast: string;
}

const SYNC_TABLE: SyncAnchor[] = [
  { min:-3200, max:-1600, china:'仰韶／龍山文化・夏代傳說期', west:'克里特米諾斯文明興起', mideast:'蘇美楔形文字・埃及金字塔時代' },
  { min:-1599, max:-1046, china:'商朝（甲骨文、青銅器高峰）', west:'邁錫尼希臘・前1177青銅崩潰', mideast:'古埃及新王國・赫梯帝國・古以色列早期' },
  { min:-1045, max:-222,  china:'周朝・春秋戰國百家爭鳴', west:'雅典民主・波希戰爭・亞歷山大東征', mideast:'大衛所羅門聖殿・古波斯阿契美尼德帝國' },
  { min:-221,  max:220,   china:'秦漢大一統・張騫絲路・造紙術', west:'古羅馬共和末期（凱撒渡河）→ 羅馬帝國和平', mideast:'帕提亞波斯・猶大第二聖殿與早期基督教' },
  { min:221,   max:580,   china:'魏晉南北朝・佛教東傳融合', west:'西羅馬滅亡（476）・東羅馬拜占庭查士丁尼', mideast:'薩珊波斯帝國・絲路粟特商隊' },
  { min:581,   max:959,   china:'隋唐盛世・長安百萬國際都會', west:'查理曼帝國・維京航海・歐洲封建萌芽', mideast:'伊斯蘭興起・阿拔斯巴格達智慧宮黃金時代' },
  { min:960,   max:1367,  china:'兩宋（紙幣活字指南針）→ 元朝蒙古', west:'十字軍東征・大憲章・威尼斯地中海貿易', mideast:'薩拉丁・巴格達變局・鄂圖曼初興' },
  { min:1368,  max:1643,  china:'大明帝國（鄭和下西洋・白銀內流）', west:'意大利文藝復興・古騰堡印刷・西葡大航海', mideast:'1453鄂圖曼攻陷君士坦丁堡・薩非波斯' },
  { min:1644,  max:1911,  china:'清朝（康乾盛世 → 鴉片戰爭晚清變局）', west:'科學革命・英國工業革命・法國與美國革命', mideast:'鄂圖曼改革・蘇彝士運河（1869）開通' },
  { min:1912,  max:1991,  china:'民國 → 新中國 → 改革開放', west:'兩次世界大戰・冷戰・登月・柏林圍牆倒塌', mideast:'一戰後邊界重劃・1948以色列建國・石油世紀' },
  { min:1992,  max:2030,  china:'全球供應鏈與數碼創新崛起', west:'歐盟一體化・互聯網與人工智能時代', mideast:'現代中東地緣演變與海灣能源轉型' }
];

const PARALLEL_MILESTONES = [
  { yr: '前 1177', east: '商朝武丁後晚商甲骨盛期', west: '東地中海青銅崩潰・埃及擊退海上民族' },
  { yr: '前 49',   east: '西漢漢宣帝末年・西域都護府已立', west: '凱撒跨過盧比孔河・羅馬共和終結' },
  { yr: '830',     east: '中晚唐長安・雕版印刷普及', west: '巴格達智慧宮花拉子米寫成《代數學》' },
  { yr: '1433',    east: '明宣宗叫停鄭和最後一次下西洋', west: '佛羅倫斯美第奇崛起・20年後君士坦丁堡陷落' },
  { yr: '1853',    east: '太平天國定都南京・黑船闖入江戶灣', west: '英國工業革命高峰・克里米亞戰爭爆發' },
  { yr: '1969',    east: '日本經濟奇蹟新幹線通車・亞洲四小龍起飛', west: '阿波羅 11 號登月・ARPANET 送出首條訊息' },
  { yr: '1989',    east: '東亞製造供應鏈快速接軌全球', west: '柏林圍牆倒塌・冷戰邁向終結' }
];

export function openToolboxModal(): void {
  const dlg = document.getElementById('modal-toolbox') as HTMLDialogElement | null;
  if (!dlg) return;
  store.haptic(10);

  let tab: 'sync' | 'parallel' = 'sync';
  let yearVal = 1433;

  function render(): void {
    const match = SYNC_TABLE.find((r) => yearVal >= r.min && yearVal <= r.max) || SYNC_TABLE[SYNC_TABLE.length - 1];
    const yrLabel = yearVal < 0 ? `公元前 ${Math.abs(yearVal)} 年` : `公元 ${yearVal} 年`;

    dlg!.innerHTML = `
      <div class="dialog-surface">
        <div class="dialog-header">
          <h3 id="dlg-toolbox-title" class="serif-title" style="margin:0;font-size:18px;font-weight:700;">歷史工具箱</h3>
          <button type="button" id="mtb-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;" aria-label="關閉">✕</button>
        </div>

        <div class="dialog-body stack-md">
          <div class="seg-tabs" role="tablist" style="grid-template-columns:1fr 1fr;">
            <button type="button" role="tab" id="tb-t1" aria-selected="${tab === 'sync'}" class="${tab === 'sync' ? 'is-active' : ''}">紀年轉換</button>
            <button type="button" role="tab" id="tb-t2" aria-selected="${tab === 'parallel'}" class="${tab === 'parallel' ? 'is-active' : ''}">東西平行</button>
          </div>

          ${tab === 'sync' ? `
            <div class="stack-md">
              <div class="codex-card stack-sm" style="background:var(--bg);">
                <div class="flex-between">
                  <span style="font-size:12.5px;font-weight:700;color:var(--ink-muted);">年份</span>
                  <span class="font-mono" style="font-size:14px;font-weight:700;color:var(--gold);">${yrLabel}</span>
                </div>
                <div class="flex-row" style="gap:8px;">
                  <input id="tb-yr-input" type="number" min="-3200" max="2026" value="${yearVal}" style="width:104px;padding:7px 10px;border-radius:10px;border:none;background:var(--bg-2);font-family:var(--font-mono);font-weight:700;" />
                  <input id="tb-yr-slider" type="range" min="-3200" max="2026" value="${yearVal}" class="codex-slider" style="flex:1;" aria-label="選擇年份" />
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  ${[-1177, -49, 830, 1433, 1453, 1853, 1969].map((y) => {
                    const active = yearVal === y;
                    return `<button type="button" data-qyr="${y}" class="pill-chip is-live ${active ? 'is-active' : ''}" aria-pressed="${active}" style="font-size:11.5px;padding:4px 10px;">${y < 0 ? '前' + Math.abs(y) : y}</button>`;
                  }).join('')}
                </div>
              </div>

              <div class="stack-sm">
                <div class="codex-card" style="background:var(--bg);">
                  <div style="font-size:11.5px;font-weight:700;color:var(--accent);">東亞／中國</div>
                  <div style="font-size:14.5px;font-weight:700;margin-top:3px;">${match.china}</div>
                </div>
                <div class="codex-card" style="background:var(--bg);">
                  <div style="font-size:11.5px;font-weight:700;color:var(--gold);">中東／地中海</div>
                  <div style="font-size:14.5px;font-weight:700;margin-top:3px;">${match.mideast}</div>
                </div>
                <div class="codex-card" style="background:var(--bg);">
                  <div style="font-size:11.5px;font-weight:700;color:var(--accent-2);">歐洲／西方</div>
                  <div style="font-size:14.5px;font-weight:700;margin-top:3px;">${match.west}</div>
                </div>
              </div>
            </div>
          ` : `
            <div class="stack-sm">
              ${PARALLEL_MILESTONES.map((m) => `
                <div class="codex-card" style="padding:11px 12px;background:var(--bg);">
                  <div class="font-mono" style="font-size:12px;font-weight:700;color:var(--gold);margin-bottom:5px;">${m.yr}</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px;line-height:1.55;">
                    <div style="padding:7px 9px;border-radius:9px;background:var(--bg-2);"><strong style="color:var(--accent);">東亞</strong><br/>${m.east}</div>
                    <div style="padding:7px 9px;border-radius:9px;background:var(--bg-2);"><strong style="color:var(--accent-2);">歐亞西端</strong><br/>${m.west}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    dlg!.querySelector('#mtb-close')!.addEventListener('click', () => dlg!.close());
    dlg!.querySelector('#tb-t1')!.addEventListener('click', () => { tab = 'sync'; render(); });
    dlg!.querySelector('#tb-t2')!.addEventListener('click', () => { tab = 'parallel'; render(); });

    dlg!.querySelector('#tb-yr-slider')?.addEventListener('input', (e) => {
      yearVal = Number((e.target as HTMLInputElement).value);
      render();
    });
    dlg!.querySelector('#tb-yr-input')?.addEventListener('change', (e) => {
      yearVal = Math.max(-3200, Math.min(2026, Number((e.target as HTMLInputElement).value) || 0));
      render();
    });
    dlg!.querySelectorAll<HTMLButtonElement>('[data-qyr]').forEach((b) => {
      b.addEventListener('click', () => { yearVal = Number(b.dataset.qyr); render(); });
    });
  }

  render();
  dlg.showModal();
}

// =========================================================================
// 3. OPTIONAL BYO API KEY AI TUTOR MODAL (Incl. "穿越對話" Roleplay!)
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
          <h3 id="dlg-tutor-title" class="serif-title" style="margin:0;font-size:18px;font-weight:700;">✦ AI 伴讀</h3>
          <div class="flex-row" style="gap:6px;">
            <button type="button" id="ai-toggle-key" class="icon-btn ${hasKey ? 'gold-edge' : ''}" style="font-size:11.5px;">🔑 ${hasKey ? '已設 Key' : 'Key'}</button>
            <button type="button" id="ai-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;" aria-label="關閉">✕</button>
          </div>
        </div>

        ${showKeyBox ? `
          <div style="padding:10px 16px;background:var(--bg);" class="stack-sm">
            <div style="font-size:12px;color:var(--ink-muted);">僅儲存在本機</div>
            <div class="flex-row" style="gap:6px;">
              <select id="ai-prov" style="padding:7px 8px;border-radius:10px;border:none;background:var(--bg-2);font-size:12px;">
                <option value="gemini" ${store.ai.provider === 'gemini' ? 'selected' : ''}>Gemini</option>
                <option value="openai" ${store.ai.provider === 'openai' ? 'selected' : ''}>OpenAI</option>
              </select>
              <input id="ai-key" type="password" value="${store.ai.apiKey}" placeholder="API Key⋯" style="flex:1;padding:7px 10px;border-radius:10px;border:none;background:var(--bg-2);font-size:12px;" />
              <button type="button" id="ai-save-key" class="icon-btn primary">儲存</button>
            </div>
          </div>
        ` : ''}

        <div id="ai-chat-log" class="dialog-body thin-scroll stack-sm" style="flex:1;">
          ${tutorHistory.map((m) => `
            <div style="max-width:88%;align-self:${m.role === 'user' ? 'flex-end' : 'flex-start'};padding:10px 13px;border-radius:15px;font-size:13.5px;line-height:1.65;white-space:pre-wrap;background:${m.role === 'user' ? 'var(--accent)' : 'var(--bg)'};color:${m.role === 'user' ? '#fff' : 'var(--ink)'};">
              ${m.text}
            </div>
          `).join('')}
          ${sending ? `<div style="font-size:12.5px;color:var(--gold);padding:4px;">思考中⋯</div>` : ''}
        </div>

        <div style="padding:10px 14px 14px;background:var(--bg);" class="stack-sm">
          <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;" class="thin-scroll">
            ${quickPrompts.map((qp, i) => `
              <button type="button" data-qp="${i}" class="pill-chip is-live" style="font-size:11.5px;">${qp.label}</button>
            `).join('')}
          </div>
          <form id="ai-form" class="flex-row" style="gap:8px;">
            <input id="ai-input" type="text" value="${inputVal.replace(/"/g, '&quot;')}" placeholder="輸入問題⋯" style="flex:1;padding:10px 12px;border-radius:12px;border:none;background:var(--bg-2);font-size:13.5px;" />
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
// 4. SETTINGS & PROGRESS BACKUP MODAL (Theme, 4-Level Font, Haptics, Backup)
// =========================================================================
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
          <h3 id="dlg-settings-title" class="serif-title" style="margin:0;font-size:18px;font-weight:700;">設定</h3>
          <button type="button" id="ms-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;" aria-label="關閉">✕</button>
        </div>

        <div class="dialog-body stack-md">
          <!-- Theme Toggle -->
          <div class="stack-sm">
            <div style="font-size:12.5px;font-weight:700;color:var(--ink-muted);">主題</div>
            <div class="seg-tabs" role="group" aria-label="主題" style="grid-template-columns:1fr 1fr;background:var(--bg);">
              <button type="button" data-th="dark" aria-pressed="${s.theme === 'dark'}" class="${s.theme === 'dark' ? 'is-active' : ''}">🌙 深夜</button>
              <button type="button" data-th="light" aria-pressed="${s.theme === 'light'}" class="${s.theme === 'light' ? 'is-active' : ''}">☀️ 暖紙</button>
            </div>
          </div>

          <!-- 4-Level Font Scale -->
          <div class="stack-sm">
            <div style="font-size:12.5px;font-weight:700;color:var(--ink-muted);">字體大小</div>
            <div class="seg-tabs" role="group" aria-label="字體大小" style="grid-template-columns:repeat(4,1fr);background:var(--bg);">
              ${(['sm','md','lg','xl'] as FontScale[]).map((sc) => {
                const lbl = sc === 'sm' ? '小' : sc === 'md' ? '標準' : sc === 'lg' ? '大' : '特大';
                return `<button type="button" data-fs="${sc}" aria-pressed="${s.fontScale === sc}" class="${s.fontScale === sc ? 'is-active' : ''}">${lbl}</button>`;
              }).join('')}
            </div>
          </div>

          <!-- Haptics Toggle -->
          <div class="codex-card flex-between" style="background:var(--bg);">
            <span style="font-size:13.5px;font-weight:700;">觸感震動</span>
            <button type="button" id="ms-haptics" class="toggle-pill ${s.haptics ? 'is-on' : ''}" aria-pressed="${s.haptics}">${s.haptics ? '● 開' : '○ 關'}</button>
          </div>

          <!-- Pure Offline Export/Import Progress Backup Code -->
          <div class="codex-card stack-sm" style="background:var(--bg);">
            <div style="font-size:13.5px;font-weight:700;color:var(--gold);">進度備份</div>
            <div class="flex-row" style="gap:8px;">
              <button type="button" id="ms-export" class="icon-btn gold-edge">📤 匯出</button>
              <button type="button" id="ms-import" class="icon-btn">📥 還原</button>
            </div>
            <textarea id="ms-backup-box" rows="2" placeholder="貼上備份碼⋯" style="width:100%;padding:8px 10px;border-radius:10px;border:none;background:var(--bg-2);font-family:var(--font-mono);font-size:11.5px;resize:none;">${backupCode}</textarea>
          </div>

          <!-- App Version & Update -->
          <div class="codex-card flex-between" style="background:var(--bg);gap:8px;">
            <span style="font-size:13.5px;font-weight:700;">版本 <span class="font-mono" style="color:var(--gold);margin-left:4px;">${APP_VERSION}</span></span>
            <button type="button" id="ms-check-update" class="icon-btn gold-edge" style="min-height:36px;padding:7px 14px;">↻ 檢查更新</button>
          </div>
        </div>
      </div>
    `;

    dlg!.querySelector('#ms-close')!.addEventListener('click', () => dlg!.close());
    dlg!.querySelectorAll<HTMLButtonElement>('[data-th]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(8);
        store.setTheme(b.dataset.th as ThemeMode);
        render();
        onChange?.();
      });
    });
    dlg!.querySelectorAll<HTMLButtonElement>('[data-fs]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(8);
        store.setFontScale(b.dataset.fs as FontScale);
        render();
      });
    });
    dlg!.querySelector('#ms-haptics')!.addEventListener('click', () => {
      store.setHaptics(!store.settings.haptics);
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
    dlg!.querySelector('#ms-check-update')!.addEventListener('click', () => {
      dlg!.close();
      void checkAndUpdateApp({ source: 'button' });
    });
  }

  render();
  dlg.showModal();
}

// =========================================================================
// 5. READER POPUP TOC & TOOLBOX MODAL (Pages / All Chapters + Quick Actions)
// =========================================================================
const TOC_STORY_COLORS = ['var(--seg-gold)', 'var(--seg-blue)', 'var(--seg-coral)'];

function tocDotColor(kind: 'story' | 'lab' | 'quiz', storyIdx: number): string {
  if (kind === 'lab') return 'var(--seg-purple)';
  if (kind === 'quiz') return 'var(--seg-green)';
  return TOC_STORY_COLORS[storyIdx % TOC_STORY_COLORS.length];
}

export function openReaderTocModal(opts: {
  chapter: Chapter;
  currentPageIdx: number;
  onJumpPage: (idx: number) => void;
  onSelectChapter: (chapterId: string) => void;
  onBackAtlas: (era: EraNum) => void;
  onOpenToolbox: () => void;
}): void {
  const dlg = document.getElementById('modal-reader-toc') as HTMLDialogElement | null;
  if (!dlg) return;
  store.haptic(10);

  let tab: 'pages' | 'book' = 'pages';
  const { chapter, currentPageIdx } = opts;

  function render(): void {
    const completedSet = new Set(store.progress.completedChapters);
    const completedCount = completedSet.size;
    let storyCounter = 0;

    const pagesHtml = chapter.pages.map((p, idx) => {
      const color = tocDotColor(p.kind, storyCounter);
      if (p.kind === 'story') storyCounter++;
      const isCur = idx === currentPageIdx;
      const safeTitle = p.kind === 'lab' ? '🧩 神秘文物修復' : p.kind === 'quiz' ? `🎲 ${p.heading}` : p.heading;
      return `
        <button type="button" data-rtoc-pg="${idx}" class="select-row ${isCur ? 'is-active' : ''}" style="background:${isCur ? 'var(--gold-soft)' : 'var(--bg)'};padding:11px 12px;display:flex;align-items:center;gap:10px;">
          <span style="width:9px;height:9px;border-radius:999px;background:${color};flex-shrink:0;"></span>
          <span class="truncate" style="min-width:0;flex:1;font-size:13.5px;font-weight:700;color:${isCur ? 'var(--gold)' : 'var(--ink)'};">${idx + 1}. ${safeTitle}</span>
          ${isCur ? '<span class="sel-badge">目前</span>' : ''}
        </button>
      `;
    }).join('');

    const bookHtml = ([1, 2, 3, 4, 5, 6] as EraNum[]).map((era) => {
      const eraChapters = CHAPTERS.filter((c) => c.era === era);
      if (!eraChapters.length) return '';
      return `
        <div class="stack-sm" style="gap:6px;">
          <div class="flex-between" style="padding:2px 4px;gap:8px;">
            <span class="serif-title" style="font-size:13px;font-weight:700;color:var(--gold);">E${era} · ${ERAS[era].name}</span>
            <span class="font-mono" style="font-size:11px;color:var(--ink-muted);">${ERAS[era].span}</span>
          </div>
          ${eraChapters.map((c) => {
            const pol = POLITY_MAP[c.polityId];
            const isCur = c.id === chapter.id;
            const isDone = completedSet.has(c.id);
            return `
              <button type="button" data-rtoc-ch="${c.id}" class="select-row ${isCur ? 'is-active' : ''}" style="background:${isCur ? 'var(--gold-soft)' : 'var(--bg)'};padding:11px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="truncate" style="min-width:0;flex:1;font-size:13.5px;font-weight:700;color:${isCur ? 'var(--gold)' : 'var(--ink)'};">${pol?.icon ?? '📜'} ${c.title}</span>
                ${isCur
                  ? '<span class="sel-badge">閱讀中</span>'
                  : `<span style="font-size:11.5px;font-weight:700;white-space:nowrap;color:${isDone ? 'var(--ok)' : 'var(--ink-muted)'};">${isDone ? '已讀' : '→'}</span>`}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    dlg!.innerHTML = `
      <div class="dialog-surface">
        <div class="dialog-header">
          <h3 id="dlg-rtoc-title" class="serif-title truncate" style="margin:0;font-size:18px;font-weight:700;min-width:0;">${chapter.title}</h3>
          <button type="button" id="rtoc-close" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;flex-shrink:0;" aria-label="關閉目錄">✕</button>
        </div>

        <div class="dialog-body stack-md">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button type="button" id="rtoc-back-atlas" class="icon-btn" style="padding:10px;border-radius:12px;background:var(--bg);">🗺️ 時代輿圖</button>
            <button type="button" id="rtoc-toolbox" class="icon-btn gold-edge" style="padding:10px;border-radius:12px;">🧭 工具箱</button>
          </div>

          <div class="seg-tabs" role="tablist" style="grid-template-columns:1fr 1fr;background:var(--bg);">
            <button type="button" role="tab" id="rtoc-tab-pages" aria-selected="${tab === 'pages'}" class="${tab === 'pages' ? 'is-active' : ''}" style="white-space:nowrap;">📄 本章 (${chapter.pages.length})</button>
            <button type="button" role="tab" id="rtoc-tab-book" aria-selected="${tab === 'book'}" class="${tab === 'book' ? 'is-active' : ''}" style="white-space:nowrap;">📚 全書 (${completedCount}/${CHAPTERS.length})</button>
          </div>

          <div class="stack-sm">
            ${tab === 'pages' ? pagesHtml : bookHtml}
          </div>
        </div>
      </div>
    `;

    dlg!.querySelector('#rtoc-close')!.addEventListener('click', () => dlg!.close());
    dlg!.querySelector('#rtoc-back-atlas')!.addEventListener('click', () => {
      dlg!.close();
      opts.onBackAtlas(chapter.era);
    });
    dlg!.querySelector('#rtoc-toolbox')!.addEventListener('click', () => {
      dlg!.close();
      opts.onOpenToolbox();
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
  }

  render();
  dlg.showModal();
}

