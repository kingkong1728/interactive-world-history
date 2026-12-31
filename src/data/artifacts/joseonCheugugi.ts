import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createJoseonCheugugiAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1441;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Carved pale Joseon granite pedestal (Cheugudae)
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#B8B4AA');
  g1.addColorStop(0.5, '#9A968C');
  g1.addColorStop(1, '#78746C');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 0.8 + rand() * 2.4;
    g.fillStyle = rand() > 0.5 ? 'rgba(235,232,224,0.32)' : 'rgba(54,52,48,0.28)';
    g.fillRect(x, y, r, r);
  }
  g.strokeStyle = '#58544D';
  g.lineWidth = 10;
  g.strokeRect(22, 22, 468, 468);
  g.strokeStyle = '#6C685F';
  g.lineWidth = 4;
  g.strokeRect(48, 48, 416, 416);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Aged patinated Joseon bronze cylinder wall
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#786240');
  g2.addColorStop(0.45, '#59482E');
  g2.addColorStop(1, '#3D311E');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let i = 0; i < 550; i++) {
    const x = 512 + rand() * 512;
    const y = rand() * 512;
    g.fillStyle = rand() > 0.72 ? 'rgba(92,138,118,0.26)' : 'rgba(218,186,118,0.14)';
    g.beginPath();
    g.arc(x, y, 1.5 + rand() * 5, 0, Math.PI * 2);
    g.fill();
  }
  // Engraved horizontal joint bands
  g.fillStyle = 'rgba(214,174,88,0.45)';
  g.fillRect(512, 162, 512, 10);
  g.fillRect(512, 336, 512, 10);
  g.strokeStyle = '#362B1A';
  g.lineWidth = 6;
  g.strokeRect(524, 12, 488, 488);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Dark chased bronze hoops, collar & plaque
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#9B7B42');
  g3.addColorStop(0.5, '#6B5228');
  g3.addColorStop(1, '#443316');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#D9B158';
  g.lineWidth = 8;
  g.strokeRect(20, 532, 472, 472);
  // Subtle engraved inscription strokes in center cartouche
  g.fillStyle = '#E6C26E';
  for (let y = 590; y < 940; y += 64) {
    g.fillRect(216, y, 80, 10);
    g.fillRect(248, y - 10, 16, 44);
    g.fillRect(222, y + 22, 68, 8);
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Precision graduated brass Juchuk depth ruler
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#F6DA84');
  g4.addColorStop(0.5, '#D4A53C');
  g4.addColorStop(1, '#9E731E');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  // Crisp etched millimeter / chon / bun scale graduations along both edges
  g.strokeStyle = '#2E1E0C';
  for (let y = 528; y < 1008; y += 16) {
    const isMajor = (y - 528) % 64 === 0;
    const isMid = (y - 528) % 32 === 0;
    const len = isMajor ? 140 : isMid ? 92 : 52;
    g.lineWidth = isMajor ? 5 : 2.5;
    g.beginPath();
    g.moveTo(512, y);
    g.lineTo(512 + len, y);
    g.moveTo(1024, y);
    g.lineTo(1024 - len, y);
    g.stroke();
  }
  g.strokeStyle = '#4A3112';
  g.lineWidth = 6;
  g.strokeRect(520, 520, 496, 496);

  return c;
}

export const JOSEON_CHEUGUGI_ARTIFACT: ArtifactSpec = {
  id: 'joseon_rain_gauge',
  polityId: 'joseon_e4',
  era: 4,
  name: '朝鮮世宗銅製測雨器',
  eraTag: 'ERA 4 · 1441 CE · 朝鮮世宗觀象監',
  icon: '🌧️',
  material: '精鑄青銅筒身 × 花崗岩測雨台 × 周尺刻度量尺',
  desc: '1441 年世宗大王命王室學者與工匠研製嘅世界最早標準化官制「測雨器」（Cheugugi）：統一圓筒口徑與深度，配合花崗岩底座與「周尺」銅尺，喺全國各地量度降雨深度以指導農耕治水。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const stoneRect: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const bronzeUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const darkBronzeRect: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const darkBronzeUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const rulerRect: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];
    const rulerUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    const mkCirclePts = (y: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
      }
      return pts;
    };

    // 1. Carved granite pedestal block (Cheugudae)
    const sPed = createMeshBuilder();
    sPed.addBox(-0.56, 0.56, -0.94, -0.50, -0.56, 0.56, { all: stoneRect }, [1, 1, 1], 0.18);
    sPed.addBox(-0.46, 0.46, -0.50, -0.34, -0.46, 0.46, { all: stoneRect }, [1, 1, 1], 0.20);
    // Recessed circular stone socket rim on top of pedestal
    sPed.addTaperedTube(mkCirclePts(-0.33, 0.36, 28), Array(29).fill([0.036, 0.022]), 8, darkBronzeUV, [0.82, 0.80, 0.76], 0.24, 6);

    // 2. Three-tier cast-bronze cylindrical gauge body with real wall thickness
    const sCyl = createMeshBuilder();
    sCyl.addSurface(
      14,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const y = -0.32 + v * 0.92;
        return [Math.cos(a) * 0.295, y, Math.sin(a) * 0.295];
      },
      bronzeUV,
      [1, 1, 1],
      0.84,
      5,
      { thick: 0.028, metal: 0.76, uvFn: bronzeUV },
      false
    );
    // Solid circular bronze bottom plate inside cylinder
    sCyl.addSurface(
      6,
      28,
      (u, v) => {
        const a = u * Math.PI * 2;
        return [Math.cos(a) * v * 0.28, -0.30, Math.sin(a) * v * 0.28];
      },
      darkBronzeUV,
      [1, 1, 1],
      0.80,
      6,
      { thick: 0.026, metal: 0.78, uvFn: darkBronzeUV },
      false
    );

    // 3. Bamboo-joint reinforcing bronze hoops & engraved front plaque
    const sRibs = createMeshBuilder();
    ([-0.30, -0.01, 0.28, 0.56] as const).forEach((ry) => {
      sRibs.addTaperedTube(mkCirclePts(ry, 0.308, 32), Array(33).fill([0.024, 0.020]), 8, darkBronzeUV, [1, 1, 1], 0.90, 6);
    });
    // Engraved front Hanja title plaque
    sRibs.addBox(-0.085, 0.085, -0.10, 0.24, 0.298, 0.332, { all: darkBronzeRect }, [1, 1, 1], 0.92);

    // 4. Rolled upper catching funnel collar & octagonal lower seating ring
    const sCollar = createMeshBuilder();
    sCollar.addSurface(
      5,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.295 + v * 0.048;
        const y = 0.60 + v * 0.095;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      darkBronzeUV,
      [1, 1, 1],
      0.90,
      5,
      { thick: 0.024, metal: 0.86, uvFn: darkBronzeUV },
      false
    );
    sCollar.addTaperedTube(mkCirclePts(0.70, 0.345, 32), Array(33).fill(0.022), 8, darkBronzeUV, [1, 1, 1], 0.94, 6);
    // Lower bronze base collar seat
    sCollar.addTaperedTube(mkCirclePts(-0.33, 0.345, 32), Array(33).fill([0.042, 0.028]), 8, darkBronzeUV, [1, 1, 1], 0.90, 6);

    // 5. Precision graduated Juchuk brass measuring ruler & dip rod
    const sRuler = createMeshBuilder();
    // Side standard Juchuk ruler mounted upright beside cylinder
    sRuler.addBox(0.39, 0.45, -0.34, 0.68, -0.022, 0.022, { all: rulerRect }, [1, 1, 1], 0.92);
    // Mounting brackets to pedestal/cylinder
    sRuler.addBox(0.30, 0.40, -0.26, -0.22, -0.020, 0.020, { all: darkBronzeRect }, [1, 1, 1], 0.88, false);
    sRuler.addBox(0.30, 0.40, 0.44, 0.48, -0.020, 0.020, { all: darkBronzeRect }, [1, 1, 1], 0.88, false);
    // Top ring-pull finial on ruler
    const ringPts: [number, number, number][] = [];
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      ringPts.push([0.42 + Math.cos(a) * 0.048, 0.73 + Math.sin(a) * 0.048, 0]);
    }
    sRuler.addTaperedTube(ringPts, Array(19).fill(0.014), 8, rulerUV, [1, 1, 1], 0.94, 6);
    // Angled graduated dip-rod rising out of the rain gauge mouth
    sRuler.addSurface(
      4,
      10,
      (u, v) => {
        const w = (u - 0.5) * 0.055;
        const x = 0.02 + v * 0.22 + w;
        const y = 0.14 + v * 0.76;
        const z = -0.04 + v * 0.14;
        return [x, y, z];
      },
      rulerUV,
      [1, 1, 1],
      0.92,
      4,
      { thick: 0.016, metal: 0.90, uvFn: rulerUV },
      false
    );

    return {
      texCanvas: createJoseonCheugugiAtlas(),
      pieces: [
        { id: 'granite_pedestal', label: '① 花崗岩刻銘測雨台石座', initYaw: 1, initPitch: 0, ...sPed.finish() },
        { id: 'bronze_cylinder', label: '② 三節式精鑄青銅盛水圓筒', initYaw: 2, initPitch: 1, ...sCyl.finish() },
        { id: 'bamboo_ribs', label: '③ 竹節加固銅箍與銘文牌', initYaw: 3, initPitch: 1, ...sRibs.finish() },
        { id: 'funnel_collar', label: '④ 受水口折緣銅環與承水底托', initYaw: 1, initPitch: 2, ...sCollar.finish() },
        { id: 'depth_ruler', label: '⑤ 周尺標準刻度銅尺與提環', initYaw: 2, initPitch: 1, ...sRuler.finish() }
      ]
    };
  }
};
