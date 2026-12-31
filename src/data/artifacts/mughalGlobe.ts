import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createMughalGlobeTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 & Q2 (top half, UV u:0..1.0 v:0.5..1.0): Seamless Lahore cast-brass celestial sphere with silver-inlaid stars & grids
  const gTop = g.createLinearGradient(0, 0, 1024, 512);
  gTop.addColorStop(0, '#D4A54D');
  gTop.addColorStop(0.5, '#BA8832');
  gTop.addColorStop(1, '#8C5F1B');
  g.fillStyle = gTop;
  g.fillRect(0, 0, 1024, 512);

  // Celestial longitude/latitude grid
  g.strokeStyle = 'rgba(62,38,10,0.45)';
  g.lineWidth = 2;
  for (let x = 0; x <= 1024; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke();
  }
  for (let y = 0; y <= 512; y += 64) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke();
  }
  // Sinusoidal silver-inlaid ecliptic band
  g.strokeStyle = '#F2F5FA';
  g.lineWidth = 6;
  g.beginPath();
  for (let x = 0; x <= 1024; x += 16) {
    const y = 256 + Math.sin((x / 1024) * Math.PI * 2) * 110;
    if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.stroke();

  // Engraved constellation figures & silver-inlaid stars
  for (let i = 0; i < 140; i++) {
    const sx = ((i * 137 + 43) % 990) + 17;
    const sy = ((i * 89 + 29) % 470) + 21;
    const r = 2.4 + (i % 4) * 1.4;
    if (i % 3 === 0 && i > 0) {
      const px = (((i - 1) * 137 + 43) % 990) + 17;
      const py = (((i - 1) * 89 + 29) % 470) + 21;
      if (Math.hypot(sx - px, sy - py) < 150) {
        g.strokeStyle = 'rgba(255,244,205,0.45)';
        g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(px, py); g.lineTo(sx, sy); g.stroke();
      }
    }
    g.fillStyle = '#F7FAFF';
    g.beginPath(); g.arc(sx, sy, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#4B320D';
    g.lineWidth = 1;
    g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Graduated degree meridian & horizon brass rings
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#E8BE67');
  g3.addColorStop(0.5, '#C49238');
  g3.addColorStop(1, '#855A18');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#2F1D08';
  g.lineWidth = 2.4;
  for (let x = 8; x < 512; x += 16) {
    const tick = x % 64 === 0 ? 48 : 26;
    g.beginPath(); g.moveTo(x, 512); g.lineTo(x, 512 + tick); g.stroke();
    g.beginPath(); g.moveTo(x, 1024); g.lineTo(x, 1024 - tick); g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Carved Indian rosewood base & silver inlay highlights
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#5B311D');
  g4.addColorStop(0.5, '#3E1E11');
  g4.addColorStop(1, '#261109');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = 'rgba(218,170,92,0.22)';
  g.lineWidth = 3;
  for (let y = 528; y < 1016; y += 18) {
    g.beginPath();
    g.moveTo(512, y);
    g.bezierCurveTo(680, y + 8, 840, y - 8, 1024, y);
    g.stroke();
  }

  return c;
}

export const MUGHAL_GLOBE_ARTIFACT: ArtifactSpec = {
  id: 'mughal_celestial_globe',
  polityId: 'mughal_e4',
  era: 4,
  name: '莫臥兒無縫黃銅天球儀',
  eraTag: 'ERA 4 · 約 1600 – 1660 年 · 拉合爾莫臥兒皇家天文工坊',
  icon: '🌐',
  material: '失蠟法無縫鑄造黃銅球體 × 嵌銀星宿星座圖 × 刻度子午環',
  desc: '莫臥兒帝國拉合爾工匠家族（以阿里·卡什米里等大師為代表）震撼世界科學史嘅傑作：運用高超失蠟法一次過鑄出完全冇焊接縫嘅中空黃銅天球，再喺球面精細嵌上純銀星點與波斯－阿拉伯星座線條，將中亞、波斯與南亞天文數學融為一體。',
  camZDone: -4.60,
  camZWork: -5.45,
  build() {
    const sphereUV = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.96,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const brassUV = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const woodUV: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];
    const silverUV = (u: number, v: number): [number, number] => [
      0.10 + Math.max(0, Math.min(1, u)) * 0.30,
      0.60 + Math.max(0, Math.min(1, v)) * 0.30
    ];

    const centerY = 0.14;

    // 1. Indian rosewood base plinth & 4 curved brass cabriole legs
    const pPedestal = createMeshBuilder();
    pPedestal.addBox(-0.66, 0.66, -0.84, -0.70, -0.66, 0.66, { all: woodUV }, [1, 1, 1], 0.24);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pPedestal.addTaperedTube(
        [
          [ca * 0.50, -0.70, sa * 0.50],
          [ca * 0.68, -0.35, sa * 0.68],
          [ca * 0.64, 0.04, sa * 0.64]
        ],
        [0.048, 0.042, 0.038],
        10,
        brassUV,
        [0.92, 0.78, 0.46],
        0.84,
        4
      );
    }
    // Lower meridian cradle bowl at bottom of frame
    pPedestal.addTaperedTube(
      [[0, -0.70, 0], [0, -0.52, 0]],
      [0.10, 0.055],
      12,
      brassUV,
      [0.92, 0.78, 0.46],
      0.86,
      4
    );

    // 2. Graduated horizontal brass horizon table ring
    const pHorizon = createMeshBuilder();
    pHorizon.addSurface(
      4, 40,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.56 + v * 0.18;
        return [Math.cos(a) * r, 0.06, Math.sin(a) * r];
      },
      brassUV,
      [1, 0.94, 0.76],
      0.86,
      4,
      { thick: 0.042, metal: 0.84, uvFn: brassUV },
      false
    );

    // 3. Vertical graduated brass meridian ring & polar axis axle
    const pMeridian = createMeshBuilder();
    pMeridian.addSurface(
      3, 40,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.51 + v * 0.065;
        return [Math.cos(a) * r, centerY + Math.sin(a) * r, -0.02];
      },
      brassUV,
      [1, 0.92, 0.72],
      0.88,
      4,
      { thick: 0.040, metal: 0.86, uvFn: brassUV },
      false
    );
    // Tilted celestial polar axis rod piercing globe at 23.5 deg
    const tilt = 0.41;
    const dx = Math.sin(tilt) * 0.57;
    const dy = Math.cos(tilt) * 0.57;
    pMeridian.addTaperedTube(
      [[-dx, centerY - dy, 0], [dx, centerY + dy, 0]],
      [0.022, 0.022],
      10,
      brassUV,
      [0.95, 0.82, 0.50],
      0.90,
      4
    );

    // 4. Seamless hollow-cast Lahore brass celestial sphere
    const pSphere = createMeshBuilder();
    pSphere.addEllipsoid(0, centerY, 0, 0.45, 0.45, 0.45, 32, 20, sphereUV, [1, 0.95, 0.82], 0.88, 5);

    // 5. Tilted silver-inlaid ecliptic zodiac belt & bright inlaid star bosses
    const pStars = createMeshBuilder();
    pStars.addSurface(
      3, 36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.462;
        const w = (v - 0.5) * 0.065;
        const lx = Math.cos(a) * r;
        const ly = w;
        const lz = Math.sin(a) * r;
        // Tilt belt by 23.5 degrees around Z
        const ct = Math.cos(tilt);
        const st = Math.sin(tilt);
        return [lx * ct - ly * st, centerY + lx * st + ly * ct, lz];
      },
      silverUV,
      [0.96, 0.97, 1.0],
      0.94,
      4,
      { thick: 0.016, metal: 0.92, uvFn: silverUV },
      false
    );
    // Silver star bosses inlaid on celestial sphere surface
    const starCoords: [number, number][] = [
      [0.3, 0.4], [0.9, -0.2], [1.5, 0.5], [2.1, -0.4], [2.8, 0.3],
      [3.5, -0.3], [4.2, 0.4], [4.9, -0.1], [5.6, 0.2], [0.6, -0.5]
    ];
    starCoords.forEach(([phi, lat]) => {
      const r = 0.456;
      const cl = Math.cos(lat);
      pStars.addEllipsoid(
        Math.cos(phi) * cl * r,
        centerY + Math.sin(lat) * r,
        Math.sin(phi) * cl * r,
        0.018, 0.018, 0.018,
        8, 6,
        () => [0.50, 0.74],
        [0.98, 0.99, 1.0],
        0.96,
        4
      );
    });

    return {
      texCanvas: createMughalGlobeTextureAtlas(),
      pieces: [
        { id: 'rosewood_pedestal', label: '① 紫檀木基座與四足黃銅支架', initYaw: 1, initPitch: 0, ...pPedestal.finish() },
        { id: 'horizon_table_ring', label: '② 水平刻度黃銅地平圓盤環', initYaw: 2, initPitch: 1, ...pHorizon.finish() },
        { id: 'meridian_cradle_ring', label: '③ 垂直刻度子午銅環與極軸', initYaw: 3, initPitch: 1, ...pMeridian.finish() },
        { id: 'seamless_brass_sphere', label: '④ 失蠟法無縫鑄造黃銅天球本體', initYaw: 1, initPitch: 2, ...pSphere.finish() },
        { id: 'silver_constellation_band', label: '⑤ 嵌銀黃道星座帶與星宿銀點', initYaw: 2, initPitch: 1, ...pStars.finish() }
      ]
    };
  }
};
