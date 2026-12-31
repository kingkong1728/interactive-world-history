import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createDammamWellheadAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1938;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 214748646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Weathered desert industrial green-slate painted steel casing
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#4E615D');
  g1.addColorStop(0.5, '#384845');
  g1.addColorStop(1, '#242F2D');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 500; i++) {
    g.fillStyle = rand() > 0.6 ? 'rgba(204,162,108,0.16)' : 'rgba(18,22,22,0.22)';
    g.fillRect(rand() * 512, rand() * 512, 4, 3);
  }
  // Flange bolt circle markings
  g.strokeStyle = '#92A09B';
  g.lineWidth = 8;
  g.strokeRect(20, 20, 472, 472);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Burnished brass pressure valve wheels & manifold collars
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#FAE088');
  g2.addColorStop(0.5, '#C99532');
  g2.addColorStop(1, '#7D5414');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = '#4A310B';
  g.lineWidth = 10;
  g.strokeRect(532, 20, 472, 472);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): 1938 Dammam No.7 Analog Pressure Gauge Dial
  const cx = 256;
  const cy = 768;
  g.fillStyle = '#383C42';
  g.fillRect(0, 512, 512, 512);
  g.fillStyle = '#F7F2E4';
  g.beginPath();
  g.arc(cx, cy, 224, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#C99636';
  g.lineWidth = 16;
  g.stroke();
  // Red high-pressure danger arc
  g.strokeStyle = '#C4322A';
  g.lineWidth = 14;
  g.beginPath();
  g.arc(cx, cy, 182, -0.35, 0.75);
  g.stroke();
  // Crisp radial pressure ticks
  g.strokeStyle = '#1E2228';
  for (let i = 0; i <= 20; i++) {
    const a = Math.PI * 0.75 + (i / 20) * Math.PI * 1.5;
    const r0 = i % 5 === 0 ? 148 : 168;
    g.lineWidth = i % 5 === 0 ? 6 : 3;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    g.lineTo(cx + Math.cos(a) * 194, cy + Math.sin(a) * 194);
    g.stroke();
  }
  // Dial needle pointing safely to active oil pressure
  g.strokeStyle = '#B82822';
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(cx, cy);
  g.lineTo(cx + 128, cy - 88);
  g.stroke();
  g.fillStyle = '#242830';
  g.beginPath();
  g.arc(cx, cy, 22, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#20242A';
  g.font = '700 28px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('DAMMAM NO.7 · 1938', cx, cy + 92);
  g.font = '700 24px Georgia, serif';
  g.fillText('PRESSURE PSI', cx, cy + 132);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Desert sandstone plinth & dark crude-oil steel
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#D4B888');
  g4.addColorStop(0.5, '#B29262');
  g4.addColorStop(1, '#7D623C');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  for (let i = 0; i < 420; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(246,232,202,0.22)' : 'rgba(62,46,26,0.22)';
    g.fillRect(512 + rand() * 512, 512 + rand() * 512, 4, 3);
  }
  g.strokeStyle = '#523F24';
  g.lineWidth = 8;
  g.strokeRect(528, 528, 480, 480);

  return c;
}

export const DAMMAM_WELLHEAD_ARTIFACT: ArtifactSpec = {
  id: 'dammam_wellhead',
  polityId: 'sa_e6',
  era: 6,
  name: '1938 達曼七號油井井口控壓閥（採油樹）',
  eraTag: 'ERA 6 · 1938 CE · 沙特阿拉伯達曼油田',
  icon: '🛢️',
  material: '鑄鋼法蘭主幹 × 黃銅高壓閘閥手輪 × 類比壓力錶',
  desc: '1938 年沙特東部達曼七號井成功鑽探後安裝嘅井口「採油樹」（Wellhead Christmas Tree）：透過重型法蘭主幹、雙側黃銅閘閥手輪與高壓指針錶安全控制原油噴湧，開啟全球能源新世紀。',
  camZDone: -4.95,
  camZWork: -5.75,
  build() {
    const steelUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const steelRect: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const brassRect: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const dialUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.225, 0.25 + Math.sin(a) * v * 0.225];
    };
    const sandRect: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];

    const mkRingPts = (cx: number, cy: number, cz: number, r: number, axis: 'y' | 'x' | 'z', segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        if (axis === 'y') pts.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]);
        else if (axis === 'x') pts.push([cx, cy + Math.cos(a) * r, cz + Math.sin(a) * r]);
        else pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Desert sandstone concrete wellpad & heavy casing flange base
    const sBase = createMeshBuilder();
    sBase.addBox(-0.68, 0.68, -0.96, -0.78, -0.58, 0.58, { all: sandRect }, [1, 1, 1], 0.20);
    sBase.addTaperedTube([[0, -0.78, 0], [0, -0.52, 0]], [0.24, 0.18], 16, steelUV, [1, 1, 1], 0.74, 5);
    sBase.addTaperedTube(mkRingPts(0, -0.52, 0, 0.26, 'y', 20), Array(21).fill([0.045, 0.030]), 8, steelUV, [1, 1, 1], 0.80, 6);

    // 2. Central vertical Christmas-tree spool manifold & top cap flange
    const sSpool = createMeshBuilder();
    sSpool.addTaperedTube([[0, -0.50, 0], [0, 0.58, 0]], [0.145, 0.135], 16, steelUV, [1, 1, 1], 0.78, 5);
    [-0.18, 0.22, 0.54].forEach((fy) => {
      sSpool.addTaperedTube(mkRingPts(0, fy, 0, 0.20, 'y', 20), Array(21).fill([0.036, 0.024]), 8, brassUV, [1, 1, 1], 0.90, 6);
    });
    // Cross-tee junction block at y = 0.02
    sSpool.addBox(-0.22, 0.22, -0.14, 0.18, -0.18, 0.18, { all: steelRect }, [1, 1, 1], 0.78);

    // 3. Twin horizontal side gate-valve wings & oil export pipe elbows
    const sWings = createMeshBuilder();
    ([-1, 1] as const).forEach((sx) => {
      sWings.addTaperedTube([[sx * 0.20, 0.02, 0], [sx * 0.62, 0.02, 0]], [0.095, 0.088], 12, steelUV, [1, 1, 1], 0.78, 5);
      // Elbow bend downward into desert sand
      sWings.addTaperedTube(
        [[sx * 0.62, 0.02, 0], [sx * 0.74, -0.04, 0], [sx * 0.78, -0.22, 0], [sx * 0.78, -0.78, 0]],
        [0.078, 0.078, 0.078, 0.082],
        10,
        steelUV,
        [1, 1, 1],
        0.78,
        5
      );
      sWings.addTaperedTube(mkRingPts(sx * 0.42, 0.02, 0, 0.14, 'x', 16), Array(17).fill(0.024), 8, brassUV, [1, 1, 1], 0.92, 6);
    });

    // 4. Three burnished brass gate-valve handwheels (left, right, and front master stem)
    const sWheels = createMeshBuilder();
    // Front master gate valve stem & handwheel
    sWheels.addTaperedTube([[0, 0.02, 0.18], [0, 0.02, 0.42]], [0.036, 0.032], 10, brassUV, [1, 1, 1], 0.92, 5);
    sWheels.addTaperedTube(mkRingPts(0, 0.02, 0.42, 0.22, 'z', 24), Array(25).fill(0.024), 8, brassUV, [1, 1, 1], 0.94, 6);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      sWheels.addTaperedTube([[0, 0.02, 0.42], [Math.cos(a) * 0.22, 0.02 + Math.sin(a) * 0.22, 0.42]], [0.015, 0.015], 6, brassUV, [1, 1, 1], 0.94, 6);
    }
    // Side wing valve handwheels
    ([-1, 1] as const).forEach((sx) => {
      sWheels.addTaperedTube([[sx * 0.56, 0.10, 0], [sx * 0.56, 0.34, 0]], [0.032, 0.028], 8, brassUV, [1, 1, 1], 0.92, 5);
      sWheels.addTaperedTube(mkRingPts(sx * 0.56, 0.34, 0, 0.17, 'y', 20), Array(21).fill(0.022), 8, brassUV, [1, 1, 1], 0.94, 6);
    });

    // 5. Top analog pressure gauge dial & brass gooseneck stem
    const sGauge = createMeshBuilder();
    sGauge.addTaperedTube([[0, 0.58, 0], [0, 0.72, 0]], [0.032, 0.028], 8, brassUV, [1, 1, 1], 0.94, 5);
    sGauge.addTaperedTube(mkRingPts(0, 0.88, 0, 0.19, 'z', 28), Array(29).fill(0.034), 8, brassUV, [1, 1, 1], 0.95, 6);
    sGauge.addSurface(
      8,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        return [Math.cos(a) * v * 0.18, 0.88 + Math.sin(a) * v * 0.18, 0.018];
      },
      dialUV,
      [1, 1, 1],
      0.35,
      6,
      { thick: 0.045, metal: 0.86, uvFn: () => [0.75, 0.75] },
      false
    );
    // Brass plaque on sandstone base
    sGauge.addBox(-0.34, 0.34, -0.92, -0.80, 0.58, 0.62, { all: brassRect }, [1, 1, 1], 0.92, false);

    return {
      texCanvas: createDammamWellheadAtlas(),
      pieces: [
        { id: 'well_casing_base', label: '① 達曼荒漠砂岩台座與井口套管法蘭', initYaw: 1, initPitch: 0, ...sBase.finish() },
        { id: 'main_spool_tree', label: '② 鑄鋼高壓採油樹主幹與四通節', initYaw: 2, initPitch: 1, ...sSpool.finish() },
        { id: 'side_gate_valves', label: '③ 雙翼輸油彎管與法蘭密封箍', initYaw: 3, initPitch: 1, ...sWings.finish() },
        { id: 'handwheel_spokes', label: '④ 三組黃銅手動高壓閘閥輪', initYaw: 1, initPitch: 2, ...sWheels.finish() },
        { id: 'pressure_gauge', label: '⑤ 1938「DAMMAM NO.7」類比壓力錶', initYaw: 2, initPitch: 1, ...sGauge.finish() }
      ]
    };
  }
};
