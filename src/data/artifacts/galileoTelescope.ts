import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createGalileoTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Crimson Florentine gold-tooled leather tube
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#78221A');
  g1.addColorStop(0.5, '#5C1812');
  g1.addColorStop(1, '#3D0F0B');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Gold-tooled diamond lattice & bands
  g.strokeStyle = '#EAB848';
  g.lineWidth = 4;
  for (let i = -512; i < 1024; i += 64) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 512, 512); g.stroke();
    g.beginPath(); g.moveTo(i + 512, 0); g.lineTo(i, 512); g.stroke();
  }
  g.fillStyle = '#E8B844';
  [36, 456].forEach((by) => g.fillRect(0, by, 512, 22));

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Polished Renaissance brass draw-tubes & mount
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#FFF1B8');
  g2.addColorStop(0.45, '#DFAD36');
  g2.addColorStop(1, '#8C5C14');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = 'rgba(255,250,224,0.22)';
  g.fillRect(640, 0, 68, 512);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Rich Florentine walnut tripod wood
  g.fillStyle = '#523018';
  g.fillRect(0, 512, 512, 512);
  for (let y = 512; y < 1024; y += 14) {
    g.fillStyle = (y / 14) % 2 === 0 ? '#623B1E' : '#462812';
    g.fillRect(0, y, 512, 12);
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Venetian crystal optical glass lens sheen
  const rg4 = g.createRadialGradient(768, 768, 18, 768, 768, 250);
  rg4.addColorStop(0, '#E8FBFF');
  rg4.addColorStop(0.48, '#7DC8E8');
  rg4.addColorStop(0.85, '#2A628C');
  rg4.addColorStop(1, '#102840');
  g.fillStyle = rg4;
  g.fillRect(512, 512, 512, 512);
  return c;
}

export const GALILEO_TELESCOPE_ARTIFACT: ArtifactSpec = {
  id: 'galileo_telescope',
  polityId: 'ren_italy_e4',
  era: 4,
  name: '伽利略雙鏡黃銅折射望遠鏡',
  eraTag: 'ERA 4 · 1609 CE · 意大利帕多瓦與佛羅倫斯',
  icon: '🔭',
  material: '燙金皮革包木筒 × 威尼斯水晶透鏡 × 黃銅支架',
  desc: '1609 年伽利略改進荷蘭透鏡結構並親手磨製鏡片，首次用肉眼睇清月球環形山、銀河星群同木星四大衛星，徹底動搖千年地球中心說。',
  camZDone: -5.15,
  camZWork: -5.95,
  build() {
    const leatherUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const woodUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const glassUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.75 + Math.cos(a) * v * 0.23, 0.25 + Math.sin(a) * v * 0.23];
    };

    const tilt = 0.28; // Aimed gracefully upward toward the stars
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const axisPt = (s: number): [number, number, number] => [s * ct, 0.26 + s * st, 0];

    // 1. Florentine walnut tripod stand
    const sTripod = createMeshBuilder();
    sTripod.addTaperedTube([[0, -0.02, 0], [0, 0.14, 0]], [0.10, 0.075], 12, woodUV, [1, 1, 1], 0.36, 5);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.52;
      sTripod.addTaperedTube([[0, 0.02, 0], [Math.cos(a) * 0.54, -0.92, Math.sin(a) * 0.54]], [0.044, 0.028], 8, woodUV, [1, 1, 1], 0.34, 4);
      sTripod.addEllipsoid(Math.cos(a) * 0.54, -0.92, Math.sin(a) * 0.54, 0.036, 0.032, 0.036, 8, 6, brassUV, [1, 1, 1], 0.94, 6);
    }

    // 2. Gold-tooled crimson leather-wrapped main optical tube
    const sMain = createMeshBuilder();
    sMain.addTaperedTube([axisPt(-0.38), axisPt(0.05), axisPt(0.48)], [0.128, 0.140, 0.152], 18, leatherUV, [1, 1, 1], 0.42, 4);
    // Brass binding rings
    [-0.36, 0.04, 0.46].forEach((pos) => {
      sMain.addTaperedTube([axisPt(pos - 0.025), axisPt(pos + 0.025)], [0.156, 0.156], 18, brassUV, [1, 1, 1], 0.94, 5);
    });

    // 3. Telescoping brass draw-tubes (rear focus extension)
    const sDraw = createMeshBuilder();
    sDraw.addTaperedTube([axisPt(-0.72), axisPt(-0.36)], [0.095, 0.106], 16, brassUV, [1, 1, 1], 0.95, 5);
    sDraw.addTaperedTube([axisPt(-0.98), axisPt(-0.70)], [0.072, 0.080], 16, brassUV, [1, 1, 1], 0.96, 5);
    // Front brass dew-shield extension
    sDraw.addTaperedTube([axisPt(0.46), axisPt(0.84)], [0.144, 0.168], 18, brassUV, [1, 1, 1], 0.95, 5);

    // 4. Venetian ground convex crystal objective lens assembly
    const sObj = createMeshBuilder();
    sObj.addTaperedTube([axisPt(0.82), axisPt(0.90)], [0.180, 0.174], 18, brassUV, [1, 1, 1], 0.96, 5);
    const pObj = axisPt(0.86);
    sObj.addEllipsoid(pObj[0], pObj[1], pObj[2], 0.055, 0.148, 0.148, 16, 12, glassUV, [1, 1, 1], 0.88, 5);

    // 5. Concave eyepiece cup & brass elevation yoke pivot
    const sEye = createMeshBuilder();
    sEye.addTaperedTube([axisPt(-1.08), axisPt(-0.96)], [0.088, 0.068], 16, brassUV, [1, 1, 1], 0.96, 5);
    const pEye = axisPt(-1.06);
    sEye.addEllipsoid(pEye[0], pEye[1], pEye[2], 0.025, 0.058, 0.058, 12, 8, glassUV, [1, 1, 1], 0.88, 5);
    // Brass saddle mount linking tube to tripod head
    sEye.addTaperedTube([[0, 0.12, 0], [0, 0.24, 0]], [0.052, 0.068], 10, brassUV, [1, 1, 1], 0.95, 5);
    sEye.addTaperedTube([[0, 0.24, -0.17], [0, 0.24, 0.17]], [0.028, 0.028], 8, brassUV, [1, 1, 1], 0.95, 5);

    return {
      texCanvas: createGalileoTextureAtlas(),
      pieces: [
        { id: 'tripod', label: '① 佛羅倫斯核桃木三腳支架', initYaw: 1, initPitch: 0, ...sTripod.finish() },
        { id: 'main_tube', label: '② 燙金壓花皮革包木主鏡筒', initYaw: 2, initPitch: 1, ...sMain.finish() },
        { id: 'draw_tubes', label: '③ 三節伸縮黃銅調焦套筒', initYaw: 3, initPitch: 1, ...sDraw.finish() },
        { id: 'objective', label: '④ 威尼斯磨製凸透鏡物鏡組', initYaw: 1, initPitch: 2, ...sObj.finish() },
        { id: 'eyepiece', label: '⑤ 凹透鏡目鏡座與黃銅仰角樞軸', initYaw: 2, initPitch: 1, ...sEye.finish() }
      ]
    };
  }
};
