import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createCyrusCylinderTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Baked Babylonian clay with Akkadian cuneiform rows
  const g1 = g.createLinearGradient(0, 0, 0, 512);
  g1.addColorStop(0, '#C89F72');
  g1.addColorStop(0.5, '#B5895D');
  g1.addColorStop(1, '#8E6642');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Horizontal ruled inscription lines & tiny wedge marks
  g.strokeStyle = 'rgba(70,46,24,0.45)';
  g.fillStyle = '#4A2F16';
  for (let y = 24; y < 500; y += 26) {
    g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(8, y); g.lineTo(504, y); g.stroke();
    for (let x = 18; x < 496; x += 20) {
      const k = (x + y) % 3;
      g.beginPath();
      if (k === 0) { g.moveTo(x, y - 16); g.lineTo(x + 8, y - 12); g.lineTo(x, y - 8); }
      else if (k === 1) { g.moveTo(x, y - 18); g.lineTo(x + 12, y - 14); g.lineTo(x + 2, y - 10); }
      else { g.moveTo(x + 2, y - 16); g.lineTo(x + 10, y - 16); g.lineTo(x + 6, y - 6); }
      g.closePath();
      g.fill();
    }
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Slightly darker lower clay band with fractures
  g.fillStyle = '#A67C52';
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = '#3E2610';
  g.lineWidth = 2;
  for (let y = 24; y < 500; y += 28) {
    g.beginPath(); g.moveTo(520, y); g.lineTo(1016, y); g.stroke();
    for (let x = 530; x < 1004; x += 22) {
      g.fillStyle = '#4A2F16';
      g.fillRect(x, y - 14, 10, 4);
      g.fillRect(x + 2, y - 18, 4, 12);
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Museum dark slate & brushed brass stand
  g.fillStyle = '#2B2E36';
  g.fillRect(0, 512, 512, 512);
  g.fillStyle = '#D9A434';
  g.fillRect(0, 768, 512, 256);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): End-cap terracotta clay rings
  const rg4 = g.createRadialGradient(768, 768, 24, 768, 768, 240);
  rg4.addColorStop(0, '#9E744B');
  rg4.addColorStop(0.7, '#C49A6C');
  rg4.addColorStop(1, '#7D5734');
  g.fillStyle = rg4;
  g.fillRect(512, 512, 512, 512);
  return c;
}

export const CYRUS_CYLINDER_ARTIFACT: ArtifactSpec = {
  id: 'cyrus_cylinder',
  polityId: 'persia_e2',
  era: 2,
  name: '居魯士圓柱泥文書',
  eraTag: 'ERA 2 · 前 539 年 · 古波斯巴比倫城',
  icon: '📜',
  material: '窯燒巴比倫陶土 × 阿卡德楔形文字 × 黃銅展架',
  desc: '波斯王居魯士大帝攻克新巴比倫後刻成嘅陶土圓柱銘文，宣稱尊重各地神祇並讓被流放族群返鄉重建聖所，係研究古代近東帝國治理宣傳嘅珍貴一手史料。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const script1UV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const script2UV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const slateUV: [number, number, number, number] = [0.02, 0.26, 0.48, 0.48];
    const brassUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.24];
    const endUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.75 + Math.cos(a) * v * 0.23, 0.25 + Math.sin(a) * v * 0.23];
    };

    // 1. Museum brass cradle & slate display plinth
    const sStand = createMeshBuilder();
    sStand.addBox(-0.92, 0.92, -0.78, -0.62, -0.44, 0.44, { all: slateUV }, [1, 1, 1], 0.30);
    ([-0.54, 0.54] as const).forEach((sx) => {
      sStand.addTaperedTube([[sx, -0.62, 0], [sx, -0.32, 0]], [0.036, 0.030], 8, () => [0.25, 0.12], [1, 1, 1], 0.94, 5);
      sStand.addTaperedTube(
        [[sx, -0.18, -0.28], [sx, -0.34, 0], [sx, -0.18, 0.28]],
        [0.026, 0.028, 0.026],
        8,
        () => [0.25, 0.12],
        [1, 1, 1],
        0.95,
        5
      );
    });

    // 2. Inner baked clay cylinder core
    const sCore = createMeshBuilder();
    sCore.addTaperedTube([[-0.88, 0.04, 0], [0, 0.04, 0], [0.88, 0.04, 0]], [0.26, 0.38, 0.26], 24, endUV, [1, 1, 1], 0.16, 4);

    // 3. Upper Akkadian cuneiform barrel shell (left/top half)
    const sUpper = createMeshBuilder();
    sUpper.addSurface(
      14,
      28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const x = -0.94 + v * 0.96;
        const t = (x + 0.94) / 1.88;
        const r = 0.28 + Math.sin(t * Math.PI) * 0.15;
        return [x, 0.04 + Math.cos(a) * r, Math.sin(a) * r];
      },
      script1UV,
      [1, 1, 1],
      0.18,
      5,
      { thick: 0.024, metal: 0.14, uvFn: script1UV },
      true
    );

    // 4. Lower edict cuneiform barrel shell (right half)
    const sLower = createMeshBuilder();
    sLower.addSurface(
      14,
      28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const x = -0.02 + v * 0.96;
        const t = (x + 0.94) / 1.88;
        const r = 0.28 + Math.sin(t * Math.PI) * 0.15;
        return [x, 0.04 + Math.cos(a) * r, Math.sin(a) * r];
      },
      script2UV,
      [1, 1, 1],
      0.18,
      5,
      { thick: 0.024, metal: 0.14, uvFn: script2UV },
      true
    );

    // 5. Tapered clay end-caps & stamped rim seals
    const sCaps = createMeshBuilder();
    ([-0.94, 0.94] as const).forEach((ex) => {
      sCaps.addEllipsoid(ex, 0.04, 0, 0.075, 0.275, 0.275, 18, 10, endUV, [1, 1, 1], 0.18, 5);
    });
    // Tiny brass label plate on front of plinth
    sCaps.addBox(-0.34, 0.34, -0.75, -0.64, 0.44, 0.47, { all: brassUV }, [1, 1, 1], 0.92, false);

    return {
      texCanvas: createCyrusCylinderTextureAtlas(),
      pieces: [
        { id: 'display_stand', label: '① 博物館黃銅弧形托架底座', initYaw: 1, initPitch: 0, ...sStand.finish() },
        { id: 'clay_core', label: '② 巴比倫窯燒陶土圓柱核心', initYaw: 2, initPitch: 1, ...sCore.finish() },
        { id: 'upper_script', label: '③ 上半部阿卡德楔形文字銘段', initYaw: 3, initPitch: 1, ...sUpper.finish() },
        { id: 'lower_script', label: '④ 下半部宗教寬容敕令銘段', initYaw: 1, initPitch: 2, ...sLower.finish() },
        { id: 'end_caps', label: '⑤ 兩端微斂印紋封口殘片', initYaw: 2, initPitch: 1, ...sCaps.finish() }
      ]
    };
  }
};
