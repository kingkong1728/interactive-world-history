import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createIsfahanTileTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Cobalt & turquoise Haft-Rangi floral arabesque glazed dome tiles
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#104B82');
  g1.addColorStop(0.5, '#1969A4');
  g1.addColorStop(1, '#0C355E');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);

  // Glazed tile mortar grid & golden-turquoise arabesque rosettes
  g.strokeStyle = 'rgba(240,232,208,0.24)';
  g.lineWidth = 2;
  for (let x = 0; x <= 512; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke();
  }
  for (let y = 0; y <= 512; y += 64) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke();
  }
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const cx = col * 64 + 32;
      const cy = row * 64 + 32;
      // Turquoise diamond
      g.fillStyle = '#28A9B8';
      g.beginPath();
      g.moveTo(cx, cy - 20); g.lineTo(cx + 20, cy); g.lineTo(cx, cy + 20); g.lineTo(cx - 20, cy);
      g.closePath(); g.fill();
      // Saffron-gold floral center
      g.fillStyle = '#F2C14E';
      g.beginPath(); g.arc(cx, cy, 8, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#FFF5D6';
      g.lineWidth = 1.6;
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8);
        g.lineTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18);
        g.stroke();
      }
    }
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Golden-yellow & deep sapphire dome ribs + Kufic/Thuluth frieze
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#F3C754');
  g2.addColorStop(0.5, '#D1992E');
  g2.addColorStop(1, '#8D6118');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#123F6D';
  for (let y = 24; y < 512; y += 96) {
    g.fillRect(512, y, 512, 42);
    g.strokeStyle = '#FFF0C2';
    g.lineWidth = 3;
    for (let x = 532; x < 1004; x += 40) {
      g.beginPath();
      g.moveTo(x, y + 32);
      g.lineTo(x + 12, y + 10);
      g.quadraticCurveTo(x + 24, y + 32, x + 32, y + 16);
      g.stroke();
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Warm buff Isfahan limestone drum & terracotta brick backing
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#E8D5B3');
  g3.addColorStop(0.55, '#CBB187');
  g3.addColorStop(1, '#9E8259');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(92,68,40,0.28)';
  g.lineWidth = 2.5;
  for (let y = 528; y < 1024; y += 44) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke();
    const off = ((y / 44) % 2) * 32;
    for (let x = off; x < 512; x += 64) {
      g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 44); g.stroke();
    }
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Turquoise glazed muqarnas facets & gilded bronze finial
  const g4 = g.createRadialGradient(768, 768, 24, 768, 768, 260);
  g4.addColorStop(0, '#5AD9DE');
  g4.addColorStop(0.55, '#258B9E');
  g4.addColorStop(1, '#124F63');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#F5D67B';
  g.lineWidth = 3;
  for (let r = 40; r < 250; r += 42) {
    g.beginPath(); g.arc(768, 768, r, 0, Math.PI * 2); g.stroke();
  }

  return c;
}

/** Bulbous Isfahan Safavid onion dome profile y(t), r(t) for t in [0, 1] */
function domeProfile(t: number): [number, number] {
  const y = -0.10 + t * 0.92;
  // Slightly swells outward at t~0.18 then tapers smoothly into pointed Persian arch apex
  const r = Math.max(0.015, Math.sin((1 - t * 0.94) * Math.PI * 0.56) * (0.64 + 0.10 * Math.sin(t * Math.PI * 1.4)));
  return [y, r];
}

export const ISFAHAN_TILE_ARTIFACT: ArtifactSpec = {
  id: 'isfahan_tile_dome',
  polityId: 'safavid_e4',
  era: 4,
  name: '伊斯法罕穹頂釉磚',
  eraTag: 'ERA 4 · 約 1611 – 1629 年 · 薩非波斯伊瑪目廣場',
  icon: '🕌',
  material: '七彩高溫釉燒陶磚（Haft-Rangi）× 蜂巢鐘乳石穹隅 × 銅鍍金頂飾',
  desc: '阿拔斯大帝營建伊斯法罕伊瑪目清真寺時，工匠創新將傳統逐片馬賽克改為「七彩釉磚（Haft-Rangi）」整塊高溫燒製——唔止大幅加快建築速度，更喺沙漠陽光下綻放出震撼人心嘅鈷藍、松石綠與藏紅花金波斯幾何花紋。',
  camZDone: -4.65,
  camZWork: -5.55,
  build() {
    const domeUV = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const goldUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const stoneUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const stoneFn = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const turqUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];

    // 1. Octagonal Isfahan limestone drum base with recessed arch panels
    const pDrum = createMeshBuilder();
    pDrum.addBox(-0.74, 0.74, -0.84, -0.68, -0.74, 0.74, { all: stoneUV }, [1, 1, 1], 0.16);
    pDrum.addSurface(
      4, 8,
      (u, v) => {
        const a = u * Math.PI * 2 + Math.PI / 8;
        const r = 0.66;
        const y = -0.68 + v * 0.44;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      stoneFn,
      [1, 1, 1],
      0.18,
      2,
      { thick: 0.075, metal: 0.15, col: [0.85, 0.76, 0.62], uvFn: stoneFn },
      false
    );

    // 2. Faceted turquoise-glazed muqarnas stalactite transition collar
    const pMuqarnas = createMeshBuilder();
    pMuqarnas.addSurface(
      6, 24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const tierWave = Math.abs(Math.sin(u * Math.PI * 8)) * 0.045;
        const r = 0.64 + Math.sin(v * Math.PI) * 0.07 - tierWave * (1 - v);
        const y = -0.24 + v * 0.16;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      turqUV,
      [1, 1, 1],
      0.42,
      3,
      { thick: 0.052, metal: 0.28, col: [0.82, 0.74, 0.62], uvFn: stoneFn },
      false
    );

    // 3. Double-shell cobalt & turquoise Haft-Rangi glazed onion dome
    const pDome = createMeshBuilder();
    pDome.addSurface(
      18, 36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const [y, r] = domeProfile(v);
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      domeUV,
      [1, 1, 1],
      0.48,
      4,
      { thick: 0.058, metal: 0.22, col: [0.82, 0.72, 0.58], uvFn: stoneFn },
      false
    );

    // 4. Golden arabesque dome ribs & calligraphic inscription collar band
    const pRibs = createMeshBuilder();
    // Calligraphic collar band at drum-to-dome transition
    pRibs.addSurface(
      3, 32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.655;
        const y = -0.14 + v * 0.09;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      goldUV,
      [1, 0.96, 0.85],
      0.64,
      3,
      { thick: 0.026, metal: 0.48, uvFn: goldUV },
      false
    );
    // 8 raised golden arabesque spiral ribs ascending the dome
    for (let k = 0; k < 8; k++) {
      const baseA = (k / 8) * Math.PI * 2;
      const pts: [number, number, number][] = [];
      const rads: number[] = [];
      for (let s = 0; s <= 12; s++) {
        const t = s / 12;
        const [y, r] = domeProfile(t * 0.96);
        const a = baseA + t * 0.35;
        pts.push([Math.cos(a) * (r + 0.015), y, Math.sin(a) * (r + 0.015)]);
        rads.push(0.018 * (1 - t * 0.45));
      }
      pRibs.addTaperedTube(pts, rads, 6, goldUV, [1, 0.92, 0.68], 0.78, 4);
    }

    // 5. Gilded bronze tiered spire finial (Alem) crowning apex
    const pFinial = createMeshBuilder();
    pFinial.addTaperedTube(
      [[0, 0.78, 0], [0, 0.96, 0], [0, 1.16, 0]],
      [0.042, 0.024, 0.008],
      10,
      goldUV,
      [0.98, 0.84, 0.46],
      0.90,
      4
    );
    pFinial.addEllipsoid(0, 0.86, 0, 0.072, 0.056, 0.072, 14, 8, goldUV, [0.98, 0.84, 0.46], 0.90, 4);
    pFinial.addEllipsoid(0, 0.98, 0, 0.052, 0.042, 0.052, 14, 8, goldUV, [0.98, 0.84, 0.46], 0.90, 4);
    pFinial.addTaperedTube(
      [[-0.07, 1.16, 0], [0, 1.09, 0], [0.07, 1.16, 0]],
      [0.010, 0.016, 0.010],
      8,
      goldUV,
      [0.98, 0.86, 0.50],
      0.92,
      4
    );

    return {
      texCanvas: createIsfahanTileTextureAtlas(),
      pieces: [
        { id: 'octagonal_drum', label: '① 八角形石砌鼓座與拱龕基台', initYaw: 1, initPitch: 0, ...pDrum.finish() },
        { id: 'muqarnas_collar', label: '② 蜂巢狀鐘乳石松石釉過渡帶', initYaw: 2, initPitch: 1, ...pMuqarnas.finish() },
        { id: 'cobalt_dome_shell', label: '③ 七彩釉燒鈷藍洋蔥形主穹頂', initYaw: 3, initPitch: 1, ...pDome.finish() },
        { id: 'golden_arabesque_ribs', label: '④ 金彩阿拉伯藤蔓拱肋與銘文帶', initYaw: 1, initPitch: 2, ...pRibs.finish() },
        { id: 'bronze_alem_finial', label: '⑤ 穹頂銅鍍金疊球新月頂飾', initYaw: 2, initPitch: 1, ...pFinial.finish() }
      ]
    };
  }
};
