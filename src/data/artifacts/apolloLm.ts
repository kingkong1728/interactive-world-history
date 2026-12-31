import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createApolloTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Crinkled amber/gold Kapton thermal foil
  g.fillStyle = '#C98A1A';
  g.fillRect(0, 0, 512, 512);
  let seed = 1969;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 220; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const s = 18 + rand() * 56;
    const lit = rand();
    g.fillStyle = lit > 0.65 ? '#FFE07D' : lit > 0.35 ? '#DA9822' : '#7A4809';
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + s * (rand() - 0.3), y + s * rand());
    g.lineTo(x + s * rand(), y + s * (rand() - 0.4));
    g.closePath();
    g.fill();
  }
  // Dark seam lines
  g.strokeStyle = 'rgba(54,32,6,0.5)';
  g.lineWidth = 3;
  g.strokeRect(12, 12, 488, 488);
  g.beginPath(); g.moveTo(256, 0); g.lineTo(256, 512); g.stroke();

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Silver-gray/charcoal spacecraft hull panels + USA + hatch
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#AEB6C2');
  g2.addColorStop(0.55, '#858E9C');
  g2.addColorStop(1, '#57606E');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  // Panel seams & rivets
  g.strokeStyle = '#363C47';
  g.lineWidth = 4;
  for (let x = 512; x <= 1024; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); }
  for (let y = 0; y <= 512; y += 128) { g.beginPath(); g.moveTo(512, y); g.lineTo(1024, y); g.stroke(); }
  // Dark thermal charcoal band
  g.fillStyle = '#252B36';
  g.fillRect(512, 340, 512, 172);
  // USA stencil & tiny flag stripe
  g.fillStyle = '#F3F6FA';
  g.font = '900 72px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('USA', 768, 138);
  // Tiny flag accent
  g.fillStyle = '#1E3F8A';
  g.fillRect(722, 198, 40, 30);
  g.fillStyle = '#C9302C';
  for (let sy = 198; sy < 252; sy += 12) g.fillRect(sy < 228 ? 762 : 722, sy, sy < 228 ? 56 : 96, 6);
  // Dark triangular cockpit windows motif
  g.fillStyle = '#0D1420';
  g.beginPath(); g.moveTo(552, 310); g.lineTo(664, 210); g.lineTo(680, 310); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(984, 310); g.lineTo(872, 210); g.lineTo(856, 310); g.closePath(); g.fill();
  // Square EVA hatch center bottom
  g.fillStyle = '#1A1F28';
  g.fillRect(726, 366, 84, 108);
  g.strokeStyle = '#C4CBD6';
  g.lineWidth = 5;
  g.strokeRect(726, 366, 84, 108);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Carbon-black engine nozzle & dark truss struts
  const g3 = g.createLinearGradient(0, 512, 0, 1024);
  g3.addColorStop(0, '#3C424D');
  g3.addColorStop(0.5, '#1D2129');
  g3.addColorStop(1, '#101218');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(180,194,214,0.18)';
  g.lineWidth = 3;
  for (let y = 528; y < 1024; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Gold-foil struts, saucer footpads & radar mesh
  g.fillStyle = '#C9982E';
  g.fillRect(512, 512, 512, 512);
  g.fillStyle = 'rgba(255,235,155,0.22)';
  for (let x = 512; x < 1024; x += 24) {
    for (let y = 512; y < 1024; y += 24) {
      g.fillRect(x, y, 10, 10);
    }
  }
  g.strokeStyle = '#6A4710';
  g.lineWidth = 2.5;
  for (let x = 512; x < 1024; x += 32) { g.beginPath(); g.moveTo(x, 512); g.lineTo(x, 1024); g.stroke(); }
  for (let y = 512; y < 1024; y += 32) { g.beginPath(); g.moveTo(512, y); g.lineTo(1024, y); g.stroke(); }
  return c;
}

export const APOLLO_LM_ARTIFACT: ArtifactSpec = {
  id: 'apollo_lm',
  polityId: 'us_e6',
  era: 6,
  name: '阿波羅十一號鷹號登月艙',
  eraTag: 'ERA 6 · 1969 CE · 月球靜海基地',
  icon: '🚀',
  material: '鍍金聚醯亞胺隔熱箔 × 鋁鈦合金艙體 × 碳纖維噴嘴',
  desc: '1969 年 7 月 20 日載住岩士唐同艾德靈安全降落月球靜海嘅「鷹號」登月艙（LM-5）。因為月球係真空無空氣阻力，全機毋須流線外殼，包覆標誌性金色隔熱箔減重保溫。',
  camZDone: -5.15,
  camZWork: -5.95,
  build() {
    const foilUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const hullUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const carbonUV: [number, number, number, number] = [0.04, 0.04, 0.46, 0.46];
    const goldStrutUV = (u: number, v: number): [number, number] => [0.54 + u * 0.42, 0.04 + v * 0.42];
    const dishBack = {
      thick: 0.018,
      metal: 0.85,
      uvFn: goldStrutUV
    };

    // 1. Octagonal Kapton-gold descent stage & flared carbon descent engine nozzle
    const sDescent = createMeshBuilder();
    const octR = 0.58;
    const octPts: [number, number][] = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * octR, Math.sin(a) * octR]);
    }
    for (let i = 0; i < 8; i++) {
      const [x0, z0] = octPts[i];
      const [x1, z1] = octPts[(i + 1) % 8];
      sDescent.addQuad([x0, -0.42, z0], [x1, -0.42, z1], [x1, 0.06, z1], [x0, 0.06, z0], [0.02, 0.52, 0.48, 0.98], [1, 1, 1], 0.92, true);
      // Top deck triangle
      sDescent.addQuad([0, 0.06, 0], [x1, 0.06, z1], [x0, 0.06, z0], [0, 0.06, 0], [0.04, 0.54, 0.44, 0.94], [0.95, 0.92, 0.84], 0.88, false);
      // Bottom deck triangle
      sDescent.addQuad([0, -0.42, 0], [x0, -0.42, z0], [x1, -0.42, z1], [0, -0.42, 0], [0.04, 0.54, 0.44, 0.94], [0.75, 0.68, 0.55], 0.82, false);
    }
    // Flared carbon engine nozzle bell
    sDescent.addTaperedTube(
      [
        [0, -0.40, 0],
        [0, -0.52, 0],
        [0, -0.66, 0],
        [0, -0.78, 0]
      ],
      [0.095, 0.145, 0.215, 0.265],
      16,
      (u, v) => [0.04 + u * 0.42, 0.04 + v * 0.42],
      [1, 1, 1],
      0.55,
      4
    );

    // 2. Four spider landing legs, saucer footpads, front porch & ladder
    const sLegs = createMeshBuilder();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const ca = Math.cos(a), sa = Math.sin(a);
      const tx = ca * 0.52, tz = sa * 0.52;
      const fx = ca * 0.98, fz = sa * 0.98;
      // Primary diagonal leg strut
      sLegs.addTaperedTube([[tx, -0.02, tz], [fx, -0.88, fz]], [0.036, 0.028], 8, goldStrutUV, [1, 1, 1], 0.92, 5);
      // Lower horizontal brace struts
      const la = a + 0.36, ra = a - 0.36;
      sLegs.addTaperedTube([[Math.cos(la) * 0.54, -0.40, Math.sin(la) * 0.54], [ca * 0.84, -0.64, sa * 0.84]], [0.020, 0.020], 6, goldStrutUV, [1, 1, 1], 0.86, 5);
      sLegs.addTaperedTube([[Math.cos(ra) * 0.54, -0.40, Math.sin(ra) * 0.54], [ca * 0.84, -0.64, sa * 0.84]], [0.020, 0.020], 6, goldStrutUV, [1, 1, 1], 0.86, 5);
      // Circular lunar saucer footpad
      sLegs.addEllipsoid(fx, -0.92, fz, 0.165, 0.038, 0.165, 14, 6, foilUV, [1, 1, 1], 0.94, 5);
    }
    // Front boarding porch + ladder (on +Z side)
    sLegs.addBox(-0.24, 0.24, 0.02, 0.08, 0.54, 0.78, { all: carbonUV }, [0.85, 0.88, 0.92], 0.76);
    ([-0.14, 0.14] as const).forEach((lx) => {
      sLegs.addTaperedTube([[lx, 0.04, 0.74], [lx, -0.88, 0.82]], [0.014, 0.014], 6, () => [0.75, 0.25], [1, 1, 1], 0.92, 5);
    });
    for (let r = 0; r < 6; r++) {
      const y = -0.06 - r * 0.14;
      const z = 0.75 + r * 0.012;
      sLegs.addTaperedTube([[-0.14, y, z], [0.14, y, z]], [0.010, 0.010], 6, () => [0.75, 0.25], [1, 1, 1], 0.92, 5);
    }

    // 3. Faceted ascent crew cabin with triangular windows, EVA hatch & docking collar
    const sAscent = createMeshBuilder();
    sAscent.addBox(-0.44, 0.44, 0.08, 0.74, -0.34, 0.36, { front: hullUV, back: [0.52, 0.62, 0.96, 0.96], side: [0.52, 0.52, 0.76, 0.80], top: [0.52, 0.70, 0.96, 0.96], bot: carbonUV }, [1, 1, 1], 0.74);
    // Forward tapered nose fairing
    sAscent.addBox(-0.34, 0.34, 0.12, 0.64, 0.36, 0.48, { front: hullUV, back: hullUV, side: carbonUV, top: [0.54, 0.72, 0.94, 0.94], bot: carbonUV }, [1, 1, 1], 0.76);
    // Top docking collar ring
    sAscent.addTaperedTube([[0, 0.74, 0.02], [0, 0.86, 0.02]], [0.19, 0.19], 14, () => [0.25, 0.25], [0.85, 0.88, 0.92], 0.82, 5);

    // 4. Side propellant/equipment bays & 4 quad RCS thruster clusters
    const sRcs = createMeshBuilder();
    ([-1, 1] as const).forEach((side) => {
      sRcs.addEllipsoid(side * 0.52, 0.38, -0.02, 0.20, 0.26, 0.28, 12, 10, (u, v) => [0.54 + u * 0.40, 0.58 + v * 0.36], [1, 1, 1], 0.78, 4);
      // Forward & rear corner RCS thruster pods
      ([-0.24, 0.24] as const).forEach((rz) => {
        sRcs.addBox(side * 0.62 - 0.06, side * 0.62 + 0.06, 0.44, 0.54, rz - 0.05, rz + 0.05, { all: carbonUV }, [1, 1, 1], 0.68, false);
        // Outward thruster bell
        sRcs.addTaperedTube([[side * 0.64, 0.49, rz], [side * 0.78, 0.49, rz]], [0.024, 0.036], 8, () => [0.24, 0.24], [0.72, 0.76, 0.84], 0.86, 5);
        // Vertical up/down mini thruster nozzles
        sRcs.addTaperedTube([[side * 0.68, 0.54, rz], [side * 0.68, 0.63, rz]], [0.016, 0.026], 6, () => [0.24, 0.24], [0.72, 0.76, 0.84], 0.86, 5);
        sRcs.addTaperedTube([[side * 0.68, 0.44, rz], [side * 0.68, 0.35, rz]], [0.016, 0.026], 6, () => [0.24, 0.24], [0.72, 0.76, 0.84], 0.86, 5);
      });
    });

    // 5. Steerable S-band parabolic dish, rendezvous radar & VHF whip antennas
    const sAnt = createMeshBuilder();
    // Main steerable S-band dish pedestal (right side top)
    sAnt.addTaperedTube([[0.22, 0.74, 0.14], [0.34, 0.92, 0.22]], [0.024, 0.020], 8, () => [0.75, 0.25], [1, 1, 1], 0.88, 5);
    sAnt.addSurface(
      8,
      18,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.20;
        const depth = r * r * 1.4;
        return [0.34 + Math.cos(a) * r, 0.94 + Math.sin(a) * r * 0.86, 0.26 - depth];
      },
      goldStrutUV,
      [1, 0.96, 0.86],
      0.92,
      4,
      dishBack,
      false
    );
    sAnt.addTaperedTube([[0.34, 0.94, 0.26], [0.34, 0.94, 0.40]], [0.012, 0.008], 6, () => [0.24, 0.24], [1, 1, 1], 0.92, 5);
    // Rendezvous radar dish (top front-center)
    sAnt.addTaperedTube([[-0.16, 0.74, 0.18], [-0.20, 0.90, 0.22]], [0.022, 0.018], 8, () => [0.75, 0.25], [1, 1, 1], 0.88, 5);
    sAnt.addSurface(
      6,
      14,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.15;
        return [-0.20 + Math.cos(a) * r, 0.92 + Math.sin(a) * r, 0.24 - r * r * 1.5];
      },
      (u, v) => [0.54 + u * 0.40, 0.60 + v * 0.34],
      [0.88, 0.92, 0.98],
      0.86,
      4,
      dishBack,
      false
    );
    // Twin VHF whip antennas
    ([-0.34, 0.04] as const).forEach((ax) => {
      sAnt.addTaperedTube([[ax, 0.74, -0.18], [ax, 1.12, -0.18]], [0.012, 0.005], 6, () => [0.75, 0.75], [0.92, 0.95, 1.0], 0.95, 5);
    });

    return {
      texCanvas: createApolloTextureAtlas(),
      pieces: [
        { id: 'descent', label: '① 金箔八角形下降級與主引擎噴嘴', initYaw: 1, initPitch: 0, ...sDescent.finish() },
        { id: 'legs', label: '② 四足避震著陸架、碟盤與登月梯', initYaw: 2, initPitch: 1, ...sLegs.finish() },
        { id: 'ascent', label: '③ 登月艙上升級乘員艙與三角窗', initYaw: 3, initPitch: 1, ...sAscent.finish() },
        { id: 'rcs', label: '④ 兩側燃料箱與四組姿態控制噴口', initYaw: 1, initPitch: 2, ...sRcs.finish() },
        { id: 'antennas', label: '⑤ 拋物面通訊碟與交會雷達天線', initYaw: 2, initPitch: 1, ...sAnt.finish() }
      ]
    };
  }
};
