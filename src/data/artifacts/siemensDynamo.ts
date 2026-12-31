import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createSiemensDynamoAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1866;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Berlin industrial dark Prussian-green & gunmetal cast iron
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#3C4E4A');
  g1.addColorStop(0.5, '#273532');
  g1.addColorStop(1, '#161F1D');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(180,205,195,0.10)' : 'rgba(10,16,14,0.22)';
    g.fillRect(rand() * 512, rand() * 512, 2 + rand() * 4, 2 + rand() * 4);
  }
  //Machined bevel highlight trim
  g.strokeStyle = '#9AA6A3';
  g.lineWidth = 8;
  g.strokeRect(20, 20, 472, 472);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Enameled copper field & armature windings
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#E88A46');
  g2.addColorStop(0.5, '#C46224');
  g2.addColorStop(1, '#7D350C');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  // Dense parallel copper coil wire grooves
  for (let y = 6; y < 512; y += 14) {
    g.fillStyle = 'rgba(255,212,164,0.34)';
    g.fillRect(512, y, 512, 4);
    g.fillStyle = 'rgba(42,14,2,0.52)';
    g.fillRect(512, y + 9, 512, 4);
  }
  // Insulating shellac linen binding tape bands
  g.fillStyle = 'rgba(235,216,172,0.32)';
  g.fillRect(512, 210, 512, 46);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Segmented copper commutator & steel shaft
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#DF8B4E');
  g3.addColorStop(0.5, '#B35B22');
  g3.addColorStop(1, '#68300E');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 300);
  // Dark mica insulation slots between commutator bars
  g.fillStyle = '#1E1916';
  for (let x = 16; x < 512; x += 32) {
    g.fillRect(x, 512, 6, 300);
  }
  // Polished forged steel shaft & flywheel band
  const gSteel = g.createLinearGradient(0, 812, 0, 1024);
  gSteel.addColorStop(0, '#D4DCE2');
  gSteel.addColorStop(0.5, '#8E99A2');
  gSteel.addColorStop(1, '#4C555D');
  g.fillStyle = gSteel;
  g.fillRect(0, 812, 512, 212);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Polished golden brass terminals & white porcelain insulator
  const g4 = g.createLinearGradient(512, 512, 1024, 780);
  g4.addColorStop(0, '#FFF1BA');
  g4.addColorStop(0.5, '#DFAD36');
  g4.addColorStop(1, '#8C5C14');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 280);
  // White glazed porcelain block
  g.fillStyle = '#F2EFE6';
  g.fillRect(512, 792, 512, 232);
  g.strokeStyle = '#C9C4B6';
  g.lineWidth = 4;
  g.strokeRect(524, 804, 488, 208);
  return c;
}

export const SIEMENS_DYNAMO_ARTIFACT: ArtifactSpec = {
  id: 'siemens_dynamo',
  polityId: 'germany_e5',
  era: 5,
  name: '西門子自激式直流發電機',
  eraTag: 'ERA 5 · 1866 CE · 柏林西門子與哈爾斯克電機廠',
  icon: '⚡',
  material: '普魯士綠鑄鐵機座 × 漆包銅線雙極繞組 × 紫銅整流子',
  desc: '1866 年維爾納·馮·西門子（Werner von Siemens）提出劃時代「電機自激原理」：毋須笨重永久磁鐵或外部電池，只靠鐵芯微弱剩磁即可自行激發出強大電流，直接為城市電燈、有軌電車與工業馬達打開大電力時代。',
  camZDone: -4.95,
  camZWork: -5.75,
  build() {
    const ironUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const ironRect: [number, number, number, number] = [0.03, 0.53, 0.47, 0.97];
    const copperCoilUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const commUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.24 + v * 0.24];
    const steelUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.18];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.26 + v * 0.22];
    const brassRect: [number, number, number, number] = [0.53, 0.27, 0.97, 0.47];
    const porcRect: [number, number, number, number] = [0.53, 0.03, 0.97, 0.21];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Berlin cast-iron industrial bedplate & twin bearing pedestals
    const sBed = createMeshBuilder();
    sBed.addBox(-0.84, 0.84, -0.58, -0.44, -0.54, 0.54, { all: ironRect }, [1, 1, 1], 0.62, true);
    // Corner mounting bolts
    ([
      [-0.74, -0.44],
      [0.74, -0.44],
      [-0.74, 0.44],
      [0.74, 0.44]
    ] as const).forEach(([bx, bz]) => {
      sBed.addTaperedTube([[bx, -0.44, bz], [bx, -0.38, bz]], [0.044, 0.038], 8, steelUV, [1, 1, 1], 0.90, 5);
    });
    // Front & rear A-frame shaft bearing pedestals
    ([-0.54, 0.54] as const).forEach((pz) => {
      sBed.addBox(-0.14, 0.14, -0.44, 0.14, pz - 0.06, pz + 0.06, { all: ironRect }, [1, 1, 1], 0.64, true);
      sBed.addTaperedTube([[0, 0.14, pz - 0.07], [0, 0.14, pz + 0.07]], [0.088, 0.088], 12, brassUV, [1, 1, 1], 0.92, 5);
    });

    // 2. Vertical U-shaped field magnet yoke & twin copper excitation coils
    const sField = createMeshBuilder();
    // Left & right cylindrical copper-wound electromagnet poles
    ([-0.34, 0.34] as const).forEach((px) => {
      // Pole shoe base cradling the armature
      sField.addBox(px - 0.16, px + 0.16, -0.44, 0.06, -0.26, 0.26, { all: ironRect }, [1, 1, 1], 0.66, true);
      // Thick copper field winding column
      sField.addTaperedTube([[px, 0.06, 0], [px, 0.66, 0]], [0.165, 0.165], 18, copperCoilUV, [1, 1, 1], 0.88, 4);
      // Top & bottom brass coil flanges
      [0.08, 0.64].forEach((fy) => {
        sField.addTaperedTube([[px, fy - 0.02, 0], [px, fy + 0.02, 0]], [0.185, 0.185], 18, brassUV, [1, 1, 1], 0.94, 5);
      });
    });
    // Heavy arched iron top yoke bridging both field poles
    sField.addBox(-0.52, 0.52, 0.66, 0.82, -0.18, 0.18, { all: ironRect }, [1, 1, 1], 0.68, true);
    // Brass lifting eye bolt on top yoke
    sField.addTaperedTube(mkCirclePts(0, 0.90, 0, 0.095, 18), Array(19).fill(0.024), 8, steelUV, [1, 1, 1], 0.90, 5);

    // 3. Siemens double-T (shuttle) rotating copper-wound armature & central steel shaft
    const sArmature = createMeshBuilder();
    // Central forged steel drive shaft running front-to-back
    sArmature.addTaperedTube([[0, 0.14, -0.78], [0, 0.14, 0.72]], [0.048, 0.048], 12, steelUV, [1, 1, 1], 0.92, 5);
    // Cylindrical copper-wound armature drum between poles
    sArmature.addTaperedTube([[0, 0.14, -0.26], [0, 0.14, 0.24]], [0.22, 0.22], 20, copperCoilUV, [1, 1, 1], 0.90, 4);
    // End brass binding rings on armature drum
    [-0.25, 0.23].forEach((az) => {
      sArmature.addTaperedTube([[0, 0.14, az - 0.02], [0, 0.14, az + 0.02]], [0.23, 0.23], 20, brassUV, [1, 1, 1], 0.94, 5);
    });

    // 4. Segmented copper commutator barrel & twin angled brass brush-holders (front shaft)
    const sComm = createMeshBuilder();
    sComm.addTaperedTube([[0, 0.14, 0.26], [0, 0.14, 0.44]], [0.115, 0.115], 18, commUV, [1, 1, 1], 0.94, 4);
    // Twin angled brush holder arms pressing onto commutator
    ([-1, 1] as const).forEach((side) => {
      sComm.addTaperedTube(
        [[side * 0.28, 0.34, 0.35], [side * 0.11, 0.19, 0.35]],
        [0.026, 0.022],
        8,
        brassUV,
        [1, 1, 1],
        0.95,
        5
      );
      sComm.addBox(side * 0.32, side * 0.24, 0.30, 0.38, 0.31, 0.39, { all: brassRect }, [1, 1, 1], 0.94, true);
    });

    // 5. Rear spoked cast-iron drive flywheel/pulley + front porcelain-mounted brass binding posts
    const sFly = createMeshBuilder();
    // Rear belt pulley flywheel
    sFly.addTaperedTube(mkCirclePts(0, 0.14, -0.68, 0.36, 28), Array(29).fill([0.045, 0.068]), 10, steelUV, [1, 1, 1], 0.86, 5);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      sFly.addTaperedTube([[0, 0.14, -0.68], [Math.cos(a) * 0.34, 0.14 + Math.sin(a) * 0.34, -0.68]], [0.024, 0.018], 8, steelUV, [1, 1, 1], 0.86, 5);
    }
    // Front white porcelain insulator block & twin brass output binding terminals
    sFly.addBox(-0.68, -0.34, -0.44, -0.34, 0.26, 0.48, { all: porcRect }, [1, 1, 1], 0.36, true);
    ([-0.58, -0.44] as const).forEach((tx) => {
      sFly.addTaperedTube([[tx, -0.34, 0.37], [tx, -0.20, 0.37]], [0.036, 0.030], 10, brassUV, [1, 1, 1], 0.96, 5);
      sFly.addEllipsoid(tx, -0.19, 0.37, 0.044, 0.028, 0.044, 10, 8, brassUV, [1, 1, 1], 0.96, 5);
    });

    return {
      texCanvas: createSiemensDynamoAtlas(),
      pieces: [
        { id: 'cast_iron_bed', label: '① 柏林普魯士綠鑄鐵機座與軸承架', initYaw: 1, initPitch: 0, ...sBed.finish() },
        { id: 'field_yoke', label: '② 雙極電磁鐵定子與銅線勵磁繞組', initYaw: 2, initPitch: 1, ...sField.finish() },
        { id: 'armature_drum', label: '③ 雙T形旋轉電樞與鍛鋼主軸', initYaw: 3, initPitch: 1, ...sArmature.finish() },
        { id: 'commutator_brushes', label: '④ 分片紫銅整流子與雙碳刷架', initYaw: 1, initPitch: 2, ...sComm.finish() },
        { id: 'flywheel_terminals', label: '⑤ 驅動飛輪與瓷座雙黃銅接線柱', initYaw: 2, initPitch: 1, ...sFly.finish() }
      ]
    };
  }
};
