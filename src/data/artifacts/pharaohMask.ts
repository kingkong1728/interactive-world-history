import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createMaskTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  function fillGold(x: number, y: number, w: number, h: number, warmShift = 0): void {
    const gr = g.createLinearGradient(x, y, x + w, y + h);
    gr.addColorStop(0, `rgb(${238 + warmShift}, ${196 + warmShift}, 82)`);
    gr.addColorStop(0.5, `rgb(${224 + warmShift}, ${176 + warmShift}, 60)`);
    gr.addColorStop(1, `rgb(${198 + warmShift}, ${146 + warmShift}, 44)`);
    g.fillStyle = gr;
    g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(255, 240, 180, 0.05)';
    for (let i = 0; i < 360; i++) {
      g.beginPath();
      g.arc(x + Math.random() * w, y + Math.random() * h, 2 + Math.random() * 5, 0, Math.PI * 2);
      g.fill();
    }
  }

  // Q1: Royal Face
  fillGold(0, 0, 512, 512, 6);
  const faceRad = g.createRadialGradient(256, 235, 25, 256, 256, 245);
  faceRad.addColorStop(0, 'rgba(255,238,168,0.22)');
  faceRad.addColorStop(0.65, 'rgba(218,164,52,0.04)');
  faceRad.addColorStop(1, 'rgba(110,72,18,0.34)');
  g.fillStyle = faceRad;
  g.fillRect(0, 0, 512, 512);

  const noseHi = g.createLinearGradient(232, 165, 280, 165);
  noseHi.addColorStop(0, 'rgba(130,85,20,0.22)');
  noseHi.addColorStop(0.5, 'rgba(255,244,194,0.32)');
  noseHi.addColorStop(1, 'rgba(130,85,20,0.22)');
  g.fillStyle = noseHi;
  g.fillRect(232, 175, 48, 138);

  g.fillStyle = 'rgba(105,66,18,0.52)';
  g.beginPath(); g.ellipse(239, 314, 7, 4, -0.2, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(273, 314, 7, 4, 0.2, 0, Math.PI * 2); g.fill();

  g.fillStyle = '#C88E26';
  g.beginPath();
  g.moveTo(202, 368); g.quadraticCurveTo(234, 349, 256, 358);
  g.quadraticCurveTo(278, 349, 310, 368); g.quadraticCurveTo(256, 374, 202, 368);
  g.fill();
  g.fillStyle = '#DFAB3C';
  g.beginPath();
  g.moveTo(208, 370); g.quadraticCurveTo(256, 396, 304, 370); g.quadraticCurveTo(256, 374, 208, 370);
  g.fill();
  g.strokeStyle = 'rgba(92,55,14,0.72)'; g.lineWidth = 2.6;
  g.beginPath(); g.moveTo(204, 369); g.quadraticCurveTo(256, 374, 308, 369); g.stroke();
  g.strokeStyle = 'rgba(110,68,18,0.38)'; g.lineWidth = 3;
  g.beginPath(); g.arc(256, 394, 26, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke();

  [-1, 1].forEach((side) => {
    const cx = 256 + side * 78;
    const ey = 212;
    g.save();
    g.fillStyle = '#123278';
    g.beginPath();
    g.moveTo(cx - side * 44, ey + 2);
    g.quadraticCurveTo(cx, ey - 26, cx + side * 46, ey - 5);
    g.lineTo(cx + side * 88, ey - 3);
    g.lineTo(cx + side * 85, ey + 8);
    g.lineTo(cx + side * 44, ey + 7);
    g.quadraticCurveTo(cx, ey + 24, cx - side * 44, ey + 2);
    g.closePath();
    g.fill();
    g.strokeStyle = '#3164C4'; g.lineWidth = 2; g.stroke();

    const scl = g.createRadialGradient(cx, ey, 4, cx, ey, 38);
    scl.addColorStop(0, '#FFFFFF'); scl.addColorStop(0.75, '#ECEBE4'); scl.addColorStop(1, '#B8B4A8');
    g.fillStyle = scl;
    g.beginPath();
    g.moveTo(cx - side * 34, ey + 2); g.quadraticCurveTo(cx, ey - 17, cx + side * 36, ey);
    g.quadraticCurveTo(cx, ey + 15, cx - side * 34, ey + 2);
    g.closePath();
    g.fill();

    g.fillStyle = '#0A0E16'; g.beginPath(); g.arc(cx - side * 2, ey, 11.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2A3548'; g.beginPath(); g.arc(cx - side * 2, ey, 9, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#05070B'; g.beginPath(); g.arc(cx - side * 2, ey, 5.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,250,235,0.88)'; g.beginPath(); g.arc(cx - side * 2 - 3.5, ey - 3.5, 2.8, 0, Math.PI * 2); g.fill();

    g.strokeStyle = 'rgba(110,70,16,0.58)'; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(cx - side * 38, ey - 8); g.quadraticCurveTo(cx, ey - 28, cx + side * 48, ey - 12); g.stroke();

    g.fillStyle = '#113075';
    g.beginPath();
    g.moveTo(cx - side * 52, ey - 34);
    g.quadraticCurveTo(cx + side * 4, ey - 56, cx + side * 78, ey - 26);
    g.lineTo(cx + side * 74, ey - 17);
    g.quadraticCurveTo(cx + side * 2, ey - 42, cx - side * 50, ey - 24);
    g.closePath();
    g.fill();
    g.strokeStyle = '#3A72D8'; g.lineWidth = 1.6; g.stroke();
    g.restore();
  });

  // Q2: Pleated Nemes Headdress Stripes + Forehead Diadem
  fillGold(512, 0, 512, 512, 4);
  const stripes = 14;
  const sh = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    const y0 = i * sh;
    if (i === stripes - 1) {
      fillGold(512, y0, 512, sh, 12);
      g.strokeStyle = 'rgba(120,76,16,0.65)'; g.lineWidth = 3;
      g.strokeRect(512, y0 + 2, 512, sh - 4);
    } else if (i % 2 === 0) {
      const lg = g.createLinearGradient(512, y0, 512, y0 + sh);
      lg.addColorStop(0, '#0C2154'); lg.addColorStop(0.28, '#1B46A2');
      lg.addColorStop(0.72, '#153680'); lg.addColorStop(1, '#09183E');
      g.fillStyle = lg; g.fillRect(512, y0 + 2, 512, sh - 4);
      g.fillStyle = 'rgba(92,56,12,0.55)'; g.fillRect(512, y0, 512, 2.5);
      g.fillStyle = 'rgba(255,238,168,0.45)'; g.fillRect(512, y0 + sh - 2.5, 512, 2);
    } else {
      const gg = g.createLinearGradient(512, y0, 512, y0 + sh);
      gg.addColorStop(0, '#B88424'); gg.addColorStop(0.35, '#F9D672');
      gg.addColorStop(0.75, '#E0AC3A'); gg.addColorStop(1, '#A8741C');
      g.fillStyle = gg; g.fillRect(512, y0, 512, sh);
    }
  }

  // Q3: 12-Row Jeweled Usekh Broad Collar
  fillGold(0, 512, 512, 512, 2);
  const collarRows: { h: number; type: 'goldRim' | 'beads' | 'lotus'; col?: string; hi?: string; n?: number }[] = [
    { h: 38, type: 'goldRim' },
    { h: 48, type: 'beads', col: '#1C969A', hi: '#4CE0E4', n: 34 },
    { h: 46, type: 'beads', col: '#163F96', hi: '#3C76EC', n: 32 },
    { h: 48, type: 'beads', col: '#C93B24', hi: '#F46E54', n: 30 },
    { h: 32, type: 'goldRim' },
    { h: 52, type: 'beads', col: '#1C969A', hi: '#52E5E8', n: 36 },
    { h: 52, type: 'beads', col: '#C93B24', hi: '#F46E54', n: 32 },
    { h: 52, type: 'beads', col: '#163F96', hi: '#407AF0', n: 34 },
    { h: 36, type: 'goldRim' },
    { h: 108, type: 'lotus' }
  ];
  let cy = 512;
  collarRows.forEach((row) => {
    if (row.type === 'goldRim') {
      const rg = g.createLinearGradient(0, cy, 0, cy + row.h);
      rg.addColorStop(0, '#B07B1E'); rg.addColorStop(0.5, '#FCE082'); rg.addColorStop(1, '#9E6A14');
      g.fillStyle = rg; g.fillRect(0, cy, 512, row.h);
    } else if (row.type === 'beads' && row.n && row.col && row.hi) {
      g.fillStyle = '#5C3D12'; g.fillRect(0, cy, 512, row.h);
      const bw = 512 / row.n;
      for (let i = 0; i < row.n; i++) {
        const bx = i * bw + 1.8;
        const bg = g.createLinearGradient(bx, cy + 3, bx + bw - 3.6, cy + row.h - 3);
        bg.addColorStop(0, row.hi); bg.addColorStop(0.55, row.col); bg.addColorStop(1, '#0E1C28');
        g.fillStyle = bg; g.fillRect(bx, cy + 3, bw - 3.6, row.h - 6);
        g.fillStyle = '#E8BA4A'; g.fillRect(i * bw, cy + 2, 1.8, row.h - 4);
      }
    } else if (row.type === 'lotus') {
      const n = 22, lw = 512 / n;
      for (let i = 0; i < n; i++) {
        const lx = i * lw + lw * 0.5;
        const pCol = i % 3 === 0 ? '#1C969A' : i % 3 === 1 ? '#C93B24' : '#163F96';
        g.fillStyle = '#D4A032'; g.beginPath(); g.ellipse(lx, cy + 54, lw * 0.42, 42, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = pCol; g.beginPath(); g.ellipse(lx, cy + 54, lw * 0.30, 32, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.ellipse(lx - 2, cy + 42, lw * 0.12, 12, 0, 0, Math.PI * 2); g.fill();
      }
    }
    cy += row.h;
  });

  // Q4a: Engraved Hieroglyphic Book of the Dead Spell 151b Back
  const bkG = g.createLinearGradient(512, 512, 860, 1024);
  bkG.addColorStop(0, '#4B351E'); bkG.addColorStop(0.5, '#372614'); bkG.addColorStop(1, '#2A1C0E');
  g.fillStyle = bkG; g.fillRect(512, 512, 348, 512);
  const cols = 8, cw = 320 / cols;
  g.strokeStyle = 'rgba(218, 174, 86, 0.56)';
  g.fillStyle = 'rgba(224, 182, 92, 0.62)';
  g.lineWidth = 2;
  for (let i = 0; i <= cols; i++) {
    const x = 526 + i * cw;
    g.beginPath(); g.moveTo(x, 536); g.lineTo(x, 996); g.stroke();
  }
  for (let i = 0; i < cols; i++) {
    const cxm = 526 + i * cw + cw * 0.5;
    for (let r = 0; r < 11; r++) {
      const ym = 562 + r * 39;
      const kind = (i * 5 + r * 3) % 6;
      if (kind === 0) {
        g.beginPath(); g.ellipse(cxm, ym - 8, 5.5, 7, 0, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.moveTo(cxm, ym - 1); g.lineTo(cxm, ym + 14); g.moveTo(cxm - 8, ym + 3); g.lineTo(cxm + 8, ym + 3); g.stroke();
      } else if (kind === 1) {
        g.beginPath(); g.arc(cxm, ym, 7, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.arc(cxm, ym, 2.2, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.moveTo(cxm - 12, ym + 11); g.lineTo(cxm + 12, ym + 11); g.stroke();
      } else if (kind === 2) {
        g.beginPath(); g.moveTo(cxm - 12, ym); g.quadraticCurveTo(cxm, ym - 8, cxm + 12, ym); g.quadraticCurveTo(cxm, ym + 8, cxm - 12, ym); g.stroke();
        g.beginPath(); g.arc(cxm, ym, 3.2, 0, Math.PI * 2); g.fill();
      } else if (kind === 3) {
        for (let k = -4; k <= 4; k += 4) {
          g.beginPath(); g.moveTo(cxm - 12, ym + k); g.lineTo(cxm - 6, ym + k - 3); g.lineTo(cxm, ym + k); g.lineTo(cxm + 6, ym + k - 3); g.lineTo(cxm + 12, ym + k); g.stroke();
        }
      } else if (kind === 4) {
        g.beginPath(); g.roundRect(cxm - 8, ym - 10, 16, 20, 7); g.stroke();
        g.beginPath(); g.moveTo(cxm - 10, ym + 12); g.lineTo(cxm + 10, ym + 12); g.stroke();
      } else {
        g.beginPath(); g.moveTo(cxm - 5, ym + 12); g.lineTo(cxm - 5, ym - 10); g.quadraticCurveTo(cxm + 8, ym - 8, cxm + 5, ym + 4); g.lineTo(cxm - 5, ym + 4); g.stroke();
      }
    }
  }

  // Q4b: Herringbone braided beard + Q4c: Cobra scales
  fillGold(860, 512, 164, 268, 8);
  for (let r = 0; r < 14; r++) {
    const yy = 512 + r * 19.2;
    g.fillStyle = r % 2 === 0 ? '#14388A' : '#F5CD60';
    g.beginPath();
    g.moveTo(860, yy + 9); g.lineTo(942, yy); g.lineTo(1024, yy + 9);
    g.lineTo(1024, yy + 18); g.lineTo(942, yy + 9); g.lineTo(860, yy + 18);
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(92,58,12,0.55)'; g.lineWidth = 1.4; g.stroke();
  }
  fillGold(860, 780, 164, 244, 10);
  for (let r = 0; r < 10; r++) {
    const yy = 786 + r * 23;
    g.fillStyle = r % 3 === 0 ? '#C93520' : r % 3 === 1 ? '#143A8F' : '#1C969A';
    g.fillRect(884, yy, 116, 14);
    g.strokeStyle = '#FBE288'; g.lineWidth = 2.5; g.strokeRect(884, yy, 116, 14);
  }
  return c;
}

export const PHARAOH_MASK_ARTIFACT: ArtifactSpec = {
  id: 'pharaoh_mask',
  polityId: 'egypt_e1',
  era: 1,
  name: '圖坦卡門法老黃金面具',
  eraTag: 'ERA 1 · 約前 1323 年 · 古埃及新王國',
  icon: '🏺',
  material: '24K 純金 × 青金石 × 紅玉髓 × 象形銘文',
  desc: '古埃及新王國黃金工藝巔峰：正面以純金與青金石雕出法老莊嚴容貌與十二層蓮紋護肩，背面刻滿《亡靈書》象形文字咒語。',
  camZDone: -4.25,
  camZWork: -5.25,
  build() {
    const maskBackCfg = {
      thick: 0.036,
      metal: 0.42,
      uvFn: (u: number, v: number): [number, number] => [0.51 + u * 0.31, 0.02 + v * 0.46]
    };

    const mFace = createMeshBuilder();
    mFace.addSurface(28, 30, (u, v) => {
      const ax = (u - 0.5) * Math.PI * 0.92;
      const ay = (v - 0.5) * Math.PI * 0.88;
      const cy = Math.cos(ay);
      const jaw = 0.54 + 0.46 * Math.pow(Math.sin((v * 0.82 + 0.14) * Math.PI), 0.72);
      const x = Math.sin(ax) * cy * 0.305 * jaw;
      const y = Math.sin(ay) * 0.385 + 0.01;
      let z = Math.cos(ax) * cy * 0.255 + 0.11;

      const eyeL = Math.exp(-(((u - 0.345) / 0.085) ** 2)) * Math.exp(-(((v - 0.585) / 0.065) ** 2));
      const eyeR = Math.exp(-(((u - 0.655) / 0.085) ** 2)) * Math.exp(-(((v - 0.585) / 0.065) ** 2));
      z -= (eyeL + eyeR) * 0.016;
      const ballL = Math.exp(-(((u - 0.348) / 0.048) ** 2)) * Math.exp(-(((v - 0.585) / 0.032) ** 2));
      const ballR = Math.exp(-(((u - 0.652) / 0.048) ** 2)) * Math.exp(-(((v - 0.585) / 0.032) ** 2));
      z += (ballL + ballR) * 0.015;

      const noseX = Math.exp(-((x / 0.036) ** 2));
      const noseProfile = v > 0.36 && v < 0.68
        ? Math.pow(Math.sin(((v - 0.36) / 0.32) * Math.PI), 0.65) * (0.45 + 0.75 * (1 - (v - 0.36) / 0.32))
        : 0;
      z += noseX * noseProfile * 0.095;
      const alaL = Math.exp(-(((x + 0.036) / 0.022) ** 2)) * Math.exp(-(((v - 0.39) / 0.028) ** 2));
      const alaR = Math.exp(-(((x - 0.036) / 0.022) ** 2)) * Math.exp(-(((v - 0.39) / 0.028) ** 2));
      z += (alaL + alaR) * 0.026;

      const brow = Math.exp(-(((v - 0.69) / 0.045) ** 2)) * Math.exp(-((x / 0.24) ** 2));
      z += brow * 0.022;
      const cheek = Math.exp(-(((Math.abs(x) - 0.145) / 0.07) ** 2)) * Math.exp(-(((v - 0.45) / 0.09) ** 2));
      z += cheek * 0.024;
      const lipU = Math.exp(-(((v - 0.295) / 0.022) ** 2)) * Math.exp(-((x / 0.088) ** 2));
      const lipL = Math.exp(-(((v - 0.255) / 0.022) ** 2)) * Math.exp(-((x / 0.076) ** 2));
      const chin = Math.exp(-(((v - 0.12) / 0.06) ** 2)) * Math.exp(-((x / 0.075) ** 2));
      z += lipU * 0.026 + lipL * 0.024 + chin * 0.022;
      return [x, y, z];
    }, (u, v) => [u * 0.50, 0.50 + v * 0.50], [1, 1, 1], 0.92, 4, maskBackCfg);

    [-1, 1].forEach((side) => {
      mFace.addEllipsoid(side * 0.295, 0.04, 0.09, 0.036, 0.105, 0.036, 10, 8, () => [0.06, 0.94], [1, 1, 1], 0.90, 5);
    });

    const mNemes = createMeshBuilder();
    [-1, 1].forEach((side) => {
      mNemes.addSurface(20, 12, (u, v) => {
        const y = -0.49 + v * 0.86;
        const innerR = 0.165 + 0.110 * Math.pow(Math.sin(Math.min(1, v * 0.92 + 0.08) * Math.PI * 0.85), 0.75);
        const outerR = v < 0.42
          ? 0.50 + (v / 0.42) * 0.16
          : 0.66 + Math.sin(((v - 0.42) / 0.58) * Math.PI * 0.78) * 0.14;
        const x = side * (innerR + (outerR - innerR) * u);
        const lappetFwd = (1 - Math.min(1, v * 2.0)) * 0.08;
        const z = 0.16 + lappetFwd - Math.pow(u, 1.35) * 0.25 + Math.sin(v * Math.PI * 14) * 0.006;
        return [x, y, z];
      }, (u, v) => [0.51 + u * 0.48, 0.57 + v * 0.42], [1, 1, 1], 0.84, 4, maskBackCfg, side < 0);
    });
    mNemes.addSurface(16, 18, (u, v) => {
      const a = (u - 0.5) * Math.PI * 1.10;
      const y = -0.45 + v * 0.86;
      const rX = 0.46 + 0.24 * Math.sin(v * Math.PI * 0.85);
      return [Math.sin(a) * rX, y, -Math.cos(a) * 0.30 - 0.05];
    }, (u, v) => [0.51 + u * 0.31, 0.02 + v * 0.46], [1, 1, 1], 0.48, 4, maskBackCfg, true);
    mNemes.addTaperedTube([
      [0, 0.08, -0.34],
      [0, -0.18, -0.36],
      [0, -0.46, -0.37],
      [0, -0.74, -0.34]
    ], [0.062, 0.055, 0.048, 0.036], 10, (u, v) => [0.52 + u * 0.46, 0.57 + v * 0.40], [1, 1, 1], 0.82, 4);

    const mCrown = createMeshBuilder();
    mCrown.addSurface(14, 24, (u, v) => {
      const ax = (u - 0.5) * Math.PI * 1.02;
      const ay = v * Math.PI * 0.49;
      const rX = 0.78 * Math.pow(Math.cos(ay * 0.85), 0.70);
      const y = 0.32 + Math.sin(ay) * 0.41;
      const z = (0.31 * Math.cos(ax * 0.82) * Math.cos(ay * 0.76)) + 0.03;
      return [Math.sin(ax) * rX, y, z];
    }, (u, v) => [0.51 + u * 0.48, 0.505 + v * 0.485], [1, 1, 1], 0.86, 4, maskBackCfg);
    mCrown.addTaperedTube([
      [-0.048, 0.35, 0.34],
      [-0.052, 0.43, 0.39],
      [-0.050, 0.52, 0.41],
      [-0.048, 0.59, 0.42],
      [-0.046, 0.58, 0.47]
    ], [[0.022, 0.018], [0.048, 0.020], [0.054, 0.020], [0.034, 0.022], [0.018, 0.016]], 12,
      (u, v) => [0.85 + u * 0.14, 0.02 + v * 0.20], [1, 1, 1], 0.90, 5);
    mCrown.addTaperedTube([
      [0.048, 0.35, 0.34],
      [0.052, 0.44, 0.39],
      [0.050, 0.54, 0.41],
      [0.048, 0.56, 0.46],
      [0.046, 0.51, 0.49]
    ], [[0.022, 0.020], [0.030, 0.026], [0.028, 0.026], [0.020, 0.020], [0.008, 0.010]], 12,
      () => [0.08, 0.92], [1, 1, 1], 0.94, 5);

    const mBeard = createMeshBuilder();
    mBeard.addTaperedTube([
      [0, -0.34, 0.24],
      [0, -0.42, 0.27],
      [0, -0.50, 0.30],
      [0, -0.58, 0.33],
      [0, -0.66, 0.36],
      [0, -0.73, 0.395],
      [0, -0.77, 0.44],
      [0, -0.75, 0.485]
    ], [[0.048, 0.042], [0.046, 0.041], [0.045, 0.040], [0.044, 0.039], [0.043, 0.038], [0.041, 0.036], [0.036, 0.032], [0.026, 0.024]], 14,
      (u, v) => [0.845 + u * 0.15, 0.25 + v * 0.24], [1, 1, 1], 0.90, 4);

    const mCollar = createMeshBuilder();
    mCollar.addSurface(16, 28, (u, v) => {
      const a = (u - 0.5) * Math.PI * 1.04;
      const y = -0.84 + v * 0.44;
      const rX = 0.80 - v * 0.32;
      const rZ = 0.32 - v * 0.08;
      return [Math.sin(a) * rX, y, Math.cos(a) * rZ - 0.02];
    }, (u, v) => [0.01 + u * 0.48, 0.01 + v * 0.48], [1, 1, 1], 0.86, 4, maskBackCfg);

    return {
      texCanvas: createMaskTextureAtlas(),
      pieces: [
        { id: 'face', label: '① 雕塑黃金面容', initYaw: 2, initPitch: 0, ...mFace.finish() },
        { id: 'nemes', label: '② 藍金條紋頭巾', initYaw: 1, initPitch: 1, ...mNemes.finish() },
        { id: 'crown', label: '③ 聖蛇禿鷹額冠', initYaw: 3, initPitch: 1, ...mCrown.finish() },
        { id: 'beard', label: '④ 魚骨編織金鬚', initYaw: 1, initPitch: 2, ...mBeard.finish() },
        { id: 'collar', label: '⑤ 十二層寶石護肩', initYaw: 2, initPitch: 1, ...mCollar.finish() }
      ]
    };
  }
};
