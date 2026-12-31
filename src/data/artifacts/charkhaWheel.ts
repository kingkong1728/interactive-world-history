import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createCharkhaTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Warm hand-rubbed teakwood grain
  g.fillStyle = '#7A4922';
  g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 12) {
    g.fillStyle = (y / 12) % 3 === 0 ? '#8C5629' : (y / 12) % 3 === 1 ? '#6A3D1B' : '#7C4B24';
    g.fillRect(0, y, 512, 11);
    g.fillStyle = 'rgba(42,20,6,0.22)';
    g.fillRect(0, y + 10, 512, 1.5);
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Rich dark rosewood wheel rim & saffron accent stripe
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#5E3218');
  g2.addColorStop(0.5, '#4A2410');
  g2.addColorStop(1, '#321608');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#E0822C';
  g.fillRect(512, 224, 512, 26);
  g.fillStyle = '#F2EFE6';
  g.fillRect(512, 250, 512, 20);
  g.fillStyle = '#2B7A3F';
  g.fillRect(512, 270, 512, 26);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Hand-spun snowy khadi cotton yarn
  g.fillStyle = '#F6F2E8';
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(182,172,150,0.58)';
  g.lineWidth = 4;
  for (let y = 516; y < 1024; y += 10) {
    g.beginPath();
    g.moveTo(0, y);
    g.quadraticCurveTo(256, y + ((y % 20) - 10) * 0.6, 512, y);
    g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Brushed steel spindle & forged brass fittings
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#DCE2EC');
  g4.addColorStop(0.5, '#9AA4B2');
  g4.addColorStop(1, '#5C6573');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.fillStyle = '#D9A234';
  g.fillRect(512, 768, 512, 256);
  return c;
}

export const CHARKHA_WHEEL_ARTIFACT: ArtifactSpec = {
  id: 'charkha_wheel',
  polityId: 'in_e6',
  era: 6,
  name: '卡迪手工木製手搖紡車',
  eraTag: 'ERA 6 · 1930 CE · 印度薩巴爾馬蒂工坊',
  icon: '🛞',
  material: '榫卯柚木框架 × 十二輻木飛輪 × 精鋼紡錘棉紗',
  desc: '甘地推動非暴力不合作與「自產自用」（Swadeshi）運動嘅經典象徵：鼓勵印度民眾親手紡織卡迪棉布，抵制殖民進口紡織品，連起跨階層同族群嘅獨立記憶。',
  camZDone: -5.05,
  camZWork: -5.85,
  build() {
    const teakUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const roseUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const cottonUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const steelUV = (): [number, number] => [0.75, 0.36];
    const brassUV = (): [number, number] => [0.75, 0.14];

    const mkWheelPts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Mortise-and-tenon teak base frame
    const sBase = createMeshBuilder();
    // Long side rails
    sBase.addBox(-1.02, 0.96, -0.58, -0.44, -0.28, -0.14, { all: teakUV }, [1, 1, 1], 0.25);
    sBase.addBox(-1.02, 0.96, -0.58, -0.44, 0.14, 0.28, { all: teakUV }, [1, 1, 1], 0.25);
    // Cross stretchers
    [-0.90, -0.28, 0.44, 0.86].forEach((cx) => {
      sBase.addBox(cx - 0.08, cx + 0.08, -0.57, -0.45, -0.18, 0.18, { all: teakUV }, [1, 1, 1], 0.25);
    });
    // Small base feet pads
    [-0.90, 0.84].forEach((fx) => {
      ([-0.21, 0.21] as const).forEach((fz) => {
        sBase.addBox(fx - 0.09, fx + 0.09, -0.66, -0.58, fz - 0.08, fz + 0.08, { all: [0.54, 0.54, 0.94, 0.94] }, [1, 1, 1], 0.22, false);
      });
    });

    // 2. Twin main wheel uprights & spindle mounting posts
    const sUp = createMeshBuilder();
    // Tall main wheel posts (+X side)
    ([-0.21, 0.21] as const).forEach((uz) => {
      sUp.addBox(0.32, 0.46, -0.46, 0.26, uz - 0.055, uz + 0.055, { all: teakUV }, [1, 1, 1], 0.28);
      // Angled front brace
      sUp.addTaperedTube([[0.12, -0.46, uz], [0.38, -0.02, uz]], [0.032, 0.028], 8, () => [0.24, 0.74], [1, 1, 1], 0.28, 5);
    });
    // Short spindle posts (-X side)
    ([-0.19, 0.19] as const).forEach((uz) => {
      sUp.addBox(-0.88, -0.76, -0.46, -0.04, uz - 0.048, uz + 0.048, { all: teakUV }, [1, 1, 1], 0.28);
    });
    // Brass axle bearings
    sUp.addTaperedTube([[0.39, 0.16, -0.26], [0.39, 0.16, 0.26]], [0.034, 0.034], 10, brassUV, [1, 1, 1], 0.94, 5);

    // 3. Twelve-spoke handcrafted wooden flywheel & crank handle
    const sWheel = createMeshBuilder();
    const wx = 0.39, wy = 0.16, wr = 0.58;
    // Outer twin rims (grooved wheel effect)
    ([-0.065, 0.065] as const).forEach((wz) => {
      sWheel.addTaperedTube(mkWheelPts(wx, wy, wz, wr, 36), Array(37).fill([0.042, 0.036]), 8, roseUV, [1, 1, 1], 0.36, 6);
    });
    // Wooden hub barrel
    sWheel.addTaperedTube([[wx, wy, -0.14], [wx, wy, 0.14]], [0.095, 0.095], 12, roseUV, [1, 1, 1], 0.36, 5);
    // 12 radial spokes
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const sideZ = i % 2 === 0 ? 0.055 : -0.055;
      sWheel.addTaperedTube(
        [[wx, wy, sideZ * 0.6], [wx + Math.cos(a) * wr, wy + Math.sin(a) * wr, sideZ]],
        [0.022, 0.018],
        6,
        () => [0.24, 0.74],
        [1, 1, 1],
        0.30,
        6
      );
    }
    // Hand crank arm + wooden knob handle on +Z side
    sWheel.addTaperedTube([[wx, wy, 0.16], [wx + 0.24, wy - 0.14, 0.24]], [0.026, 0.024], 8, brassUV, [1, 1, 1], 0.92, 5);
    sWheel.addTaperedTube([[wx + 0.24, wy - 0.14, 0.24], [wx + 0.24, wy - 0.14, 0.44]], [0.034, 0.030], 10, roseUV, [1, 1, 1], 0.34, 5);

    // 4. Twin-ply hand-spun cotton drive cord looping wheel to spindle
    const sBelt = createMeshBuilder();
    const pulleyX = -0.82, pulleyY = -0.16, pulleyR = 0.068;
    // Upper tangent cord
    sBelt.addTaperedTube([[pulleyX, pulleyY + pulleyR, 0], [wx, wy + wr - 0.02, 0]], [0.010, 0.010], 6, cottonUV, [1, 1, 1], 0.14, 6);
    // Lower tangent cord
    sBelt.addTaperedTube([[pulleyX, pulleyY - pulleyR, 0], [wx, wy - wr + 0.02, 0]], [0.010, 0.010], 6, cottonUV, [1, 1, 1], 0.14, 6);
    // Loop wraps around flywheel and spindle pulley
    sBelt.addTaperedTube(mkWheelPts(wx, wy, 0, wr - 0.015, 24), Array(25).fill(0.011), 6, cottonUV, [1, 1, 1], 0.14, 6);
    sBelt.addTaperedTube(mkWheelPts(pulleyX, pulleyY, 0, pulleyR, 16), Array(17).fill(0.012), 6, cottonUV, [1, 1, 1], 0.14, 6);

    // 5. Steel spindle, snowy khadi cotton yarn cone & raw cotton roll
    const sSpindle = createMeshBuilder();
    // Steel spindle shaft
    sSpindle.addTaperedTube([[-0.82, -0.16, -0.28], [-0.82, -0.16, 0.42]], [0.016, 0.008], 8, steelUV, [1, 1, 1], 0.94, 5);
    // Small grooved drive whorl pulley
    sSpindle.addTaperedTube([[-0.82, -0.16, -0.04], [-0.82, -0.16, 0.04]], [0.072, 0.072], 12, brassUV, [1, 1, 1], 0.90, 5);
    // Wound white khadi cotton yarn cop on spindle tip
    sSpindle.addEllipsoid(-0.82, -0.16, 0.24, 0.068, 0.068, 0.145, 14, 10, cottonUV, [1, 1, 1], 0.12, 5);
    // Raw fluffy cotton roll resting on base stretcher
    sSpindle.addEllipsoid(-0.28, -0.37, 0, 0.18, 0.085, 0.095, 12, 8, cottonUV, [1, 1, 1], 0.10, 5);

    return {
      texCanvas: createCharkhaTextureAtlas(),
      pieces: [
        { id: 'base_frame', label: '① 榫卯柚木底座與折疊托架', initYaw: 1, initPitch: 0, ...sBase.finish() },
        { id: 'uprights', label: '② 雙側立柱與紡錘木支架', initYaw: 2, initPitch: 1, ...sUp.finish() },
        { id: 'flywheel', label: '③ 十二輻手工木製大飛輪與搖柄', initYaw: 3, initPitch: 1, ...sWheel.finish() },
        { id: 'drive_belt', label: '④ 雙股手工棉線傳動繩環', initYaw: 1, initPitch: 2, ...sBelt.finish() },
        { id: 'spindle_yarn', label: '⑤ 精鋼紡錘、雪白卡迪棉紗團與原棉卷', initYaw: 2, initPitch: 1, ...sSpindle.finish() }
      ]
    };
  }
};
