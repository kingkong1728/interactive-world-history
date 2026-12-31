import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createConcordeAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Supersonic pearl-white fuselage with tiny cabin windows & French tricolor band
  g.fillStyle = '#F5F7FA';
  g.fillRect(0, 0, 512, 512);
  // Subtle panel seams
  g.strokeStyle = 'rgba(130,145,165,0.34)';
  g.lineWidth = 3;
  for (let x = 32; x < 512; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke();
  }
  // Narrow supersonic cheatline & tiny passenger windows
  g.fillStyle = '#183C7D';
  g.fillRect(0, 224, 512, 24);
  g.fillStyle = '#C92C28';
  g.fillRect(0, 250, 512, 10);
  for (let x = 18; x < 500; x += 26) {
    g.fillStyle = '#1C2638';
    g.beginPath();
    g.roundRect(x, 194, 14, 22, 4);
    g.fill();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Ogival delta wing white aluminum skin & panel lines
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#F7F8FA');
  g2.addColorStop(0.55, '#E4E9F0');
  g2.addColorStop(1, '#C8D0DC');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = 'rgba(108,120,138,0.35)';
  g.lineWidth = 2.5;
  for (let y = 32; y < 512; y += 48) {
    g.beginPath(); g.moveTo(512, y); g.lineTo(1024, y); g.stroke();
  }
  // French tricolor tail fin band strip on right corner
  g.fillStyle = '#173B7C'; g.fillRect(540, 360, 42, 128);
  g.fillStyle = '#F5F7FA'; g.fillRect(582, 360, 42, 128);
  g.fillStyle = '#C92C28'; g.fillRect(624, 360, 42, 128);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Titanium turbojet nacelles, dark cockpit glass & exhaust nozzles
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#5A626E');
  g3.addColorStop(0.5, '#343A44');
  g3.addColorStop(1, '#1B1F26');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#9BA5B4';
  g.lineWidth = 4;
  for (let x = 24; x < 490; x += 64) {
    g.strokeRect(x, 544, 48, 96);
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Brushed steel & anodized slate wind-tunnel display stand
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#D4DCE6');
  g4.addColorStop(0.5, '#8A95A5');
  g4.addColorStop(1, '#3B4452');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = 'rgba(255,255,255,0.22)';
  g.lineWidth = 2;
  for (let y = 524; y < 1020; y += 16) {
    g.beginPath(); g.moveTo(512, y); g.lineTo(1024, y); g.stroke();
  }
  return c;
}

export const CONCORDE_MODEL_ARTIFACT: ArtifactSpec = {
  id: 'concorde_model',
  polityId: 'fr_e6',
  era: 6,
  name: '協和式超音速客機風洞模型',
  eraTag: 'ERA 6 · 1969 CE · 法國圖盧茲與英國布里斯托聯合研發',
  icon: '✈️',
  material: '鋁合金風洞測力模型 × 珍珠白高溫塗層 × 下垂式針形機頭',
  desc: '1969 年喺法國圖盧茲首飛嘅協和式（Concorde）超音速客機，巡航速度達兩倍音速（Mach 2.02），三個半鐘即可由巴黎飛抵紐約；經典 S 形雙曲線三角翼同起降時可下垂嘅「針式機頭」，成為歐洲跨國航太工程合作嘅巔峰標誌。',
  camZDone: -5.25,
  camZWork: -6.05,
  build() {
    const fuseUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const wingUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const finUV = (u: number, v: number): [number, number] => [0.52 + u * 0.24, 0.52 + v * 0.24];
    const darkUV: [number, number, number, number] = [0.03, 0.03, 0.47, 0.47];
    const engineUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const standUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];
    const standRect: [number, number, number, number] = [0.53, 0.03, 0.97, 0.47];

    // 1. Wind-tunnel brushed steel pedestal base & sting mount
    const sStand = createMeshBuilder();
    sStand.addTaperedTube([[0, -0.82, 0], [0, -0.68, 0]], [0.54, 0.42], 20, standUV, [1, 1, 1], 0.86, 4);
    sStand.addTaperedTube([[0, -0.68, 0], [0.06, -0.28, 0], [0.12, 0.04, 0]], [0.058, 0.046, 0.038], 10, standUV, [1, 1, 1], 0.90, 5);
    sStand.addBox(-0.22, 0.22, -0.86, -0.80, -0.22, 0.22, { all: standRect }, [1, 1, 1], 0.88, true);

    // 2. Slender supersonic pearl-white main fuselage & tail cone
    const sFuse = createMeshBuilder();
    sFuse.addTaperedTube(
      [
        [-0.78, 0.14, 0],
        [-0.45, 0.12, 0],
        [0.05, 0.10, 0],
        [0.55, 0.08, 0],
        [0.98, 0.06, 0],
        [1.26, 0.05, 0]
      ],
      [[0.125, 0.135], [0.135, 0.145], [0.135, 0.145], [0.120, 0.130], [0.075, 0.082], [0.018, 0.020]],
      18,
      fuseUV,
      [1, 1, 1],
      0.56,
      4
    );

    // 3. Iconic drooping needle nose cone & swept cockpit windshield
    const sNose = createMeshBuilder();
    sNose.addTaperedTube(
      [
        [-0.76, 0.14, 0],
        [-0.98, 0.10, 0],
        [-1.18, 0.04, 0],
        [-1.36, -0.02, 0]
      ],
      [[0.122, 0.132], [0.090, 0.098], [0.046, 0.050], [0.012, 0.012]],
      16,
      (u, v) => [0.54 + u * 0.42, 0.78 + v * 0.18],
      [1, 1, 1],
      0.62,
      4
    );
    // Dark cockpit visor band
    sNose.addBox(-0.96, -0.78, 0.18, 0.27, -0.068, 0.068, { all: darkUV }, [0.22, 0.28, 0.36], 0.80, true);

    // 4. Compound-curved ogival delta wings (left & right symmetric swept wings with solid thickness)
    const sWings = createMeshBuilder();
    ([-1, 1] as const).forEach((side) => {
      sWings.addSurface(
        10,
        14,
        (u, v) => {
          // u: root-to-tip span (0..1); v: leading-edge to trailing-edge (0..1)
          const z = side * (0.10 + u * 0.84);
          // Ogival S-curve leading edge sweep
          const xLead = -0.58 + Math.pow(u, 0.72) * 1.18 + Math.sin(u * Math.PI) * 0.14;
          const xTrail = 0.86 + u * 0.08;
          const x = xLead + v * (xTrail - xLead);
          const y = 0.055 - u * 0.018 + Math.sin(v * Math.PI) * 0.012;
          return [x, y, z];
        },
        wingUV,
        [1, 1, 1],
        0.58,
        4,
        { thick: 0.026, metal: 0.52, uvFn: wingUV },
        side < 0
      );
    });

    // 5. Paired underwing turbojet nacelles (4 engines in 2 pods) & swept vertical tail fin
    const sEngines = createMeshBuilder();
    ([-0.34, 0.34] as const).forEach((ez) => {
      // Twin rectangular Olympus 593 engine pod under each wing
      sEngines.addBox(0.24, 0.88, -0.055, 0.035, ez - 0.11, ez + 0.11, { all: darkUV }, [0.85, 0.88, 0.94], 0.78, true);
      // Twin rear exhaust nozzles
      [-0.05, 0.05].forEach((nz) => {
        sEngines.addTaperedTube(
          [[0.88, -0.01, ez + nz], [0.98, -0.01, ez + nz]],
          [0.044, 0.036],
          10,
          engineUV,
          [0.68, 0.72, 0.78],
          0.90,
          5
        );
      });
    });
    // Tall swept vertical tail stabilizer fin
    sEngines.addSurface(
      8,
      8,
      (u, v) => {
        const y = 0.12 + v * 0.46;
        const xLead = 0.52 + v * 0.54;
        const xTrail = 1.12 + v * 0.08;
        const x = xLead + u * (xTrail - xLead);
        return [x, y, 0.014];
      },
      finUV,
      [1, 1, 1],
      0.56,
      4,
      { thick: 0.026, metal: 0.52, uvFn: finUV },
      false
    );

    return {
      texCanvas: createConcordeAtlas(),
      pieces: [
        { id: 'wind_tunnel_stand', label: '① 風洞金屬測力底座與俯仰支架', initYaw: 1, initPitch: 0, ...sStand.finish() },
        { id: 'fuselage_tube', label: '② 細長白色超音速主機身與客艙帶', initYaw: 2, initPitch: 1, ...sFuse.finish() },
        { id: 'droop_nose', label: '③ 可下垂「針式」機頭錐與駕駛風擋', initYaw: 3, initPitch: 1, ...sNose.finish() },
        { id: 'ogival_delta_wings', label: '④ 雙曲線 S 形大三角機翼組', initYaw: 1, initPitch: 2, ...sWings.finish() },
        { id: 'turbojet_tail', label: '⑤ 四發動機雙聯吊艙與高聳垂尾', initYaw: 2, initPitch: 1, ...sEngines.finish() }
      ]
    };
  }
};
