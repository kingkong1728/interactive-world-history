import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createCaravelTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Weathered Iberian oak hull planks
  g.fillStyle = '#6B3E22';
  g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 18) {
    g.fillStyle = (y / 18) % 2 === 0 ? '#7A4828' : '#5E361D';
    g.fillRect(0, y, 512, 16);
    g.fillStyle = 'rgba(28,14,6,0.45)';
    g.fillRect(0, y + 15, 512, 2);
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Cream lateen sailcloth with crimson Order of Christ cross
  g.fillStyle = '#F2E7CE';
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#B8221A';
  g.fillRect(742, 110, 52, 260);
  g.fillRect(638, 206, 260, 52);
  // Subtle stitched seam lines
  g.strokeStyle = 'rgba(130,112,84,0.34)';
  g.lineWidth = 2.5;
  for (let x = 544; x < 1024; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Graduated brass 90° maritime quadrant scale
  g.fillStyle = '#D9A434';
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#3B2206';
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI * 0.5;
    g.lineWidth = i % 3 === 0 ? 5 : 2.5;
    g.beginPath();
    g.moveTo(40 + Math.cos(a) * 340, 552 + Math.sin(a) * 340);
    g.lineTo(40 + Math.cos(a) * 410, 552 + Math.sin(a) * 410);
    g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Dark walnut mast/deck planks & lead bob
  g.fillStyle = '#4A2C16';
  g.fillRect(512, 512, 512, 512);
  g.fillStyle = '#9BA5B4';
  g.fillRect(512, 768, 512, 256);
  return c;
}

export const CARAVEL_QUADRANT_ARTIFACT: ArtifactSpec = {
  id: 'caravel_quadrant',
  polityId: 'iberia_e4',
  era: 4,
  name: '卡拉維爾帆船與航海象限儀',
  eraTag: 'ERA 4 · 1492 CE · 伊比利亞大西洋遠洋船隊',
  icon: '⛵',
  material: '橡木高舷船殼 × 三角拉丁帆 × 黃銅象限儀',
  desc: '葡萄牙同西班牙大航海時代嘅黃金組合：輕巧嘅卡拉維爾三角帆船能借側風搶航大西洋，配合黃銅象限儀觀測北極星高度計算緯度，打通全球遠洋航線。',
  camZDone: -5.25,
  camZWork: -6.05,
  build() {
    const oakUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const sailUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const brassUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const woodUV = (): [number, number] => [0.75, 0.36];
    const leadUV = (): [number, number] => [0.75, 0.14];

    const sailBack = { thick: 0.018, metal: 0.12, uvFn: sailUV };

    // 1. Nimble high-sided oak caravel hull
    const sHull = createMeshBuilder();
    sHull.addSurface(
      14,
      22,
      (u, v) => {
        const x = -0.96 + u * 1.62;
        const a = (v - 0.5) * Math.PI;
        const taper = Math.pow(Math.sin(Math.min(1, u * 1.2) * Math.PI * 0.5), 0.75);
        const halfW = 0.34 * taper * (1 - Math.max(0, u - 0.8) * 0.6);
        const yTop = -0.18 + Math.pow(Math.max(0, u - 0.55), 1.6) * 0.42 + Math.pow(Math.max(0, 0.25 - u), 1.6) * 0.35;
        return [x, yTop - Math.cos(a) * 0.34, Math.sin(a) * halfW];
      },
      oakUV,
      [1, 1, 1],
      0.26,
      4,
      { thick: 0.022, metal: 0.22, uvFn: oakUV },
      false
    );
    // Flat deck
    sHull.addBox(-0.88, 0.64, -0.22, -0.16, -0.24, 0.24, { all: [0.04, 0.54, 0.44, 0.94] }, [1, 1, 1], 0.22, false);

    // 2. Main lateen triangular sail with red cross
    const sMain = createMeshBuilder();
    sMain.addTaperedTube([[-0.18, -0.22, 0], [-0.18, 0.96, 0]], [0.036, 0.022], 8, woodUV, [1, 1, 1], 0.28, 5);
    sMain.addTaperedTube([[-0.76, 0.16, 0.04], [0.22, 0.98, 0.04]], [0.022, 0.014], 8, woodUV, [1, 1, 1], 0.28, 5);
    sMain.addSurface(
      12,
      12,
      (u, v) => {
        const x = -0.74 + u * 0.94;
        const topY = 0.18 + u * 0.80;
        const botY = 0.04 + Math.sin(u * Math.PI) * 0.06;
        const y = botY + v * (topY - botY);
        const belly = Math.sin(u * Math.PI) * Math.sin((1 - v) * Math.PI * 0.85) * 0.22;
        return [x, y, 0.04 + belly];
      },
      sailUV,
      [1, 1, 1],
      0.14,
      4,
      sailBack,
      false
    );

    // 3. Aft lateen mizzen sail & elevated stern castle
    const sAft = createMeshBuilder();
    sAft.addBox(0.28, 0.68, -0.16, 0.14, -0.24, 0.24, { all: [0.04, 0.54, 0.44, 0.94] }, [1, 1, 1], 0.26);
    sAft.addTaperedTube([[0.42, 0.10, 0], [0.42, 0.86, 0]], [0.028, 0.016], 8, woodUV, [1, 1, 1], 0.28, 5);
    sAft.addSurface(
      10,
      10,
      (u, v) => {
        const x = 0.12 + u * 0.58;
        const topY = 0.34 + u * 0.50;
        const y = 0.22 + v * (topY - 0.22);
        const belly = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.14;
        return [x, y, 0.04 + belly];
      },
      sailUV,
      [1, 1, 1],
      0.14,
      4,
      sailBack,
      false
    );

    // 4. Companion brass 90° mariner's quadrant arc (floating right foreground)
    const sQuad = createMeshBuilder();
    sQuad.addSurface(
      8,
      18,
      (u, v) => {
        const a = u * Math.PI * 0.5;
        const r = v * 0.46;
        return [0.78 + Math.cos(a) * r, -0.18 - Math.sin(a) * r, 0.28];
      },
      brassUV,
      [1, 1, 1],
      0.94,
      4,
      { thick: 0.022, metal: 0.90, uvFn: brassUV },
      false
    );
    const arcPts: [number, number, number][] = [];
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 0.5;
      arcPts.push([0.78 + Math.cos(a) * 0.46, -0.18 - Math.sin(a) * 0.46, 0.28]);
    }
    sQuad.addTaperedTube(arcPts, Array(19).fill(0.022), 6, brassUV, [1, 1, 1], 0.96, 5);

    // 5. Quadrant plumb bob weight & masthead pennant flag
    const sPlumb = createMeshBuilder();
    sPlumb.addTaperedTube([[0.78, -0.18, 0.30], [0.96, -0.74, 0.30]], [0.008, 0.008], 6, leadUV, [1, 1, 1], 0.88, 6);
    sPlumb.addEllipsoid(0.96, -0.78, 0.30, 0.044, 0.068, 0.044, 10, 8, leadUV, [1, 1, 1], 0.90, 5);
    // Red-cross pennant flying from main masthead
    sPlumb.addSurface(3, 8, (u, v) => [-0.18 + u * 0.36, 0.94 + (v - 0.5) * 0.12 * (1 - u * 0.5), Math.sin(u * 5) * 0.03], sailUV, [1, 1, 1], 0.14, 4, sailBack, false);

    return {
      texCanvas: createCaravelTextureAtlas(),
      pieces: [
        { id: 'hull_keel', label: '① 輕巧高舷卡拉維爾橡木船殼', initYaw: 1, initPitch: 0, ...sHull.finish() },
        { id: 'main_lateen', label: '② 主桅三角大帆與十字徽飾', initYaw: 2, initPitch: 1, ...sMain.finish() },
        { id: 'aft_lateen', label: '③ 後桅三角帆與高聳船尾樓', initYaw: 3, initPitch: 1, ...sAft.finish() },
        { id: 'quadrant_arc', label: '④ 伴隨黃銅九十度航海象限儀', initYaw: 1, initPitch: 2, ...sQuad.finish() },
        { id: 'plumb_bob', label: '⑤ 象限儀測緯鉛錘與紅十字旗', initYaw: 2, initPitch: 1, ...sPlumb.finish() }
      ]
    };
  }
};
