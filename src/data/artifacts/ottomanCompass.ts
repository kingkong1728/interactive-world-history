import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createOttomanCompassTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): 32-point Portolan wind-rose compass card
  g.fillStyle = '#EFE1BE';
  g.fillRect(0, 0, 512, 512);
  const cx = 256, cy = 256;
  // Concentric compass ring border
  g.strokeStyle = '#1E4678';
  g.lineWidth = 10;
  g.beginPath(); g.arc(cx, cy, 232, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#B88424';
  g.lineWidth = 4;
  g.beginPath(); g.arc(cx, cy, 212, 0, Math.PI * 2); g.stroke();
  // 32 rhumb rays
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    g.strokeStyle = i % 8 === 0 ? '#9E1E1A' : i % 4 === 0 ? '#184A84' : 'rgba(60,44,24,0.38)';
    g.lineWidth = i % 8 === 0 ? 4 : 1.8;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(a) * 212, cy + Math.sin(a) * 212);
    g.stroke();
  }
  // 8-point cardinal star petals
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const len = i % 2 === 0 ? 176 : 118;
    g.save();
    g.translate(cx, cy);
    g.rotate(a);
    g.fillStyle = i === 0 ? '#B8221A' : i % 2 === 0 ? '#163D6B' : '#C9962C';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(len, 0); g.lineTo(26, -20); g.closePath(); g.fill();
    g.fillStyle = '#F5E7C6';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(len, 0); g.lineTo(26, 20); g.closePath(); g.fill();
    g.restore();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Engraved red copper bowl & Iznik turquoise rim accent
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#E89D5A');
  g2.addColorStop(0.5, '#B8662E');
  g2.addColorStop(1, '#6E3614');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#1C8588';
  g.fillRect(512, 210, 512, 86);
  g.strokeStyle = '#F8D474';
  g.lineWidth = 6;
  g.strokeRect(520, 218, 496, 70);
  for (let x = 544; x < 1000; x += 48) {
    g.beginPath(); g.arc(x, 253, 18, 0, Math.PI * 2); g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Imperial Sultan Tughra calligraphic brass lid
  const rg3 = g.createRadialGradient(256, 768, 24, 256, 768, 256);
  rg3.addColorStop(0, '#FBE28A');
  rg3.addColorStop(0.6, '#C89228');
  rg3.addColorStop(1, '#784E10');
  g.fillStyle = rg3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#4A2B08';
  g.lineWidth = 10;
  g.beginPath(); g.arc(256, 768, 224, 0, Math.PI * 2); g.stroke();
  // Stylized tughra arcs & vertical strokes
  g.strokeStyle = '#3B2006';
  g.lineWidth = 11;
  g.lineCap = 'round';
  g.beginPath(); g.arc(210, 770, 92, 0.35 * Math.PI, 1.55 * Math.PI); g.stroke();
  g.beginPath(); g.arc(224, 782, 62, 0.25 * Math.PI, 1.45 * Math.PI); g.stroke();
  [215, 250, 286].forEach((tx, idx) => {
    g.beginPath(); g.moveTo(tx, 775); g.lineTo(tx + idx * 6, 626 + idx * 14); g.stroke();
  });
  g.beginPath(); g.moveTo(154, 785); g.quadraticCurveTo(280, 756, 396, 804); g.stroke();

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Blued steel needle & gilded crescent brass
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#285296');
  g4.addColorStop(0.5, '#173262');
  g4.addColorStop(1, '#0C1A36');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.fillStyle = '#F5C754';
  g.fillRect(512, 512, 256, 512);
  return c;
}

export const OTTOMAN_COMPASS_ARTIFACT: ArtifactSpec = {
  id: 'ottoman_tughra_compass',
  polityId: 'ottoman_e4',
  era: 4,
  name: '鄂圖曼皮里雷斯古航海羅盤',
  eraTag: 'ERA 4 · 1513 CE · 鄂圖曼伊斯坦堡海事署',
  icon: '🌙',
  material: '雕花赤銅碗座 × 雙軸平衡環 × 蘇丹花押銅蓋',
  desc: '以十六世紀鄂圖曼海軍名將暨地圖學家皮里·雷斯命名嘅地中海遠洋羅盤：雙軸平衡環喺驚濤駭浪中保持水平，盒蓋刻有蘇丹華麗花押（Tughra）與新月徽飾。',
  camZDone: -4.35,
  camZWork: -5.15,
  build() {
    const roseUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.235, 0.75 + Math.sin(a) * v * 0.235];
    };
    const copperUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const tughraUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.235, 0.25 + Math.sin(a) * v * 0.235];
    };
    const goldUV = (): [number, number] => [0.60, 0.25];
    const blueUV = (): [number, number] => [0.88, 0.25];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]);
      }
      return pts;
    };

    // 1. Engraved red-copper bowl & octagonal pedestal base
    const sBowl = createMeshBuilder();
    sBowl.addSurface(
      12,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.24 + Math.sin(v * Math.PI * 0.5) * 0.48;
        const y = -0.34 + v * 0.36;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      copperUV,
      [1, 1, 1],
      0.86,
      5,
      { thick: 0.032, metal: 0.80, uvFn: copperUV },
      true
    );
    // Octagonal bottom foot
    sBowl.addTaperedTube([[0, -0.44, 0], [0, -0.32, 0]], [0.38, 0.30], 8, copperUV, [1, 1, 1], 0.88, 4);

    // 2. Twin anti-roll gimbal rings & brass trunnion pins
    const sGimbals = createMeshBuilder();
    sGimbals.addTaperedTube(mkCirclePts(0, 0.02, 0, 0.77, 36), Array(37).fill(0.026), 8, goldUV, [1, 1, 1], 0.94, 6);
    sGimbals.addTaperedTube(mkCirclePts(0, 0.04, 0, 0.65, 32), Array(33).fill(0.022), 8, copperUV, [1, 1, 1], 0.92, 6);
    // Trunnion pins on X and Z axes
    ([-0.74, 0.74] as const).forEach((px) => {
      sGimbals.addTaperedTube([[px - 0.06, 0.02, 0], [px + 0.06, 0.02, 0]], [0.026, 0.026], 8, goldUV, [1, 1, 1], 0.95, 5);
    });
    ([-0.68, 0.68] as const).forEach((pz) => {
      sGimbals.addTaperedTube([[0, 0.04, pz - 0.05], [0, 0.04, pz + 0.05]], [0.022, 0.022], 8, goldUV, [1, 1, 1], 0.95, 5);
    });

    // 3. 32-point Portolan wind-rose compass card
    const sRose = createMeshBuilder();
    sRose.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.61;
        return [Math.cos(a) * r, 0.02, Math.sin(a) * r];
      },
      roseUV,
      [1, 1, 1],
      0.24,
      6,
      { thick: 0.020, metal: 0.45, uvFn: () => [0.25, 0.75] },
      true
    );

    // 4. Blued-steel/gold compass needle & folding sighting vane
    const sNeedle = createMeshBuilder();
    // Central jewel pivot cap
    sNeedle.addTaperedTube([[0, 0.02, 0], [0, 0.14, 0]], [0.055, 0.036], 12, goldUV, [1, 1, 1], 0.96, 5);
    // North needle arm (gold-crimson pointer)
    sNeedle.addTaperedTube([[0, 0.095, 0], [0, 0.095, -0.52]], [[0.045, 0.016], [0.004, 0.004]], 6, goldUV, [1, 0.92, 0.68], 0.96, 5);
    // South needle arm (blued steel)
    sNeedle.addTaperedTube([[0, 0.095, 0], [0, 0.095, 0.48]], [[0.042, 0.016], [0.008, 0.006]], 6, blueUV, [1, 1, 1], 0.92, 5);
    // Folding brass sighting alidade arch on top rim
    sNeedle.addTaperedTube(
      [[-0.58, 0.06, 0], [-0.58, 0.24, 0], [-0.46, 0.28, 0]],
      [0.018, 0.016, 0.014],
      6,
      goldUV,
      [1, 1, 1],
      0.95,
      5
    );

    // 5. Hinged Sultan Tughra engraved brass lid & crescent finial (opened back ~70°)
    const sLid = createMeshBuilder();
    const tilt = 1.15;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const pivotZ = -0.68;
    const pivotY = 0.08;
    const lidPt = (lx: number, ly: number, lz: number): [number, number, number] => [
      lx,
      pivotY + ly * ct + lz * st,
      pivotZ - ly * st + lz * ct
    ];
    sLid.addSurface(
      10,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.68;
        const dome = (1 - v * v) * 0.12;
        return lidPt(Math.cos(a) * r, dome, Math.sin(a) * r + 0.68);
      },
      tughraUV,
      [1, 1, 1],
      0.92,
      6,
      { thick: 0.024, metal: 0.90, uvFn: tughraUV },
      true
    );
    // Crescent moon finial perched atop opened lid
    const cPts: [number, number, number][] = [];
    const cRad: number[] = [];
    for (let i = 0; i <= 14; i++) {
      const a = -Math.PI * 0.65 + (i / 14) * Math.PI * 1.3;
      cPts.push(lidPt(Math.sin(a) * 0.12, 0.24 + Math.cos(a) * 0.10, 0.68));
      cRad.push(0.014 + Math.sin((i / 14) * Math.PI) * 0.022);
    }
    sLid.addTaperedTube(cPts, cRad, 8, goldUV, [1, 0.96, 0.78], 0.96, 5);

    return {
      texCanvas: createOttomanCompassTextureAtlas(),
      pieces: [
        { id: 'bowl', label: '① 雕花赤銅航海碗座與八角底盤', initYaw: 1, initPitch: 0, ...sBowl.finish() },
        { id: 'gimbals', label: '② 雙軸防搖平衡環與銅耳軸', initYaw: 2, initPitch: 1, ...sGimbals.finish() },
        { id: 'wind_rose', label: '③ 三十二方位波特蘭星圖羅盤面', initYaw: 3, initPitch: 1, ...sRose.finish() },
        { id: 'needle_vane', label: '④ 藍鋼金尖磁針與折疊瞄準照準儀', initYaw: 1, initPitch: 2, ...sNeedle.finish() },
        { id: 'tughra_lid', label: '⑤ 蘇丹花押銅雕掀蓋與新月頂飾', initYaw: 2, initPitch: 1, ...sLid.finish() }
      ]
    };
  }
};
