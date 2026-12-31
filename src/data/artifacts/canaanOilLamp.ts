import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createCanaanOilLampTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Wheel-thrown reddish-ochre Canaanite terracotta with concentric throwing rings
  const g1 = g.createRadialGradient(256, 256, 16, 256, 256, 260);
  g1.addColorStop(0, '#D98E5C');
  g1.addColorStop(0.55, '#BF6E3E');
  g1.addColorStop(1, '#8F4822');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(72,30,12,0.22)';
  g.lineWidth = 3;
  for (let r = 28; r < 248; r += 16) {
    g.beginPath();
    g.arc(256, 256, r, 0, Math.PI * 2);
    g.stroke();
  }
  for (let i = 0; i < 240; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(255,228,196,0.12)' : 'rgba(68,28,10,0.10)';
    g.fillRect((i * 83) % 500, (i * 59) % 500, 5, 4);
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Pinched spout terracotta with realistic charred soot patina
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#C77847');
  g2.addColorStop(0.55, '#7A472B');
  g2.addColorStop(0.82, '#34241D');
  g2.addColorStop(1, '#1C1411');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let i = 0; i < 160; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(24,16,12,0.20)' : 'rgba(220,160,110,0.08)';
    g.beginPath();
    g.arc(520 + ((i * 71) % 490), (i * 47) % 500, 4 + (i % 6), 0, Math.PI * 2);
    g.fill();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Pale Jerusalem limestone pedestal & folded clay rim cream slip
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#EFE4CA');
  g3.addColorStop(0.5, '#D7C6A2');
  g3.addColorStop(1, '#B39F78');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let i = 0; i < 280; i++) {
    g.fillStyle = i % 3 === 0 ? 'rgba(130,110,80,0.12)' : 'rgba(255,250,238,0.18)';
    g.fillRect((i * 67) % 504, 516 + ((i * 43) % 500), 8, 5);
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Golden olive-oil shimmer & aged bronze wick needle
  const g4 = g.createRadialGradient(768, 768, 12, 768, 768, 250);
  g4.addColorStop(0, '#F5D26B');
  g4.addColorStop(0.45, '#C9982E');
  g4.addColorStop(0.85, '#8A631A');
  g4.addColorStop(1, '#5D4418');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = 'rgba(255,244,186,0.28)';
  g.lineWidth = 4;
  for (let r = 34; r < 220; r += 30) {
    g.beginPath();
    g.arc(768, 768, r, 0, Math.PI * 2);
    g.stroke();
  }

  return c;
}

/** Smoothly pinches the circular clay bowl rim into a single Canaanite wick spout pointing along +X */
function spoutShape(angle: number, v: number): [number, number, number] {
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  // Pinched beak modulation centered at angle = 0 (+X direction)
  const forward = Math.max(0, ca);
  const beak = Math.pow(forward, 6);
  const pinch = Math.exp(-Math.pow((angle > Math.PI ? angle - Math.PI * 2 : angle) / 0.34, 2));
  const baseR = 0.14 + v * 0.50;
  // Pull spout outward while pinching side walls slightly inward near the tip
  const r = baseR + v * beak * 0.34 - v * pinch * (1 - beak) * 0.08;
  const yBowl = -0.18 + Math.pow(v, 1.35) * 0.34 + v * beak * 0.04;
  return [ca * r, yBowl, sa * r];
}

export const CANAAN_OIL_LAMP_ARTIFACT: ArtifactSpec = {
  id: 'canaan_oil_lamp',
  polityId: 'israel_e1',
  era: 1,
  name: '迦南捏嘴陶油燈',
  eraTag: 'ERA 1 · 前 11 – 前 9 世紀 · 迦南與以色列山地',
  icon: '🪔',
  material: '手拉坯赤陶盤 × 單向捏製燈嘴 × 橄欖油燈芯槽',
  desc: '黎凡特鐵器時代初期最具代表性嘅家常陶器：工匠先喺陶輪拉出淺碟，再趁陶土未乾用手捏出單側三角燈嘴盛放麻線燈芯，入面注滿山地盛產嘅橄欖油，照亮「四室屋」石屋同古以色列夜間生活。',
  camZDone: -4.25,
  camZWork: -5.15,
  build() {
    const clayUV = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const sootUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const stoneUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const stoneFn = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const oilUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];

    // 1. Carved Jerusalem limestone plinth & flared clay ring foot
    const pFoot = createMeshBuilder();
    pFoot.addBox(-0.62, 0.62, -0.56, -0.40, -0.62, 0.62, { all: stoneUV }, [1, 1, 1], 0.14);
    pFoot.addSurface(
      6, 28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.34 - v * 0.12;
        const y = -0.40 + v * 0.22;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      clayUV,
      [1, 1, 1],
      0.16,
      4,
      { thick: 0.045, metal: 0.15, uvFn: clayUV },
      false
    );
    // Flat terracotta bottom disc closing the bowl base
    pFoot.addSurface(
      4, 24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.23;
        return [Math.cos(a) * r, -0.19, Math.sin(a) * r];
      },
      clayUV,
      [1, 1, 1],
      0.16,
      4,
      { thick: 0.036, metal: 0.15, uvFn: clayUV },
      false
    );

    // 2. Wheel-thrown Canaanite terracotta saucer reservoir bowl
    const pBowl = createMeshBuilder();
    pBowl.addSurface(
      14, 40,
      (u, v) => spoutShape(u * Math.PI * 2, v),
      (u, v) => clayUV(0.5 + Math.cos(u * Math.PI * 2) * v * 0.45, 0.5 + Math.sin(u * Math.PI * 2) * v * 0.45),
      [1, 1, 1],
      0.18,
      4,
      {
        thick: 0.046,
        metal: 0.15,
        col: [0.92, 0.85, 0.78],
        uvFn: (u, v) => clayUV(0.5 + Math.cos(u * Math.PI * 2) * v * 0.4, 0.5 + Math.sin(u * Math.PI * 2) * v * 0.4)
      },
      false
    );

    // 3. Broad folded flat clay rim collar around upper saucer
    const pRim = createMeshBuilder();
    pRim.addSurface(
      5, 40,
      (u, v) => {
        const a = u * Math.PI * 2;
        const [bx, by, bz] = spoutShape(a, 1.0);
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const flare = v * 0.11;
        return [bx + ca * flare, by + Math.sin(v * Math.PI) * 0.018, bz + sa * flare];
      },
      stoneFn,
      [0.98, 0.90, 0.80],
      0.16,
      4,
      {
        thick: 0.034,
        metal: 0.14,
        col: [0.88, 0.76, 0.64],
        uvFn: clayUV
      },
      false
    );

    // 4. Pinched triangular wick nozzle with charred soot patina & flax wick
    const pNozzle = createMeshBuilder();
    pNozzle.addSurface(
      8, 18,
      (u, v) => {
        // Angle sweeps across the front spout arc [-0.36, +0.36] rad
        const a = (u - 0.5) * 0.74;
        const r = 0.62 + v * 0.40;
        const pinchZ = Math.sin(a) * r * (1 - v * 0.68);
        const lipLift = v * 0.09 + Math.abs(u - 0.5) * 0.08 * (1 - v * 0.4);
        return [Math.cos(a) * r, 0.16 + lipLift, pinchZ];
      },
      (u, v) => sootUV(v, u),
      [1, 1, 1],
      0.15,
      3,
      {
        thick: 0.038,
        metal: 0.14,
        col: [0.80, 0.68, 0.58],
        uvFn: sootUV
      },
      false
    );
    // Twisted flax/linen wick resting inside the pinched channel
    pNozzle.addTaperedTube(
      [[0.42, 0.06, 0], [0.68, 0.16, 0], [0.95, 0.25, 0]],
      [0.028, 0.026, 0.020],
      8,
      sootUV,
      [0.85, 0.76, 0.60],
      0.12,
      4
    );

    // 5. Golden olive-oil surface pool & bronze wick-trimmer needle
    const pOil = createMeshBuilder();
    pOil.addSurface(
      8, 28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const [px, , pz] = spoutShape(a, 0.66 * v);
        return [px, 0.035 + Math.sin(v * 6) * 0.004, pz];
      },
      (u, v) => oilUV(0.5 + Math.cos(u * Math.PI * 2) * v * 0.45, 0.5 + Math.sin(u * Math.PI * 2) * v * 0.45),
      [1, 0.96, 0.80],
      0.62,
      4,
      { thick: 0.024, metal: 0.45, uvFn: oilUV },
      false
    );
    // Companion bronze wick-trimmer pick resting alongside on the stone base
    pOil.addTaperedTube(
      [[-0.48, -0.37, 0.44], [0.02, -0.37, 0.48], [0.48, -0.36, 0.46]],
      [0.018, 0.020, 0.009],
      8,
      oilUV,
      [0.84, 0.70, 0.40],
      0.86,
      4
    );

    return {
      texCanvas: createCanaanOilLampTextureAtlas(),
      pieces: [
        { id: 'limestone_foot', label: '① 石灰岩台座與輪製環形陶足', initYaw: 1, initPitch: 0, ...pFoot.finish() },
        { id: 'saucer_body', label: '② 紅陶淺碟儲油燈身', initYaw: 2, initPitch: 1, ...pBowl.finish() },
        { id: 'folded_rim', label: '③ 外折平唇口沿與拉坯弦紋', initYaw: 3, initPitch: 1, ...pRim.finish() },
        { id: 'pinched_nozzle', label: '④ 單向捏製三角燈嘴與麻線燈芯', initYaw: 1, initPitch: 2, ...pNozzle.finish() },
        { id: 'olive_oil_pool', label: '⑤ 橄欖油光澤油池與青銅撥燈針', initYaw: 2, initPitch: 1, ...pOil.finish() }
      ]
    };
  }
};
