import { GEO_BLOCKS, WORLD_POLYS } from '../data/geoWorld';
import { ERAS, getEraPolities, LAND_LINES, POLITY_MAP, THREADS, TINTS } from '../data/polities';
import { showToast, store } from '../state';
import type { EraNum } from '../types';

export interface AtlasMountOpts {
  initialEra?: EraNum;
  initialThreadId?: string | null;
  initialPolityId?: string | null;
  onGoCover: () => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenVault: () => void;
  onOpenFigures: () => void;
  onOpenDebates: () => void;
  onOpenSettings: () => void;
}

const BLOCK_BOUNDS: Record<string, { minLon: number; maxLon: number; minLat: number; maxLat: number }> = {};
for (const [blk, rings] of Object.entries(GEO_BLOCKS)) {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i += 2) {
      const lo = ring[i], la = ring[i + 1];
      if (lo < minLon) minLon = lo;
      if (lo > maxLon) maxLon = lo;
      if (la < minLat) minLat = la;
      if (la > maxLat) maxLat = la;
    }
  }
  if (minLon <= maxLon) BLOCK_BOUNDS[blk] = { minLon, maxLon, minLat, maxLat };
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.trim();
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(clean);
  if (!m) return `rgba(242, 184, 75, ${alpha})`;
  return `rgba(${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}, ${alpha})`;
}

function ptInRing(lon: number, lat: number, ring: number[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const xi = ring[i], yi = ring[i + 1], xj = ring[j], yj = ring[j + 1];
    const inter = ((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi);
    if (inter) inside = !inside;
  }
  return inside;
}

export function mountAtlasView(root: HTMLElement, opts: AtlasMountOpts): () => void {
  const startEra: EraNum = opts.initialEra ?? 1;
  const startThread = opts.initialThreadId !== undefined
    ? opts.initialThreadId
    : (Object.values(THREADS).find((th) => th.era === startEra)?.id ?? null);

  const MIN_ZOOM = 0.85;
  const MAX_ZOOM = 5.5;
  const LABEL_FADE_START = 1.24;
  const LABEL_FADE_END = 1.44;
  const clampZoom = (z: number) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z));
  const clampLon = (lo: number) => Math.max(-135, Math.min(165, lo));
  const clampLat = (la: number) => Math.max(-30, Math.min(62, la));

  const st = {
    tab: 'map' as 'map' | 'era',
    era: startEra,
    activeThread: startThread,
    showArcs: true,
    threadMenuOpen: false,
    selectedPolity: opts.initialPolityId ?? null,
    hoverPolity: null as string | null,
    camLon: ERAS[startEra].cam.lon,
    camLat: ERAS[startEra].cam.lat,
    camZoom: ERAS[startEra].cam.zoom,
    tgtLon: ERAS[startEra].cam.lon,
    tgtLat: ERAS[startEra].cam.lat,
    tgtZoom: ERAS[startEra].cam.zoom,
    t: 0
  };

  const vaultCount = (store.progress.unlockedArtifacts ?? []).length;

  root.innerHTML = `
    <div class="atlas-shell folio-next">
      <!-- Slim Single-Row Top Bar -->
      <header class="top-bar">
        <button id="at-back-cover" type="button" class="icon-btn">← 地球儀</button>
        <div class="serif-title truncate" style="font-weight:700;font-size:var(--fs-lg);letter-spacing:0.12em;">時代輿圖</div>
        <button id="at-settings" type="button" class="icon-btn is-ghost" style="font-size:20px;" aria-label="設定">⚙️</button>
      </header>

      <!-- 2-Way Directory Switcher -->
      <div style="padding:6px 14px 6px;max-width:1080px;width:100%;margin:0 auto;flex-shrink:0;">
        <div class="seg-tabs" role="tablist" aria-label="輿圖檢視模式" style="grid-template-columns:1fr 1fr;">
          <button id="at-tab-map" type="button" role="tab" aria-selected="true" class="is-active">🗺️ 輿圖</button>
          <button id="at-tab-era" type="button" role="tab" aria-selected="false">📜 六大時代</button>
        </div>
      </div>

      <!-- TAB A: ERA-DYNAMIC INTERACTIVE MAP -->
      <div id="at-panel-map" role="tabpanel" aria-labelledby="at-tab-map" class="atlas-content thin-scroll">
        <div class="atlas-map-outer">
          <div class="atlas-map-box">
            <canvas id="atlas-canvas" class="atlas-canvas"></canvas>

            <div style="position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:5px;z-index:10;align-items:center;">
              <button id="at-zoom-in" type="button" class="icon-btn" style="width:32px;height:32px;padding:0;" aria-label="放大">+</button>
              <button id="at-zoom-out" type="button" class="icon-btn" style="width:32px;height:32px;padding:0;" aria-label="縮小">−</button>
              <button id="at-zoom-reset" type="button" class="icon-btn gold-edge" style="width:32px;height:32px;padding:0;" title="重設視野" aria-label="重設視野">◎</button>
              <span id="at-zoom-badge" class="atlas-zoom-badge font-mono"></span>
            </div>
          </div>

          <!-- Anchored Top-Left Extending Thread Card -->
          <div id="at-hud-wrap" class="atlas-hud-wrap" data-open="false">
            <button id="at-hud-btn" type="button" class="atlas-hud-btn" aria-expanded="false" aria-controls="at-thread-panel">
              <div class="atlas-hud-head">
                <span id="at-hud-title" class="serif-title truncate"></span>
                <span class="atlas-hud-chevron" aria-hidden="true">▾</span>
              </div>
            </button>
            <div id="at-thread-panel" class="atlas-hud-panel hidden">
              <div class="atlas-arc-row">
                <span style="font-size:var(--fs-sm);font-weight:700;">脈絡連線</span>
                <button id="at-arc-toggle" type="button" class="toggle-pill is-on" aria-pressed="true">● 開</button>
              </div>
              <div id="at-thread-list" class="atlas-thread-list thin-scroll"></div>
            </div>
          </div>
        </div>

        <!-- Era Switcher Slider -->
        <div class="codex-card stack-sm" style="gap:6px;padding:11px 14px;">
          <div class="flex-between" style="font-size:var(--fs-sm);font-weight:700;gap:8px;">
            <span id="at-era-title" style="color:var(--gold);font-weight:800;white-space:nowrap;"></span>
            <span id="at-era-span" class="font-mono" style="font-size:var(--fs-xs);color:var(--ink-muted);white-space:nowrap;"></span>
          </div>
          <input id="at-era-slider" type="range" min="1" max="6" step="1" value="${startEra}" class="codex-slider" aria-label="切換時代" />
          <div style="display:grid;grid-template-columns:repeat(6,1fr);text-align:center;font-size:var(--fs-xs);color:var(--ink-muted);">
            <span>遠古</span><span>古典</span><span>中古</span><span>航海</span><span>工業</span><span>現代</span>
          </div>
        </div>

        <!-- Quick Tap Strip for Active Era Polities -->
        <div id="at-quick-chips" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
      </div>

      <!-- TAB B: SIX ERAS DIRECTORY -->
      <div id="at-panel-era" role="tabpanel" aria-labelledby="at-tab-era" class="atlas-content thin-scroll hidden"></div>

      <!-- Floating Bottom Pill Dock -->
      <div class="atlas-dock-wrap">
        <div class="atlas-dock-pill">
          <button id="at-dock-vault" type="button" class="is-gold">🏛️ 收藏館${vaultCount ? ` (${vaultCount})` : ''}</button>
          <button id="at-dock-figures" type="button">👤 人物圖鑑</button>
          <button id="at-dock-debates" type="button">⚖️ 思辨廳</button>
        </div>
      </div>

      <!-- SLIDE-UP POLITY CHRONICLE DRAWER -->
      <div id="polity-sheet" class="polity-sheet">
        <div class="flex-between" style="padding:14px 16px 8px;gap:10px;flex-shrink:0;">
          <div style="min-width:0;">
            <div id="ps-region" style="font-size:var(--fs-xs);font-weight:700;color:var(--gold);"></div>
            <h2 id="ps-name" class="serif-title truncate" style="margin:2px 0 0;font-size:var(--fs-xl);font-weight:700;"></h2>
          </div>
          <button id="ps-close" type="button" class="icon-btn" style="border-radius:999px;width:32px;height:32px;padding:0;" aria-label="關閉檔案">✕</button>
        </div>
        <div id="ps-body" class="thin-scroll stack-md" style="padding:8px 16px calc(20px + var(--safe-bottom));overflow-y:auto;"></div>
      </div>
    </div>
  `;

  const canvas = root.querySelector('#atlas-canvas') as HTMLCanvasElement;
  const slider = root.querySelector('#at-era-slider') as HTMLInputElement;
  const sheet = root.querySelector('#polity-sheet') as HTMLElement;
  const zoomBadge = root.querySelector('#at-zoom-badge') as HTMLElement;

  function tok(name: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function geoToAtlas(lon: number, lat: number, w: number, h: number, lonC = st.camLon, latC = st.camLat, z = st.camZoom) {
    const scale = (w / 320) * z;
    return {
      x: w * 0.5 + (lon - lonC) * scale,
      y: h * 0.54 - (lat - latC) * scale * 1.18
    };
  }

  function atlasToGeo(px: number, py: number, w: number, h: number, lonC = st.camLon, latC = st.camLat, z = st.camZoom) {
    const scale = (w / 320) * z;
    return {
      lon: lonC + (px - w * 0.5) / scale,
      lat: latC - (py - h * 0.54) / (scale * 1.18)
    };
  }

  function hitTestPolity(mx: number, my: number, w: number, h: number): string | null {
    const polities = getEraPolities(st.era);
    const dotModeActive = st.camZoom < LABEL_FADE_END;
    let bestPin: string | null = null;
    let bestD = dotModeActive ? 22 : 20;
    for (let i = polities.length - 1; i >= 0; i--) {
      const pol = polities[i];
      const p = geoToAtlas(pol.lon, pol.lat, w, h);
      const d = Math.hypot(p.x - mx, p.y - my);
      const thresh = dotModeActive
        ? ((pol.focal || pol.live) ? 22 : 17)
        : (pol.focal ? 20 : 14);
      if (d < thresh && d < bestD) { bestD = d; bestPin = pol.id; }
    }
    if (bestPin) return bestPin;

    const { lon, lat } = atlasToGeo(mx, my, w, h);
    for (let i = polities.length - 1; i >= 0; i--) {
      const pol = polities[i];
      for (const blk of pol.blocks) {
        const rings = GEO_BLOCKS[blk];
        if (!rings) continue;
        for (const ring of rings) {
          if (ptInRing(lon, lat, ring)) return pol.id;
        }
      }
    }
    return null;
  }

  function setEra(eraNum: EraNum, keepCam = false): void {
    st.era = eraNum;
    slider.value = String(eraNum);
    const matchTh = Object.values(THREADS).find((th) => th.era === eraNum);
    st.activeThread = matchTh ? matchTh.id : null;
    if (!keepCam) {
      st.tgtLon = ERAS[eraNum].cam.lon;
      st.tgtLat = ERAS[eraNum].cam.lat;
      st.tgtZoom = ERAS[eraNum].cam.zoom;
    }
    if (st.selectedPolity && POLITY_MAP[st.selectedPolity]?.era !== eraNum) {
      st.selectedPolity = null;
      sheet.classList.remove('is-open');
    }
    renderThreadList();
    renderQuickChips();
    updateHUD();
  }

  function selectThread(tid: string): void {
    store.haptic(10);
    const th = THREADS[tid];
    if (!th) return;
    st.era = th.era;
    slider.value = String(th.era);
    st.activeThread = tid;
    st.showArcs = true;
    st.tgtLon = ERAS[th.era].cam.lon;
    st.tgtLat = ERAS[th.era].cam.lat;
    st.tgtZoom = ERAS[th.era].cam.zoom;
    syncArcToggleUI();
    renderThreadList();
    renderQuickChips();
    setThreadMenuOpen(false);
  }

  function openPolitySheet(polityId: string): void {
    const pol = POLITY_MAP[polityId];
    if (!pol) return;
    store.haptic(12);
    setThreadMenuOpen(false);
    if (pol.era !== st.era) setEra(pol.era, true);

    st.selectedPolity = polityId;
    st.tgtLon = clampLon(pol.lon);
    st.tgtLat = clampLat(pol.lat - 5);
    st.tgtZoom = clampZoom(pol.isEmpire ? 1.85 : 2.55);

    const relThreads = Object.values(THREADS).filter((th) => th.nodes.includes(polityId));
    if (relThreads.length > 0 && (!st.activeThread || !THREADS[st.activeThread]?.nodes.includes(polityId))) {
      st.activeThread = relThreads[0].id;
      renderThreadList();
    }

    const landLine = LAND_LINES[pol.landLine];
    const chainPols = landLine ? landLine.chain.map((id) => POLITY_MAP[id]).filter(Boolean) : [];

    (root.querySelector('#ps-region') as HTMLElement).textContent = `Era ${pol.era} · ${pol.reg}`;
    (root.querySelector('#ps-name') as HTMLElement).textContent = `${pol.icon} ${pol.name}`;

    const body = root.querySelector('#ps-body') as HTMLElement;
    body.innerHTML = `
      ${chainPols.length > 1 ? `
        <div class="stack-sm" style="gap:6px;">
          <div style="font-size:var(--fs-sm);font-weight:700;color:var(--gold);">古今演變</div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:5px;">
            ${chainPols.map((cp, idx) => `
              <button type="button" data-jump-polity="${cp.id}" class="pill-chip ${cp.live ? 'is-live' : ''} ${cp.id === pol.id ? 'is-active' : ''}" aria-pressed="${cp.id === pol.id}">
                E${cp.era} ${cp.short}
              </button>${idx < chainPols.length - 1 ? '<span style="font-size:var(--fs-xs);opacity:0.45;">→</span>' : ''}
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${relThreads.length ? `
        <div class="stack-sm" style="gap:6px;">
          <div style="font-size:var(--fs-sm);font-weight:700;color:var(--gold);">跨區脈絡</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${relThreads.map((th) => `
              <button type="button" data-jump-thread="${th.id}" class="pill-chip is-live ${st.activeThread === th.id ? 'is-active' : ''}" aria-pressed="${st.activeThread === th.id}">
                ${th.name}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="stack-sm" style="gap:8px;">
        <div style="font-size:var(--fs-sm);font-weight:700;color:var(--ink-muted);">章節</div>
        ${pol.stories.map((s) => {
          const isDone = s.chapterId ? store.progress.completedChapters.includes(s.chapterId) : false;
          return `
            <button type="button" ${s.chapterId ? `data-open-ch="${s.chapterId}"` : 'data-preview-only="1"'}
              class="select-row ${s.live ? 'is-active' : ''}"
              style="padding:12px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <span style="font-size:var(--fs-md);font-weight:700;min-width:0;flex:1;">${s.title}</span>
              <span class="${s.live ? 'sel-badge' : ''}" style="${s.live ? (isDone ? 'background:var(--ok);color:var(--ok-ink);' : '') : 'font-size:var(--fs-xs);font-weight:700;color:var(--ink-muted);white-space:nowrap;'}">
                ${isDone ? '已讀' : s.live ? '立即閱讀 →' : '籌備中'}
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    body.querySelectorAll<HTMLButtonElement>('[data-jump-polity]').forEach((btn) => {
      btn.addEventListener('click', () => openPolitySheet(btn.dataset.jumpPolity!));
    });
    body.querySelectorAll<HTMLButtonElement>('[data-jump-thread]').forEach((btn) => {
      btn.addEventListener('click', () => { selectThread(btn.dataset.jumpThread!); openPolitySheet(polityId); });
    });
    body.querySelectorAll<HTMLButtonElement>('[data-open-ch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sheet.classList.remove('is-open');
        opts.onOpenChapter(btn.dataset.openCh!);
      });
    });
    body.querySelectorAll<HTMLButtonElement>('[data-preview-only]').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast('此章節正逐批製作中');
      });
    });

    sheet.classList.add('is-open');
    renderQuickChips();
  }

  function setThreadMenuOpen(open: boolean): void {
    st.threadMenuOpen = open;
    const wrap = root.querySelector('#at-hud-wrap') as HTMLElement | null;
    const btn = root.querySelector('#at-hud-btn') as HTMLButtonElement | null;
    const panel = root.querySelector('#at-thread-panel') as HTMLElement | null;
    if (!wrap || !btn || !panel) return;
    wrap.dataset.open = open ? 'true' : 'false';
    btn.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('hidden', !open);
    updateHUD();
  }

  function syncArcToggleUI(): void {
    const btn = root.querySelector('#at-arc-toggle') as HTMLButtonElement | null;
    if (!btn) return;
    btn.textContent = st.showArcs ? '● 開' : '○ 關';
    btn.classList.toggle('is-on', st.showArcs);
    btn.setAttribute('aria-pressed', String(st.showArcs));
  }

  function renderThreadList(): void {
    const wrap = root.querySelector('#at-thread-list') as HTMLElement | null;
    if (!wrap) return;
    wrap.innerHTML = Object.values(THREADS).map((th) => {
      const active = st.activeThread === th.id;
      return `
        <button type="button" data-tid="${th.id}" class="atlas-thread-item ${active ? 'is-active' : ''}" aria-pressed="${active}">
          <span class="truncate">${th.name}</span>
          ${active
            ? `<span class="sel-badge font-mono">E${th.era}</span>`
            : `<span class="font-mono" style="font-size:var(--fs-xs);color:var(--ink-muted);white-space:nowrap;">E${th.era}</span>`}
        </button>
      `;
    }).join('');
    wrap.querySelectorAll<HTMLButtonElement>('[data-tid]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        selectThread(b.dataset.tid!);
      });
    });
  }

  let chipEra: EraNum | null = null;
  const chipBtnMap = new Map<string, HTMLButtonElement>();
  let lastChipSig = '';
  let lastChipSyncAt = 0;

  function syncQuickChipsOrder(force = false): void {
    const now = performance.now();
    if (!force && now - lastChipSyncAt < 120) return;
    const wrap = root.querySelector('#at-quick-chips') as HTMLElement | null;
    if (!wrap) return;

    const w = canvas.clientWidth || 360;
    const h = canvas.clientHeight || 340;
    const pols = getEraPolities(st.era);

    const ranked = pols.map((pol) => {
      const p = geoToAtlas(pol.lon, pol.lat, w, h);
      const pinInView = p.x >= 6 && p.x <= w - 6 && p.y >= 14 && p.y <= h - 10;
      let territoryInView = false;
      if (!pinInView) {
        for (const blk of pol.blocks) {
          const b = BLOCK_BOUNDS[blk];
          if (!b) continue;
          const p1 = geoToAtlas(b.minLon, b.maxLat, w, h);
          const p2 = geoToAtlas(b.maxLon, b.minLat, w, h);
          const minX = Math.min(p1.x, p2.x), maxX = Math.max(p1.x, p2.x);
          const minY = Math.min(p1.y, p2.y), maxY = Math.max(p1.y, p2.y);
          if (maxX >= 0 && minX <= w && maxY >= 0 && minY <= h) {
            territoryInView = true;
            break;
          }
        }
      }
      const tier = pinInView ? 0 : (territoryInView ? 1 : 2);
      const inView = tier < 2;
      const normDist = Math.hypot(
        (p.x - w * 0.5) / Math.max(1, w * 0.5),
        (p.y - h * 0.54) / Math.max(1, h * 0.5)
      );
      return { pol, tier, inView, normDist };
    });

    ranked.sort((a, b) => a.tier - b.tier || a.normDist - b.normDist);

    const sig = `${st.era}|${st.selectedPolity ?? ''}|` + ranked.map((r) => `${r.pol.id}:${r.inView ? 1 : 0}`).join(',');
    if (!force && sig === lastChipSig) return;
    lastChipSig = sig;
    lastChipSyncAt = now;

    ranked.forEach(({ pol, inView }, idx) => {
      const btn = chipBtnMap.get(pol.id);
      if (!btn) return;
      const sel = st.selectedPolity === pol.id;
      btn.classList.toggle('is-active', sel);
      btn.classList.toggle('is-offview', !inView);
      btn.setAttribute('aria-pressed', String(sel));
      if (wrap.children[idx] !== btn) {
        wrap.insertBefore(btn, wrap.children[idx] ?? null);
      }
    });
  }

  function renderQuickChips(): void {
    const wrap = root.querySelector('#at-quick-chips') as HTMLElement | null;
    if (!wrap) return;
    if (chipEra !== st.era) {
      chipBtnMap.clear();
      wrap.innerHTML = '';
      const pols = getEraPolities(st.era);
      for (const pol of pols) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.pid = pol.id;
        btn.className = `pill-chip${pol.live ? ' is-live' : ''}`;
        btn.textContent = `${pol.icon} ${pol.short}${pol.live ? ' ★' : ''}`;
        btn.addEventListener('click', () => openPolitySheet(pol.id));
        chipBtnMap.set(pol.id, btn);
        wrap.appendChild(btn);
      }
      chipEra = st.era;
      lastChipSig = '';
    }
    syncQuickChipsOrder(true);
  }

  function updateHUD(): void {
    const th = st.activeThread && THREADS[st.activeThread]?.era === st.era ? THREADS[st.activeThread] : null;
    const eInfo = ERAS[st.era];
    (root.querySelector('#at-hud-title') as HTMLElement).textContent =
      th ? th.name : `Era ${st.era} · ${eInfo.name}`;
    (root.querySelector('#at-era-title') as HTMLElement).textContent = `ERA ${st.era} · ${eInfo.name}`;
    (root.querySelector('#at-era-span') as HTMLElement).textContent = eInfo.span;
  }

  function renderDirectoryTabs(): void {
    const eraPanel = root.querySelector('#at-panel-era') as HTMLElement;
    eraPanel.innerHTML = ([1, 2, 3, 4, 5, 6] as EraNum[]).map((eNum) => {
      const info = ERAS[eNum];
      const pols = [...getEraPolities(eNum)].sort((a, b) => Number(b.live) - Number(a.live));
      return `
        <div class="stack-sm" style="gap:7px;">
          <div class="flex-between" style="padding:2px 4px;gap:8px;">
            <span class="serif-title truncate" style="font-size:var(--fs-md);font-weight:700;color:var(--gold);white-space:nowrap;">Era ${eNum} · ${info.name}</span>
            <span class="font-mono" style="font-size:var(--fs-xs);color:var(--ink-muted);white-space:nowrap;flex-shrink:0;">${info.span}</span>
          </div>
          ${pols.map((pol) => `
            <button type="button" data-dir-pol="${pol.id}" class="select-row ${pol.live ? 'is-active' : ''}" style="padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <span class="truncate" style="font-size:var(--fs-md);font-weight:700;">${pol.icon} ${pol.name}</span>
              <span style="font-size:var(--fs-xs);font-weight:700;white-space:nowrap;color:${pol.live ? 'var(--gold)' : 'var(--ink-muted)'};">${pol.live ? '閱讀 →' : '預告'}</span>
            </button>
          `).join('')}
        </div>
      `;
    }).join('');
    eraPanel.querySelectorAll<HTMLButtonElement>('[data-dir-pol]').forEach((b) => {
      b.addEventListener('click', () => { setTab('map'); openPolitySheet(b.dataset.dirPol!); });
    });
  }

  function setTab(tab: 'map' | 'era'): void {
    st.tab = tab;
    setThreadMenuOpen(false);
    (['map', 'era'] as const).forEach((k) => {
      const btn = root.querySelector(`#at-tab-${k}`) as HTMLElement;
      btn.classList.toggle('is-active', k === tab);
      btn.setAttribute('aria-selected', String(k === tab));
      (root.querySelector(`#at-panel-${k}`) as HTMLElement).classList.toggle('hidden', k !== tab);
    });
    if (tab !== 'map') sheet.classList.remove('is-open');
  }

  let rafId = 0;
  function drawAtlas(): void {
    st.t += 0.016;
    if (st.tab === 'map') {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 360;
      const h = canvas.clientHeight || 340;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d')!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      st.camLon += (st.tgtLon - st.camLon) * 0.14;
      st.camLat += (st.tgtLat - st.camLat) * 0.14;
      st.camZoom += (st.tgtZoom - st.camZoom) * 0.14;
      zoomBadge.textContent = `${st.camZoom.toFixed(2)}×`;

      const isDark = store.settings.theme === 'dark';
      const gold = tok('--gold'), goldHi = tok('--gold-hi'), goldInk = tok('--gold-ink'), accent = tok('--accent'), ink = tok('--ink');

      const og = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.85);
      og.addColorStop(0, tok('--ocean-b'));
      og.addColorStop(1, tok('--ocean-a'));
      ctx.fillStyle = og;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = gold;
      ctx.globalAlpha = isDark ? 0.08 : 0.13;
      ctx.lineWidth = 0.8;
      for (let lo = -150; lo <= 180; lo += 30) {
        const a = geoToAtlas(lo, 75, w, h), b = geoToAtlas(lo, -55, w, h);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      for (let la = -30; la <= 60; la += 30) {
        const a = geoToAtlas(-175, la, w, h), b = geoToAtlas(175, la, w, h);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      const lg = ctx.createLinearGradient(0, 0, 0, h);
      lg.addColorStop(0, tok('--land-a'));
      lg.addColorStop(1, tok('--land-b'));
      for (const poly of WORLD_POLYS) {
        ctx.beginPath();
        for (let i = 0; i < poly.length; i += 2) {
          const p = geoToAtlas(poly[i], poly[i + 1], w, h);
          if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.fillStyle = lg; ctx.fill();
        ctx.strokeStyle = tok('--border-soft'); ctx.lineWidth = 0.85; ctx.stroke();
      }

      const polities = getEraPolities(st.era);
      const activeTh = st.activeThread && THREADS[st.activeThread]?.era === st.era ? THREADS[st.activeThread] : null;

      // Paint active era polities
      for (const pol of polities) {
        const tint = TINTS[pol.tint] || TINTS.gold;
        const isSel = st.selectedPolity === pol.id;
        const isHov = st.hoverPolity === pol.id;
        const inTh = activeTh ? activeTh.nodes.includes(pol.id) : false;

        for (const blk of pol.blocks) {
          const rings = GEO_BLOCKS[blk];
          if (!rings) continue;
          for (const ring of rings) {
            ctx.beginPath();
            for (let i = 0; i < ring.length; i += 2) {
              const p = geoToAtlas(ring[i], ring[i + 1], w, h);
              if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
            }
            ctx.closePath();

            if (isSel) {
              ctx.fillStyle = isDark ? 'rgba(242,184,75,0.46)' : 'rgba(154,99,12,0.34)';
              ctx.fill();
              ctx.strokeStyle = goldHi; ctx.lineWidth = 2.0; ctx.stroke();
            } else if (isHov) {
              ctx.fillStyle = isDark ? 'rgba(92,225,230,0.36)' : 'rgba(29,75,122,0.28)';
              ctx.fill();
              ctx.strokeStyle = goldHi; ctx.lineWidth = 1.6; ctx.stroke();
            } else {
              ctx.fillStyle = isDark ? tint.dark : tint.light;
              ctx.fill();
              ctx.strokeStyle = inTh ? tint.edge : tok('--land-stroke');
              ctx.lineWidth = pol.focal ? 1.35 : (inTh ? 1.15 : 0.9);
              ctx.stroke();
            }
          }
        }
      }

      // Cross-civilization glowing geodesic arcs
      if (activeTh && st.showArcs) {
        activeTh.arcs.forEach(([fromId, toId], idx) => {
          const a = POLITY_MAP[fromId], b = POLITY_MAP[toId];
          if (!a || !b) return;
          const p1 = geoToAtlas(a.lon, a.lat, w, h);
          const p2 = geoToAtlas(b.lon, b.lat, w, h);
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2 - Math.min(44, Math.hypot(p2.x - p1.x, p2.y - p1.y) * 0.22);

          ctx.strokeStyle = gold; ctx.lineWidth = 1.9; ctx.globalAlpha = 0.84;
          ctx.setLineDash([5, 5]); ctx.lineDashOffset = -st.t * 18;
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(mx, my, p2.x, p2.y); ctx.stroke();
          ctx.setLineDash([]);

          const u = (st.t * 0.32 + idx * 0.21) % 1;
          const vx = (1 - u) * (1 - u) * p1.x + 2 * (1 - u) * u * mx + u * u * p2.x;
          const vy = (1 - u) * (1 - u) * p1.y + 2 * (1 - u) * u * my + u * u * p2.y;
          ctx.globalAlpha = 0.42; ctx.fillStyle = accent;
          ctx.beginPath(); ctx.arc(vx, vy, 6, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1; ctx.fillStyle = goldHi;
          ctx.beginPath(); ctx.arc(vx, vy, 2.6, 0, Math.PI * 2); ctx.fill();
        });
      }

      // Pass 1: ALL pins (zoom-adaptive glowing dots when zoomed out)
      const labelAlpha = Math.max(0, Math.min(1, (st.camZoom - LABEL_FADE_START) / (LABEL_FADE_END - LABEL_FADE_START)));
      const dotMode = 1 - labelAlpha;

      const ordered = [...polities].sort((a, b) => {
        const sc = (p: typeof a) =>
          (st.selectedPolity === p.id ? 10 : 0) + (p.live ? 5 : 0) + (p.focal ? 4 : 0) + (p.isEmpire ? 3 : 0);
        return sc(b) - sc(a);
      });

      const visPins: { pol: typeof ordered[0]; p: { x: number; y: number }; isSel: boolean; isHov: boolean; inTh: boolean; tint: typeof TINTS.gold }[] = [];
      ordered.forEach((pol, idx) => {
        const isSel = st.selectedPolity === pol.id;
        const isHov = st.hoverPolity === pol.id;
        const inTh = activeTh ? activeTh.nodes.includes(pol.id) : false;
        const tint = TINTS[pol.tint] || TINTS.gold;
        const p = geoToAtlas(pol.lon, pol.lat, w, h);
        if (p.x < 6 || p.x > w - 6 || p.y < 14 || p.y > h - 10) return;

        const col = isSel ? gold : tint.edge;
        if (isSel || pol.live || pol.isEmpire) {
          const ring = (st.t * 0.78 + idx * 0.27) % 1;
          ctx.strokeStyle = col; ctx.globalAlpha = (1 - ring) * (isSel ? 0.85 : 0.45); ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(p.x, p.y, 4.5 + ring * (isSel ? 13 : 9), 0, Math.PI * 2); ctx.stroke();
        }

        if (dotMode > 0.02) {
          const pulse = 0.88 + 0.12 * Math.sin(st.t * 2.4 + idx * 1.15);
          const glowR = (isSel ? 19 : (pol.live ? 15 : 11)) * pulse;
          const glowCol = isSel ? goldHi : (pol.live ? gold : tint.edge);
          const haloAlpha = dotMode * (isDark ? (isSel || pol.live ? 0.72 : 0.56) : (isSel || pol.live ? 0.54 : 0.40));
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
          grad.addColorStop(0, hexToRgba(glowCol, 0.95));
          grad.addColorStop(0.45, hexToRgba(col, 0.52));
          grad.addColorStop(1, hexToRgba(col, 0));
          ctx.globalAlpha = haloAlpha;
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2); ctx.fill();
        }

        const rDot = isSel ? 5.2 : (pol.live ? 4.2 : 3.2);
        const rNorm = isSel ? 6.2 : (pol.isEmpire ? 5.0 : 4.2);
        const rCore = rDot * dotMode + rNorm * labelAlpha;

        ctx.globalAlpha = 1;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(p.x, p.y, rCore, 0, Math.PI * 2); ctx.fill();

        if (dotMode > 0.02) {
          ctx.globalAlpha = dotMode;
          ctx.fillStyle = isDark ? 'rgba(255,251,235,0.95)' : 'rgba(255,253,245,0.92)';
          ctx.beginPath(); ctx.arc(p.x, p.y, isSel ? 2.1 : (pol.live ? 1.6 : 1.15), 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }

        visPins.push({ pol, p, isSel, isHov, inTh, tint });
      });

      // Pass 2: borderless collision-free label pills (fade out when zoomed out; keep selected/hovered)
      const placed: { x: number; y: number; w: number; h: number }[] = [];
      const overlaps = (a: typeof placed[0], b: typeof placed[0]) =>
        !(a.x + a.w + 3 < b.x || b.x + b.w + 3 < a.x || a.y + a.h + 3 < b.y || b.y + b.h + 3 < a.y);

      const uiScale = parseFloat(tok('--ui-scale')) || 1;
      const labelPx = Math.round(13 * uiScale);
      const pillH = Math.round(labelPx + 10);

      visPins.forEach(({ pol, p, isSel, isHov }) => {
        const forceLabel = isSel || isHov;
        const alpha = forceLabel ? 1 : labelAlpha;
        if (alpha <= 0.03) return;

        const txt = pol.short;
        ctx.font = `700 ${labelPx}px "PingFang HK", sans-serif`;
        const tw = ctx.measureText(txt).width + 14, th = pillH;
        const cands = [
          { x: p.x - tw / 2, y: p.y - (th + 7) },
          { x: p.x - tw / 2, y: p.y + 10 },
          { x: p.x + 10,     y: p.y - th / 2 },
          { x: p.x - tw - 10, y: p.y - th / 2 },
          { x: p.x - tw - 8, y: p.y + 9 },
          { x: p.x + 8,      y: p.y - (th + 5) },
          { x: p.x + 8,      y: p.y + 9 },
          { x: p.x - tw - 8, y: p.y - (th + 5) }
        ].map((k) => ({
          x: Math.max(5, Math.min(w - tw - 5, k.x)),
          y: Math.max(52, Math.min(h - th - 4, k.y)),
          w: tw,
          h: th
        }));

        const slot = cands.find((k) => !placed.some((r) => overlaps(k, r)));
        if (slot || forceLabel) {
          const box = slot || cands[0];
          placed.push(box);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = isSel ? gold : (isDark ? 'rgba(9,16,28,0.92)' : 'rgba(255,252,244,0.96)');
          ctx.beginPath(); ctx.roundRect(box.x, box.y, box.w, box.h, 999); ctx.fill();
          ctx.fillStyle = isSel ? goldInk : ink;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(txt, box.x + box.w / 2, box.y + box.h / 2 + 0.5);
          ctx.globalAlpha = 1;
        }
      });

      syncQuickChipsOrder(false);
    }
    rafId = requestAnimationFrame(drawAtlas);
  }

  // Wire events
  root.querySelector('#at-back-cover')!.addEventListener('click', () => opts.onGoCover());
  root.querySelector('#at-settings')!.addEventListener('click', () => opts.onOpenSettings());
  root.querySelector('#at-dock-vault')!.addEventListener('click', () => opts.onOpenVault());
  root.querySelector('#at-dock-figures')!.addEventListener('click', () => opts.onOpenFigures());
  root.querySelector('#at-dock-debates')!.addEventListener('click', () => opts.onOpenDebates());

  const hudWrap = root.querySelector('#at-hud-wrap') as HTMLElement;
  const hudBtn = root.querySelector('#at-hud-btn') as HTMLButtonElement;
  const arcToggleBtn = root.querySelector('#at-arc-toggle') as HTMLButtonElement;

  hudBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    store.haptic(8);
    setThreadMenuOpen(!st.threadMenuOpen);
  });

  arcToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    store.haptic(8);
    st.showArcs = !st.showArcs;
    if (st.showArcs && (!st.activeThread || THREADS[st.activeThread]?.era !== st.era)) {
      const matchTh = Object.values(THREADS).find((th) => th.era === st.era);
      if (matchTh) st.activeThread = matchTh.id;
    }
    syncArcToggleUI();
    renderThreadList();
    updateHUD();
  });

  const onDocClick = (e: MouseEvent) => {
    if (st.threadMenuOpen && e.target instanceof Node && !hudWrap.contains(e.target)) {
      setThreadMenuOpen(false);
    }
  };
  const onDocKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && st.threadMenuOpen) {
      setThreadMenuOpen(false);
    }
  };
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onDocKey);

  const tabMapBtn = root.querySelector('#at-tab-map') as HTMLButtonElement;
  const tabEraBtn = root.querySelector('#at-tab-era') as HTMLButtonElement;
  tabMapBtn.addEventListener('click', () => setTab('map'));
  tabEraBtn.addEventListener('click', () => setTab('era'));
  root.querySelector('.seg-tabs[role="tablist"]')?.addEventListener('keydown', (e) => {
    const key = (e as KeyboardEvent).key;
    if (key !== 'ArrowLeft' && key !== 'ArrowRight') return;
    e.preventDefault();
    const next = st.tab === 'map' ? 'era' : 'map';
    setTab(next);
    (next === 'map' ? tabMapBtn : tabEraBtn).focus();
  });

  root.querySelector('#at-zoom-in')!.addEventListener('click', () => { st.tgtZoom = clampZoom(st.tgtZoom * 1.28); });
  root.querySelector('#at-zoom-out')!.addEventListener('click', () => { st.tgtZoom = clampZoom(st.tgtZoom * 0.78); });
  root.querySelector('#at-zoom-reset')!.addEventListener('click', () => {
    const cam = ERAS[st.era].cam;
    st.tgtLon = cam.lon; st.tgtLat = cam.lat; st.tgtZoom = cam.zoom;
    st.selectedPolity = null;
    sheet.classList.remove('is-open');
    renderQuickChips();
  });
  root.querySelector('#ps-close')!.addEventListener('click', () => sheet.classList.remove('is-open'));

  slider.addEventListener('input', () => {
    store.haptic(8);
    setThreadMenuOpen(false);
    setEra(Number(slider.value) as EraNum, false);
  });

  // Multi-touch Pinch-to-Zoom + Pan + Wheel Zoom
  const activePointers = new Map<number, { x: number; y: number }>();
  let panOrigin: { x: number; y: number; lon: number; lat: number; moved: boolean } | null = null;
  let pinchOrigin: { dist: number; zoom: number; anchorLon: number; anchorLat: number } | null = null;
  let suppressClick = false;
  let lastGestureWasMoveOrPinch = false;

  const onPointerDown = (e: PointerEvent) => {
    try { canvas.setPointerCapture(e.pointerId); } catch { /* noop */ }
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    activePointers.set(e.pointerId, { x, y });

    if (activePointers.size === 1) {
      pinchOrigin = null;
      suppressClick = false;
      panOrigin = { x, y, lon: st.tgtLon, lat: st.tgtLat, moved: false };
    } else if (activePointers.size === 2) {
      panOrigin = null;
      suppressClick = true;
      lastGestureWasMoveOrPinch = true;
      const [p1, p2] = Array.from(activePointers.values());
      const midX = (p1.x + p2.x) * 0.5;
      const midY = (p1.y + p2.y) * 0.5;
      const dist = Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const anchor = atlasToGeo(midX, midY, r.width, r.height, st.camLon, st.camLat, st.camZoom);
      pinchOrigin = { dist, zoom: st.camZoom, anchorLon: anchor.lon, anchorLat: anchor.lat };
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left;
    const my = e.clientY - r.top;

    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: mx, y: my });
      if (activePointers.size >= 2 && pinchOrigin) {
        const [p1, p2] = Array.from(activePointers.values());
        const dist = Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y));
        const midX = (p1.x + p2.x) * 0.5;
        const midY = (p1.y + p2.y) * 0.5;
        const nextZoom = clampZoom(pinchOrigin.zoom * (dist / pinchOrigin.dist));
        const nextScale = (r.width / 320) * nextZoom;
        const newLon = clampLon(pinchOrigin.anchorLon - (midX - r.width * 0.5) / nextScale);
        const newLat = clampLat(pinchOrigin.anchorLat + (midY - r.height * 0.54) / (nextScale * 1.18));
        st.camZoom = st.tgtZoom = nextZoom;
        st.camLon = st.tgtLon = newLon;
        st.camLat = st.tgtLat = newLat;
        return;
      }
      if (activePointers.size === 1 && panOrigin) {
        const dx = mx - panOrigin.x;
        const dy = my - panOrigin.y;
        if (Math.hypot(dx, dy) > 5) {
          panOrigin.moved = true;
          lastGestureWasMoveOrPinch = true;
        }
        const scale = (r.width / 320) * st.camZoom;
        st.tgtLon = clampLon(panOrigin.lon - dx / scale);
        st.tgtLat = clampLat(panOrigin.lat + dy / (scale * 1.18));
        return;
      }
    }

    if (activePointers.size === 0) {
      st.hoverPolity = hitTestPolity(mx, my, r.width, r.height);
      canvas.style.cursor = st.hoverPolity ? 'pointer' : 'grab';
    }
  };

  const onPointerEnd = (e: PointerEvent) => {
    if (!activePointers.has(e.pointerId)) return;
    if (activePointers.size === 1) {
      lastGestureWasMoveOrPinch = Boolean(panOrigin?.moved || suppressClick);
    }
    activePointers.delete(e.pointerId);
    if (activePointers.size === 1) {
      const [rem] = Array.from(activePointers.values());
      pinchOrigin = null;
      panOrigin = { x: rem.x, y: rem.y, lon: st.tgtLon, lat: st.tgtLat, moved: true };
    } else if (activePointers.size === 0) {
      panOrigin = null;
      pinchOrigin = null;
      suppressClick = false;
    }
  };

  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left;
    const my = e.clientY - r.top;
    const anchor = atlasToGeo(mx, my, r.width, r.height, st.tgtLon, st.tgtLat, st.tgtZoom);
    const factor = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0022));
    const nextZoom = clampZoom(st.tgtZoom * factor);
    const nextScale = (r.width / 320) * nextZoom;
    st.tgtZoom = nextZoom;
    st.tgtLon = clampLon(anchor.lon - (mx - r.width * 0.5) / nextScale);
    st.tgtLat = clampLat(anchor.lat + (my - r.height * 0.54) / (nextScale * 1.18));
  };

  const onGestureStart = (e: Event) => {
    e.preventDefault();
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerEnd);
  canvas.addEventListener('pointercancel', onPointerEnd);
  canvas.addEventListener('lostpointercapture', onPointerEnd);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('gesturestart', onGestureStart, { passive: false } as AddEventListenerOptions);

  canvas.addEventListener('click', (e) => {
    if (lastGestureWasMoveOrPinch) {
      lastGestureWasMoveOrPinch = false;
      return;
    }
    const r = canvas.getBoundingClientRect();
    const hit = hitTestPolity(e.clientX - r.left, e.clientY - r.top, r.width, r.height);
    if (hit) openPolitySheet(hit);
    else sheet.classList.remove('is-open');
  });

  syncArcToggleUI();
  renderThreadList();
  renderQuickChips();
  renderDirectoryTabs();
  updateHUD();
  if (opts.initialPolityId) openPolitySheet(opts.initialPolityId);
  rafId = requestAnimationFrame(drawAtlas);

  return () => {
    cancelAnimationFrame(rafId);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerEnd);
    canvas.removeEventListener('pointercancel', onPointerEnd);
    canvas.removeEventListener('lostpointercapture', onPointerEnd);
    canvas.removeEventListener('wheel', onWheel);
    canvas.removeEventListener('gesturestart', onGestureStart);
    document.removeEventListener('click', onDocClick);
    document.removeEventListener('keydown', onDocKey);
  };
}
