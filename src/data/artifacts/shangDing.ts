import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createShangDingTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Patinated Shang bronze with taotie mask & cloud-thunder frieze
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#5A7F6E');
  g1.addColorStop(0.5, '#3E5E50');
  g1.addColorStop(1, '#2B3E36');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Leiwen meander border top & bottom
  g.strokeStyle = '#9BC2A8';
  g.lineWidth = 4;
  for (let x = 16; x < 496; x += 32) {
    g.strokeRect(x, 22, 22, 22);
    g.strokeRect(x + 5, 27, 12, 12);
    g.strokeRect(x, 466, 22, 22);
    g.strokeRect(x + 5, 471, 12, 12);
  }
  // Stylized Taotie animal mask eyes & brows
  g.strokeStyle = '#C9B178';
  g.lineWidth = 10;
  g.strokeRect(46, 94, 420, 324);
  [-1, 1].forEach((side) => {
    const ex = 256 + side * 96;
    g.fillStyle = '#E0C886';
    g.beginPath(); g.ellipse(ex, 240, 44, 28, side * 0.14, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#24352E';
    g.beginPath(); g.arc(ex, 240, 14, 0, Math.PI * 2); g.fill();
    // Swirling horned eyebrow
    g.strokeStyle = '#C9B178';
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(256 + side * 24, 198);
    g.quadraticCurveTo(ex, 134, ex + side * 78, 178);
    g.stroke();
  });
  // Central ridge flange
  g.fillStyle = '#B89E62';
  g.fillRect(246, 84, 20, 344);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Aged dark bronze & verdigris speckles
  g.fillStyle = '#364F45';
  g.fillRect(512, 0, 512, 512);
  for (let i = 0; i < 240; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(130,192,162,0.16)' : 'rgba(196,172,112,0.14)';
    g.beginPath(); g.arc(512 + ((i * 79) % 512), (i * 53) % 512, 6 + (i % 12), 0, Math.PI * 2); g.fill();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Archaic Shang bronze inscription plaque (jinwen)
  g.fillStyle = '#2F463D';
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#D1BA7D';
  g.lineWidth = 8;
  g.strokeRect(32, 544, 448, 448);
  g.fillStyle = '#E5CF8E';
  g.font = '700 84px serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('商', 176, 680);
  g.fillText('鼎', 336, 680);
  g.fillText('王', 176, 856);
  g.fillText('寶', 336, 856);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Burnished antique rim & handle bronze
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#BFA668');
  g4.addColorStop(0.5, '#7F7852');
  g4.addColorStop(1, '#3E564B');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = 'rgba(40,56,48,0.45)';
  g.lineWidth = 6;
  for (let y = 528; y < 1024; y += 36) g.strokeRect(528, y, 480, 18);
  return c;
}

export const SHANG_DING_ARTIFACT: ArtifactSpec = {
  id: 'shang_ding',
  polityId: 'shang_e1',
  era: 1,
  name: '殷商饕餮紋青銅方鼎',
  eraTag: 'ERA 1 · 前 1200 年 · 殷商安陽殷墟',
  icon: '🏺',
  material: '精鑄青銅 × 浮雕饕餮紋 × 殷商金文',
  desc: '商代王室宗廟重器，採用精密陶塊範法鑄成；四壁精雕饕餮獸面與雲雷紋，內壁銘刻早期華夏金文，象徵早期中華王權與禮制秩序。',
  camZDone: -4.65,
  camZWork: -5.45,
  build() {
    const faceUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const verdigrisUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const jinwenUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const rimUV: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];

    // 1. Four sturdy cylindrical beast legs
    const sLegs = createMeshBuilder();
    ([[-0.42, -0.28], [0.42, -0.28], [-0.42, 0.28], [0.42, 0.28]] as [number, number][]).forEach(([lx, lz]) => {
      sLegs.addTaperedTube([[lx, -0.86, lz], [lx, -0.56, lz], [lx, -0.24, lz]], [0.072, 0.088, 0.118], 12, verdigrisUV, [1, 1, 1], 0.72, 4);
      sLegs.addTaperedTube([[lx, -0.34, lz], [lx, -0.26, lz]], [0.125, 0.128], 12, (u, v) => [0.52 + u * 0.44, 0.04 + v * 0.40], [1, 1, 1], 0.78, 5);
    });
    // Flat bottom casting plate connecting legs
    sLegs.addBox(-0.56, 0.56, -0.28, -0.20, -0.40, 0.40, { all: rimUV }, [0.92, 0.92, 0.88], 0.70, false);

    // 2. Rectangular taotie-relief bronze belly
    const sBelly = createMeshBuilder();
    sBelly.addBox(-0.62, 0.62, -0.20, 0.42, -0.44, 0.44, {
      front: faceUV, back: faceUV, side: faceUV, top: rimUV, bot: rimUV
    }, [1, 1, 1], 0.76);
    // Corner flange ribs
    ([[-0.64, -0.46], [0.64, -0.46], [-0.64, 0.46], [0.64, 0.46]] as [number, number][]).forEach(([fx, fz]) => {
      sBelly.addBox(fx - 0.032, fx + 0.032, -0.20, 0.44, fz - 0.032, fz + 0.032, { all: rimUV }, [1, 1, 1], 0.84, false);
    });

    // 3. Twin upright squared loop handles & wide lip rim
    const sHandles = createMeshBuilder();
    sHandles.addBox(-0.70, 0.70, 0.42, 0.50, -0.50, 0.50, { all: rimUV }, [1, 1, 1], 0.82);
    ([-0.54, 0.54] as const).forEach((hx) => {
      sHandles.addBox(hx - 0.055, hx + 0.055, 0.50, 0.86, -0.22, -0.11, { all: rimUV }, [1, 1, 1], 0.84);
      sHandles.addBox(hx - 0.055, hx + 0.055, 0.50, 0.86, 0.11, 0.22, { all: rimUV }, [1, 1, 1], 0.84);
      sHandles.addBox(hx - 0.055, hx + 0.055, 0.78, 0.88, -0.22, 0.22, { all: rimUV }, [1, 1, 1], 0.86);
    });

    // 4. Inner-wall Shang jinwen inscription plaque
    const sInsc = createMeshBuilder();
    sInsc.addBox(-0.42, 0.42, 0.12, 0.46, -0.34, -0.28, { front: jinwenUV, back: jinwenUV, side: rimUV, top: rimUV, bot: rimUV }, [1, 1, 1], 0.78);
    sInsc.addBox(-0.42, 0.42, 0.12, 0.46, 0.28, 0.34, { front: jinwenUV, back: jinwenUV, side: rimUV, top: rimUV, bot: rimUV }, [1, 1, 1], 0.78);

    // 5. Ritual hipped bronze lid & animal-mask knob
    const sLid = createMeshBuilder();
    sLid.addBox(-0.46, 0.46, 0.50, 0.62, -0.36, 0.36, { all: faceUV }, [1, 1, 1], 0.78);
    sLid.addBox(-0.32, 0.32, 0.62, 0.72, -0.24, 0.24, { all: rimUV }, [1, 1, 1], 0.82);
    sLid.addEllipsoid(0, 0.80, 0, 0.11, 0.09, 0.11, 12, 8, verdigrisUV, [1, 1, 1], 0.88, 5);

    return {
      texCanvas: createShangDingTextureAtlas(),
      pieces: [
        { id: 'legs', label: '① 四柱獸足與鼎底支座', initYaw: 1, initPitch: 0, ...sLegs.finish() },
        { id: 'belly', label: '② 饕餮紋青銅方鼎腹身', initYaw: 2, initPitch: 1, ...sBelly.finish() },
        { id: 'handles', label: '③ 雙立耳與口沿迴紋飾', initYaw: 3, initPitch: 1, ...sHandles.finish() },
        { id: 'inscriptions', label: '④ 內壁華夏金文銘牌與鼎沿', initYaw: 1, initPitch: 2, ...sInsc.finish() },
        { id: 'lid_plume', label: '⑤ 青銅禮器頂蓋與獸面鈕', initYaw: 2, initPitch: 1, ...sLid.finish() }
      ]
    };
  }
};
