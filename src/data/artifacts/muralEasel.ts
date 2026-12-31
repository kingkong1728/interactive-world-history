import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createMuralEaselAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1930;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 214748646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Warm varnished Mexican cedar & mahogany easel wood grain
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#7D4524');
  g1.addColorStop(0.5, '#623418');
  g1.addColorStop(1, '#44220E');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 14) {
    g.fillStyle = (x / 14) % 2 === 0 ? 'rgba(235,175,112,0.12)' : 'rgba(24,10,4,0.18)';
    g.fillRect(x, 0, 8, 512);
  }
  g.strokeStyle = '#381B0B';
  g.lineWidth = 8;
  g.strokeRect(18, 18, 476, 476);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Vibrant 1930s Mexican modernist mural study canvas
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#224C84');
  g2.addColorStop(0.55, '#D86C34');
  g2.addColorStop(1, '#F2C14E');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  // Stylized golden Aztec sun & radiating rays
  g.fillStyle = '#FCE17E';
  g.beginPath();
  g.arc(768, 165, 68, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#FCE17E';
  g.lineWidth = 6;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.beginPath();
    g.moveTo(768 + Math.cos(a) * 78, 165 + Math.sin(a) * 78);
    g.lineTo(768 + Math.cos(a) * 112, 165 + Math.sin(a) * 112);
    g.stroke();
  }
  // Geometric industrial gear & emerald maize / agave leaves
  g.fillStyle = '#2B7D56';
  g.beginPath();
  g.moveTo(548, 480);
  g.quadraticCurveTo(645, 290, 768, 480);
  g.closePath();
  g.fill();
  g.fillStyle = '#9E2B25';
  g.beginPath();
  g.moveTo(735, 480);
  g.quadraticCurveTo(860, 260, 995, 480);
  g.closePath();
  g.fill();
  g.strokeStyle = '#1E1A16';
  g.lineWidth = 10;
  g.strokeRect(528, 16, 480, 480);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Oil-stained palette with colorful paint mounds
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#D4A86E');
  g3.addColorStop(1, '#9E713B');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let i = 0; i < 200; i++) {
    g.fillStyle = 'rgba(72,42,14,0.10)';
    g.fillRect(rand() * 512, 512 + rand() * 512, 14, 4);
  }
  // Bright oil pigment blobs along palette edge
  const blobs: [number, number, string][] = [
    [110, 620, '#D4322A'],
    [205, 588, '#F2BE3E'],
    [310, 598, '#2864B4'],
    [400, 650, '#2E8856'],
    [388, 760, '#F5F2EA']
  ];
  blobs.forEach(([bx, by, col]) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(bx, by, 38, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(30,20,12,0.45)';
    g.lineWidth = 4;
    g.stroke();
  });

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Brass clamps & brush bristles
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#F8DE82');
  g4.addColorStop(0.5, '#CFA034');
  g4.addColorStop(1, '#845B18');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#3E290A';
  g.lineWidth = 8;
  g.strokeRect(532, 532, 472, 472);

  return c;
}

export const MURAL_EASEL_ARTIFACT: ArtifactSpec = {
  id: 'mural_easel',
  polityId: 'mx_e6',
  era: 6,
  name: '1930s 墨西哥壁畫運動大師木製畫架',
  eraTag: 'ERA 6 · 1930s · 墨西哥城科約阿坎畫室',
  icon: '🎨',
  material: '墨西哥紅杉木 A 字畫架 × 現代壁畫草圖油布 × 礦彩調色盤',
  desc: '見證二十世紀墨西哥公共壁畫運動同「藍房子」畫室創作嘅紅杉木 A 字畫架：連同表現阿茲特克太陽、玉米農耕與工業力量嘅畫布草圖及油彩調色盤，把拉美本土記憶畫成世界語言。',
  camZDone: -5.05,
  camZWork: -5.85,
  build() {
    const woodUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const woodRect: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const canvasUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const paletteUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const brassRect: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    // 1. Cedar A-frame tripod studio easel legs & central mast
    const sFrame = createMeshBuilder();
    // Front A-frame twin legs tilting slightly backward
    ([-1, 1] as const).forEach((sx) => {
      sFrame.addTaperedTube(
        [[sx * 0.56, -0.94, 0.24], [sx * 0.07, 0.94, -0.14]],
        [0.044, 0.036],
        8,
        woodUV,
        [1, 1, 1],
        0.24,
        5
      );
    });
    // Rear prop leg extending backward
    sFrame.addTaperedTube([[0, 0.82, -0.14], [0, -0.94, -0.68]], [0.040, 0.044], 8, woodUV, [1, 1, 1], 0.24, 5);
    // Central vertical mast rail & lower crossbar
    sFrame.addTaperedTube([[0, -0.68, 0.16], [0, 0.98, -0.15]], [0.038, 0.034], 8, woodUV, [1, 1, 1], 0.26, 5);
    sFrame.addBox(-0.44, 0.44, -0.66, -0.58, 0.12, 0.18, { all: woodRect }, [1, 1, 1], 0.26);

    // 2. Adjustable canvas ledge tray & brass wing-nut clamps
    const sLedge = createMeshBuilder();
    sLedge.addBox(-0.62, 0.62, -0.28, -0.20, 0.02, 0.24, { all: woodRect }, [1, 1, 1], 0.28);
    sLedge.addBox(-0.62, 0.62, -0.20, -0.13, 0.19, 0.24, { all: woodRect }, [1, 1, 1], 0.28, false);
    // Top canvas clamp & brass wing-nuts
    sLedge.addBox(-0.16, 0.16, 0.68, 0.78, -0.14, -0.02, { all: brassRect }, [1, 1, 1], 0.90);
    sLedge.addEllipsoid(0, -0.24, 0.25, 0.055, 0.035, 0.025, 8, 6, brassUV, [1, 1, 1], 0.92, 5);

    // 3. Framed 1930s Mexican modernist mural study canvas resting on ledge
    const sCanvas = createMeshBuilder();
    sCanvas.addSurface(
      12,
      14,
      (u, v) => {
        const x = (u - 0.5) * 1.06;
        const y = -0.19 + v * 0.88;
        const z = 0.07 - v * 0.16;
        return [x, y, z];
      },
      canvasUV,
      [1, 1, 1],
      0.18,
      4,
      { thick: 0.042, metal: 0.22, uvFn: woodUV },
      false
    );
    // Cedar frame border bars around canvas
    sCanvas.addTaperedTube(
      [[-0.54, -0.20, 0.08], [0.54, -0.20, 0.08], [0.54, 0.70, -0.09], [-0.54, 0.70, -0.09], [-0.54, -0.20, 0.08]],
      [0.026, 0.026, 0.026, 0.026, 0.026],
      8,
      woodUV,
      [1, 1, 1],
      0.28,
      6
    );

    // 4. Kidney-shaped hardwood artist palette mounted on right easel ledge
    const sPalette = createMeshBuilder();
    sPalette.addSurface(
      8,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const lobe = 1 + 0.16 * Math.sin(a * 2 + 0.5);
        const lx = Math.cos(a) * v * 0.30 * lobe;
        const lz = Math.sin(a) * v * 0.22 * lobe;
        return [0.46 + lx, -0.18 + lz * 0.15, 0.24 + lz];
      },
      paletteUV,
      [1, 1, 1],
      0.24,
      6,
      { thick: 0.024, metal: 0.22, uvFn: woodUV },
      false
    );

    // 5. Studio oil brushes & brass paint tube resting on tray
    const sBrushes = createMeshBuilder();
    (
      [
        [[-0.46, -0.18, 0.14], [-0.14, 0.22, 0.18], 0.015],
        [[-0.36, -0.18, 0.16], [-0.08, 0.18, 0.21], 0.013],
        [[-0.24, -0.18, 0.15], [-0.02, 0.15, 0.19], 0.012]
      ] as [[number, number, number], [number, number, number], number][]
    ).forEach(([p0, p1, rad], idx) => {
      sBrushes.addTaperedTube([p0, p1], [rad, rad * 0.6], 8, woodUV, [0.95, 0.85, 0.78], 0.28, 5);
      // Brass ferrule & pigment-tipped bristles
      const bx = p1[0] + (p1[0] - p0[0]) * 0.18;
      const by = p1[1] + (p1[1] - p0[1]) * 0.18;
      const bz = p1[2] + (p1[2] - p0[2]) * 0.18;
      sBrushes.addTaperedTube([p1, [bx, by, bz]], [rad * 0.75, rad * 0.18], 8, brassUV, idx === 0 ? [0.85, 0.22, 0.20] : idx === 1 ? [0.18, 0.45, 0.78] : [0.92, 0.74, 0.24], 0.32, 5);
    });
    // Brass paint tube lying on left tray
    sBrushes.addTaperedTube([[-0.52, -0.16, 0.16], [-0.34, -0.16, 0.18]], [0.030, 0.022], 10, brassUV, [0.92, 0.34, 0.28], 0.78, 5);

    return {
      texCanvas: createMuralEaselAtlas(),
      pieces: [
        { id: 'aframe_tripod', label: '① 紅杉木 A 字三角畫架與立柱', initYaw: 1, initPitch: 0, ...sFrame.finish() },
        { id: 'ledge_support', label: '② 可調式托畫橫木與黃銅夾扣', initYaw: 2, initPitch: 1, ...sLedge.finish() },
        { id: 'mural_canvas', label: '③ 太陽玉米壁畫草圖油彩畫布', initYaw: 3, initPitch: 1, ...sCanvas.finish() },
        { id: 'palette_tray', label: '④ 礦物顏料硬木調色盤', initYaw: 1, initPitch: 2, ...sPalette.finish() },
        { id: 'paint_brushes', label: '⑤ 黃銅箍畫筆組與油畫顏料管', initYaw: 2, initPitch: 1, ...sBrushes.finish() }
      ]
    };
  }
};
