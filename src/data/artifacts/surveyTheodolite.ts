import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createSurveyTheodoliteAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Polished surveying instrument brass & olive-grey enamel housing
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#FFF1BA');
  g1.addColorStop(0.5, '#D9A434');
  g1.addColorStop(1, '#855712');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(72,44,8,0.28)';
  g.lineWidth = 2.5;
  for (let y = 16; y < 512; y += 24) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Silvered 360° graduated azimuth & altitude vernier circle
  const rg2 = g.createRadialGradient(768, 256, 20, 768, 256, 252);
  rg2.addColorStop(0, '#F6F7F9');
  rg2.addColorStop(0.62, '#D8DEE6');
  rg2.addColorStop(0.86, '#C49A3A');
  rg2.addColorStop(1, '#755312');
  g.fillStyle = rg2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = '#24292E';
  [234, 188, 146].forEach((r) => {
    g.lineWidth = 3;
    g.beginPath(); g.arc(768, 256, r, 0, Math.PI * 2); g.stroke();
  });
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const r0 = i % 6 === 0 ? 192 : 212;
    g.lineWidth = i % 6 === 0 ? 3.5 : 1.5;
    g.beginPath();
    g.moveTo(768 + Math.cos(a) * r0, 256 + Math.sin(a) * r0);
    g.lineTo(768 + Math.cos(a) * 234, 256 + Math.sin(a) * 234);
    g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Crackle-olive painted telescope barrel & optical glass lens
  const g3 = g.createLinearGradient(0, 512, 512, 780);
  g3.addColorStop(0, '#5A6856');
  g3.addColorStop(0.5, '#3E4B3B');
  g3.addColorStop(1, '#263024');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 280);
  // Blue-tinted optical lens
  const rg3 = g.createRadialGradient(256, 900, 14, 256, 900, 120);
  rg3.addColorStop(0, '#E8FBFF');
  rg3.addColorStop(0.55, '#68B4D8');
  rg3.addColorStop(1, '#1A3E5E');
  g.fillStyle = rg3;
  g.fillRect(0, 792, 512, 232);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Box compass rose & darkened bronze plumb bob
  g.fillStyle = '#F5EFE0';
  g.fillRect(512, 512, 512, 280);
  g.strokeStyle = '#2B1D12';
  g.lineWidth = 4;
  g.beginPath(); g.arc(768, 652, 92, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#A82E26';
  g.beginPath(); g.moveTo(768, 574); g.lineTo(784, 652); g.lineTo(752, 652); ctxFill();
  function ctxFill() { g.closePath(); g.fill(); }
  g.fillStyle = '#26354A';
  g.beginPath(); g.moveTo(768, 730); g.lineTo(784, 652); g.lineTo(752, 652); g.closePath(); g.fill();
  // Dark bronze plumb bob bottom strip
  g.fillStyle = '#5C4A2E';
  g.fillRect(512, 792, 512, 232);
  return c;
}

export const SURVEY_THEODOLITE_ARTIFACT: ArtifactSpec = {
  id: 'survey_theodolite',
  polityId: 'iq_e6',
  era: 6,
  name: '中東邊界測繪黃銅光學經緯儀',
  eraTag: 'ERA 6 · 1920s CE · 兩河與黎凡特沙漠測繪線',
  icon: '📐',
  material: '精鑄黃銅 A 形支架 × 360° 銀質刻度盤 × 雙向測繪望遠鏡',
  desc: '一戰後中東各國直線邊界由外交條約決定後，實地測繪隊正係攜帶呢類黃銅光學經緯儀深入兩河沙漠，透過精確量度水平方位角同垂直仰角，喺沙地上逐段釘立出劃分現代伊拉克、敘利亞同約旦嘅國界樁。',
  camZDone: -5.05,
  camZWork: -5.85,
  build() {
    const brassUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const brassRect: [number, number, number, number] = [0.03, 0.53, 0.47, 0.97];
    const silverDiscUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.75 + Math.cos(a) * v * 0.23, 0.75 + Math.sin(a) * v * 0.23];
    };
    const barrelUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.27 + v * 0.21];
    const lensUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.20];
    const compassUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.75 + Math.cos(a) * v * 0.20, 0.36 + Math.sin(a) * v * 0.11];
    };
    const plumbUV = (): [number, number] => [0.75, 0.12];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]);
      }
      return pts;
    };

    // 1. Triangular brass leveling tribrach base & 3 knurled footscrews
    const sBase = createMeshBuilder();
    sBase.addTaperedTube([[0, -0.68, 0], [0, -0.60, 0]], [0.52, 0.52], 3, brassUV, [1, 1, 1], 0.90, 2);
    sBase.addTaperedTube([[0, -0.50, 0], [0, -0.42, 0]], [0.46, 0.46], 3, brassUV, [1, 1, 1], 0.92, 2);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const sx = Math.cos(a) * 0.38, sz = Math.sin(a) * 0.38;
      sBase.addTaperedTube([[sx, -0.66, sz], [sx, -0.40, sz]], [0.044, 0.044], 10, brassUV, [1, 1, 1], 0.94, 5);
      sBase.addEllipsoid(sx, -0.40, sz, 0.072, 0.032, 0.072, 10, 8, brassUV, [1, 1, 1], 0.95, 5);
    }

    // 2. 360° silvered horizontal azimuth plate & twin vernier reading arms
    const sAzimuth = createMeshBuilder();
    sAzimuth.addSurface(
      6,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.44;
        return [Math.cos(a) * r, -0.34, Math.sin(a) * r];
      },
      silverDiscUV,
      [1, 1, 1],
      0.88,
      6,
      { thick: 0.045, metal: 0.90, uvFn: silverDiscUV },
      true
    );
    // Twin vernier magnifier brackets
    ([-0.40, 0.40] as const).forEach((vx) => {
      sAzimuth.addBox(vx - 0.06, vx + 0.06, -0.34, -0.26, -0.05, 0.05, { all: brassRect }, [1, 1, 1], 0.94, true);
    });

    // 3. Twin A-frame brass upright standards & vertical altitude circle
    const sStandards = createMeshBuilder();
    sStandards.addBox(-0.36, 0.36, -0.30, -0.22, -0.14, 0.14, { all: brassRect }, [1, 1, 1], 0.94, true);
    ([-0.28, 0.28] as const).forEach((sx) => {
      sStandards.addTaperedTube([[sx, -0.22, -0.10], [sx * 0.88, 0.36, 0]], [0.036, 0.028], 8, brassUV, [1, 1, 1], 0.94, 5);
      sStandards.addTaperedTube([[sx, -0.22, 0.10], [sx * 0.88, 0.36, 0]], [0.036, 0.028], 8, brassUV, [1, 1, 1], 0.94, 5);
      sStandards.addEllipsoid(sx * 0.88, 0.36, 0, 0.052, 0.052, 0.052, 8, 6, brassUV, [1, 1, 1], 0.96, 5);
    });
    // Vertical graduated altitude circle attached to right trunnion
    sStandards.addSurface(
      6,
      28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.28;
        return [0.22, 0.36 + Math.sin(a) * r, Math.cos(a) * r];
      },
      silverDiscUV,
      [1, 1, 1],
      0.88,
      6,
      { thick: 0.024, metal: 0.90, uvFn: silverDiscUV },
      false
    );

    // 4. Precision transit surveying telescope barrel & optical lenses
    const sScope = createMeshBuilder();
    // Horizontal trunnion axle
    sScope.addTaperedTube([[-0.26, 0.36, 0], [0.26, 0.36, 0]], [0.034, 0.034], 10, brassUV, [1, 1, 1], 0.95, 5);
    // Slightly elevated optical telescope tube along Z
    const tilt = 0.16;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const tPt = (z: number): [number, number, number] => [0, 0.36 + z * st, z * ct];
    sScope.addTaperedTube([tPt(-0.56), tPt(0.0), tPt(0.56)], [0.095, 0.112, 0.088], 18, barrelUV, [1, 1, 1], 0.56, 4);
    // Brass sun-hood & eyepiece drawtube
    sScope.addTaperedTube([tPt(0.54), tPt(0.72)], [0.104, 0.104], 16, brassUV, [1, 1, 1], 0.95, 5);
    sScope.addTaperedTube([tPt(-0.74), tPt(-0.56)], [0.056, 0.072], 14, brassUV, [1, 1, 1], 0.95, 5);
    // Objective optical lens glass
    const pObj = tPt(0.68);
    sScope.addEllipsoid(pObj[0], pObj[1], pObj[2], 0.082, 0.082, 0.030, 12, 8, lensUV, [1, 1, 1], 0.88, 5);

    // 5. Central box compass dial & suspended brass plumb bob
    const sCompass = createMeshBuilder();
    sCompass.addTaperedTube([[0, -0.22, 0], [0, -0.14, 0]], [0.18, 0.18], 18, brassUV, [1, 1, 1], 0.94, 5);
    sCompass.addSurface(
      4,
      20,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.16;
        return [Math.cos(a) * r, -0.135, Math.sin(a) * r];
      },
      compassUV,
      [1, 1, 1],
      0.28,
      5,
      { thick: 0.018, metal: 0.28, uvFn: compassUV },
      true
    );
    // Suspended plumb bob cord & conical brass weight beneath tribrach
    sCompass.addTaperedTube([[0, -0.68, 0], [0, -0.96, 0]], [0.008, 0.008], 6, plumbUV, [1, 1, 1], 0.65, 6);
    sCompass.addTaperedTube([[0, -0.96, 0], [0, -1.04, 0], [0, -1.22, 0]], [0.052, 0.068, 0.006], 12, brassUV, [1, 1, 1], 0.94, 4);
    // Spirit level vial on alidade plate
    sCompass.addTaperedTube(mkCirclePts(0, -0.20, 0.20, 0.02, 8), Array(9).fill(0.01), 6, brassUV, [1, 1, 1], 0.92, 6);

    return {
      texCanvas: createSurveyTheodoliteAtlas(),
      pieces: [
        { id: 'leveling_tribrach', label: '① 三腳調平黃銅基座與水準螺絲', initYaw: 1, initPitch: 0, ...sBase.finish() },
        { id: 'azimuth_circle', label: '② 360° 銀質水平刻度盤與雙游標鏡', initYaw: 2, initPitch: 1, ...sAzimuth.finish() },
        { id: 'alidade_standards', label: '③ A 形雙柱黃銅支架與垂直度盤', initYaw: 3, initPitch: 1, ...sStandards.finish() },
        { id: 'survey_telescope', label: '④ 雙向測繪光學望遠鏡與遮陽筒', initYaw: 1, initPitch: 2, ...sScope.finish() },
        { id: 'compass_plumb', label: '⑤ 中心盒式磁羅盤與垂球對中器', initYaw: 2, initPitch: 1, ...sCompass.finish() }
      ]
    };
  }
};
