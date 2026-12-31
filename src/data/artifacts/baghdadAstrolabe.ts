import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createAstrolabeTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Stereographic tympan coordinate disc
  const rg1 = g.createRadialGradient(256, 256, 20, 256, 256, 256);
  rg1.addColorStop(0, '#F5D882');
  rg1.addColorStop(0.6, '#C89834');
  rg1.addColorStop(1, '#7D5714');
  g.fillStyle = rg1;
  g.fillRect(0, 0, 512, 512);
  g.save();
  g.beginPath();
  g.arc(256, 256, 248, 0, Math.PI * 2);
  g.clip();
  // Equatorial & tropic circles
  g.strokeStyle = 'rgba(42,26,6,0.72)';
  [240, 178, 122].forEach((r, i) => {
    g.lineWidth = i === 1 ? 3.2 : 2.2;
    g.beginPath();
    g.arc(256, 256, r, 0, Math.PI * 2);
    g.stroke();
  });
  // Crosshair meridians
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(0, 256); g.lineTo(512, 256);
  g.moveTo(256, 0); g.lineTo(256, 512);
  g.stroke();
  // Concentric offset almucantar altitude arcs
  g.strokeStyle = 'rgba(54,32,8,0.58)';
  g.lineWidth = 1.8;
  for (let i = 1; i <= 10; i++) {
    g.beginPath();
    g.arc(256, 210 - i * 11, 24 + i * 24, 0, Math.PI * 2);
    g.stroke();
  }
  // Curved azimuth lines
  g.strokeStyle = 'rgba(66,42,10,0.44)';
  g.lineWidth = 1.4;
  for (let i = -5; i <= 5; i++) {
    g.beginPath();
    g.arc(256 + i * 48, 355, 190 + Math.abs(i) * 26, Math.PI * 1.1, Math.PI * 1.9);
    g.stroke();
  }
  // Fine degree ticks around perimeter
  g.strokeStyle = '#311C04';
  for (let a = 0; a < 72; a++) {
    const rad = (a / 72) * Math.PI * 2;
    const r0 = a % 6 === 0 ? 222 : 234;
    g.lineWidth = a % 6 === 0 ? 3 : 1.5;
    g.beginPath();
    g.moveTo(256 + Math.cos(rad) * r0, 256 + Math.sin(rad) * r0);
    g.lineTo(256 + Math.cos(rad) * 246, 256 + Math.sin(rad) * 246);
    g.stroke();
  }
  g.restore();

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Graduated 360° brass limb & geometric border
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#F5D16E');
  g2.addColorStop(0.5, '#C48D22');
  g2.addColorStop(1, '#7A5212');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let y = 0; y < 512; y += 64) {
    g.strokeStyle = 'rgba(58,34,6,0.58)';
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(512, y); g.lineTo(1024, y); g.stroke();
    for (let x = 512; x < 1024; x += 16) {
      const tall = ((x - 512) / 16) % 5 === 0 ? 36 : 20;
      g.fillStyle = '#3B2206';
      g.fillRect(x, y + 4, 2.5, tall);
    }
    // Silver-inlaid diamond motifs
    g.fillStyle = 'rgba(255,244,204,0.52)';
    for (let x = 544; x < 1000; x += 64) {
      g.beginPath();
      g.moveTo(x, y + 44);
      g.lineTo(x + 8, y + 52);
      g.lineTo(x, y + 60);
      g.lineTo(x - 8, y + 52);
      g.closePath();
      g.fill();
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Hammered gold backplate with shadow-square & zodiac rings
  const rg3 = g.createRadialGradient(256, 768, 20, 256, 768, 256);
  rg3.addColorStop(0, '#ECCB72');
  rg3.addColorStop(0.65, '#B98324');
  rg3.addColorStop(1, '#6E4910');
  g.fillStyle = rg3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#3D2408';
  [242, 212, 182, 152].forEach((r) => {
    g.lineWidth = 3;
    g.beginPath(); g.arc(256, 768, r, 0, Math.PI * 2); g.stroke();
  });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(256 + Math.cos(a) * 152, 768 + Math.sin(a) * 152);
    g.lineTo(256 + Math.cos(a) * 242, 768 + Math.sin(a) * 242);
    g.stroke();
  }
  // Shadow square quadrant
  g.strokeStyle = '#3B2206';
  g.lineWidth = 4;
  g.strokeRect(166, 768, 180, 90);
  g.beginPath(); g.moveTo(256, 768); g.lineTo(256, 858); g.stroke();
  for (let x = 180; x < 342; x += 14) {
    g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x, 768); g.lineTo(x, 858); g.stroke();
  }
  // Upper trigonometric sine grid
  g.strokeStyle = 'rgba(56,34,8,0.48)';
  for (let s = 1; s < 8; s++) {
    const y = 768 - s * 18;
    g.beginPath(); g.moveTo(118, y); g.lineTo(394, y); g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Bright gilded brass for rete, throne & alidade
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#FFF0B4');
  g4.addColorStop(0.45, '#E4B23A');
  g4.addColorStop(1, '#9E6C16');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = 'rgba(110,68,12,0.34)';
  g.lineWidth = 3;
  for (let r = 40; r < 340; r += 36) {
    g.beginPath(); g.arc(768, 768, r, 0, Math.PI * 2); g.stroke();
  }
  return c;
}

export const BAGHDAD_ASTROLABE_ARTIFACT: ArtifactSpec = {
  id: 'baghdad_astrolabe',
  polityId: 'abbasid_e3',
  era: 3,
  name: '巴格達黃金黃銅星盤',
  eraTag: 'ERA 3 · 830 CE · 阿拔斯巴格達智慧宮',
  icon: '🧭',
  material: '精鑄黃銅 × 鍍金星針 × 銀絲鑲嵌刻度',
  desc: '中古伊斯蘭黃金時代嘅天文「掌上電腦」：將天球立體投影刻於圓盤上，配合鏤空星網與瞄準規尺，可測算恆星高度、時間、緯度同祈禱方向。',
  camZDone: -4.15,
  camZWork: -4.95,
  build() {
    const brassRimBack = {
      thick: 0.04,
      metal: 0.90,
      uvFn: (u: number, v: number): [number, number] => [0.52 + u * 0.44, 0.52 + v * 0.44]
    };

    // 1. 360° brass mater backplate + raised outer graduated limb
    const sMater = createMeshBuilder();
    // Solid backplate disc (slightly recessed front face)
    sMater.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.82;
        return [Math.cos(a) * r, Math.sin(a) * r, -0.05];
      },
      (u, v) => {
        const a = u * Math.PI * 2;
        return [0.25 + Math.cos(a) * v * 0.23, 0.25 + Math.sin(a) * v * 0.23];
      },
      [1, 1, 1],
      0.90,
      6,
      { thick: 0.055, metal: 0.90, uvFn: (u, v) => [0.02 + u * 0.46, 0.02 + v * 0.46] },
      false
    );
    // Raised graduated outer rim ring (limb)
    sMater.addSurface(
      4,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.70 + v * 0.12;
        return [Math.cos(a) * r, Math.sin(a) * r, 0.045];
      },
      (u, v) => [0.51 + u * 0.48, 0.52 + v * 0.46],
      [1, 1, 1],
      0.92,
      6,
      { thick: 0.095, metal: 0.88, uvFn: (u, v) => [0.51 + u * 0.48, 0.52 + v * 0.46] },
      false
    );

    // 2. Engraved Baghdad latitude stereographic tympan disc
    const sTympan = createMeshBuilder();
    sTympan.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.695;
        return [Math.cos(a) * r, Math.sin(a) * r, 0.004];
      },
      (u, v) => {
        const a = u * Math.PI * 2;
        return [0.25 + Math.cos(a) * v * 0.235, 0.75 + Math.sin(a) * v * 0.235];
      },
      [1, 1, 1],
      0.86,
      6,
      { thick: 0.022, metal: 0.82, uvFn: () => [0.25, 0.75] },
      false
    );

    // 3. Openwork gilded rete: outer ring, offset ecliptic circle, bridges & 8 flame star pointers
    const sRete = createMeshBuilder();
    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };
    sRete.addTaperedTube(
      mkCirclePts(0, 0, 0.052, 0.65, 36),
      Array(37).fill(0.026),
      8,
      (u, v) => [0.54 + u * 0.40, 0.04 + v * 0.40],
      [1, 1, 1],
      0.95,
      6
    );
    // Offset ecliptic circle
    sRete.addTaperedTube(
      mkCirclePts(0, 0.12, 0.056, 0.41, 30),
      Array(31).fill([0.030, 0.016]),
      8,
      (u, v) => [0.54 + u * 0.40, 0.04 + v * 0.40],
      [1, 0.96, 0.82],
      0.96,
      6
    );
    // Horizontal & vertical bridge bars
    sRete.addTaperedTube([[-0.65, 0, 0.052], [0.65, 0, 0.052]], [0.018, 0.018], 8, () => [0.74, 0.24], [1, 1, 1], 0.95, 5);
    sRete.addTaperedTube([[0, -0.65, 0.052], [0, 0.65, 0.052]], [0.018, 0.018], 8, () => [0.74, 0.24], [1, 1, 1], 0.95, 5);
    // 8 curved flame-shaped star pointers
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.35;
      const r0 = i % 2 === 0 ? 0.63 : 0.40;
      const bx = Math.cos(a) * r0;
      const by = Math.sin(a) * r0 + (i % 2 === 0 ? 0 : 0.12);
      const midA = a + (i % 2 === 0 ? 0.18 : -0.18);
      const mx = Math.cos(midA) * (r0 * 0.72);
      const my = Math.sin(midA) * (r0 * 0.72) + (i % 2 === 0 ? 0 : 0.06);
      const tx = Math.cos(a + 0.08) * (r0 * 0.48);
      const ty = Math.sin(a + 0.08) * (r0 * 0.48) + 0.04;
      sRete.addTaperedTube(
        [[bx, by, 0.058], [mx, my, 0.062], [tx, ty, 0.064]],
        [0.022, 0.014, 0.004],
        6,
        () => [0.78, 0.28],
        [1, 0.97, 0.84],
        0.97,
        5
      );
    }

    // 4. Arabesque kursi throne bracket & suspension ring
    const sThrone = createMeshBuilder();
    sThrone.addSurface(
      10,
      14,
      (u, v) => {
        const w = 0.44 * (1 - v * 0.76) + Math.sin(v * Math.PI * 3) * 0.032;
        const x = (u - 0.5) * w * 2;
        const y = 0.76 + v * 0.26;
        const z = 0.015 + Math.sin(u * Math.PI) * 0.018;
        return [x, y, z];
      },
      (u, v) => [0.54 + u * 0.42, 0.04 + v * 0.42],
      [1, 1, 1],
      0.94,
      4,
      brassRimBack,
      false
    );
    // Shackle post + circular hanging ring
    sThrone.addTaperedTube([[0, 0.96, 0], [0, 1.04, 0]], [0.038, 0.030], 10, () => [0.76, 0.26], [1, 1, 1], 0.95, 5);
    sThrone.addTaperedTube(
      mkCirclePts(0, 1.11, 0, 0.115, 22),
      Array(23).fill(0.020),
      8,
      () => [0.76, 0.26],
      [1, 1, 1],
      0.96,
      6
    );

    // 5. Pivoting alidade sighting bar with twin vanes & central hub pin (faras)
    const sAlidade = createMeshBuilder();
    const alAng = 0.52;
    const ca = Math.cos(alAng), sa = Math.sin(alAng);
    const rotZ = (x: number, y: number, z: number): [number, number, number] => [x * ca - y * sa, x * sa + y * ca, z];
    sAlidade.addTaperedTube(
      [rotZ(-0.75, 0, 0.095), rotZ(0, 0, 0.095), rotZ(0.75, 0, 0.095)],
      [[0.014, 0.032], [0.022, 0.048], [0.014, 0.032]],
      8,
      (u, v) => [0.54 + u * 0.40, 0.04 + v * 0.40],
      [1, 1, 1],
      0.96,
      5
    );
    // Twin sighting vanes (pinnules)
    [-0.46, 0.46].forEach((vx) => {
      const p0 = rotZ(vx, -0.028, 0.10);
      const p1 = rotZ(vx, 0.028, 0.10);
      const p2 = rotZ(vx, 0.028, 0.22);
      const p3 = rotZ(vx, -0.028, 0.22);
      sAlidade.addQuad(p0, p1, p2, p3, [0.58, 0.08, 0.88, 0.38], [1, 1, 1], 0.96, true);
      sAlidade.addQuad(p1, p0, p3, p2, [0.58, 0.08, 0.88, 0.38], [1, 1, 1], 0.96, false);
    });
    // Central gilded axle pin
    sAlidade.addTaperedTube([[0, 0, -0.11], [0, 0, 0.145]], [0.056, 0.056], 12, () => [0.75, 0.25], [1, 0.95, 0.78], 0.97, 5);
    sAlidade.addEllipsoid(0, 0, 0.15, 0.072, 0.072, 0.032, 12, 8, () => [0.75, 0.25], [1, 0.96, 0.80], 0.97, 5);

    return {
      texCanvas: createAstrolabeTextureAtlas(),
      pieces: [
        { id: 'mater', label: '① 360° 黃銅母盤與刻度外環', initYaw: 1, initPitch: 0, ...sMater.finish() },
        { id: 'tympan', label: '② 巴格達緯度立體投影星板', initYaw: 2, initPitch: 1, ...sTympan.finish() },
        { id: 'rete', label: '③ 鏤空黃道環與亮星指針網', initYaw: 3, initPitch: 1, ...sRete.finish() },
        { id: 'throne', label: '④ 阿拉伯藤蔓王座與懸掛金環', initYaw: 1, initPitch: 2, ...sThrone.finish() },
        { id: 'alidade', label: '⑤ 中央軸釘與雙孔瞄準規尺', initYaw: 2, initPitch: 1, ...sAlidade.finish() }
      ]
    };
  }
};
