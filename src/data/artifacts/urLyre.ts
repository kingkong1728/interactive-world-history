import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createUrLyreTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Cedarwood soundbox with shell & lapis mosaic inlay
  g.fillStyle = '#4E2C14';
  g.fillRect(0, 0, 512, 512);
  // Warm wood grain bands
  for (let y = 0; y < 512; y += 16) {
    g.fillStyle = (y / 16) % 2 === 0 ? '#5C3518' : '#452510';
    g.fillRect(0, y, 512, 14);
  }
  // Outer lapis, red limestone & ivory-shell triangle mosaic borders
  const borderY = [18, 466];
  borderY.forEach((by) => {
    for (let x = 16; x < 496; x += 24) {
      g.fillStyle = (x / 24) % 3 === 0 ? '#1C4496' : (x / 24) % 3 === 1 ? '#C84430' : '#F2E7CF';
      g.fillRect(x, by, 20, 26);
      g.strokeStyle = '#E5B23E';
      g.lineWidth = 2;
      g.strokeRect(x, by, 20, 26);
    }
  });
  // Central narrative frieze panels (shell figures motif on dark bitumen)
  g.fillStyle = '#181412';
  g.fillRect(36, 72, 440, 368);
  g.strokeStyle = '#E8B848';
  g.lineWidth = 6;
  g.strokeRect(36, 72, 440, 368);
  for (let row = 0; row < 3; row++) {
    const ry = 88 + row * 116;
    g.strokeStyle = '#D9B166';
    g.lineWidth = 3;
    g.strokeRect(52, ry, 408, 100);
    for (let k = 0; k < 5; k++) {
      const fx = 92 + k * 80;
      g.fillStyle = '#F2E5C8';
      g.beginPath();
      g.arc(fx, ry + 34, 13, 0, Math.PI * 2);
      g.fill();
      g.fillRect(fx - 14, ry + 50, 28, 36);
      g.fillStyle = '#C9A255';
      g.beginPath();
      g.arc(fx + 20, ry + 58, 9, 0, Math.PI * 2);
      g.fill();
    }
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Hammered Sumerian gold leaf for bull head & frame bands
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#FFF1B6');
  g2.addColorStop(0.45, '#E4AD34');
  g2.addColorStop(1, '#9E6814');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = 'rgba(255,244,200,0.08)';
  for (let i = 0; i < 280; i++) {
    g.beginPath();
    g.arc(512 + ((i * 73) % 512), (i * 41) % 512, 3 + (i % 6), 0, Math.PI * 2);
    g.fill();
  }
  // Fine gold filigree rings
  g.strokeStyle = 'rgba(110,66,10,0.34)';
  g.lineWidth = 3;
  for (let x = 544; x < 1000; x += 48) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Deep lapis lazuli curls with golden pyrite flecks
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#1A45A6');
  g3.addColorStop(0.55, '#12327D');
  g3.addColorStop(1, '#0A1E52');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  // Sculpted beard spiral curls
  for (let r = 0; r < 10; r++) {
    for (let col = 0; col < 10; col++) {
      const cx = 26 + col * 51;
      const cy = 538 + r * 51;
      g.strokeStyle = '#3872E0';
      g.lineWidth = 3.5;
      g.beginPath(); g.arc(cx, cy, 18, 0.1 * Math.PI, 1.85 * Math.PI); g.stroke();
      g.strokeStyle = '#061233';
      g.lineWidth = 2;
      g.beginPath(); g.arc(cx, cy, 10, 0, Math.PI * 1.6); g.stroke();
    }
  }
  // Tiny pyrite gold flecks
  g.fillStyle = '#F7D472';
  for (let i = 0; i < 120; i++) {
    g.fillRect((i * 89) % 512, 512 + ((i * 67) % 512), 3, 3);
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Silver/gold bands & ivory tuning toggles
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#E8ECF2');
  g4.addColorStop(0.5, '#C4CBD6');
  g4.addColorStop(1, '#7D8796');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  for (let y = 512; y < 1024; y += 64) {
    g.fillStyle = y % 128 === 0 ? '#E5B442' : '#1E469C';
    g.fillRect(512, y, 512, 14);
  }
  return c;
}

export const UR_LYRE_ARTIFACT: ArtifactSpec = {
  id: 'ur_lyre',
  polityId: 'sumer_e1',
  era: 1,
  name: '烏爾金牛首里拉琴',
  eraTag: 'ERA 1 · 前 2550 年 · 兩河烏爾王陵',
  icon: '📜',
  material: '雪松木鑲貝殼 × 錘揲黃金牛首 × 青金石長鬚',
  desc: '出土自兩河烏爾王陵嘅王室大里拉琴（約前 2550 年），係人類現存最古老嘅高級撥弦樂器之一，見證蘇美宮廷樂舞、跨區青金石貿易同早期敘事藝術。',
  camZDone: -4.85,
  camZWork: -5.65,
  build() {
    const soundboxUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const goldUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const lapisUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const silverUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];
    const goldBack = { thick: 0.022, metal: 0.92, uvFn: goldUV };

    // 1. Cedarwood soundbox inlaid with shell & lapis mosaic
    const sBox = createMeshBuilder();
    sBox.addBox(-0.62, 0.48, -0.78, -0.18, -0.18, 0.18, {
      front: soundboxUV,
      back: soundboxUV,
      side: [0.04, 0.54, 0.24, 0.96],
      top: [0.54, 0.54, 0.96, 0.96],
      bot: [0.04, 0.54, 0.46, 0.62]
    }, [1, 1, 1], 0.36);
    // Gold base runner trim
    sBox.addBox(-0.64, 0.50, -0.82, -0.76, -0.20, 0.20, { all: [0.54, 0.54, 0.94, 0.94] }, [1, 1, 1], 0.92, false);

    // 2. Hammered gold bull head & curved horns mounted on right prow (+X)
    const sBull = createMeshBuilder();
    // Main bull skull / snout protruding along +X
    sBull.addTaperedTube(
      [
        [0.44, -0.44, 0],
        [0.64, -0.46, 0],
        [0.82, -0.49, 0],
        [0.94, -0.52, 0]
      ],
      [[0.16, 0.18], [0.145, 0.16], [0.11, 0.125], [0.075, 0.085]],
      14,
      goldUV,
      [1, 1, 1],
      0.95,
      4
    );
    // Lapis eyes on either side
    ([-1, 1] as const).forEach((s) => {
      sBull.addEllipsoid(0.66, -0.39, s * 0.13, 0.040, 0.030, 0.025, 10, 8, lapisUV, [1, 1, 1], 0.65, 5);
      // Curved golden horns sweeping forward & up
      sBull.addTaperedTube(
        [
          [0.58, -0.30, s * 0.10],
          [0.64, -0.14, s * 0.18],
          [0.72, -0.02, s * 0.19],
          [0.74, 0.06, s * 0.13]
        ],
        [0.040, 0.032, 0.020, 0.008],
        10,
        goldUV,
        [1, 1, 1],
        0.96,
        5
      );
      // Sculpted bull ears
      sBull.addEllipsoid(0.55, -0.34, s * 0.18, 0.035, 0.022, 0.055, 8, 6, goldUV, [1, 1, 1], 0.94, 5);
    });

    // 3. Lapis lazuli curled beard & front shell plaque
    const sBeard = createMeshBuilder();
    sBeard.addSurface(
      12,
      10,
      (u, v) => {
        const z = (u - 0.5) * 0.24 * (1 - v * 0.35);
        const y = -0.52 - v * 0.30;
        const x = 0.80 - v * 0.08 + Math.sin(u * Math.PI) * 0.055;
        return [x, y, z];
      },
      lapisUV,
      [1, 1, 1],
      0.62,
      4,
      { thick: 0.035, metal: 0.52, uvFn: lapisUV },
      false
    );
    // Decorative gold-rimmed lapis collar plate under chin
    sBeard.addBox(0.46, 0.62, -0.76, -0.36, -0.19, 0.19, {
      front: [0.02, 0.02, 0.48, 0.48],
      back: [0.02, 0.02, 0.48, 0.48],
      side: [0.02, 0.52, 0.48, 0.98],
      top: [0.52, 0.52, 0.96, 0.96],
      bot: [0.52, 0.52, 0.96, 0.96]
    }, [1, 1, 1], 0.58);

    // 4. Twin upright cedar/gold frame arms & silver-banded crossbar yoke
    const sFrame = createMeshBuilder();
    // Rear upright (-X)
    sFrame.addTaperedTube([[-0.50, -0.20, 0], [-0.54, 0.38, 0], [-0.52, 0.96, 0]], [0.052, 0.048, 0.046], 10, goldUV, [1, 1, 1], 0.90, 4);
    // Front upright (+X)
    sFrame.addTaperedTube([[0.36, -0.20, 0], [0.42, 0.38, 0], [0.44, 0.96, 0]], [0.052, 0.048, 0.046], 10, goldUV, [1, 1, 1], 0.90, 4);
    // Decorative lapis bands on uprights
    [0.10, 0.46, 0.78].forEach((by) => {
      sFrame.addTaperedTube([[-0.53, by - 0.04, 0], [-0.53, by + 0.04, 0]], [0.058, 0.058], 10, lapisUV, [1, 1, 1], 0.62, 5);
      sFrame.addTaperedTube([[0.41, by - 0.04, 0], [0.41, by + 0.04, 0]], [0.058, 0.058], 10, lapisUV, [1, 1, 1], 0.62, 5);
    });
    // Silver-plated horizontal crossbar yoke
    sFrame.addTaperedTube([[-0.70, 0.90, 0], [-0.04, 0.90, 0], [0.60, 0.90, 0]], [0.044, 0.046, 0.044], 12, silverUV, [1, 1, 1], 0.92, 4);
    ([-0.72, 0.62] as const).forEach((cx) => {
      sFrame.addEllipsoid(cx, 0.90, 0, 0.055, 0.055, 0.055, 10, 8, goldUV, [1, 1, 1], 0.95, 5);
    });

    // 5. Eight golden gut strings, tuning toggles & bridge
    const sStrings = createMeshBuilder();
    // Wooden/gold string bridge bar on top of soundbox
    sStrings.addBox(-0.42, 0.28, -0.22, -0.14, -0.055, 0.055, { all: [0.54, 0.54, 0.96, 0.96] }, [1, 1, 1], 0.90, false);
    for (let i = 0; i < 8; i++) {
      const sx = -0.36 + i * 0.088;
      sStrings.addTaperedTube([[sx, -0.16, 0], [sx, 0.88, 0]], [0.008, 0.008], 6, goldUV, [1, 0.95, 0.78], 0.96, 6);
      // Tuning collar toggle on top yoke
      sStrings.addTaperedTube([[sx, 0.87, -0.06], [sx, 0.94, 0.08]], [0.015, 0.012], 6, silverUV, [1, 1, 1], 0.82, 6);
    }
    // Decorative soundboard rosette plate
    sStrings.addSurface(
      4,
      14,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.09;
        return [-0.07 + Math.cos(a) * r, -0.48 + Math.sin(a) * r, 0.19];
      },
      goldUV,
      [1, 1, 1],
      0.94,
      5,
      goldBack,
      false
    );

    return {
      texCanvas: createUrLyreTextureAtlas(),
      pieces: [
        { id: 'soundbox', label: '① 鑲嵌貝殼青金石共鳴木箱', initYaw: 1, initPitch: 0, ...sBox.finish() },
        { id: 'bull_head', label: '② 黃金鑄造公牛首與彎角', initYaw: 2, initPitch: 1, ...sBull.finish() },
        { id: 'lapis_beard', label: '③ 青金石螺旋長鬚與胸飾板', initYaw: 3, initPitch: 1, ...sBeard.finish() },
        { id: 'frame_arms', label: '④ 雙立柱與包銀橫樑琴架', initYaw: 1, initPitch: 2, ...sFrame.finish() },
        { id: 'strings', label: '⑤ 八弦金絲琴弦與共鳴琴橋', initYaw: 2, initPitch: 1, ...sStrings.finish() }
      ]
    };
  }
};
