import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createRomanovEggTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Imperial sapphire-blue guilloche enamel with gold diamond lattice
  const g1 = g.createRadialGradient(256, 256, 24, 256, 256, 260);
  g1.addColorStop(0, '#2C6CB5');
  g1.addColorStop(0.55, '#194580');
  g1.addColorStop(1, '#0C254D');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Sunburst guilloche engine-turned wave rings
  g.strokeStyle = 'rgba(130,190,255,0.22)';
  g.lineWidth = 2;
  for (let r = 20; r < 260; r += 14) {
    g.beginPath(); g.arc(256, 256, r, 0, Math.PI * 2); g.stroke();
  }
  // Gold filigree diagonal diamond trellis & pearl intersections
  g.strokeStyle = '#E8BE5A';
  g.lineWidth = 3.5;
  for (let k = -512; k <= 512; k += 64) {
    g.beginPath(); g.moveTo(Math.max(0, k), Math.max(0, -k)); g.lineTo(Math.min(512, 512 + k), Math.min(512, 512 - k)); g.stroke();
    g.beginPath(); g.moveTo(Math.max(0, k), 512 - Math.max(0, -k)); g.lineTo(Math.min(512, 512 + k), 512 - Math.min(512, 512 - k)); g.stroke();
  }
  g.fillStyle = '#FFF7E4';
  for (let x = 32; x < 512; x += 64) {
    for (let y = 32; y < 512; y += 64) {
      g.beginPath(); g.arc(x, y, 4.5, 0, Math.PI * 2); g.fill();
    }
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Porcelain clock dial face with Roman numerals & velvet lining
  g.fillStyle = '#6E1822';
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#FBF6E8';
  g.beginPath(); g.arc(768, 256, 210, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#D4A542';
  g.lineWidth = 14;
  g.stroke();
  g.strokeStyle = '#241812';
  g.lineWidth = 2.5;
  g.beginPath(); g.arc(768, 256, 178, 0, Math.PI * 2); g.stroke();
  const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  g.fillStyle = '#1E1512';
  g.font = '700 28px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  romans.forEach((txt, idx) => {
    const a = (idx / 12) * Math.PI * 2 - Math.PI / 2;
    g.fillText(txt, 768 + Math.cos(a) * 142, 256 + Math.sin(a) * 142);
  });
  // Clock hands
  g.strokeStyle = '#2A1D16';
  g.lineWidth = 7;
  g.beginPath(); g.moveTo(768, 256); g.lineTo(768 - 70, 256 - 58); g.stroke();
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(768, 256); g.lineTo(768 + 104, 256 - 46); g.stroke();
  g.fillStyle = '#C92638';
  g.beginPath(); g.arc(768, 256, 12, 0, Math.PI * 2); g.fill();

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Ural nephrite jade stepped plinth with mineral veining
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#2B6B4F');
  g3.addColorStop(0.55, '#1D4D38');
  g3.addColorStop(1, '#113022');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(164,230,192,0.22)';
  g.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    g.beginPath();
    g.moveTo(0, 530 + i * 36);
    g.bezierCurveTo(170, 510 + i * 36, 340, 560 + i * 36, 512, 540 + i * 36);
    g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): 18k yellow gold clockwork & gilded crest
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#FBE292');
  g4.addColorStop(0.5, '#D8A63E');
  g4.addColorStop(1, '#96681B');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#6E4910';
  g.lineWidth = 4;
  for (let r = 45; r <= 190; r += 45) {
    g.beginPath(); g.arc(768, 768, r, 0, Math.PI * 2); g.stroke();
  }

  return c;
}

/** Smooth egg profile radius(t) for v in [0, 1] from bottom pole to top pole */
function eggRadius(t: number): [number, number] {
  const y = -0.34 + t * 1.12;
  const s = Math.sin(t * Math.PI);
  const taper = 1.0 - t * 0.24;
  return [y, Math.max(0.012, s * 0.56 * taper)];
}

export const ROMANOV_CLOCK_EGG_ARTIFACT: ArtifactSpec = {
  id: 'romanov_clock_egg',
  polityId: 'russia_e5',
  era: 5,
  name: '羅曼諾夫機械彩蛋鐘',
  eraTag: 'ERA 5 · 約 1895 – 1903 年 · 聖彼得堡宮廷珠寶鐘錶工坊',
  icon: '🥚',
  material: '藍寶石扭索紋琺瑯 × 18K 金花絲 × 烏拉爾碧玉底座與報時機芯',
  desc: '十九世紀末聖彼得堡宮廷珠寶與精密鐘錶工藝嘅極致結晶：外殼以半透明皇家藍琺瑯覆蓋手工車削波紋金胎，打開後內藏羅馬數字瓷質鐘盤與精密黃銅報時齒輪；喺帝國工業與危機並存嘅年代，成為羅曼諾夫王朝最奢華嘅宮廷象徵。',
  camZDone: -4.60,
  camZWork: -5.45,
  build() {
    const enamelUV = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const dialUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const jadeUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const jadeFn = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const goldUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];

    // 1. Stepped Ural nephrite jade pedestal & four gilt-bronze lion-paw brackets
    const pPedestal = createMeshBuilder();
    pPedestal.addBox(-0.56, 0.56, -0.84, -0.68, -0.56, 0.56, { all: jadeUV }, [1, 1, 1], 0.28);
    pPedestal.addBox(-0.42, 0.42, -0.68, -0.54, -0.42, 0.42, { all: jadeUV }, [1, 1, 1], 0.30);
    pPedestal.addSurface(
      4, 28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.28 - v * 0.08;
        const y = -0.54 + v * 0.22;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      goldUV,
      [1, 0.90, 0.54],
      0.88,
      4,
      { thick: 0.036, metal: 0.86, uvFn: goldUV },
      false
    );
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pPedestal.addTaperedTube(
        [[ca * 0.44, -0.68, sa * 0.44], [ca * 0.38, -0.46, sa * 0.38], [ca * 0.32, -0.26, sa * 0.32]],
        [0.036, 0.030, 0.024],
        8,
        goldUV,
        [0.98, 0.86, 0.48],
        0.90,
        4
      );
    }

    // 2. Sapphire guilloche enamel lower egg shell (t: 0.02 .. 0.54)
    const pLower = createMeshBuilder();
    pLower.addSurface(
      12, 32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const [y, r] = eggRadius(0.02 + v * 0.52);
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      enamelUV,
      [1, 1, 1],
      0.66,
      4,
      { thick: 0.042, metal: 0.82, col: [0.95, 0.82, 0.48], uvFn: goldUV },
      false
    );
    // Gilded waist rim ring
    pLower.addSurface(
      3, 32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const [y, r] = eggRadius(0.54);
        return [Math.cos(a) * (r + 0.014), y - 0.02 + v * 0.045, Math.sin(a) * (r + 0.014)];
      },
      goldUV,
      [1, 0.90, 0.52],
      0.92,
      4,
      { thick: 0.022, metal: 0.90, uvFn: goldUV },
      false
    );

    // 3. Precision brass clockwork movement cylinder & porcelain Roman-numeral dial facing front
    const pClock = createMeshBuilder();
    pClock.addSurface(
      6, 28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.28 * v;
        return [Math.cos(a) * r, 0.28 + Math.sin(a) * r, 0.42];
      },
      (u, v) => {
        const a = u * Math.PI * 2;
        return dialUV(0.5 + Math.cos(a) * v * 0.44, 0.5 + Math.sin(a) * v * 0.44);
      },
      [1, 1, 1],
      0.34,
      4,
      { thick: 0.14, metal: 0.88, col: [0.96, 0.84, 0.48], uvFn: goldUV },
      false
    );
    // Brass gear wheels tucked visibly along sides of mechanism
    [-0.30, 0.30].forEach((gx) => {
      pClock.addEllipsoid(gx, 0.28, 0.14, 0.10, 0.10, 0.03, 12, 6, goldUV, [0.98, 0.86, 0.46], 0.92, 4);
    });
    // Vertical brass spindle connecting base to clockwork core
    pClock.addTaperedTube([[0, -0.32, 0], [0, 0.28, 0]], [0.055, 0.055], 10, goldUV, [0.96, 0.82, 0.46], 0.90, 4);

    // 4. Hinged sapphire guilloche upper egg dome tilted slightly open backward to reveal dial
    const pUpper = createMeshBuilder();
    const tilt = -0.38;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    const pivotY = 0.26;
    const pivotZ = -0.45;
    pUpper.addSurface(
      12, 32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const [rawY, r] = eggRadius(0.55 + v * 0.43);
        const x = Math.cos(a) * r;
        const y0 = rawY - pivotY;
        const z0 = Math.sin(a) * r - pivotZ;
        return [x, pivotY + y0 * ct - z0 * st, pivotZ + y0 * st + z0 * ct];
      },
      enamelUV,
      [1, 1, 1],
      0.66,
      4,
      { thick: 0.040, metal: 0.82, col: [0.95, 0.82, 0.48], uvFn: goldUV },
      false
    );

    // 5. Gilded Imperial Double-Headed Eagle & mechanical automaton bird surprise atop clock core
    const pCrest = createMeshBuilder();
    pCrest.addTaperedTube([[0, 0.56, 0.08], [0, 0.72, 0.08]], [0.032, 0.022], 10, goldUV, [1, 0.90, 0.50], 0.94, 4);
    pCrest.addEllipsoid(0, 0.76, 0.08, 0.068, 0.052, 0.048, 12, 8, goldUV, [1, 0.90, 0.50], 0.94, 4);
    // Outstretched golden wings
    [-1, 1].forEach((dir) => {
      pCrest.addSurface(
        3, 6,
        (u, v) => [dir * (0.04 + u * 0.16), 0.76 + Math.sin(u * Math.PI) * 0.08 + (v - 0.5) * 0.06, 0.06 - u * 0.04],
        goldUV,
        [1, 0.92, 0.54],
        0.94,
        2,
        { thick: 0.016, metal: 0.92, uvFn: goldUV },
        false
      );
    });
    // Crown finial sphere
    pCrest.addEllipsoid(0, 0.86, 0.08, 0.034, 0.034, 0.034, 10, 6, jadeFn, [0.98, 0.88, 0.52], 0.92, 4);

    return {
      texCanvas: createRomanovEggTextureAtlas(),
      pieces: [
        { id: 'jade_pedestal', label: '① 烏拉爾碧玉底座與金獅爪腳架', initYaw: 1, initPitch: 0, ...pPedestal.finish() },
        { id: 'egg_lower_shell', label: '② 皇家藍琺瑯扭索紋蛋形下殼', initYaw: 2, initPitch: 1, ...pLower.finish() },
        { id: 'clockwork_core', label: '③ 羅馬數字瓷面鐘盤與齒輪機芯', initYaw: 3, initPitch: 1, ...pClock.finish() },
        { id: 'egg_upper_hinged_lid', label: '④ 鉸接開闔金絲菱格琺瑯上蓋', initYaw: 1, initPitch: 2, ...pUpper.finish() },
        { id: 'automaton_crest', label: '⑤ 雙頭鷹徽飾與報時機械雀頂飾', initYaw: 2, initPitch: 1, ...pCrest.finish() }
      ]
    };
  }
};
