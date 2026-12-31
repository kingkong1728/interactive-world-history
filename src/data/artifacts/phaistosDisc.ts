import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createPhaistosDiscTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  const drawClayBase = (ox: number, oy: number, c0: string, c1: string, c2: string) => {
    const grd = g.createRadialGradient(ox + 256, oy + 256, 20, ox + 256, oy + 256, 260);
    grd.addColorStop(0, c0);
    grd.addColorStop(0.65, c1);
    grd.addColorStop(1, c2);
    g.fillStyle = grd;
    g.fillRect(ox, oy, 512, 512);
    // Subtle deterministic kiln mottling & mineral speckles
    for (let i = 0; i < 420; i++) {
      const px = ox + ((i * 97 + 31) % 500) + 6;
      const py = oy + ((i * 61 + 17) % 500) + 6;
      const rad = 1.5 + (i % 5) * 1.1;
      g.fillStyle = i % 3 === 0 ? 'rgba(92,46,20,0.09)' : i % 3 === 1 ? 'rgba(246,214,168,0.11)' : 'rgba(138,76,36,0.08)';
      g.beginPath();
      g.arc(px, py, rad, 0, Math.PI * 2);
      g.fill();
    }
  };

  const drawSpiralFace = (ox: number, oy: number, phaseShift: number) => {
    const cx = ox + 256;
    const cy = oy + 256;
    // Outer burnished rim shadow
    g.strokeStyle = '#6E3A1C';
    g.lineWidth = 10;
    g.beginPath();
    g.arc(cx, cy, 232, 0, Math.PI * 2);
    g.stroke();

    // Incised spiral groove (4.2 turns)
    g.strokeStyle = '#532912';
    g.lineWidth = 4.5;
    g.beginPath();
    const maxTheta = Math.PI * 2 * 4.25;
    for (let s = 0; s <= 460; s++) {
      const t = (s / 460) * maxTheta;
      const r = 24 + (t / maxTheta) * 204;
      const x = cx + Math.cos(t + phaseShift) * r;
      const y = cy + Math.sin(t + phaseShift) * r;
      if (s === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();

    // Central stamped rosette medallion
    g.fillStyle = '#8F4C24';
    g.beginPath();
    g.arc(cx, cy, 21, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#E8BE82';
    for (let p = 0; p < 8; p++) {
      const a = (p / 8) * Math.PI * 2;
      g.beginPath();
      g.arc(cx + Math.cos(a) * 11, cy + Math.sin(a) * 11, 4.2, 0, Math.PI * 2);
      g.fill();
    }

    // Word-group radial dividers & stamped pictographic reliefs along the spiral
    g.strokeStyle = '#4A2410';
    g.fillStyle = '#5E2E14';
    g.lineWidth = 2.6;
    const totalGlyphs = 56;
    for (let i = 3; i < totalGlyphs; i++) {
      const t = (i / totalGlyphs) * maxTheta;
      const rMid = 24 + (t / maxTheta) * 194 - 16;
      if (rMid < 32 || rMid > 214) continue;
      const ang = t + phaseShift;
      const gx = cx + Math.cos(ang) * rMid;
      const gy = cy + Math.sin(ang) * rMid;

      // Radial word separator bar every 3-4 signs
      if (i % 4 === 0) {
        const rIn = Math.max(24, rMid - 18);
        const rOut = Math.min(226, rMid + 18);
        g.beginPath();
        g.moveTo(cx + Math.cos(ang - 0.14) * rIn, cy + Math.sin(ang - 0.14) * rIn);
        g.lineTo(cx + Math.cos(ang - 0.14) * rOut, cy + Math.sin(ang - 0.14) * rOut);
        g.stroke();
      }

      // Stamped sign motif (plumed head, rosette, dove, ship, axe, shield)
      g.save();
      g.translate(gx, gy);
      g.rotate(ang + Math.PI / 2);
      const kind = (i + Math.round(phaseShift * 3)) % 6;
      g.fillStyle = '#4A220E';
      g.strokeStyle = '#F2CA90';
      g.lineWidth = 1.1;
      if (kind === 0) {
        // Plumed head
        g.beginPath(); g.arc(0, 2, 6, 0, Math.PI * 2); g.fill();
        for (let k = -2; k <= 2; k++) {
          g.beginPath(); g.moveTo(k * 2, -4); g.lineTo(k * 3.2, -11); g.stroke();
        }
      } else if (kind === 1) {
        // Shield with bosses
        g.beginPath(); g.arc(0, 0, 7.5, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#EBC084';
        g.beginPath(); g.arc(0, 0, 2.2, 0, Math.PI * 2); g.fill();
      } else if (kind === 2) {
        // Aegean ship hull
        g.beginPath(); g.arc(0, -1, 8, 0.2, Math.PI - 0.2); g.fill();
        g.beginPath(); g.moveTo(0, 2); g.lineTo(0, -8); g.stroke();
      } else if (kind === 3) {
        // Olive branch
        g.beginPath(); g.moveTo(0, 8); g.lineTo(0, -8); g.stroke();
        g.beginPath(); g.ellipse(-4, -2, 3.2, 1.8, -0.5, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(4, 2, 3.2, 1.8, 0.5, 0, Math.PI * 2); g.fill();
      } else if (kind === 4) {
        // Bird / dove
        g.beginPath(); g.ellipse(0, 1, 6.5, 3.8, -0.2, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.moveTo(-2, -1); g.lineTo(5, -8); g.lineTo(2, 1); g.fill();
      } else {
        // Double axe / labrys
        g.fillRect(-1.5, -8, 3, 16);
        g.beginPath(); g.moveTo(-8, -6); g.lineTo(8, -2); g.lineTo(8, 2); g.lineTo(-8, 6); g.closePath(); g.fill();
      }
      g.restore();
    }
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Obverse terracotta spiral face
  drawClayBase(0, 0, '#E3B076', '#C98A4E', '#9C5E2D');
  drawSpiralFace(0, 0, 0.0);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Reverse terracotta spiral face (richer fired ochre)
  drawClayBase(512, 0, '#DBA368', '#BC7B40', '#8B4E22');
  drawSpiralFace(512, 0, 1.45);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Cretan cypress wood cradle & limestone museum base
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#6E4C2E');
  g3.addColorStop(0.5, '#4F341D');
  g3.addColorStop(1, '#382413');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(220,178,120,0.18)';
  g.lineWidth = 2.5;
  for (let y = 524; y < 1016; y += 14) {
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(160, y + 6, 340, y - 6, 512, y + 2);
    g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Burnished clay rim & aged bronze cradle pins
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#D49A5E');
  g4.addColorStop(0.5, '#B0743D');
  g4.addColorStop(1, '#754924');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = 'rgba(248,220,168,0.22)';
  g.lineWidth = 4;
  for (let x = 528; x < 1010; x += 28) {
    g.beginPath();
    g.moveTo(x, 512);
    g.lineTo(x, 1024);
    g.stroke();
  }

  return c;
}

export const PHAISTOS_DISC_ARTIFACT: ArtifactSpec = {
  id: 'phaistos_disc',
  polityId: 'greece_e1',
  era: 1,
  name: '費斯托斯圓盤',
  eraTag: 'ERA 1 · 約前 1700 年 · 克里特費斯托斯宮殿',
  icon: '🍥',
  material: '窯燒赤陶泥盤 × 雙面活動印模螺旋銘文 × 未解符號系統',
  desc: '1908 年喺克里特島費斯托斯宮殿遺址出土嘅雙面窯燒陶盤，兩面壓印著由外向內旋轉嘅 241 個象形符號、共有 45 款重複使用嘅印模圖案，被學界視為人類史上最早「活動印模印刷」實物之一，至今依然係愛琴海最大未解文字之謎。',
  camZDone: -4.45,
  camZWork: -5.35,
  build() {
    const obverseUV = (u: number, v: number): [number, number] => [
      Math.max(0.01, Math.min(0.49, 0.25 + u * 0.23)),
      Math.max(0.51, Math.min(0.99, 0.75 + v * 0.23))
    ];
    const reverseUV = (u: number, v: number): [number, number] => [
      Math.max(0.51, Math.min(0.99, 0.75 + u * 0.23)),
      Math.max(0.51, Math.min(0.99, 0.75 + v * 0.23))
    ];
    const woodUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const rimUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];

    const discCy = 0.14;
    const discR = 0.78;
    const halfT = 0.075;

    // 1. Cretan cypress museum cradle pedestal & bronze clasp arms
    const pCradle = createMeshBuilder();
    pCradle.addBox(-0.62, 0.62, -0.94, -0.78, -0.30, 0.30, { all: woodUV }, [1, 1, 1], 0.24);
    pCradle.addBox(-0.46, 0.46, -0.78, -0.66, -0.22, 0.22, { all: woodUV }, [1, 1, 1], 0.28);
    // Curved bronze support horns cradling the disc lower edge
    pCradle.addTaperedTube(
      [[-0.38, -0.44, 0], [-0.22, -0.64, 0], [0, -0.69, 0], [0.22, -0.64, 0], [0.38, -0.44, 0]],
      [0.036, 0.044, 0.052, 0.044, 0.036],
      10,
      rimUV,
      [0.85, 0.72, 0.44],
      0.82,
      4
    );
    pCradle.addTaperedTube(
      [[0, -0.69, 0], [0, -0.78, 0]],
      [0.055, 0.068],
      10,
      rimUV,
      [0.85, 0.72, 0.44],
      0.82,
      5
    );

    // 2. Fired terracotta solid disc biscuit core + outer chamfered rim
    const pCore = createMeshBuilder();
    // Front face (z = +halfT)
    pCore.addSurface(
      14, 36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * discR;
        return [Math.cos(a) * r, discCy + Math.sin(a) * r, halfT];
      },
      (u, v) => {
        const a = u * Math.PI * 2;
        return obverseUV(Math.cos(a) * v, Math.sin(a) * v);
      },
      [1, 1, 1],
      0.16,
      4,
      null,
      false
    );
    // Back face (z = -halfT)
    pCore.addSurface(
      14, 36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * discR;
        return [Math.cos(a) * r, discCy + Math.sin(a) * r, -halfT];
      },
      (u, v) => {
        const a = u * Math.PI * 2;
        return reverseUV(-Math.cos(a) * v, Math.sin(a) * v);
      },
      [1, 1, 1],
      0.16,
      4,
      null,
      true
    );
    // Outer rounded cylindrical rim wall
    pCore.addSurface(
      4, 36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const z = -halfT + v * (halfT * 2);
        const bulge = Math.sin(v * Math.PI) * 0.028;
        const r = discR + bulge;
        return [Math.cos(a) * r, discCy + Math.sin(a) * r, z];
      },
      rimUV,
      [1, 1, 1],
      0.20,
      4,
      null,
      true
    );

    // 3. Obverse sculpted spiral channel ridge & central rosette medallion
    const pObvSpiral = createMeshBuilder();
    const spiralPts: [number, number, number][] = [];
    const spiralRadii: number[] = [];
    const turns = 3.85;
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const a = f * Math.PI * 2 * turns;
      const r = 0.14 + f * 0.59;
      spiralPts.push([Math.cos(a) * r, discCy + Math.sin(a) * r, halfT + 0.012]);
      spiralRadii.push(0.016);
    }
    pObvSpiral.addTaperedTube(spiralPts, spiralRadii, 7, rimUV, [0.95, 0.78, 0.56], 0.22, 6);
    pObvSpiral.addEllipsoid(0, discCy, halfT + 0.014, 0.105, 0.105, 0.022, 16, 8, () => [0.25, 0.75], [0.96, 0.80, 0.56], 0.26, 4);

    // 4. Reverse sculpted spiral ridge & radial word-divider ribs
    const pRevSpiral = createMeshBuilder();
    const revPts: [number, number, number][] = [];
    const revRadii: number[] = [];
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const a = f * Math.PI * 2 * turns + 1.45;
      const r = 0.14 + f * 0.59;
      revPts.push([Math.cos(a) * r, discCy + Math.sin(a) * r, -halfT - 0.012]);
      revRadii.push(0.016);
    }
    pRevSpiral.addTaperedTube(revPts, revRadii, 7, rimUV, [0.90, 0.70, 0.46], 0.22, 6);
    pRevSpiral.addEllipsoid(0, discCy, -halfT - 0.014, 0.105, 0.105, 0.022, 16, 8, () => [0.75, 0.75], [0.92, 0.74, 0.50], 0.26, 4);
    for (let b = 0; b < 8; b++) {
      const a = (b / 8) * Math.PI * 2 + 0.35;
      const r0 = 0.28 + (b % 3) * 0.12;
      const r1 = r0 + 0.14;
      pRevSpiral.addTaperedTube(
        [[Math.cos(a) * r0, discCy + Math.sin(a) * r0, -halfT - 0.010], [Math.cos(a) * r1, discCy + Math.sin(a) * r1, -halfT - 0.010]],
        [0.012, 0.012],
        6,
        rimUV,
        [0.86, 0.66, 0.44],
        0.24,
        4
      );
    }

    // 5. Stamped 3D pictographic seal-punch relief plaques on obverse face
    const pStamps = createMeshBuilder();
    for (let i = 0; i < 18; i++) {
      const f = (i + 1.5) / 20;
      const a = f * Math.PI * 2 * (turns - 0.25) + 0.32;
      const r = 0.18 + f * 0.52;
      const sx = Math.cos(a) * r;
      const sy = discCy + Math.sin(a) * r;
      const w = 0.042;
      const h = 0.042;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rotPt = (lx: number, ly: number, lz: number): [number, number, number] => [
        sx + lx * ca - ly * sa,
        sy + lx * sa + ly * ca,
        lz
      ];
      pStamps.addSurface(
        2, 2,
        (u, v) => rotPt((u - 0.5) * w, (v - 0.5) * h, halfT + 0.024),
        (u, v) => [0.58 + u * 0.34, 0.08 + v * 0.34],
        [0.92, 0.72, 0.46],
        0.28,
        2,
        {
          thick: 0.016,
          metal: 0.22,
          col: [0.76, 0.54, 0.32],
          uvFn: rimUV
        },
        false
      );
    }

    return {
      texCanvas: createPhaistosDiscTextureAtlas(),
      pieces: [
        { id: 'pedestal_cradle', label: '① 克里特柏木托座與青銅支架', initYaw: 1, initPitch: 0, ...pCradle.finish() },
        { id: 'clay_core', label: '② 窯燒赤陶雙面圓盤本體', initYaw: 2, initPitch: 1, ...pCore.finish() },
        { id: 'obverse_spiral', label: '③ 正面螺旋陰刻線與中央菊徽', initYaw: 3, initPitch: 1, ...pObvSpiral.finish() },
        { id: 'reverse_spiral', label: '④ 背面雙向螺旋分格銘文帶', initYaw: 1, initPitch: 2, ...pRevSpiral.finish() },
        { id: 'stamped_seals', label: '⑤ 活動印模壓印之 45 款象形浮雕', initYaw: 2, initPitch: 1, ...pStamps.finish() }
      ]
    };
  }
};
