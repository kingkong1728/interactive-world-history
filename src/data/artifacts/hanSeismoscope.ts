import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createHanSeismoscopeTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Han bronze wine-vessel body with mountain & beast frieze
  const g1 = g.createLinearGradient(0, 0, 0, 512);
  g1.addColorStop(0, '#6B7E68');
  g1.addColorStop(0.5, '#4A5E4D');
  g1.addColorStop(1, '#2E3D31');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#D4AF5A';
  g.lineWidth = 8;
  g.strokeRect(0, 48, 512, 24);
  g.strokeRect(0, 424, 512, 24);
  // Stylized cloud-scroll wave frieze
  g.strokeStyle = '#C9A858';
  g.lineWidth = 5;
  for (let x = 24; x < 500; x += 64) {
    g.beginPath(); g.arc(x, 256, 26, 0, Math.PI * 1.4); g.stroke();
    g.beginPath(); g.arc(x + 32, 290, 18, Math.PI, Math.PI * 2.2); g.stroke();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Gilded bronze dragons & pearls
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#FBE082');
  g2.addColorStop(0.5, '#C9962C');
  g2.addColorStop(1, '#785012');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = 'rgba(72,42,8,0.42)';
  g.lineWidth = 3;
  for (let r = 0; r < 12; r++) {
    for (let k = 0; k < 14; k++) {
      g.beginPath(); g.arc(526 + k * 36 + (r % 2) * 18, 18 + r * 42, 16, 0, Math.PI); g.stroke();
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Dark obsidian-lacquer pedestal & compass directions
  g.fillStyle = '#2A221D';
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#D9A844';
  g.lineWidth = 10;
  g.beginPath(); g.arc(256, 768, 210, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(256 + Math.cos(a) * 140, 768 + Math.sin(a) * 140); g.lineTo(256 + Math.cos(a) * 210, 768 + Math.sin(a) * 210); g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Inner brass pendulum & mechanical lever finish
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#E8C56A');
  g4.addColorStop(0.5, '#A88234');
  g4.addColorStop(1, '#58441B');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  return c;
}

export const HAN_SEISMOSCOPE_ARTIFACT: ArtifactSpec = {
  id: 'han_seismoscope',
  polityId: 'qinhan_e2',
  era: 2,
  name: '東漢張衡候風地動儀模型',
  eraTag: 'ERA 2 · 132 CE · 東漢洛陽太史令署',
  icon: '🐉',
  material: '精鑄青銅尊體 × 八龍吐珠 × 銅蟾蜍承座',
  desc: '《後漢書》記載張衡於公元 132 年製成嘅精銅候風地動儀，據傳內設中央「都柱」與八道槓桿；遠方地震波傳來時相應方位銅龍吐珠落入蟾蜍口中，象徵漢代地球科學想像力。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const vesselUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const goldUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const baseUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    // 1. Octagonal pedestal & 8 upward-gazing bronze toads
    const sBase = createMeshBuilder();
    sBase.addTaperedTube([[0, -0.82, 0], [0, -0.66, 0]], [0.84, 0.78], 16, baseUV, [1, 1, 1], 0.52, 4);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const tx = Math.cos(a) * 0.64;
      const tz = Math.sin(a) * 0.64;
      sBase.addEllipsoid(tx, -0.58, tz, 0.11, 0.085, 0.11, 10, 8, goldUV, [1, 1, 1], 0.84, 5);
    }

    // 2. Classic Han wine-vessel (zun) rounded bronze body
    const sVessel = createMeshBuilder();
    sVessel.addSurface(
      16,
      28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const y = -0.66 + v * 1.18;
        const r = 0.28 + Math.sin(Math.pow(v, 0.78) * Math.PI) * 0.25 + (v > 0.88 ? (v - 0.88) * 0.4 : 0);
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      vesselUV,
      [1, 1, 1],
      0.78,
      5,
      { thick: 0.028, metal: 0.70, uvFn: brassUV },
      true
    );

    // 3. Eight outward-facing dragons holding bronze pearls
    const sDragons = createMeshBuilder();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      sDragons.addTaperedTube(
        [
          [ca * 0.48, 0.28, sa * 0.48],
          [ca * 0.64, 0.16, sa * 0.64],
          [ca * 0.66, -0.04, sa * 0.66],
          [ca * 0.64, -0.22, sa * 0.64]
        ],
        [0.056, 0.048, 0.042, 0.036],
        8,
        goldUV,
        [1, 1, 1],
        0.92,
        5
      );
      // Hanging bronze pearl in dragon's mouth
      sDragons.addEllipsoid(ca * 0.64, -0.30, sa * 0.64, 0.038, 0.038, 0.038, 8, 6, () => [0.75, 0.75], [1, 0.96, 0.78], 0.96, 6);
    }

    // 4. Internal central inertial pendulum rod & 8 trigger arms
    const sPend = createMeshBuilder();
    sPend.addTaperedTube([[0, -0.62, 0], [0, 0.42, 0]], [0.068, 0.034], 12, brassUV, [1, 1, 1], 0.90, 5);
    sPend.addEllipsoid(0, 0.04, 0, 0.15, 0.18, 0.15, 12, 8, goldUV, [1, 1, 1], 0.94, 5);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      sPend.addTaperedTube([[0, 0.26, 0], [Math.cos(a) * 0.44, 0.26, Math.sin(a) * 0.44]], [0.016, 0.014], 6, brassUV, [1, 1, 1], 0.88, 6);
    }

    // 5. Mountain-engraved domed bronze lid & top finial
    const sLid = createMeshBuilder();
    sLid.addSurface(
      10,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = Math.sin(v * Math.PI * 0.5) * 0.40;
        const y = 0.78 - (1 - Math.cos(v * Math.PI * 0.5)) * 0.28;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      goldUV,
      [1, 1, 1],
      0.86,
      5,
      { thick: 0.022, metal: 0.75, uvFn: brassUV },
      true
    );
    sLid.addEllipsoid(0, 0.84, 0, 0.082, 0.075, 0.082, 10, 8, goldUV, [1, 1, 1], 0.96, 5);

    return {
      texCanvas: createHanSeismoscopeTextureAtlas(),
      pieces: [
        { id: 'base_toads', label: '① 八方承珠銅蟾蜍底座', initYaw: 1, initPitch: 0, ...sBase.finish() },
        { id: 'vessel', label: '② 精鑄酒尊形青銅儀腹', initYaw: 2, initPitch: 1, ...sVessel.finish() },
        { id: 'dragons', label: '③ 八方位含珠銅龍組', initYaw: 3, initPitch: 1, ...sDragons.finish() },
        { id: 'pendulum', label: '④ 中央都柱慣性擺與八道槓桿', initYaw: 1, initPitch: 2, ...sPend.finish() },
        { id: 'dome_lid', label: '⑤ 山紋篆刻穹頂銅蓋', initYaw: 2, initPitch: 1, ...sLid.finish() }
      ]
    };
  }
};
