import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createShipTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1: Ming Fuchuan Teak Hull + Crimson/Gold Scrollwork + Oar Ports
  g.fillStyle = '#5B3318';
  g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 16) {
    g.fillStyle = (y / 16) % 2 === 0 ? '#6C3D1E' : '#5B3216';
    g.fillRect(0, y, 512, 15);
    g.fillStyle = 'rgba(25,12,4,0.62)';
    g.fillRect(0, y + 14.5, 512, 1.8);
    for (let x = (y * 7) % 80; x < 512; x += 84) g.fillRect(x, y, 1.5, 15);
  }
  const keelG = g.createLinearGradient(0, 180, 0, 332);
  keelG.addColorStop(0, 'rgba(38,20,9,0)');
  keelG.addColorStop(0.25, 'rgba(34,17,8,0.82)');
  keelG.addColorStop(0.75, 'rgba(34,17,8,0.82)');
  keelG.addColorStop(1, 'rgba(38,20,9,0)');
  g.fillStyle = keelG;
  g.fillRect(0, 180, 512, 152);

  ([[0, 82, 1], [430, 82, -1]] as [number, number, number][]).forEach(([sy, sh, dir]) => {
    g.fillStyle = '#B8241A';
    g.fillRect(0, sy, 512, sh);
    const gY1 = dir > 0 ? sy + 56 : sy + 12;
    const gY2 = dir > 0 ? sy + 72 : sy + 2;
    g.fillStyle = '#F0BE46'; g.fillRect(0, gY1, 512, 11);
    g.fillStyle = '#C99224'; g.fillRect(0, gY2, 512, 5);
    const midY = dir > 0 ? sy + 28 : sy + 52;
    for (let x = 24; x < 496; x += 48) {
      g.strokeStyle = '#F9D672'; g.lineWidth = 2.5;
      g.beginPath(); g.arc(x, midY, 10, 0, Math.PI * 1.45); g.stroke();
      g.fillStyle = '#2A120A'; g.fillRect(x + 18, midY - 7, 13, 13);
      g.strokeStyle = '#E5B23E'; g.lineWidth = 1.6; g.strokeRect(x + 18, midY - 7, 13, 13);
    }
  });

  // Q2: Bamboo-Battened Crimson Junk Sailcloth
  const sailG = g.createLinearGradient(512, 0, 1024, 512);
  sailG.addColorStop(0, '#D43822'); sailG.addColorStop(0.5, '#B92618'); sailG.addColorStop(1, '#8D1C12');
  g.fillStyle = sailG; g.fillRect(512, 0, 512, 512);
  for (let x = 512; x < 1024; x += 32) {
    g.fillStyle = 'rgba(255,210,160,0.08)'; g.fillRect(x, 0, 2, 512);
    g.fillStyle = 'rgba(40,8,4,0.22)'; g.fillRect(x + 2, 0, 1.5, 512);
  }
  g.fillStyle = '#EBB942'; g.fillRect(512, 212, 512, 46);
  g.fillStyle = '#B8241A'; g.fillRect(512, 222, 512, 26);
  g.strokeStyle = '#FCE086'; g.lineWidth = 2.5;
  for (let x = 532; x < 1008; x += 36) g.strokeRect(x, 227, 22, 16);
  for (let i = 1; i <= 7; i++) {
    const by = i * (512 / 8);
    const bg = g.createLinearGradient(512, by - 5, 512, by + 5);
    bg.addColorStop(0, '#F6D478'); bg.addColorStop(0.5, '#8A5620'); bg.addColorStop(1, '#3A200B');
    g.fillStyle = bg; g.fillRect(512, by - 4.5, 512, 9);
    g.fillStyle = '#2E1A0C';
    for (let x = 536; x < 1012; x += 64) g.fillRect(x, by - 6, 4, 12);
  }

  // Q3a: Cedar Deck Planks + Q3b: Glowing Lattice Stern Palace
  for (let x = 0; x < 512; x += 18) {
    g.fillStyle = (x / 18) % 2 === 0 ? '#C49558' : '#B48448';
    g.fillRect(x, 512, 17, 256);
    g.fillStyle = 'rgba(55,32,12,0.52)'; g.fillRect(x + 16.5, 512, 1.8, 256);
  }
  g.fillStyle = '#A81E16'; g.fillRect(0, 768, 512, 256);
  g.fillStyle = '#E8B744'; g.fillRect(0, 772, 512, 14); g.fillRect(0, 998, 512, 18);
  for (let i = 0; i < 3; i++) {
    const wx = 34 + i * 162, wy = 816, ww = 122, wh = 148;
    const lg = g.createRadialGradient(wx + ww / 2, wy + wh / 2, 10, wx + ww / 2, wy + wh / 2, 90);
    lg.addColorStop(0, '#FFF3B0'); lg.addColorStop(0.65, '#F9B83C'); lg.addColorStop(1, '#C96A14');
    g.fillStyle = lg; g.fillRect(wx, wy, ww, wh);
    g.strokeStyle = '#5C140C'; g.lineWidth = 4; g.strokeRect(wx, wy, ww, wh);
    g.lineWidth = 2.6;
    for (let gx = wx + 24; gx < wx + ww; gx += 24) { g.beginPath(); g.moveTo(gx, wy); g.lineTo(gx, wy + wh); g.stroke(); }
    for (let gy = wy + 30; gy < wy + wh; gy += 30) { g.beginPath(); g.moveTo(wx, gy); g.lineTo(wx + ww, gy); g.stroke(); }
    g.strokeStyle = '#F5CB5C'; g.lineWidth = 3; g.strokeRect(wx - 4, wy - 4, ww + 8, wh + 8);
  }

  // Q4a: Golden Glazed Ming Roof Tiles + Q4b: Gilded Dragon Scales
  g.fillStyle = '#B8801C'; g.fillRect(512, 512, 512, 256);
  for (let x = 512; x < 1024; x += 22) {
    const tg = g.createLinearGradient(x, 512, x + 22, 512);
    tg.addColorStop(0, '#7C5010'); tg.addColorStop(0.45, '#FCE07E');
    tg.addColorStop(0.85, '#D99F28'); tg.addColorStop(1, '#6A420C');
    g.fillStyle = tg; g.fillRect(x, 512, 21, 256);
  }
  for (let y = 512; y < 768; y += 28) {
    g.fillStyle = 'rgba(75,44,8,0.45)'; g.fillRect(512, y, 512, 3);
  }
  const dg = g.createLinearGradient(512, 768, 1024, 1024);
  dg.addColorStop(0, '#FCE284'); dg.addColorStop(0.5, '#DBA32C'); dg.addColorStop(1, '#9E6A14');
  g.fillStyle = dg; g.fillRect(512, 768, 512, 256);
  g.strokeStyle = 'rgba(110,66,12,0.55)'; g.lineWidth = 2.4;
  for (let r = 0; r < 11; r++) {
    for (let k = 0; k < 18; k++) {
      g.beginPath(); g.arc(520 + k * 28 + (r % 2) * 14, 776 + r * 24, 14, 0, Math.PI); g.stroke();
    }
  }
  return c;
}

export const ZHENGHE_SHIP_ARTIFACT: ArtifactSpec = {
  id: 'zhenghe_ship',
  polityId: 'ming_e4',
  era: 4,
  name: '大明鄭和九桅寶船',
  eraTag: 'ERA 4 · 1433 CE · 大明南京龍江船廠',
  icon: '⛵',
  material: '柚木雕漆 × 竹骨赤紅帆 × 琉璃瓦尾樓',
  desc: '十五世紀全球最大遠洋福船，採用水密隔艙、平衡尾舵與三桅竹骨硬帆，能逆風搶航橫渡印度洋遠抵東非。',
  camZDone: -5.35,
  camZWork: -6.15,
  build() {
    const shipTeakBack = {
      thick: 0.028,
      metal: 0.22,
      uvFn: (u: number, v: number): [number, number] => [0.05 + u * 0.40, 0.68 + v * 0.14]
    };

    const sHull = createMeshBuilder();
    sHull.addSurface(16, 26, (u, v) => {
      const x = -1.10 + u * 2.20;
      const a = (v - 0.5) * Math.PI;
      const bowShape = Math.pow(Math.sin(Math.min(1, u * 1.18) * Math.PI * 0.5), 0.72);
      const sternTaper = 1 - Math.max(0, (u - 0.76) * 1.12);
      const halfBeam = 0.44 * bowShape * (0.74 + 0.26 * sternTaper);
      const sheerY = 0.02 + Math.pow(Math.max(0, 0.32 - u), 1.6) * 0.52 + Math.pow(Math.max(0, u - 0.58), 1.6) * 0.68;
      const depth = 0.48 * (0.56 + 0.44 * bowShape);
      return [x, sheerY - Math.cos(a) * depth, Math.sin(a) * halfBeam];
    }, (u, v) => [0.01 + u * 0.48, 0.51 + v * 0.48], [1, 1, 1], 0.38, 4, shipTeakBack, false);

    sHull.addSurface(4, 18, (u, v) => {
      const x = -1.04 + u * 2.08;
      const bowShape = Math.pow(Math.sin(Math.min(1, u * 1.18) * Math.PI * 0.5), 0.72);
      const sternTaper = 1 - Math.max(0, (u - 0.76) * 1.12);
      const halfBeam = 0.42 * bowShape * (0.74 + 0.26 * sternTaper);
      const sheerY = 0.01 + Math.pow(Math.max(0, 0.32 - u), 1.6) * 0.52 + Math.pow(Math.max(0, u - 0.58), 1.6) * 0.68;
      return [x, sheerY, (v - 0.5) * 2 * halfBeam];
    }, (u, v) => [0.01 + u * 0.48, 0.26 + v * 0.23], [1, 1, 1], 0.22, 4, null, true);

    sHull.addBox(0.98, 1.18, -0.74, -0.16, -0.035, 0.035, { all: [0.08, 0.70, 0.24, 0.80] }, [0.85, 0.72, 0.58], 0.35);

    const sProw = createMeshBuilder();
    sProw.addTaperedTube([
      [-0.98, -0.06, 0],
      [-1.18, 0.09, 0],
      [-1.36, 0.29, 0],
      [-1.48, 0.32, 0],
      [-1.58, 0.24, 0]
    ], [[0.14, 0.12], [0.125, 0.11], [0.11, 0.095], [0.085, 0.075], [0.042, 0.038]], 12,
      (u, v) => [0.52 + u * 0.46, 0.02 + v * 0.21], [1, 1, 1], 0.90, 4);
    [-1, 1].forEach((s) => {
      sProw.addTaperedTube([
        [-1.34, 0.34, s * 0.04],
        [-1.22, 0.48, s * 0.08],
        [-1.14, 0.52, s * 0.11]
      ], [0.022, 0.015, 0.006], 6, () => [0.75, 0.12], [1, 1, 1], 0.92, 5);
    });
    sProw.addTaperedTube([
      [-1.30, 0.32, 0],
      [-1.16, 0.43, 0],
      [-1.02, 0.35, 0]
    ], [0.050, 0.040, 0.016], 8, () => [0.65, 0.85], [1, 1, 1], 0.55, 5);

    const sStern = createMeshBuilder();
    const palUV: [number, number, number, number] = [0.01, 0.01, 0.49, 0.24];
    const deckUV: [number, number, number, number] = [0.02, 0.27, 0.46, 0.48];
    sStern.addBox(0.38, 1.08, 0.08, 0.42, -0.34, 0.34, { front: palUV, back: palUV, side: palUV, top: deckUV, bot: deckUV }, [1, 1, 1], 0.42);
    sStern.addBox(0.50, 1.02, 0.42, 0.64, -0.25, 0.25, { front: palUV, back: palUV, side: palUV, top: deckUV, bot: deckUV }, [1, 1, 1], 0.45);
    sStern.addSurface(10, 14, (u, v) => {
      const x = 0.40 + u * 0.72;
      const z = (v - 0.5) * 0.76;
      const eaveLift = Math.pow(Math.abs(v - 0.5) * 2, 2.2) * 0.09 + Math.pow(Math.abs(u - 0.5) * 2, 2.3) * 0.07;
      const ridgeY = 0.84 - Math.abs(v - 0.5) * 0.36 + eaveLift;
      return [x, ridgeY, z];
    }, (u, v) => [0.51 + u * 0.48, 0.26 + v * 0.23], [1, 1, 1], 0.88, 3, shipTeakBack, false);
    sStern.addEllipsoid(1.16, 0.52, 0, 0.062, 0.095, 0.062, 10, 8, () => [0.18, 0.14], [1.0, 0.94, 0.72], 0.95, 5);

    const sMain = createMeshBuilder();
    sMain.addTaperedTube([[-0.08, 0.0, 0], [-0.08, 1.48, 0]], [0.048, 0.026], 10, () => [0.15, 0.65], [1, 1, 1], 0.35, 5);
    sMain.addTaperedTube([[-0.54, 1.24, 0.06], [0.42, 1.34, 0.06]], [0.020, 0.018], 8, () => [0.15, 0.65], [1, 1, 1], 0.35, 5);
    sMain.addSurface(16, 16, (u, v) => {
      const w = 0.92 * (0.90 + 0.14 * Math.sin(v * Math.PI));
      return [
        -0.06 + (u - 0.5) * w,
        0.24 + v * 1.00 + u * 0.11,
        0.05 + Math.sin(u * Math.PI) * Math.sin((0.12 + v * 0.8) * Math.PI) * 0.28
      ];
    }, (u, v) => [0.51 + u * 0.48, 0.51 + v * 0.48], [1, 1, 1], 0.38, 4, {
      thick: 0.020, metal: 0.25, uvFn: (u, v) => [0.51 + u * 0.48, 0.51 + v * 0.48]
    });
    sMain.addSurface(3, 10, (u, v) => [
      -0.06 + u * 0.52,
      1.42 + (v - 0.5) * 0.11 * (1 - u * 0.65) + Math.sin(u * 5) * 0.022,
      Math.sin(u * 4) * 0.04
    ], (u, v) => [0.52 + u * 0.45, 0.05 + v * 0.15], [1, 1, 1], 0.88, 4, {
      thick: 0.014, metal: 0.6, uvFn: () => [0.65, 0.12]
    });

    const sFore = createMeshBuilder();
    sFore.addTaperedTube([[-0.76, 0.04, 0], [-0.84, 1.14, 0]], [0.036, 0.020], 10, () => [0.15, 0.65], [1, 1, 1], 0.35, 5);
    sFore.addSurface(12, 12, (u, v) => {
      const w = 0.56 * (0.92 + 0.12 * Math.sin(v * Math.PI));
      return [
        -0.80 + (u - 0.5) * w,
        0.26 + v * 0.72 + u * 0.09,
        0.04 + Math.sin(u * Math.PI) * Math.sin((0.12 + v * 0.8) * Math.PI) * 0.20
      ];
    }, (u, v) => [0.51 + u * 0.48, 0.51 + v * 0.48], [1, 1, 1], 0.38, 4, {
      thick: 0.018, metal: 0.25, uvFn: (u, v) => [0.51 + u * 0.48, 0.51 + v * 0.48]
    });
    sFore.addTaperedTube([[0.76, 0.72, 0], [0.80, 1.38, 0]], [0.028, 0.016], 8, () => [0.15, 0.65], [1, 1, 1], 0.35, 5);
    sFore.addSurface(10, 10, (u, v) => {
      const w = 0.42 * (0.92 + 0.10 * Math.sin(v * Math.PI));
      return [
        0.78 + (u - 0.5) * w,
        0.88 + v * 0.44 + u * 0.06,
        0.04 + Math.sin(u * Math.PI) * Math.sin((0.12 + v * 0.8) * Math.PI) * 0.14
      ];
    }, (u, v) => [0.51 + u * 0.48, 0.51 + v * 0.48], [1, 1, 1], 0.38, 4, {
      thick: 0.016, metal: 0.25, uvFn: (u, v) => [0.51 + u * 0.48, 0.51 + v * 0.48]
    });

    return {
      texCanvas: createShipTextureAtlas(),
      pieces: [
        { id: 'hull', label: '① 福船水密船殼', initYaw: 1, initPitch: 0, ...sHull.finish() },
        { id: 'prow', label: '② 鎏金龍首船艏', initYaw: 2, initPitch: 1, ...sProw.finish() },
        { id: 'stern', label: '③ 琉璃瓦三層尾樓', initYaw: 1, initPitch: 1, ...sStern.finish() },
        { id: 'mainsail', label: '④ 中桅竹骨主帆', initYaw: 3, initPitch: 1, ...sMain.finish() },
        { id: 'foresail', label: '⑤ 前後雙桅副帆', initYaw: 1, initPitch: 2, ...sFore.finish() }
      ]
    };
  }
};
