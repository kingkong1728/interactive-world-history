import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createAbadanValveAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1951;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Heavy industrial weathered steel-grey cast iron pipe & bolted flanges
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#5A626A');
  g1.addColorStop(0.5, '#3E444C');
  g1.addColorStop(1, '#25292E');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    g.fillStyle = rand() > 0.65 ? 'rgba(154,96,52,0.18)' : 'rgba(220,228,236,0.10)';
    g.fillRect(rand() * 512, rand() * 512, 2 + rand() * 5, 2 + rand() * 4);
  }
  //Machined flange gasket ring motif
  g.strokeStyle = '#9BA4AE';
  g.lineWidth = 8;
  g.beginPath();
  g.arc(256, 256, 178, 0, Math.PI * 2);
  g.stroke();

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Crimson industrial enamel handwheel & pressure gauge face
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#C4382C');
  g2.addColorStop(0.5, '#96241C');
  g2.addColorStop(1, '#5E140E');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 280);
  // Gauge dial on bottom half of Q2
  g.fillStyle = '#F5EFE0';
  g.fillRect(512, 280, 512, 232);
  g.strokeStyle = '#241B14';
  g.lineWidth = 6;
  g.beginPath();
  g.arc(768, 396, 94, 0, Math.PI * 2);
  g.stroke();
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
    g.lineWidth = i % 2 === 0 ? 4 : 2;
    g.beginPath();
    g.moveTo(768 + Math.cos(a) * 68, 396 + Math.sin(a) * 68);
    g.lineTo(768 + Math.cos(a) * 86, 396 + Math.sin(a) * 86);
    g.stroke();
  }
  g.strokeStyle = '#B82820';
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(768, 396);
  g.lineTo(818, 354);
  g.stroke();

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Threaded bronze valve spindle & solid gate wedge
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#F5D882');
  g3.addColorStop(0.5, '#C48E2C');
  g3.addColorStop(1, '#754E12');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  // Acme screw threads across spindle
  for (let y = 524; y < 1012; y += 22) {
    g.fillStyle = 'rgba(48,28,6,0.42)';
    g.fillRect(0, y, 512, 8);
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Brushed brass fittings & engraved serial plate
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#FFEFA8');
  g4.addColorStop(0.5, '#D49E32');
  g4.addColorStop(1, '#855814');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#382206';
  g.lineWidth = 8;
  g.strokeRect(544, 544, 448, 448);
  return c;
}

export const ABADAN_REFINERY_VALVE_ARTIFACT: ArtifactSpec = {
  id: 'abadan_refinery_valve',
  polityId: 'ir_e6',
  era: 6,
  name: '阿巴丹煉油廠高壓輸油閘閥',
  eraTag: 'ERA 6 · 1951 CE · 伊朗波斯灣畔阿巴丹煉油廠',
  icon: '🛢️',
  material: '重型鑄鐵法蘭閥體 × 青銅螺紋閥桿 × 紅色琺瑯手輪與油壓錶',
  desc: '坐落伊朗波斯灣畔嘅阿巴丹煉油廠曾係世界規模最大石油精煉基地：呢具重型高壓輸油閘閥見證咗 1951 年摩薩台石油國有化風潮與英伊石油博弈，成為現代能源地緣政治嘅金屬證人。',
  camZDone: -4.95,
  camZWork: -5.75,
  build() {
    const ironUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const ironRect: [number, number, number, number] = [0.03, 0.53, 0.47, 0.97];
    const redUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.74 + v * 0.24];
    const dialUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.75 + Math.cos(a) * v * 0.20, 0.61 + Math.sin(a) * v * 0.10];
    };
    const bronzeUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];
    const brassRect: [number, number, number, number] = [0.53, 0.03, 0.97, 0.47];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]);
      }
      return pts;
    };

    // 1. Horizontal flanged cast-iron high-pressure pipeline body
    const sPipe = createMeshBuilder();
    sPipe.addTaperedTube([[-0.82, -0.34, 0], [0.82, -0.34, 0]], [0.24, 0.24], 20, ironUV, [1, 1, 1], 0.68, 4);
    // Central bulbous valve chest
    sPipe.addEllipsoid(0, -0.34, 0, 0.34, 0.34, 0.32, 16, 12, ironUV, [1, 1, 1], 0.66, 4);
    // Left & right bolted pipe flanges
    ([-0.80, 0.80] as const).forEach((fx) => {
      sPipe.addTaperedTube([[fx - 0.04, -0.34, 0], [fx + 0.04, -0.34, 0]], [0.40, 0.40], 20, ironUV, [1, 1, 1], 0.72, 4);
      for (let b = 0; b < 8; b++) {
        const a = (b / 8) * Math.PI * 2;
        const by = -0.34 + Math.cos(a) * 0.33;
        const bz = Math.sin(a) * 0.33;
        sPipe.addTaperedTube([[fx - 0.06, by, bz], [fx + 0.06, by, bz]], [0.028, 0.028], 6, brassUV, [1, 1, 1], 0.88, 5);
      }
    });
    // Flat mounting foot under chest
    sPipe.addBox(-0.32, 0.32, -0.74, -0.64, -0.32, 0.32, { all: ironRect }, [1, 1, 1], 0.64, true);

    // 2. Vertical bolted bonnet housing & stuffing-box gland
    const sBonnet = createMeshBuilder();
    sBonnet.addTaperedTube([[0, -0.04, 0], [0, 0.06, 0]], [0.34, 0.34], 20, ironUV, [1, 1, 1], 0.72, 4);
    sBonnet.addTaperedTube([[0, 0.06, 0], [0, 0.42, 0]], [0.22, 0.16], 18, ironUV, [1, 1, 1], 0.68, 4);
    sBonnet.addTaperedTube([[0, 0.42, 0], [0, 0.50, 0]], [0.20, 0.18], 16, brassUV, [1, 1, 1], 0.92, 5);
    // 6 bonnet flange bolts
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2;
      sBonnet.addTaperedTube([[Math.cos(a) * 0.27, -0.06, Math.sin(a) * 0.27], [Math.cos(a) * 0.27, 0.09, Math.sin(a) * 0.27]], [0.026, 0.026], 6, brassUV, [1, 1, 1], 0.90, 5);
    }

    // 3. Rising threaded bronze valve stem & internal bronze gate wedge
    const sStem = createMeshBuilder();
    sStem.addTaperedTube([[0, -0.38, 0], [0, 0.84, 0]], [0.056, 0.052], 14, bronzeUV, [1, 1, 1], 0.92, 4);
    // Bronze gate wedge & guide ribs visible when disassembled
    sStem.addBox(-0.18, 0.18, -0.56, -0.18, -0.07, 0.07, { all: [0.04, 0.04, 0.46, 0.46] }, [1, 1, 1], 0.90, true);
    sStem.addTaperedTube([[0, 0.84, 0], [0, 0.92, 0]], [0.068, 0.042], 10, brassUV, [1, 1, 1], 0.95, 5);

    // 4. Crimson industrial enameled 5-spoked cast-iron handwheel
    const sWheel = createMeshBuilder();
    sWheel.addTaperedTube(mkCirclePts(0, 0.78, 0, 0.48, 28), Array(29).fill(0.044), 10, redUV, [1, 1, 1], 0.46, 4);
    sWheel.addTaperedTube([[0, 0.73, 0], [0, 0.83, 0]], [0.10, 0.10], 14, redUV, [1, 1, 1], 0.52, 5);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      sWheel.addTaperedTube([[0, 0.78, 0], [Math.cos(a) * 0.46, 0.78, Math.sin(a) * 0.46]], [0.032, 0.024], 8, redUV, [1, 1, 1], 0.48, 5);
    }

    // 5. Side-mounted brass Bourdon pressure gauge & Abadan serial brass plate
    const sGauge = createMeshBuilder();
    // Brass riser stem from chest side
    sGauge.addTaperedTube([[0.28, -0.18, 0.22], [0.46, -0.04, 0.28], [0.46, 0.14, 0.28]], [0.028, 0.026, 0.028], 8, brassUV, [1, 1, 1], 0.92, 5);
    // Circular brass gauge casing
    sGauge.addTaperedTube([[0.46, 0.28, 0.20], [0.46, 0.28, 0.34]], [0.165, 0.165], 20, brassUV, [1, 1, 1], 0.94, 4);
    // White calibrated pressure dial face with solid backCfg
    sGauge.addSurface(
      6,
      20,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.14;
        return [0.46 + Math.cos(a) * r, 0.28 + Math.sin(a) * r, 0.345];
      },
      dialUV,
      [1, 1, 1],
      0.24,
      5,
      { thick: 0.02, metal: 0.24, uvFn: dialUV },
      false
    );
    // Front engraved brass nameplate on valve chest
    sGauge.addBox(-0.22, 0.22, -0.44, -0.24, 0.31, 0.34, { all: brassRect }, [1, 1, 1], 0.94, true);

    return {
      texCanvas: createAbadanValveAtlas(),
      pieces: [
        { id: 'flanged_pipe_body', label: '① 雙法蘭鑄鐵高壓輸油管體', initYaw: 1, initPitch: 0, ...sPipe.finish() },
        { id: 'bonnet_housing', label: '② 螺栓密封中腔閥蓋與填料函', initYaw: 2, initPitch: 1, ...sBonnet.finish() },
        { id: 'bronze_gate_stem', label: '③ 青銅螺紋閥桿與楔形銅閘板', initYaw: 3, initPitch: 1, ...sStem.finish() },
        { id: 'spoked_handwheel', label: '④ 紅色工業琺瑯五輻鑄鐵手輪', initYaw: 1, initPitch: 2, ...sWheel.finish() },
        { id: 'pressure_gauge', label: '⑤ 旁通黃銅油壓錶與阿巴丹銘牌', initYaw: 2, initPitch: 1, ...sGauge.finish() }
      ]
    };
  }
};
