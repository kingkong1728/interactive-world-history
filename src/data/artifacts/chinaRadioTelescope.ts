import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createChinaRadioTelescopeTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Guizhou Dawodang green karst limestone mountain depression
  const g1 = g.createRadialGradient(256, 256, 20, 256, 256, 260);
  g1.addColorStop(0, '#4E6B3E');
  g1.addColorStop(0.65, '#344C2A');
  g1.addColorStop(1, '#23331C');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 180; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(130,164,98,0.18)' : 'rgba(28,40,22,0.20)';
    g.beginPath();
    g.arc(((i * 79) % 480) + 16, ((i * 53) % 480) + 16, 4 + (i % 7), 0, Math.PI * 2);
    g.fill();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): 4,450 perforated silver-aluminum geodesic dish panels
  const g2 = g.createRadialGradient(768, 256, 18, 768, 256, 256);
  g2.addColorStop(0, '#F0F5FA');
  g2.addColorStop(0.55, '#CBD6E2');
  g2.addColorStop(1, '#8C9BAE');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = 'rgba(42,58,76,0.34)';
  g.lineWidth = 2;
  for (let r = 32; r < 256; r += 28) {
    g.beginPath(); g.arc(768, 256, r, 0, Math.PI * 2); g.stroke();
  }
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    g.beginPath();
    g.moveTo(768, 256);
    g.lineTo(768 + Math.cos(a) * 256, 256 + Math.sin(a) * 256);
    g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Structural steel perimeter ring beam & lattice towers
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#DCE4EE');
  g3.addColorStop(0.5, '#9BA8B8');
  g3.addColorStop(1, '#586474');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(30,42,56,0.38)';
  g.lineWidth = 3;
  for (let x = 0; x < 512; x += 48) {
    g.beginPath(); g.moveTo(x, 512); g.lineTo(x + 48, 1024); g.stroke();
    g.beginPath(); g.moveTo(x + 48, 512); g.lineTo(x, 1024); g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Precision white-gold feed cabin & receiver array
  const g4 = g.createRadialGradient(768, 768, 12, 768, 768, 250);
  g4.addColorStop(0, '#FFF8E6');
  g4.addColorStop(0.5, '#E2C374');
  g4.addColorStop(1, '#9E782C');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#3B2C14';
  g.lineWidth = 4;
  g.strokeRect(536, 536, 464, 464);

  return c;
}

export const CHINA_RADIO_TELESCOPE_ARTIFACT: ArtifactSpec = {
  id: 'china_radio_telescope',
  polityId: 'cn_e6',
  era: 6,
  name: '中國天眼（FAST）射電望遠鏡',
  eraTag: 'ERA 6 · 2016 年啟用 · 貴州平塘大窩凼喀斯特窪地',
  icon: '🔭',
  material: '主動變形鋁合金反射面板 × 500 米口徑索網環梁 × 懸空毫米級定位饋源艙',
  desc: '利用貴州天然喀斯特圓形窪地建成嘅五百米口徑球面射電望遠鏡（FAST）：由南仁東團隊歷時廿二年攻關設計，透過 4,450 塊由鋼索驅動實時變形嘅三角形反射面板將微弱宇宙無線電波聚焦至懸空饋源艙，已發現數百顆新脈衝星，係人類聆聽深空最靈敏嘅「天耳」。',
  camZDone: -4.95,
  camZWork: -5.85,
  build() {
    const karstUV = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const dishUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const steelUV = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const cabinUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];

    const dishR = 0.88;

    // 1. Guizhou Dawodang karst limestone mountain bowl base
    const pKarst = createMeshBuilder();
    pKarst.addSurface(
      10, 32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.16 + v * 0.92;
        const hillWave = Math.sin(a * 5) * 0.04 * v;
        const y = -0.58 + v * v * 0.42 + hillWave;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      karstUV,
      [1, 1, 1],
      0.14,
      4,
      { thick: 0.08, metal: 0.12, col: [0.35, 0.32, 0.26], uvFn: karstUV },
      false
    );

    // 2. 500m steel perimeter ring beam & tension cable truss frame
    const pRing = createMeshBuilder();
    pRing.addSurface(
      3, 36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = dishR + v * 0.08;
        return [Math.cos(a) * r, -0.10, Math.sin(a) * r];
      },
      steelUV,
      [0.92, 0.95, 0.98],
      0.78,
      4,
      { thick: 0.075, metal: 0.76, uvFn: steelUV },
      false
    );
    // 12 radial steel support pillars anchoring ring beam to karst rock
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const r = dishR + 0.04;
      pRing.addTaperedTube(
        [[Math.cos(a) * r, -0.34, Math.sin(a) * r], [Math.cos(a) * r, -0.10, Math.sin(a) * r]],
        [0.026, 0.026],
        8,
        steelUV,
        [0.86, 0.90, 0.94],
        0.78,
        4
      );
    }

    // 3. 4,450-panel parabolic/spherical active aluminum reflector dish
    const pDish = createMeshBuilder();
    pDish.addSurface(
      14, 36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.02 + v * dishR;
        const y = -0.44 + v * v * 0.34;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      (u, v) => {
        const a = u * Math.PI * 2;
        return dishUV(0.5 + Math.cos(a) * v * 0.45, 0.5 + Math.sin(a) * v * 0.45);
      },
      [0.96, 0.98, 1.0],
      0.66,
      3,
      { thick: 0.032, metal: 0.52, col: [0.68, 0.74, 0.80], uvFn: steelUV },
      false
    );

    // 4. Six perimeter steel suspension towers & high-tension Stewart-platform cables
    const pTowers = createMeshBuilder();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + 0.25;
      const tx = Math.cos(a) * (dishR + 0.08);
      const tz = Math.sin(a) * (dishR + 0.08);
      pTowers.addTaperedTube(
        [[tx, -0.16, tz], [tx, 0.38, tz], [tx, 0.56, tz]],
        [0.044, 0.028, 0.016],
        8,
        steelUV,
        [0.95, 0.96, 0.98],
        0.80,
        4
      );
      // Tension cable from tower top to central feed cabin
      pTowers.addTaperedTube(
        [[tx, 0.54, tz], [Math.cos(a) * 0.14, 0.34, Math.sin(a) * 0.14]],
        [0.009, 0.008],
        6,
        steelUV,
        [0.88, 0.92, 0.96],
        0.84,
        4
      );
    }

    // 5. Suspended lightweight focus feed cabin & lower receiver horn
    const pCabin = createMeshBuilder();
    pCabin.addEllipsoid(0, 0.32, 0, 0.16, 0.075, 0.16, 16, 8, cabinUV, [1, 0.96, 0.84], 0.86, 4);
    pCabin.addTaperedTube(
      [[0, 0.27, 0], [0, 0.16, 0]],
      [0.095, 0.045],
      12,
      cabinUV,
      [0.98, 0.88, 0.56],
      0.90,
      4
    );
    pCabin.addSurface(
      2, 16,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.16 + v * 0.04;
        return [Math.cos(a) * r, 0.33, Math.sin(a) * r];
      },
      cabinUV,
      [1, 0.94, 0.72],
      0.86,
      3,
      { thick: 0.022, metal: 0.84, uvFn: cabinUV },
      false
    );

    return {
      texCanvas: createChinaRadioTelescopeTextureAtlas(),
      pieces: [
        { id: 'karst_valley_ring', label: '① 貴州喀斯特窪地天然基岩座', initYaw: 1, initPitch: 0, ...pKarst.finish() },
        { id: 'cable_ring_beam', label: '② 五百米鋼結構環梁與支撐柱', initYaw: 2, initPitch: 1, ...pRing.finish() },
        { id: 'active_reflector_dish', label: '③ 4450 塊主動變形鋁反射面板', initYaw: 3, initPitch: 1, ...pDish.finish() },
        { id: 'suspension_towers', label: '④ 六座周邊支撐鋼塔與牽引懸索', initYaw: 1, initPitch: 2, ...pTowers.finish() },
        { id: 'feed_cabin_assembly', label: '⑤ 懸空高精度饋源艙與接收天線', initYaw: 2, initPitch: 1, ...pCabin.finish() }
      ]
    };
  }
};
