import { WORLD_POLYS } from '../data/geoWorld';
import { store } from '../state';
import type { EraNum } from '../types';

// Dense Clustered "萬家燈火" Megacity Light Galaxies
const CITY_HUBS = [
  { lon:114.2, lat:22.3, n:14, sp:2.8, eraMin:1850 },
  { lon:121.2, lat:31.2, n:16, sp:3.4, eraMin:1800 },
  { lon:116.4, lat:39.6, n:13, sp:3.2, eraMin:1750 },
  { lon:127.0, lat:37.2, n:10, sp:2.0, eraMin:1920 },
  { lon:138.8, lat:35.5, n:16, sp:3.0, eraMin:1860 },
  { lon:104.0, lat:30.6, n:8,  sp:2.6, eraMin:1930 },
  { lon:103.8, lat:1.5,  n:9,  sp:2.4, eraMin:1910 },
  { lon:106.8, lat:-6.2, n:9,  sp:2.4, eraMin:1940 },
  { lon:77.8,  lat:27.8, n:16, sp:4.5, eraMin:1880 },
  { lon:73.2,  lat:18.8, n:11, sp:3.0, eraMin:1900 },
  { lon:80.0,  lat:13.0, n:8,  sp:2.8, eraMin:1930 },
  { lon:31.2,  lat:30.0, n:14, sp:2.2, eraMin:1820 },
  { lon:35.4,  lat:32.8, n:8,  sp:2.0, eraMin:1920 },
  { lon:52.0,  lat:25.8, n:12, sp:3.6, eraMin:1950 },
  { lon:51.4,  lat:35.7, n:9,  sp:2.4, eraMin:1930 },
  { lon:29.5,  lat:40.8, n:11, sp:2.8, eraMin:1850 },
  { lon:-0.2,  lat:51.8, n:13, sp:2.5, eraMin:1760 },
  { lon:3.5,   lat:49.0, n:14, sp:3.2, eraMin:1780 },
  { lon:10.0,  lat:50.2, n:15, sp:3.4, eraMin:1820 },
  { lon:12.2,  lat:43.8, n:12, sp:2.8, eraMin:1800 },
  { lon:-3.7,  lat:40.4, n:8,  sp:2.5, eraMin:1890 },
  { lon:37.6,  lat:55.7, n:11, sp:3.4, eraMin:1880 },
  { lon:-75.0, lat:40.2, n:16, sp:4.0, eraMin:1830 },
  { lon:-87.6, lat:41.5, n:10, sp:3.4, eraMin:1890 },
  { lon:-118.2,lat:34.5, n:12, sp:3.2, eraMin:1920 },
  { lon:-99.1, lat:19.4, n:9,  sp:2.6, eraMin:1930 },
  { lon:-46.6, lat:-23.5,n:10, sp:3.0, eraMin:1940 },
  { lon:151.0, lat:-33.8,n:7,  sp:2.4, eraMin:1920 },
  { lon:28.0,  lat:-26.2,n:7,  sp:2.4, eraMin:1940 }
];

let _seed = 1433;
function srand(): number {
  _seed = (_seed * 16807) % 2147483647;
  return (_seed - 1) / 2147483646;
}

const CITY_SPARKS: { lon: number; lat: number; r: number; core: boolean; eraMin: number; ph: number }[] = [];
CITY_HUBS.forEach((h) => {
  CITY_SPARKS.push({ lon: h.lon, lat: h.lat, r: 2.3, core: true, eraMin: h.eraMin - 60, ph: srand() * 6.28 });
  for (let i = 0; i < h.n; i++) {
    const ang = srand() * Math.PI * 2;
    const rad = Math.pow(srand(), 0.7) * h.sp;
    CITY_SPARKS.push({
      lon: h.lon + Math.cos(ang) * rad * 1.15,
      lat: h.lat + Math.sin(ang) * rad * 0.78,
      r: 0.75 + srand() * 1.15,
      core: false,
      eraMin: h.eraMin + srand() * 90,
      ph: srand() * 6.28
    });
  }
});

const SATELLITES = [
  { tilt: 0.42,  rx: 1.33, ry: 0.36, speed: 0.85,  phase: 0.4, yearMin: 1962 },
  { tilt: -0.58, rx: 1.28, ry: 0.46, speed: -0.68, phase: 2.1, yearMin: 1978 },
  { tilt: 1.05,  rx: 1.24, ry: 0.30, speed: 1.05,  phase: 3.9, yearMin: 1995 },
  { tilt: -1.18, rx: 1.36, ry: 0.26, speed: 0.62,  phase: 5.1, yearMin: 2008 },
  { tilt: 0.14,  rx: 1.40, ry: 0.42, speed: -0.52, phase: 1.2, yearMin: 2018 }
];

const ANCIENT_HEARTHS: [number, number][] = [
  [44.4, 32.5], [31.2, 29.8], [35.2, 31.8], [23.7, 38.0], [68.1, 27.3], [114.3, 36.1]
];

const STARS = Array.from({ length: 100 }, () => ({
  x: srand(), y: srand(), r: 0.55 + srand() * 1.4, p: srand() * 6.28
}));

// ---- 100% Artifact-Free Equirectangular Natural Earth Spherical LUT Shader ----
const TEX_W = 1024;
const TEX_H = 512;
let globeTexData: Uint8ClampedArray | null = null;
let globeBufCanvas: HTMLCanvasElement | null = null;
let globeBufCtx: CanvasRenderingContext2D | null = null;
let globeImgData: ImageData | null = null;
let globeLutSize = 0;
let lutCount = 0;
let lutPixIdx: Int32Array | null = null;
let lutRowOff: Int32Array | null = null;
let lutDLon: Int32Array | null = null;
let lutShade: Float32Array | null = null;
let lutAlpha: Uint8Array | null = null;

function initGlobeTexture(): void {
  if (globeTexData) return;
  const tc = document.createElement('canvas');
  tc.width = TEX_W;
  tc.height = TEX_H;
  const tctx = tc.getContext('2d')!;
  tctx.fillStyle = '#000000';
  tctx.fillRect(0, 0, TEX_W, TEX_H);
  tctx.globalCompositeOperation = 'lighter';

  tctx.strokeStyle = '#0000ff';
  tctx.lineWidth = 1.3;
  for (let lon = -180; lon <= 180; lon += 30) {
    const x = ((lon + 180) / 360) * TEX_W;
    tctx.beginPath(); tctx.moveTo(x, 0); tctx.lineTo(x, TEX_H); tctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * TEX_H;
    tctx.beginPath(); tctx.moveTo(0, y); tctx.lineTo(TEX_W, y); tctx.stroke();
  }

  tctx.fillStyle = '#00ff00';
  for (const poly of WORLD_POLYS) {
    tctx.beginPath();
    for (let i = 0; i < poly.length; i += 2) {
      const x = ((poly[i] + 180) / 360) * TEX_W;
      const y = ((90 - poly[i + 1]) / 180) * TEX_H;
      if (i === 0) tctx.moveTo(x, y); else tctx.lineTo(x, y);
    }
    tctx.closePath();
    tctx.fill();
  }

  tctx.strokeStyle = '#ff0000';
  tctx.lineWidth = 2.4;
  tctx.lineJoin = 'round';
  for (const poly of WORLD_POLYS) {
    tctx.beginPath();
    for (let i = 0; i < poly.length; i += 2) {
      const x = ((poly[i] + 180) / 360) * TEX_W;
      const y = ((90 - poly[i + 1]) / 180) * TEX_H;
      if (i === 0) tctx.moveTo(x, y); else tctx.lineTo(x, y);
    }
    tctx.closePath();
    tctx.stroke();
  }

  globeTexData = tctx.getImageData(0, 0, TEX_W, TEX_H).data;
}

function buildGlobeLUT(D: number): void {
  if (globeLutSize === D && lutPixIdx) return;
  globeLutSize = D;
  globeBufCanvas = document.createElement('canvas');
  globeBufCanvas.width = D;
  globeBufCanvas.height = D;
  globeBufCtx = globeBufCanvas.getContext('2d')!;
  globeImgData = globeBufCtx.createImageData(D, D);

  const rad = D * 0.5;
  const lat0 = (21 * Math.PI) / 180;
  const sinL0 = Math.sin(lat0);
  const cosL0 = Math.cos(lat0);

  const maxN = D * D;
  const pIdx = new Int32Array(maxN);
  const rOff = new Int32Array(maxN);
  const dLonA = new Int32Array(maxN);
  const shA = new Float32Array(maxN);
  const alA = new Uint8Array(maxN);
  let n = 0;

  for (let py = 0; py < D; py++) {
    const ny = -(py + 0.5 - rad) / rad;
    const ny2 = ny * ny;
    for (let px = 0; px < D; px++) {
      const nx = (px + 0.5 - rad) / rad;
      const r2 = nx * nx + ny2;
      if (r2 > 1.0) continue;
      const nz = Math.sqrt(Math.max(0, 1.0 - r2));

      const sinLat = Math.max(-1, Math.min(1, cosL0 * ny + sinL0 * nz));
      const latDeg = Math.asin(sinLat) * (180 / Math.PI);
      const cz = -sinL0 * ny + cosL0 * nz;
      const dLonDeg = Math.atan2(nx, cz) * (180 / Math.PI);

      const ty = Math.max(0, Math.min(TEX_H - 1, Math.floor(((90 - latDeg) / 180) * TEX_H)));
      const dLonIdx = Math.round(((dLonDeg + 180) / 360) * TEX_W) & (TEX_W - 1);

      const diff = Math.max(0, nx * -0.34 + ny * 0.34 + nz * 0.87);
      const shade = 0.42 + 0.66 * Math.pow(diff, 0.85);
      const edgeDist = (1.0 - Math.sqrt(r2)) * rad;
      const alpha = edgeDist >= 1.2 ? 255 : Math.max(0, Math.min(255, Math.round((edgeDist / 1.2) * 255)));

      pIdx[n] = (py * D + px) * 4;
      rOff[n] = ty * TEX_W;
      dLonA[n] = dLonIdx;
      shA[n] = shade;
      alA[n] = alpha;
      n++;
    }
  }
  lutCount = n;
  lutPixIdx = pIdx;
  lutRowOff = rOff;
  lutDLon = dLonA;
  lutShade = shA;
  lutAlpha = alA;
}

function mix3(a: number[], b: number[], k: number): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

function mixRGBStr(a: number[], b: number[], k: number): string {
  const m = mix3(a, b, k);
  return `rgb(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])})`;
}

function projectOrtho(lonDeg: number, latDeg: number, lon0: number, lat0: number, cx: number, cy: number, R: number) {
  const lon = (lonDeg * Math.PI) / 180;
  const lat = (latDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  const dLon = lon - lon0;
  const x = cosLat * Math.sin(dLon);
  const y = Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * cosLat * Math.cos(dLon);
  const z = Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * cosLat * Math.cos(dLon);
  return { x: cx + x * R, y: cy - y * R, z, vis: z >= 0 };
}

export interface TimelineSnap {
  year: number;
  yearText: string;
  era: EraNum;
  tag: string;
  msg: string;
}

export function getTimelineSnapshot(p: number): TimelineSnap {
  const stops: { p: number; yr: number; era: EraNum; tag: string; msg: string }[] = [
    { p: 0.00, yr: 2026, era: 6, tag: 'MODERN EARTH · 太空站與萬家燈火', msg: '🛰️ 2026 現代地球：ISS 太空站、衛星群與萬家燈火 — 長按倒流時光' },
    { p: 0.16, yr: 1969, era: 6, tag: 'ERA 6 · 太空競賽與冷戰', msg: '🚀 衛星剛升空、燈火集中歐美與日港，全球冷戰對峙' },
    { p: 0.34, yr: 1840, era: 5, tag: 'ERA 5 · 工業蒸氣與大碰撞', msg: '⚙️ 太空重歸寂靜，只剩煤氣燈與蒸氣航道連結東西方' },
    { p: 0.54, yr: 1433, era: 4, tag: 'ERA 4 · 大航海古銅海圖', msg: '⛵ 萬家燈火消退，化作 32 方位古海圖與鄂圖曼／大明／西葡時代' },
    { p: 0.72, yr: 830,  era: 3, tag: 'ERA 3 · 絲路與巴格達金脈', msg: '🐪 巴格達智慧宮、拜占庭、耶路撒冷與盛唐長安東西輝映' },
    { p: 0.87, yr: -49,  era: 2, tag: 'ERA 2 · 古典帝國星圖', msg: '🏛️ 古羅馬、古希臘、猶大耶路撒冷、古波斯與秦漢並立' },
    { p: 1.00, yr: -3200,era: 1, tag: 'ERA 1 · 遠古文明篝火', msg: '🔥 大地重回漆黑，只餘兩河、埃及、古以色列、愛琴海與華夏篝火' }
  ];
  let idx = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    if (p >= stops[i].p) idx = i;
  }
  const a = stops[idx];
  const b = stops[Math.min(stops.length - 1, idx + 1)];
  const frac = a.p === b.p ? 0 : Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p)));
  const yr = Math.round(a.yr + (b.yr - a.yr) * frac);
  const yearText = yr > 0 ? `${yr} CE` : `前 ${Math.abs(yr)} 年`;
  const cur = frac > 0.55 ? b : a;
  return { year: yr, yearText, era: cur.era, tag: cur.tag, msg: cur.msg };
}

export interface CoverMountOpts {
  onEnterAtlas: (era: EraNum) => void;
  onResumeChapter: (chapterId: string) => void;
  onOpenSettings: () => void;
}

export function mountCoverView(root: HTMLElement, opts: CoverMountOpts): () => void {
  const lastCh = store.progress.lastChapterId;

  root.innerHTML = `
    <div class="cover-view folio-next">
      <canvas id="cover-canvas" class="cover-canvas"></canvas>

      <div class="cover-hud-top">
        <div>
          <div id="cover-era-tag" style="font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:var(--cyan);">
            MODERN EARTH · 太空站與萬家燈火
          </div>
          <div id="cover-year-big" class="font-mono" style="font-size:32px;font-weight:700;line-height:1.15;margin-top:2px;">
            2026 CE
          </div>
        </div>
        <div class="flex-row" style="gap:8px;">
          <button id="btn-reset-2026" type="button" class="icon-btn gold-edge hidden">↺ 回到 2026</button>
          <button id="btn-cover-settings" type="button" class="icon-btn" aria-label="設定">⚙️ 設定</button>
        </div>
      </div>

      <div class="cover-bottom-dock">
        <div class="cover-inner">
          <div id="cover-moment-badge" style="padding:7px 14px;border-radius:999px;border:1px solid var(--border);background:var(--bg-glass);backdrop-filter:blur(12px);font-size:12.5px;font-weight:600;text-align:center;">
            🛰️ 2026 現代地球：ISS 太空站、衛星群與萬家燈火 — 長按倒流時光
          </div>

          <div class="stack-sm" style="gap:4px;">
            <input id="cover-time-slider" type="range" min="0" max="1000" value="1000" class="codex-slider" aria-label="時間軸滑桿（左=前3200遠古，右=2026現代）" />
            <div class="flex-between font-mono" style="font-size:11.5px;color:var(--ink-muted);">
              <span>前3200 遠古</span>
              <span>830 絲路</span>
              <span>1433 大航海</span>
              <span>1840 工業</span>
              <span>2026 現代</span>
            </div>
          </div>

          <div style="text-align:center;margin-top:2px;">
            <div class="gilded-rule" style="width:110px;margin:0 auto 6px;"></div>
            <h1 class="serif-title gold-foil" style="margin:0;font-size:32px;font-weight:900;letter-spacing:0.16em;">互動世界史</h1>
            <p style="margin:4px 0 0;font-size:12.5px;letter-spacing:0.1em;color:var(--ink-muted);">
              古帝國 ↔ 現代列國動態演變 × 博物館水粉插畫 × 權威書目
            </p>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <button id="btn-hold-rewind" type="button" class="hold-btn">
              <span>⏳</span><span id="hold-btn-label">按住時光倒流</span>
            </button>
            <button id="btn-enter-era" type="button" class="enter-btn">
              進入世界輿圖 →
            </button>
          </div>

          ${lastCh ? `
            <button id="btn-resume-ch" type="button" class="icon-btn gold-edge" style="width:100%;padding:9px 12px;border-radius:12px;">
              📖 繼續上次閱讀進度 →
            </button>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  const canvas = root.querySelector('#cover-canvas') as HTMLCanvasElement;
  const slider = root.querySelector('#cover-time-slider') as HTMLInputElement;
  const holdBtn = root.querySelector('#btn-hold-rewind') as HTMLButtonElement;
  const enterBtn = root.querySelector('#btn-enter-era') as HTMLButtonElement;
  const resetBtn = root.querySelector('#btn-reset-2026') as HTMLButtonElement;
  const settingsBtn = root.querySelector('#btn-cover-settings') as HTMLButtonElement;
  const resumeBtn = root.querySelector('#btn-resume-ch') as HTMLButtonElement | null;

  const st = {
    rewindP: 0, // 0 = 2026 Modern (RIGHT), 1 = 3200 BCE Ancient (LEFT)
    holding: false,
    fastForward: false,
    globeLon: 72,
    dragging: false,
    lastX: 0,
    t: 0
  };

  function tok(name: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function updateHUD(): void {
    const snap = getTimelineSnapshot(st.rewindP);
    (root.querySelector('#cover-year-big') as HTMLElement).textContent = snap.yearText;
    const tagEl = root.querySelector('#cover-era-tag') as HTMLElement;
    tagEl.textContent = snap.tag;
    tagEl.style.color = st.rewindP < 0.22 ? tok('--cyan') : tok('--gold');
    (root.querySelector('#cover-moment-badge') as HTMLElement).textContent = snap.msg;
    slider.value = String(Math.round((1 - st.rewindP) * 1000));
    resetBtn.classList.toggle('hidden', st.rewindP < 0.04);
    enterBtn.textContent = st.rewindP < 0.05 ? '進入世界輿圖 →' : `進入 Era ${snap.era} 輿圖 →`;
    (root.querySelector('#hold-btn-label') as HTMLElement).textContent =
      st.holding ? '正在時光倒流⋯' : st.rewindP >= 0.99 ? '已抵遠古文明' : '按住時光倒流';
  }

  function drawISS(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, alpha: number): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;

    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 18);
    g.addColorStop(0, 'rgba(92,225,230,0.45)');
    g.addColorStop(1, 'rgba(92,225,230,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#E8F2FF'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-3.2, -2.6, 6.4, 5.2);

    ctx.fillStyle = '#EAB854';
    ctx.strokeStyle = '#8F5B16'; ctx.lineWidth = 0.6;
    [-11, -7.2, 7.2, 11].forEach((wx) => {
      ctx.fillRect(wx - 1.3, -9.5, 2.6, 7.6);
      ctx.fillRect(wx - 1.3, 1.9, 2.6, 7.6);
    });

    ctx.rotate(-angle);
    ctx.font = '700 11px monospace';
    const tw = ctx.measureText('ISS 太空站').width + 10;
    ctx.fillStyle = 'rgba(6, 14, 26, 0.80)';
    ctx.beginPath(); ctx.roundRect(14, -14, tw, 17, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(138, 243, 250, 0.55)'; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.fillStyle = '#9BF8FF';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('ISS 太空站', 19, -5);
    ctx.restore();
  }

  function drawSatLayer(ctx: CanvasRenderingContext2D, cx: number, cy: number, R: number, year: number, frontPass: boolean): void {
    SATELLITES.forEach((sat) => {
      if (year < sat.yearMin) return;
      const satAlpha = Math.min(1, (year - sat.yearMin) / 22);
      const a = st.t * sat.speed + sat.phase;
      const isFront = Math.sin(a) >= 0;
      const rx = R * sat.rx;
      const ry = R * sat.ry;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sat.tilt);
      ctx.strokeStyle = '#5CE1E6';
      ctx.globalAlpha = satAlpha * (frontPass ? 0.25 : 0.10);
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, frontPass ? 0 : Math.PI, frontPass ? Math.PI : Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (isFront === frontPass) {
        const lx = Math.cos(a) * rx;
        const ly = Math.sin(a) * ry;
        const gx = cx + lx * Math.cos(sat.tilt) - ly * Math.sin(sat.tilt);
        const gy = cy + lx * Math.sin(sat.tilt) + ly * Math.cos(sat.tilt);

        const aPrev = a - (sat.speed > 0 ? 0.30 : -0.30);
        const px = cx + Math.cos(aPrev) * rx * Math.cos(sat.tilt) - Math.sin(aPrev) * ry * Math.sin(sat.tilt);
        const py = cy + Math.cos(aPrev) * rx * Math.sin(sat.tilt) + Math.sin(aPrev) * ry * Math.cos(sat.tilt);

        const tg = ctx.createLinearGradient(gx, gy, px, py);
        tg.addColorStop(0, `rgba(140,248,255,${0.8 * satAlpha})`);
        tg.addColorStop(1, 'rgba(92,225,230,0)');
        ctx.strokeStyle = tg;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(px, py); ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = satAlpha;
        ctx.beginPath(); ctx.arc(gx, gy, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    });

    if (year >= 1998) {
      const issAlpha = Math.min(1, (year - 1998) / 14);
      const issA = st.t * 0.44 + 0.95;
      const isFront = Math.sin(issA) >= 0;
      const rx = R * 1.22;
      const ry = R * 0.34;
      const tilt = -0.32;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);
      ctx.strokeStyle = '#FFE39E';
      ctx.globalAlpha = issAlpha * (frontPass ? 0.44 : 0.16);
      ctx.lineWidth = 1.1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, frontPass ? 0 : Math.PI, frontPass ? Math.PI : Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      if (isFront === frontPass) {
        const lx = Math.cos(issA) * rx;
        const ly = Math.sin(issA) * ry;
        const gx = cx + lx * Math.cos(tilt) - ly * Math.sin(tilt);
        const gy = cy + lx * Math.sin(tilt) + ly * Math.cos(tilt);
        drawISS(ctx, gx, gy, tilt + 0.25, issAlpha);
      }
    }
  }

  function renderSphere(ctx: CanvasRenderingContext2D, cx: number, cy: number, R: number, p: number, isDark: boolean): void {
    initGlobeTexture();
    const D = Math.max(160, Math.min(340, Math.round(R * 2)));
    buildGlobeLUT(D);

    const ocCol = p < 0.5
      ? mix3(isDark ? [12, 34, 68] : [182, 212, 234], isDark ? [14, 48, 58] : [206, 224, 218], p / 0.5)
      : mix3(isDark ? [14, 48, 58] : [206, 224, 218], isDark ? [38, 28, 19] : [228, 215, 188], (p - 0.5) / 0.5);
    const lnCol = p < 0.5
      ? mix3(isDark ? [24, 54, 72] : [156, 186, 164], isDark ? [86, 72, 46] : [208, 186, 142], p / 0.5)
      : mix3(isDark ? [86, 72, 46] : [208, 186, 142], isDark ? [104, 78, 46] : [198, 170, 126], (p - 0.5) / 0.5);
    const csCol = p < 0.35
      ? mix3(isDark ? [92, 225, 230] : [64, 130, 162], isDark ? [228, 183, 96] : [156, 108, 32], p / 0.35)
      : (isDark ? [228, 183, 96] : [156, 108, 32]);
    const grCol = p < 0.3 ? (isDark ? [92, 225, 230] : [80, 140, 175]) : (isDark ? [228, 183, 96] : [169, 119, 38]);
    const grStrength = 0.16 + p * 0.12;
    const csStrength = 0.68;

    const lonShift = Math.round(((((st.globeLon % 360) + 360) % 360) / 360) * TEX_W) & (TEX_W - 1);
    const dst = globeImgData!.data;
    const tex = globeTexData!;

    for (let i = 0; i < lutCount; i++) {
      const u = (lutDLon![i] + lonShift) & (TEX_W - 1);
      const ti = (lutRowOff![i] + u) * 4;
      const coast = tex[ti] * (1 / 255);
      const land = tex[ti + 1] * (1 / 255);
      const grid = tex[ti + 2] * (1 / 255);

      let r = ocCol[0] + (lnCol[0] - ocCol[0]) * land;
      let g = ocCol[1] + (lnCol[1] - ocCol[1]) * land;
      let b = ocCol[2] + (lnCol[2] - ocCol[2]) * land;

      if (grid > 0.02) {
        const ga = grid * grStrength;
        r += (grCol[0] - r) * ga;
        g += (grCol[1] - g) * ga;
        b += (grCol[2] - b) * ga;
      }
      if (coast > 0.02) {
        const ca = coast * csStrength;
        r += (csCol[0] - r) * ca;
        g += (csCol[1] - g) * ca;
        b += (csCol[2] - b) * ca;
      }

      const sh = lutShade![i];
      const di = lutPixIdx![i];
      dst[di]     = r * sh > 255 ? 255 : r * sh;
      dst[di + 1] = g * sh > 255 ? 255 : g * sh;
      dst[di + 2] = b * sh > 255 ? 255 : b * sh;
      dst[di + 3] = lutAlpha![i];
    }

    globeBufCtx!.putImageData(globeImgData!, 0, 0);
    ctx.drawImage(globeBufCanvas!, cx - R, cy - R, R * 2, R * 2);
  }

  let rafId = 0;
  function draw(): void {
    st.t += 0.016;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = store.settings.theme === 'dark';
    const p = st.rewindP;
    const snap = getTimelineSnapshot(p);
    const curYear = snap.year;

    if (st.holding && st.rewindP < 1) {
      st.rewindP = Math.min(1, st.rewindP + 0.0046);
      st.globeLon -= 1.25;
      updateHUD();
    } else if (st.fastForward && st.rewindP > 0) {
      st.rewindP = Math.max(0, st.rewindP - 0.025);
      st.globeLon += 2.2;
      if (st.rewindP === 0) st.fastForward = false;
      updateHUD();
    } else if (!st.dragging) {
      st.globeLon += 0.14;
    }

    ctx.fillStyle = tok('--bg');
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = Math.min(h * 0.37, Math.max(195, h * 0.36));
    const R = Math.min(w * 0.36, h * 0.21, 175);

    // Ambient halo
    const halo = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.9);
    if (p < 0.35) {
      const k = 1 - p / 0.35;
      halo.addColorStop(0, `rgba(92,225,230,${(isDark ? 0.24 : 0.14) * k})`);
      halo.addColorStop(0.55, `rgba(228,183,96,${(isDark ? 0.12 : 0.08) * (1 - k)})`);
    } else {
      halo.addColorStop(0, isDark ? 'rgba(228,183,96,0.24)' : 'rgba(169,119,38,0.18)');
      halo.addColorStop(0.65, isDark ? 'rgba(217,88,67,0.08)' : 'rgba(179,57,42,0.05)');
    }
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // Stars
    STARS.forEach((s) => {
      ctx.fillStyle = p < 0.3 ? '#D4F8FF' : '#FFEEC0';
      ctx.globalAlpha = (isDark ? 0.55 : 0.18) * (0.45 + 0.55 * Math.sin(st.t * 1.5 + s.p));
      ctx.beginPath(); ctx.arc(s.x * w, s.y * h * 0.72, s.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Portolan 32-ray compass lines in Era 3–5
    const rhumbAlpha = Math.max(0, Math.sin(Math.min(1, Math.max(0, (p - 0.22) / 0.72)) * Math.PI));
    if (rhumbAlpha > 0.02) {
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2 + p * 0.35;
        ctx.strokeStyle = i % 4 === 0 ? tok('--gold') : tok('--accent-2');
        ctx.globalAlpha = rhumbAlpha * (i % 4 === 0 ? 0.24 : 0.09);
        ctx.lineWidth = i % 4 === 0 ? 1.1 : 0.7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * Math.max(w, h), cy + Math.sin(a) * Math.max(w, h));
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    drawSatLayer(ctx, cx, cy, R, curYear, false);

    const lon0 = (st.globeLon * Math.PI) / 180;
    const lat0 = (21 * Math.PI) / 180;

    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

    renderSphere(ctx, cx, cy, R, p, isDark);

    // Modern 萬家燈火 city lights
    if (curYear > 1680) {
      CITY_SPARKS.forEach((sp) => {
        if (curYear < sp.eraMin) return;
        const pt = projectOrtho(sp.lon, sp.lat, lon0, lat0, cx, cy, R);
        if (!pt.vis || pt.z < 0.06) return;
        const fadeIn = Math.min(1, (curYear - sp.eraMin) / 70);
        const twinkle = 0.78 + 0.22 * Math.sin(st.t * 3.8 + sp.ph);
        const intensity = fadeIn * Math.min(1, pt.z * 2.2) * twinkle;

        if (sp.core) {
          const cg = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, 11);
          cg.addColorStop(0, `rgba(255,232,145,${0.62 * intensity})`);
          cg.addColorStop(0.5, `rgba(255,176,72,${0.24 * intensity})`);
          cg.addColorStop(1, 'rgba(255,150,40,0)');
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 11, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = sp.core ? '#FFF8D6' : '#FFD478';
        ctx.globalAlpha = (sp.core ? 0.96 : 0.76) * intensity;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, sp.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    // Modern flight/network arcs
    if (curYear > 1955) {
      const netA = Math.min(1, (curYear - 1955) / 45);
      const flightArcs: [number, number][][] = [
        [[114.2,22.3],[55.3,25.2],[-0.1,51.5]],
        [[139.7,35.7],[114.2,22.3],[103.8,1.3]],
        [[55.3,25.2],[31.2,30.0],[2.3,48.8]]
      ];
      ctx.strokeStyle = '#7AF3FA';
      ctx.globalAlpha = netA * 0.36;
      ctx.lineWidth = 1.0;
      flightArcs.forEach((line) => {
        ctx.beginPath();
        let started = false;
        line.forEach(([lo, la]) => {
          const pt = projectOrtho(lo, la, lon0, lat0, cx, cy, R);
          if (pt.vis) { if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y); }
        });
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }

    // Historical golden maritime & Silk Road arcs
    const routeAlpha = Math.max(0, Math.sin(Math.min(1, Math.max(0, (p - 0.30) / 0.62)) * Math.PI));
    if (routeAlpha > 0.04) {
      const arcs: [number, number][][] = [
        [[118.8,32],[103.8,1.3],[75.8,11.2],[44,12.8]],
        [[108.9,34.3],[68,38],[44.4,33.3],[12.5,41.9]]
      ];
      ctx.strokeStyle = tok('--gold-hi');
      ctx.globalAlpha = routeAlpha * 0.85;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = st.t * 20;
      arcs.forEach((line) => {
        ctx.beginPath();
        let started = false;
        line.forEach(([lo, la]) => {
          const pt = projectOrtho(lo, la, lon0, lat0, cx, cy, R);
          if (pt.vis) { if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y); }
        });
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    // Ancient primordial hearth fires
    const ancientAlpha = Math.max(0, (p - 0.70) / 0.30);
    if (ancientAlpha > 0.02) {
      ANCIENT_HEARTHS.forEach(([lo, la], idx) => {
        const pt = projectOrtho(lo, la, lon0, lat0, cx, cy, R);
        if (pt.vis && pt.z > 0.1) {
          const flick = 0.85 + 0.25 * Math.sin(st.t * 6 + idx * 2);
          const fg = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, 17 * flick);
          fg.addColorStop(0, `rgba(255,155,65,${0.92 * ancientAlpha})`);
          fg.addColorStop(1, 'rgba(255,80,20,0)');
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 17 * flick, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFF0B8';
          ctx.globalAlpha = ancientAlpha;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 3.1, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
    }

    ctx.restore();

    // Atmospheric Rim Stroke
    ctx.strokeStyle = p < 0.35 ? mixRGBStr([92,225,230], [228,183,96], p / 0.35) : tok('--gold');
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx, cy, R + 1, 0, Math.PI * 2); ctx.stroke();

    // Rewind progress ring
    if (p > 0.005) {
      ctx.strokeStyle = tok('--gold-hi');
      ctx.lineWidth = st.holding ? 3.4 : 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.13, -Math.PI / 2, -Math.PI / 2 - p * Math.PI * 2, true);
      ctx.stroke();
    }

    drawSatLayer(ctx, cx, cy, R, curYear, true);

    // Antique Armillary Ring
    const armAlpha = Math.min(1, p * 2.2);
    if (armAlpha > 0.04) {
      ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha = armAlpha * 0.65;
      ctx.strokeStyle = tok('--gold'); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(0, 0, R * 1.22, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2 - p * 2.4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * R * 1.18, Math.sin(a) * R * 1.18);
        ctx.lineTo(Math.cos(a) * R * (i % 4 === 0 ? 1.26 : 1.22), Math.sin(a) * R * (i % 4 === 0 ? 1.26 : 1.22));
        ctx.stroke();
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(draw);
  }

  // Interactive events
  let holdTimer: number | null = null;
  const startHold = (e: PointerEvent) => {
    e.preventDefault();
    st.fastForward = false;
    st.holding = true;
    holdBtn.classList.add('is-holding');
    store.haptic(14);
    updateHUD();
  };
  const stopHold = () => {
    if (holdTimer) { window.clearTimeout(holdTimer); holdTimer = null; }
    if (!st.holding) return;
    st.holding = false;
    holdBtn.classList.remove('is-holding');
    updateHUD();
  };
  const onWinUp = () => { stopHold(); st.dragging = false; };

  holdBtn.addEventListener('pointerdown', startHold);
  window.addEventListener('pointerup', onWinUp);
  window.addEventListener('pointercancel', onWinUp);

  canvas.addEventListener('pointerdown', (e) => {
    st.dragging = true;
    st.lastX = e.clientX;
    st.fastForward = false;
    holdTimer = window.setTimeout(() => {
      st.holding = true;
      holdBtn.classList.add('is-holding');
      store.haptic(14);
      updateHUD();
    }, 180);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    if (Math.abs(dx) > 4) {
      if (holdTimer) { window.clearTimeout(holdTimer); holdTimer = null; }
      st.globeLon -= dx * 0.55;
      st.lastX = e.clientX;
    }
  });

  slider.addEventListener('input', () => {
    st.fastForward = false;
    st.rewindP = 1 - Number(slider.value) / 1000;
    updateHUD();
  });

  resetBtn.addEventListener('click', () => {
    st.fastForward = true;
    st.holding = false;
    store.haptic(10);
  });

  enterBtn.addEventListener('click', () => {
    store.haptic(14);
    const snap = getTimelineSnapshot(st.rewindP);
    opts.onEnterAtlas(st.rewindP < 0.04 ? 2 : snap.era);
  });

  settingsBtn.addEventListener('click', () => opts.onOpenSettings());
  resumeBtn?.addEventListener('click', () => { if (lastCh) opts.onResumeChapter(lastCh); });

  updateHUD();
  rafId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointerup', onWinUp);
    window.removeEventListener('pointercancel', onWinUp);
  };
}
