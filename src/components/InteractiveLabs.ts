import { store } from '../state';
import type { LabType } from '../types';

export function mountInteractiveLab(container: HTMLElement, labType: LabType): void {
  switch (labType) {
    case 'artifact-tablet':
      renderArtifactTabletLab(container);
      break;
    case 'dilemma-rubicon':
      renderDilemmaLab(container, RUBICON_LAB);
      break;
    case 'baghdad-network':
      renderBaghdadNetworkLab(container);
      break;
    case 'dilemma-ming':
      renderDilemmaLab(container, MING_LAB);
      break;
    case 'meiji-qing-compare':
      renderMeijiQingCompareLab(container);
      break;
    case 'coldwar-factions':
      renderColdWarFactionsLab(container);
      break;
  }
}

// =========================================================================
// ARCHETYPE 1: Artifact / Tablet Clue Unlock (Ch 1: 1177 BCE Ugarit Tablet)
// =========================================================================
function renderArtifactTabletLab(el: HTMLElement): void {
  const clues = [
    { id: 'c1', seal: '🌊 泥板一：港口急報', tag: '海上民族', text: '烏加里特國王阿穆拉比寫信求救：「七艘敵艦突然出現，燒毀我沿海城鎮，但我的精銳部隊全在赫梯前線！」' },
    { id: 'c2', seal: '🌾 泥板二：糧倉清單', tag: '百年大旱', text: '死海湖底花粉與敘利亞石碑證實，前 1250–1100 年東地中海出現嚴重特大旱災，赫梯女王甚至向法老急購糧船！' },
    { id: 'c3', seal: '⚒️ 泥板三：銅錫帳本', tag: '貿易斷鏈', text: '塞浦路斯銅船與阿富汗錫商隊陸續中斷——冇咗錫就煉唔出青銅兵器，宮殿工坊徹底停擺。' },
    { id: 'c4', seal: '🔥 泥板四：地震裂痕', tag: '地震與內亂', text: '邁錫尼與特洛伊層位呈現「地震風暴」倒塌牆體，加上饑荒引發奴隸與平民焚毀宮殿倉庫。' }
  ];
  const unlocked = new Set<string>(['c1']);

  function draw(): void {
    const allDone = unlocked.size === clues.length;
    el.innerHTML = `
      <div class="codex-card gold-bdr stack-md">
        <div class="flex-between" style="gap:8px;">
          <span style="font-size:12.5px;font-weight:700;color:var(--gold);">🏺 烏加里特窯爐考古檔案</span>
          <span class="font-mono" style="font-size:11.5px;color:${allDone ? 'var(--ok)' : 'var(--ink-muted)'};">已破譯 ${unlocked.size} / ${clues.length} 塊</span>
        </div>

        <!-- Visual Clay Tablet Stage -->
        <div style="border-radius:14px;padding:16px;background:linear-gradient(145deg, rgba(169,119,38,0.22), rgba(217,88,67,0.08));border:1px solid var(--border);display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          ${clues.map((c) => {
            const on = unlocked.has(c.id);
            return `
              <button type="button" data-clue="${c.id}" style="text-align:left;padding:10px;border-radius:12px;border:1px solid ${on ? 'var(--gold)' : 'var(--border-soft)'};background:${on ? 'var(--bg-elev)' : 'var(--bg-2)'};transition:transform 0.15s;">
                <div style="font-size:12px;font-weight:700;color:${on ? 'var(--gold)' : 'var(--ink-muted)'};">${c.seal}</div>
                <div style="font-size:11.5px;margin-top:4px;color:${on ? 'var(--ink)' : 'var(--ink-muted)'};">${on ? `✓ 已解鎖：${c.tag}` : '點擊刷開泥塵解讀 →'}</div>
              </button>
            `;
          }).join('')}
        </div>

        <div class="stack-sm">
          ${clues.filter((c) => unlocked.has(c.id)).map((c) => `
            <div style="padding:10px 12px;border-radius:12px;background:var(--bg-2);border-left:3px solid var(--gold);font-size:13px;line-height:1.6;">
              <strong style="color:var(--gold);">${c.tag}</strong>：${c.text}
            </div>
          `).join('')}
        </div>

        ${allDone ? `
          <div style="padding:12px;border-radius:14px;border:1px solid var(--ok);background:rgba(88,200,148,0.12);font-size:13px;line-height:1.65;">
            <strong style="color:var(--ok);">🧩 考古結論解鎖：系統性崩潰（Systems Collapse）！</strong><br/>
            唔係任何單一兇手，而係「特大旱災 ＋ 地震群 ＋ 銅錫斷鏈 ＋ 內亂 ＋ 海上民族」同時疊加，將高度互聯嘅青銅全球化體系一次過推倒！
          </div>
        ` : `<div style="font-size:12px;color:var(--ink-muted);text-align:center;">點擊晒全部 4 塊泥板，解鎖考古學家 Eric Cline 嘅終極破案結論！</div>`}
      </div>
    `;
    el.querySelectorAll<HTMLButtonElement>('[data-clue]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(12);
        unlocked.add(b.dataset.clue!);
        draw();
      });
    });
  }
  draw();
}

// =========================================================================
// ARCHETYPE 2: 2-Step Dilemma Sandbox w/ 3 Mini Gauges (Ch 2 Rubicon & Ch 4 Ming)
// =========================================================================
interface DilemmaConfig {
  badge: string;
  gauges: [string, string, string];
  init: [number, number, number];
  steps: {
    prompt: string;
    choices: { label: string; sub: string; delta: [number, number, number]; tag: string }[];
  }[];
  realHistorySummary: string;
  evaluate: (tags: string[], vals: [number, number, number]) => { title: string; outcome: string };
}

const RUBICON_LAB: DilemmaConfig = {
  badge: '🦅 前 49 年盧比孔河沙盒',
  gauges: ['軍團忠誠', '元老院關係', '羅馬民心'],
  init: [78, 26, 72],
  steps: [
    {
      prompt: '第 1 步：元老院限令你即刻解散高盧軍團返羅馬受審，你點回應？',
      choices: [
        { label: '⚔️ 率第十三軍團跨過盧比孔河！', sub: '高呼「骰子已擲下」，閃電進軍意大利', delta: [+15, -24, +6], tag: 'cross' },
        { label: '🏛️ 乖乖交出兵權獨自返羅馬', sub: '嘗試喺元老院法庭憑口才自辯', delta: [-45, +28, -12], tag: 'submit' }
      ]
    },
    {
      prompt: '第 2 步：若取得上風，你點處理龐培派同敗降元老？',
      choices: [
        { label: '🕊️ 實行「寬恕政策」（Clementia）', sub: '赦免布魯圖斯等政敵，展示氣度穩住羅馬', delta: [-6, +18, +14], tag: 'mercy' },
        { label: '🩸 效法蘇拉全面清洗政敵', sub: '張貼處決名單，徹底剷除元老院反對派', delta: [+10, -25, -28], tag: 'purge' }
      ]
    }
  ],
  realHistorySummary: '真實歷史：凱撒選擇「跨過盧比孔河 ＋ 寬恕政敵」。結果佢極速奪得最高權力，但獲赦免嘅布魯圖斯同卡西烏斯最終喺前 44 年合謀刺殺佢——不過共和制依然無法復活，由養子屋大維建立羅馬帝國！',
  evaluate: (tags) => {
    if (tags[0] === 'submit') {
      return {
        title: '📜 架空路線：提早落幕嘅政治家',
        outcome: '交出兵權後你迅速被元老院政敵定罪流放，龐培獨攬大權——但軍隊私兵化問題依然未解決，十年內另一位軍閥仍會終結共和制。'
      };
    }
    if (tags[1] === 'purge') {
      return {
        title: '🩸 架空路線：高壓暴君之治',
        outcome: '血洗元老院暫時壓制暗殺風險，但羅馬城陷入恐怖統治、民心盡失，行省叛亂四起，遠比奧古斯都時代更加動盪。'
      };
    }
    return {
      title: '🦅 你走出咗真實歷史軌跡！',
      outcome: '以閃電渡河奪權，再以寬容收攏羅馬秩序——凱撒憑此贏得平民愛戴與《凱撒曆》威望，卻亦因「太像國王」同留低政敵活口，喺前 44 年倒於元老院刀下。'
    };
  }
};

const MING_LAB: DilemmaConfig = {
  badge: '🐉 1433 明宣宗御前決策沙盒',
  gauges: ['國庫盈餘', '北方邊防', '印度洋海權'],
  init: [36, 48, 86],
  steps: [
    {
      prompt: '第 1 步：鄭和第七次下西洋剛返抵南京，戶部呈報國庫赤字，蒙古瓦剌又逼近長城。點算？',
      choices: [
        { label: '🧱 封海停航，轉攻陸防與運河', sub: '停止燒錢朝貢船隊，集中銀兩修繕北京邊防', delta: [+28, +26, -52], tag: 'close' },
        { label: '⛵ 開放民間海商收關稅養艦隊！', sub: '改「朝貢派錢」為「海關抽稅」，保留遠洋水師', delta: [+18, +8, +10], tag: 'trade' }
      ]
    },
    {
      prompt: '第 2 步：二十年後 1453 鄂圖曼攻陷君士坦丁堡，歐洲船隊開始向亞洲尋路，你點佈局？',
      choices: [
        { label: '⚓ 喺馬六甲與古里設常駐商港', sub: '搶佔印度洋香料中轉站，同歐洲船隊平起平坐', delta: [+12, -10, +16], tag: 'hub' },
        { label: '🔒 維持海禁，只允少數朝貢船入港', sub: '避免沿海豪商坐大，嚴格控管境內秩序', delta: [-6, +12, -24], tag: 'strict' }
      ]
    }
  ],
  realHistorySummary: '真實歷史：明朝選擇「停航封海 ＋ 專注北方陸防」。結果成功延續王朝二百年並擋住蒙古南下，但拱手讓出印度洋制海權——65 年後葡萄牙達伽馬暢通無阻進入印度洋！',
  evaluate: (tags) => {
    if (tags[0] === 'trade' && tags[1] === 'hub') {
      return {
        title: '🌊 架空路線：大明印度洋海權世紀',
        outcome: '如果明廷當年打破「重農抑商」枷鎖、靠海關稅收自負盈虧，1498 年達伽馬繞過好望角時面對嘅將係世界最強常備水師，大航海權力天平可能完全改寫！'
      };
    }
    if (tags[0] === 'close' && tags[1] === 'strict') {
      return {
        title: '🐉 你走出咗真實歷史軌跡！',
        outcome: '務實保住短期國庫同北京陸防，但撤出印度洋留下巨大權力真空；後來雖然美洲白銀經馬尼拉大量流入，中國卻失去主導全球海權嘅先機。'
      };
    }
    return {
      title: '⚖️ 折衷路線：海陸雙線拉鋸',
      outcome: '你嘗試兼顧北方騎兵防線與南洋商港，國庫壓力大增但仍保留海外據點——歷史說明一個大國能否雙線作戰，最終取決於現代稅制同金融改革。'
    };
  }
};

function renderDilemmaLab(el: HTMLElement, cfg: DilemmaConfig): void {
  let stepIdx = 0;
  let vals: [number, number, number] = [...cfg.init];
  const picked: string[] = [];

  function draw(): void {
    const done = stepIdx >= cfg.steps.length;
    const res = done ? cfg.evaluate(picked, vals) : null;

    el.innerHTML = `
      <div class="codex-card gold-bdr stack-md">
        <div class="flex-between">
          <span style="font-size:12.5px;font-weight:700;color:var(--gold);">${cfg.badge}</span>
          <span class="font-mono" style="font-size:11.5px;color:var(--ink-muted);">${done ? '推演完成' : `步驟 ${stepIdx + 1} / ${cfg.steps.length}`}</span>
        </div>

        <!-- 3 Mini Gauges -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
          ${cfg.gauges.map((g, i) => {
            const v = Math.max(5, Math.min(100, vals[i]));
            const col = v >= 65 ? 'var(--ok)' : v >= 35 ? 'var(--gold)' : 'var(--accent)';
            return `
              <div class="stack-sm" style="gap:4px;">
                <div class="flex-between" style="font-size:11.5px;font-weight:700;">
                  <span>${g}</span>
                  <span class="font-mono" style="color:${col};">${v}</span>
                </div>
                <div class="gauge-bar"><div class="gauge-fill" style="width:${v}%;background:${col};"></div></div>
              </div>
            `;
          }).join('')}
        </div>

        ${!done ? `
          <div style="padding:12px;border-radius:14px;background:var(--bg-2);font-size:13.5px;font-weight:700;line-height:1.6;">
            ${cfg.steps[stepIdx].prompt}
          </div>
          <div class="stack-sm">
            ${cfg.steps[stepIdx].choices.map((c, idx) => `
              <button type="button" data-pick="${idx}" class="codex-card" style="text-align:left;background:var(--bg-2);border-color:var(--border);padding:11px 13px;">
                <div style="font-size:13.5px;font-weight:700;color:var(--gold);">${c.label}</div>
                <div style="font-size:12px;color:var(--ink-muted);margin-top:3px;">${c.sub}</div>
              </button>
            `).join('')}
          </div>
        ` : `
          <div style="padding:13px;border-radius:14px;border:1px solid var(--gold);background:rgba(228,183,96,0.10);" class="stack-sm">
            <div style="font-size:14.5px;font-weight:700;color:var(--gold);">${res!.title}</div>
            <div style="font-size:13px;line-height:1.65;">${res!.outcome}</div>
          </div>
          <div style="padding:12px;border-radius:14px;background:var(--bg-2);font-size:12.5px;line-height:1.65;color:var(--ink-muted);">
            <strong style="color:var(--ink);">📖 對比真實歷史</strong>：${cfg.realHistorySummary}
          </div>
          <button type="button" id="lab-replay" class="icon-btn gold-edge" style="align-self:flex-start;">↺ 重新試另一條歷史分岔</button>
        `}
      </div>
    `;

    el.querySelectorAll<HTMLButtonElement>('[data-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(14);
        const ch = cfg.steps[stepIdx].choices[Number(b.dataset.pick)];
        vals = [
          Math.max(5, Math.min(100, vals[0] + ch.delta[0])),
          Math.max(5, Math.min(100, vals[1] + ch.delta[1])),
          Math.max(5, Math.min(100, vals[2] + ch.delta[2]))
        ];
        picked.push(ch.tag);
        stepIdx++;
        draw();
      });
    });

    el.querySelector('#lab-replay')?.addEventListener('click', () => {
      store.haptic(10);
      stepIdx = 0;
      vals = [...cfg.init];
      picked.length = 0;
      draw();
    });
  }
  draw();
}

// =========================================================================
// ARCHETYPE 3: Dynamic Knowledge Flow Diagram (Ch 3: Baghdad House of Wisdom)
// =========================================================================
function renderBaghdadNetworkLab(el: HTMLElement): void {
  const streams = [
    { id: 'gr', label: '🏛️ 古希臘幾何哲學', from: '雅典／拜占庭', item: '亞里士多德、歐幾里得《幾何原本》、托勒密《天文學大成》', output: '星盤改良與嚴密實驗光學（伊本・海什木）' },
    { id: 'in', label: '☸️ 古印度十進位零', from: '南亞印度', item: '0–9 十進位記數法與三角學正弦表', output: '花拉子米《代數》→ 現代 Algebra & Algorithm！' },
    { id: 'cn', label: '🏮 盛唐中國造紙術', from: '長安 → 撒馬爾罕', item: '平價耐用植物纖維紙張工藝', output: '巴格達百間書店街，翻譯量暴增十倍' },
    { id: 'ir', label: '🦁 古波斯天文醫學', from: '薩珊波斯學院', item: '醫院臨床體系與皇家天文曆法', output: '阿維森納《醫典》成為中世紀歐洲大學標準教材' }
  ];
  const active = new Set<string>(['gr', 'in']);

  function draw(): void {
    const readyRebirth = active.size === 4;
    el.innerHTML = `
      <div class="codex-card gold-bdr stack-md">
        <div class="flex-between">
          <span style="font-size:12.5px;font-weight:700;color:var(--gold);">🌙 830 CE 巴格達知識匯流儀</span>
          <span class="font-mono" style="font-size:11.5px;color:${readyRebirth ? 'var(--ok)' : 'var(--ink-muted)'};">已接通 ${active.size} / 4 條文明源流</span>
        </div>

        <!-- Visual Convergence Diagram (SVG) -->
        <svg viewBox="0 0 360 156" style="width:100%;height:auto;border-radius:14px;background:var(--ocean-a);border:1px solid var(--border-soft);display:block;">
          ${[
            { id:'gr', x:46, y:34, col:'#7EA5FA', t:'古希臘' },
            { id:'ir', x:46, y:122, col:'#E6BD68', t:'古波斯' },
            { id:'cn', x:314, y:34, col:'#E36B5B', t:'盛唐中國' },
            { id:'in', x:314, y:122, col:'#65CE9B', t:'古印度' }
          ].map((n) => {
            const on = active.has(n.id);
            return `
              <line x1="${n.x}" y1="${n.y}" x2="180" y2="78" stroke="${on ? n.col : 'rgba(255,255,255,0.14)'}" stroke-width="${on ? 2.6 : 1.2}" stroke-dasharray="${on ? '5 4' : ''}" />
              <circle cx="${n.x}" cy="${n.y}" r="${on ? 15 : 12}" fill="${on ? n.col : '#182436'}" stroke="#fff" stroke-width="1.4" opacity="${on ? 1 : 0.45}"/>
              <text x="${n.x}" y="${n.y + 27}" text-anchor="middle" fill="${on ? '#F5EFE2' : '#7C8798'}" font-size="10.5" font-weight="700">${n.t}</text>
            `;
          }).join('')}
          <circle cx="180" cy="78" r="${readyRebirth ? 30 : 25}" fill="${readyRebirth ? '#D95843' : '#1E3148'}" stroke="#E4B760" stroke-width="2.4"/>
          <text x="180" y="75" text-anchor="middle" fill="#FFF0C2" font-size="12" font-weight="800">巴格達</text>
          <text x="180" y="90" text-anchor="middle" fill="#F5EFE2" font-size="9.5">智慧宮</text>
        </svg>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
          ${streams.map((s) => {
            const on = active.has(s.id);
            return `
              <button type="button" data-st="${s.id}" class="pill-chip ${on ? 'is-active' : ''}" style="justify-content:center;padding:8px 6px;">
                ${s.label}
              </button>
            `;
          }).join('')}
        </div>

        <div class="stack-sm">
          ${streams.filter((s) => active.has(s.id)).map((s) => `
            <div style="padding:9px 11px;border-radius:11px;background:var(--bg-2);font-size:12.5px;line-height:1.55;">
              <strong style="color:var(--gold);">${s.from}</strong>（${s.item}）→ <span style="color:var(--ok);font-weight:700;">${s.output}</span>
            </div>
          `).join('')}
        </div>

        ${readyRebirth ? `
          <div style="padding:11px 12px;border-radius:12px;border:1px solid var(--ok);background:rgba(88,200,148,0.12);font-size:12.5px;line-height:1.6;">
            ✨ <strong style="color:var(--ok);">四源合流完成！</strong>兩個世紀後，呢批融合咗四大文明精華嘅阿拉伯典籍經西班牙托萊多譯成拉丁文，直接點燃歐洲文藝復興同科學革命！
          </div>
        ` : ''}
      </div>
    `;
    el.querySelectorAll<HTMLButtonElement>('[data-st]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(10);
        const id = b.dataset.st!;
        if (active.has(id) && active.size > 1) active.delete(id);
        else active.add(id);
        draw();
      });
    });
  }
  draw();
}

// =========================================================================
// ARCHETYPE 4: East-West Parallel Timeline Comparator (Ch 5: Meiji vs Late Qing)
// =========================================================================
function renderMeijiQingCompareLab(el: HTMLElement): void {
  const slices = [
    {
      yr: '1853 – 1861',
      tag: '初遇艦砲',
      jp: { title: '幕府動搖・開港簽約', body: '培里黑船逼門後，幕府被迫開國，薩摩長州等強藩迅速認識到閉關無用，開始偷派留學生赴英。', score: 38 },
      cn: { title: '鴉片戰後・太平天國', body: '大清剛簽完南京條約，隨即爆發長達 14 年嘅太平天國巨變，江南核心稅收區重創，洋務尚未起步。', score: 24 }
    },
    {
      yr: '1868 – 1873',
      tag: '制度起步',
      jp: { title: '明治維新・廢藩置縣', body: '新政府一舉廢除封建領地、收回稅權，並派「岩倉使節團」高層環球考察歐美制度兩年。', score: 68 },
      cn: { title: '自強洋務・中體西用', body: '曾國藩、李鴻章開辦江南製造局與輪船招商局，引進機器軍工，但保留科舉與分散財政。', score: 44 }
    },
    {
      yr: '1880 – 1889',
      tag: '金融與教育',
      jp: { title: '日本銀行・大日本帝國憲法', body: '建立現代中央銀行、普及義務小學（入學率破 50%）並頒布憲法與國會，工業鐵路網成型。', score: 84 },
      cn: { title: '北洋成軍・派系掣肘', body: '北洋水師購買巨艦「定遠」「鎮遠」一度居亞洲之冠，但海軍經費被挪用，各省水師互不統屬。', score: 52 }
    },
    {
      yr: '1894 – 1895',
      tag: '甲午分岔',
      jp: { title: '全面工業國家體系', body: '憑現代後勤、速射砲與全國財政動員勝出，躋身列強之林——但同時埋下軍國擴張禍根。', score: 92 },
      cn: { title: '馬關震盪・維新覺醒', body: '慘敗徹底震碎「只買機器就夠」嘅幻想，直接催生戊戌變法與後來廢科舉、辛亥革命。', score: 34 }
    }
  ];
  let idx = 0;

  function draw(): void {
    const s = slices[idx];
    el.innerHTML = `
      <div class="codex-card gold-bdr stack-md">
        <div class="flex-between">
          <span style="font-size:12.5px;font-weight:700;color:var(--gold);">⚖️ 東西現代化平行時間軸</span>
          <span class="font-mono" style="font-size:12px;color:var(--gold);">${s.yr} · ${s.tag}</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
          ${slices.map((sl, i) => `
            <button type="button" data-sl="${i}" class="pill-chip ${i === idx ? 'is-active' : ''}" style="justify-content:center;padding:6px 4px;font-size:11.5px;">
              ${sl.yr.slice(0, 4)}
            </button>
          `).join('')}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div style="padding:12px;border-radius:14px;background:var(--bg-2);border-top:3px solid var(--accent);" class="stack-sm">
            <div style="font-size:12px;font-weight:700;color:var(--accent);">🌅 明治日本</div>
            <div style="font-size:13.5px;font-weight:700;">${s.jp.title}</div>
            <div style="font-size:12px;line-height:1.58;color:var(--ink-muted);">${s.jp.body}</div>
            <div class="gauge-bar"><div class="gauge-fill" style="width:${s.jp.score}%;background:var(--accent);"></div></div>
          </div>

          <div style="padding:12px;border-radius:14px;background:var(--bg-2);border-top:3px solid var(--gold);" class="stack-sm">
            <div style="font-size:12px;font-weight:700;color:var(--gold);">🐉 晚清中國</div>
            <div style="font-size:13.5px;font-weight:700;">${s.cn.title}</div>
            <div style="font-size:12px;line-height:1.58;color:var(--ink-muted);">${s.cn.body}</div>
            <div class="gauge-bar"><div class="gauge-fill" style="width:${s.cn.score}%;background:var(--gold);"></div></div>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll<HTMLButtonElement>('[data-sl]').forEach((b) => {
      b.addEventListener('click', () => { store.haptic(10); idx = Number(b.dataset.sl); draw(); });
    });
  }
  draw();
}

// =========================================================================
// ARCHETYPE 5: Faction Relationship Web w/ Time Slices (Ch 6: Cold War)
// =========================================================================
function renderColdWarFactionsLab(el: HTMLElement): void {
  const eras = [
    {
      yr: '1949',
      title: '鐵幕初落・兩大陣營成型',
      nodes: [
        { id:'us', label:'🇺🇸 美國／北約', x:72, y:62, col:'#7EA5FA', note:'推行馬歇爾計劃重建西歐，同時支援日本與韓國成為東亞防線。' },
        { id:'su', label:'🇷🇺 蘇聯／華約', x:288, y:62, col:'#E36B5B', note:'控制東歐衛星國並成功試爆原子彈，正式開啟美蘇核威懾均勢。' },
        { id:'eu', label:'🇩🇪 分裂德國', x:180, y:32, col:'#E6BD68', note:'柏林封鎖與空運之後，德國正式分裂為西德與東德。' },
        { id:'me', label:'🇮🇱 中東新格局', x:180, y:126, col:'#5AD4DA', note:'1948 以色列建國與第一次中東戰爭，西亞油田成為兩強角力熱點。' }
      ],
      edges: [['us','eu','同盟','#58C894'], ['su','eu','封鎖','#E36B5B'], ['us','su','核威懾','#E36B5B'], ['us','me','外交拉鋸','#E6BD68']] as [string,string,string,string][]
    },
    {
      yr: '1969',
      title: '太空登月 × ARPANET 誕生',
      nodes: [
        { id:'us', label:'🇺🇸 NASA／ARPA', x:72, y:62, col:'#7EA5FA', note:'阿波羅 11 號登陸月球，同年秋天四間美國大學連通首個封包網絡 ARPANET！' },
        { id:'su', label:'🇷🇺 蘇聯太空站', x:288, y:62, col:'#E36B5B', note:'雖曾領先發射衛星與加加林上太空，但經濟結構僵化漸顯疲態，且中蘇關係破裂。' },
        { id:'eu', label:'🇪🇺 歐洲共同體', x:180, y:32, col:'#65CE9B', note:'法德和解後西歐經濟起飛，西德開始探索與東歐緩和的「東方政策」。' },
        { id:'me', label:'🛢️ 石油與東亞起飛', x:180, y:126, col:'#E6BD68', note:'日本新幹線通車、亞洲四小龍起步；中東即將迎來 1973 石油危機衝擊全球。' }
      ],
      edges: [['us','su','太空競賽','#E6BD68'], ['us','eu','經濟連動','#58C894'], ['us','me','晶片貿易','#5AD4DA'], ['su','me','代理人角力','#E36B5B']] as [string,string,string,string][]
    },
    {
      yr: '1989–91',
      title: '柏林圍牆倒塌 × 萬維網開放',
      nodes: [
        { id:'us', label:'🇺🇸 單極科技時代', x:72, y:62, col:'#7EA5FA', note:'冷戰落幕，矽谷個人電腦與商業互聯網即將席捲全球。' },
        { id:'su', label:'🇷🇺 改革與解體', x:288, y:62, col:'#A4B5D4', note:'戈巴契夫放棄武力干預東歐，1991 年蘇聯和平解體為 15 個獨立國家。' },
        { id:'eu', label:'🇩🇪 破牆統一＋WWW', x:180, y:32, col:'#58C894', note:'1989 柏林圍牆倒塌；1991 歐洲 CERN 向全球免費開放 World Wide Web！' },
        { id:'me', label:'🌏 全球供應鏈網', x:180, y:126, col:'#E6BD68', note:'中國改革開放與東亞科技供應鏈全面接軌世界，形成 2026 萬家燈火版圖。' }
      ],
      edges: [['us','eu','互聯網誕生','#58C894'], ['eu','su','破牆緩和','#5AD4DA'], ['us','me','全球化貿易','#E6BD68'], ['eu','me','跨洲航網','#58C894']] as [string,string,string,string][]
    }
  ];

  let sliceIdx = 1;
  let activeNodeId = 'us';

  function draw(): void {
    const er = eras[sliceIdx];
    const nodeMap = Object.fromEntries(er.nodes.map((n) => [n.id, n]));
    const curNode = nodeMap[activeNodeId] || er.nodes[0];

    el.innerHTML = `
      <div class="codex-card gold-bdr stack-md">
        <div class="flex-between">
          <span style="font-size:12.5px;font-weight:700;color:var(--gold);">🕸️ 冷戰勢力關係網</span>
          <span class="font-mono" style="font-size:12px;color:var(--gold);">${er.yr} · ${er.title}</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
          ${eras.map((e, i) => `
            <button type="button" data-es="${i}" class="pill-chip ${i === sliceIdx ? 'is-active' : ''}" style="justify-content:center;">
              ${e.yr}
            </button>
          `).join('')}
        </div>

        <svg viewBox="0 0 360 162" style="width:100%;height:auto;border-radius:14px;background:var(--ocean-a);border:1px solid var(--border-soft);display:block;">
          ${er.edges.map(([aId, bId, lbl, col]) => {
            const a = nodeMap[aId], b = nodeMap[bId];
            const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
            return `
              <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${col}" stroke-width="2" stroke-dasharray="4 3" opacity="0.82"/>
              <rect x="${mx - 26}" y="${my - 8}" width="52" height="16" rx="8" fill="rgba(8,16,28,0.88)" stroke="${col}" stroke-width="0.8"/>
              <text x="${mx}" y="${my + 3.5}" text-anchor="middle" fill="#F5EFE2" font-size="9.5" font-weight="700">${lbl}</text>
            `;
          }).join('')}
          ${er.nodes.map((n) => {
            const sel = n.id === curNode.id;
            return `
              <g data-fnode="${n.id}" style="cursor:pointer;">
                <circle cx="${n.x}" cy="${n.y}" r="${sel ? 20 : 15}" fill="${sel ? '#D95843' : n.col}" stroke="#fff" stroke-width="${sel ? 2.4 : 1.3}"/>
                <text x="${n.x}" y="${n.y + 30}" text-anchor="middle" fill="${sel ? '#FFF0C2' : '#E6DFD0'}" font-size="10.5" font-weight="700">${n.label}</text>
              </g>
            `;
          }).join('')}
        </svg>

        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${er.nodes.map((n) => `
            <button type="button" data-fbtn="${n.id}" class="pill-chip ${n.id === curNode.id ? 'is-active' : ''}">${n.label}</button>
          `).join('')}
        </div>

        <div style="padding:11px 13px;border-radius:12px;background:var(--bg-2);border-left:3px solid var(--gold);font-size:13px;line-height:1.6;">
          <strong style="color:var(--gold);">${curNode.label}（${er.yr}）</strong>：${curNode.note}
        </div>
      </div>
    `;

    el.querySelectorAll<HTMLButtonElement>('[data-es]').forEach((b) => {
      b.addEventListener('click', () => { store.haptic(10); sliceIdx = Number(b.dataset.es); draw(); });
    });
    el.querySelectorAll<Element>('[data-fnode], [data-fbtn]').forEach((b) => {
      b.addEventListener('click', () => {
        store.haptic(10);
        activeNodeId = (b as HTMLElement).dataset.fnode || (b as HTMLElement).dataset.fbtn || 'us';
        draw();
      });
    });
  }
  draw();
}
