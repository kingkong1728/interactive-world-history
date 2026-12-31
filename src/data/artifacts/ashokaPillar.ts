import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createAshokaPillarTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Deterministic PRNG for warm Chunar sandstone grain & mineral flecks
  let seed = 26103;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Polished buff-ochre Chunar sandstone & Brahmi edict band
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#E8CCA0');
  g1.addColorStop(0.5, '#D4AE78');
  g1.addColorStop(1, '#AE844E');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 600; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,244,218,0.14)' : 'rgba(110,74,34,0.12)';
    g.beginPath();
    g.arc(rnd() * 512, rnd() * 512, 1 + rnd() * 3.5, 0, Math.PI * 2);
    g.fill();
  }
  // Vertical Mauryan mirror-polish sheen streaks
  for (let x = 16; x < 500; x += 28) {
    g.fillStyle = 'rgba(255,248,225,0.09)';
    g.fillRect(x, 0, 10, 512);
  }
  // Carved Brahmi inscription lines in middle strip
  g.strokeStyle = '#5E3F1E';
  g.lineWidth = 4;
  g.strokeRect(18, 150, 476, 210);
  g.fillStyle = '#4B3014';
  g.font = '700 28px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const brahmiRows = [
    '𑀤𑁂𑀯𑀸𑀦𑀁𑀧𑀺𑀬𑁂𑀦  𑀧𑀺𑀬𑀤𑀲𑀺𑀦',
    '⊥  ┼  △  ∩  ⊢  ○  λ  Ψ  ∪',
    '┼  ○  ⊢  △  ⊥  ∪  λ  ┼  ∩',
    '𑀥𑀁𑀫𑀮𑀺𑀧𑀺  𑀮𑁂𑀔𑀸𑀧𑀺𑀢𑀸'
  ];
  brahmiRows.forEach((row, idx) => {
    g.fillText(row, 256, 186 + idx * 46);
  });

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Sculpted golden-ochre lion mane & fur tufts
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#F0D39A');
  g2.addColorStop(0.55, '#CFA364');
  g2.addColorStop(1, '#9A6E36');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let row = 0; row < 14; row++) {
    const y = row * 36;
    const shift = (row % 2) * 20;
    for (let x = 512; x < 1024; x += 40) {
      const cx = x + shift + 16;
      const cy = y + 18;
      g.strokeStyle = 'rgba(92,58,20,0.48)';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(cx, cy, 14, 0.1 * Math.PI, 1.15 * Math.PI);
      g.stroke();
      g.strokeStyle = 'rgba(255,244,208,0.38)';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(cx - 2, cy - 2, 11, 1.1 * Math.PI, 1.9 * Math.PI);
      g.stroke();
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Inverted bell-lotus fluted petals & beaded astragal
  const g3 = g.createLinearGradient(0, 512, 0, 1024);
  g3.addColorStop(0, '#DFBC84');
  g3.addColorStop(0.5, '#C4995E');
  g3.addColorStop(1, '#946B38');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let x = 16; x < 496; x += 32) {
    const pg = g.createLinearGradient(x, 530, x + 28, 1004);
    pg.addColorStop(0, '#F1D6A2');
    pg.addColorStop(0.5, '#C79B5E');
    pg.addColorStop(1, '#7D5629');
    g.fillStyle = pg;
    g.beginPath();
    g.moveTo(x + 14, 526);
    g.quadraticCurveTo(x + 28, 760, x + 24, 1000);
    g.lineTo(x + 4, 1000);
    g.quadraticCurveTo(x, 760, x + 14, 526);
    g.fill();
    g.strokeStyle = 'rgba(84,52,20,0.55)';
    g.lineWidth = 2;
    g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Abacus wheel frieze & Dharma Chakra spokes
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#E4C48C');
  g4.addColorStop(1, '#B3854A');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#5D3C18';
  g.lineWidth = 8;
  g.strokeRect(528, 528, 480, 480);
  // 24-spoke wheel emblem in Q4 center
  const wx = 768;
  const wy = 768;
  g.strokeStyle = '#4B2E10';
  g.lineWidth = 10;
  g.beginPath();
  g.arc(wx, wy, 178, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 6;
  g.beginPath();
  g.arc(wx, wy, 48, 0, Math.PI * 2);
  g.stroke();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(wx + Math.cos(a) * 48, wy + Math.sin(a) * 48);
    g.lineTo(wx + Math.cos(a) * 178, wy + Math.sin(a) * 178);
    g.stroke();
  }
  return c;
}

export const ASHOKA_PILLAR_ARTIFACT: ArtifactSpec = {
  id: 'ashoka_pillar',
  polityId: 'maurya_e2',
  era: 2,
  name: '阿育王石柱',
  eraTag: 'ERA 2 · 約前 250 年 · 孔雀王朝鹿野苑',
  icon: '🦁',
  material: '鏡面磨光丘納爾砂岩 × 波羅密文銘刻 × 四獅法輪柱頭',
  desc: '阿育王喺羯陵伽戰後立於鹿野苑嘅整塊砂岩紀念柱，表面經孔雀工匠打磨出鏡面光澤：柱身刻有寬容治國法敕，頂部四隻背對背雄獅守護四方，二十四輻法輪後來成為現代印度國徽與國旗核心象徵。',
  camZDone: -4.85,
  camZWork: -5.65,
  build() {
    const stoneUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const shaftUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const lionUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const lotusUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const wheelUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    const stoneBack = {
      thick: 0.028,
      metal: 0.24,
      uvFn: lotusUV
    };

    // 1. Stepped pedestal & mirror-polished Chunar sandstone shaft with Brahmi inscription
    const sShaft = createMeshBuilder();
    sShaft.addBox(-0.62, 0.62, -1.16, -1.04, -0.62, 0.62, { all: stoneUV }, [1, 1, 1], 0.22);
    sShaft.addBox(-0.46, 0.46, -1.04, -0.94, -0.46, 0.46, { all: stoneUV }, [1, 1, 1], 0.24);
    sShaft.addTaperedTube(
      [[0, -0.94, 0], [0, -0.52, 0], [0, -0.10, 0]],
      [0.27, 0.245, 0.22],
      22,
      shaftUV,
      [1, 1, 1],
      0.34,
      4
    );

    // 2. Inverted Persian-Mauryan bell-lotus capital & beaded astragal necking
    const sLotus = createMeshBuilder();
    sLotus.addSurface(
      14,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const flute = Math.abs(Math.sin(u * Math.PI * 16)) * 0.024;
        const r = 0.39 - Math.pow(v, 0.75) * 0.16 + flute * (1 - v * 0.4);
        const y = -0.12 + v * 0.28;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      lotusUV,
      [1, 1, 1],
      0.30,
      4,
      stoneBack,
      true
    );
    // Rope-molding astragal collar ring
    const astragalPts: [number, number, number][] = [];
    const astragalRad: number[] = [];
    for (let i = 0; i <= 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      astragalPts.push([Math.cos(a) * 0.245, 0.165, Math.sin(a) * 0.245]);
      astragalRad.push(0.036 + 0.008 * Math.sin(i * 2.2));
    }
    sLotus.addTaperedTube(astragalPts, astragalRad, 8, lotusUV, [1, 1, 1], 0.32, 5);

    // 3. Cylindrical abacus drum & four cardinal Dharma Chakra wheel reliefs
    const sAbacus = createMeshBuilder();
    sAbacus.addTaperedTube(
      [[0, 0.18, 0], [0, 0.41, 0]],
      [0.37, 0.38],
      24,
      wheelUV,
      [1, 1, 1],
      0.32,
      4
    );
    sAbacus.addTaperedTube(
      [[0, 0.39, 0], [0, 0.43, 0]],
      [0.40, 0.39],
      24,
      shaftUV,
      [1, 1, 1],
      0.30,
      5
    );
    // Four cardinal wheel medallions protruding around the abacus drum
    ([0, Math.PI * 0.5, Math.PI, Math.PI * 1.5] as const).forEach((ang) => {
      const cx = Math.cos(ang) * 0.38;
      const cz = Math.sin(ang) * 0.38;
      sAbacus.addEllipsoid(cx, 0.295, cz, 0.068, 0.088, 0.068, 12, 8, wheelUV, [1, 1, 1], 0.35, 5);
    });

    // 4. Four addorsed seated Mauryan lions facing the four cardinal directions
    const sLions = createMeshBuilder();
    // Central core joining the four lions back-to-back
    sLions.addTaperedTube([[0, 0.42, 0], [0, 0.84, 0]], [0.22, 0.17], 16, lionUV, [1, 1, 1], 0.32, 4);
    ([0, Math.PI * 0.5, Math.PI, Math.PI * 1.5] as const).forEach((ang) => {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const px = -sa;
      const pz = ca;
      // Muscular lion chest & seated torso
      sLions.addEllipsoid(ca * 0.20, 0.62, sa * 0.20, 0.13, 0.19, 0.13, 12, 10, lionUV, [1, 1, 1], 0.34, 5);
      // Lion head facing outward
      sLions.addEllipsoid(ca * 0.25, 0.85, sa * 0.25, 0.115, 0.115, 0.115, 12, 10, lionUV, [1, 1, 1], 0.36, 5);
      // Carved muzzle protruding forward
      sLions.addEllipsoid(ca * 0.35, 0.83, sa * 0.35, 0.065, 0.055, 0.065, 10, 8, lionUV, [1, 1, 1], 0.34, 6);
      // Front forelegs resting on abacus top
      ([-0.068, 0.068] as const).forEach((off) => {
        sLions.addTaperedTube(
          [
            [ca * 0.22 + px * off, 0.60, sa * 0.22 + pz * off],
            [ca * 0.29 + px * off, 0.43, sa * 0.29 + pz * off]
          ],
          [0.042, 0.036],
          8,
          lionUV,
          [1, 1, 1],
          0.32,
          5
        );
      });
    });

    // 5. Crowning 24-spoke Dharma Chakra wheel atop the lion capital
    const sCrown = createMeshBuilder();
    sCrown.addTaperedTube([[0, 0.82, 0], [0, 0.96, 0]], [0.09, 0.065], 12, shaftUV, [1, 1, 1], 0.32, 5);
    const rimPts: [number, number, number][] = [];
    const rimRad: number[] = [];
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      rimPts.push([Math.cos(a) * 0.24, 1.15 + Math.sin(a) * 0.24, 0]);
      rimRad.push(0.028);
    }
    sCrown.addTaperedTube(rimPts, rimRad, 8, wheelUV, [1, 1, 1], 0.38, 4);
    sCrown.addEllipsoid(0, 1.15, 0, 0.065, 0.065, 0.042, 12, 8, wheelUV, [1, 1, 1], 0.38, 5);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI;
      sCrown.addTaperedTube(
        [
          [-Math.cos(a) * 0.22, 1.15 - Math.sin(a) * 0.22, 0],
          [Math.cos(a) * 0.22, 1.15 + Math.sin(a) * 0.22, 0]
        ],
        [0.011, 0.011],
        6,
        wheelUV,
        [1, 1, 1],
        0.36,
        6
      );
    }

    return {
      texCanvas: createAshokaPillarTextureAtlas(),
      pieces: [
        { id: 'pillar_shaft', label: '① 鏡面磨光丘納爾砂岩柱身與法敕座', initYaw: 1, initPitch: 0, ...sShaft.finish() },
        { id: 'lotus_bell', label: '② 倒垂十六瓣蓮花鐘形柱頸', initYaw: 2, initPitch: 1, ...sLotus.finish() },
        { id: 'abacus_wheel', label: '③ 四獸與法輪浮雕圓鼓臺座', initYaw: 3, initPitch: 1, ...sAbacus.finish() },
        { id: 'lion_capital', label: '④ 四方背對背伏坐雄獅主體', initYaw: 1, initPitch: 2, ...sLions.finish() },
        { id: 'crown_chakra', label: '⑤ 頂部二十四輻大法輪冠冕', initYaw: 2, initPitch: 1, ...sCrown.finish() }
      ]
    };
  }
};
