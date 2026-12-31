import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createDripEmitterTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 196504;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Matte black HDPE agricultural supply pipe & blue stripe
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#363C44');
  g1.addColorStop(0.5, '#20242A');
  g1.addColorStop(1, '#14171C');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#2A78B8';
  g.fillRect(0, 224, 512, 24);
  for (let i = 0; i < 240; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.18)';
    g.fillRect(rnd() * 512, rnd() * 512, 16, 4);
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Precision ochre-amber labyrinth pressure-drop channels
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#F0B654');
  g2.addColorStop(0.5, '#C88424');
  g2.addColorStop(1, '#7D4C0E');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  // Zig-zag labyrinth flow baffle teeth
  g.strokeStyle = '#3E2406';
  g.lineWidth = 10;
  for (let x = 540; x < 996; x += 48) {
    g.beginPath();
    g.moveTo(x, 40);
    g.lineTo(x + 24, 210);
    g.lineTo(x, 380);
    g.stroke();
    g.beginPath();
    g.moveTo(x + 24, 130);
    g.lineTo(x + 48, 300);
    g.lineTo(x + 24, 470);
    g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Translucent aqua-blue silicone regulating diaphragm & filter
  const rg3 = g.createRadialGradient(256, 768, 16, 256, 768, 240);
  rg3.addColorStop(0, '#B8F0FF');
  rg3.addColorStop(0.55, '#46A6C8');
  rg3.addColorStop(1, '#1E5E7C');
  g.fillStyle = rg3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(255,255,255,0.45)';
  g.lineWidth = 6;
  [70, 140, 210].forEach((r) => {
    g.beginPath(); g.arc(256, 768, r, 0, Math.PI * 2); g.stroke();
  });

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Negev sandstone plinth & brushed brass fittings
  g.fillStyle = '#C9A878';
  g.fillRect(512, 512, 512, 256);
  for (let i = 0; i < 180; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,245,220,0.14)' : 'rgba(90,62,32,0.14)';
    g.fillRect(512 + rnd() * 512, 512 + rnd() * 256, 12, 6);
  }
  g.fillStyle = '#D9A438';
  g.fillRect(512, 768, 512, 256);
  return c;
}

export const DRIP_EMITTER_ARTIFACT: ArtifactSpec = {
  id: 'drip_emitter',
  polityId: 'il_e6',
  era: 6,
  name: '以色列內蓋夫迷宮式滴灌噴頭',
  eraTag: 'ERA 6 · 1965 CE · 以色列內蓋夫哈澤里姆基布茲',
  icon: '💧',
  material: '抗紫外線聚乙烯管 × 鋸齒迷宮流道芯 × 矽膠穩壓膜',
  desc: '1965 年水利工程師辛姆查·布拉斯與內蓋夫基布茲合作量產嘅革命性節水灌溉元件：水流經內部鋸齒狀「迷宮降壓通道」同彈性矽膠膜穩壓後，以每小時數公升穩定滲入植物根部，令極端荒漠成功變成高產綠洲。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const pipeUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const mazeUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const silUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.22, 0.25 + Math.sin(a) * v * 0.22];
    };
    const sandUV: [number, number, number, number] = [0.52, 0.26, 0.98, 0.48];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.22];

    // 1. Negev sandstone display base & horizontal HDPE agricultural lateral pipe
    const sPipe = createMeshBuilder();
    sPipe.addBox(-0.88, 0.88, -0.92, -0.78, -0.44, 0.44, { all: sandUV }, [1, 1, 1], 0.20);
    // Support cradle collars holding horizontal supply pipe
    ([-0.54, 0.54] as const).forEach((cx) => {
      sPipe.addTaperedTube([[cx, -0.78, 0], [cx, -0.46, 0]], [0.06, 0.05], 10, brassUV, [1, 1, 1], 0.92, 5);
    });
    // Horizontal matte black HDPE supply pipe
    sPipe.addTaperedTube([[-0.96, -0.34, 0], [0.96, -0.34, 0]], [0.20, 0.20], 20, pipeUV, [1, 1, 1], 0.26, 4);
    // Barbed brass end coupling rings
    ([-0.92, 0.92] as const).forEach((ex) => {
      sPipe.addTaperedTube([[ex - 0.04, -0.34, 0], [ex + 0.04, -0.34, 0]], [0.23, 0.23], 18, brassUV, [1, 1, 1], 0.92, 5);
    });

    // 2. Precision zig-zag labyrinth pressure-drop core rising into cutaway housing
    const sMaze = createMeshBuilder();
    sMaze.addTaperedTube([[0, -0.18, 0], [0, 0.46, 0]], [0.16, 0.16], 18, mazeUV, [1, 1, 1], 0.34, 4);
    // Protruding helical labyrinth baffle fins around core
    for (let i = 0; i < 6; i++) {
      const y = -0.08 + i * 0.09;
      sMaze.addTaperedTube([[0, y - 0.015, 0], [0, y + 0.015, 0]], [0.195, 0.195], 18, mazeUV, [1, 1, 1], 0.38, 5);
    }

    // 3. Elastic aqua-blue silicone pressure-compensating diaphragm & inlet filter basket
    const sSil = createMeshBuilder();
    sSil.addTaperedTube([[0, -0.34, 0], [0, -0.16, 0]], [0.11, 0.13], 14, silUV, [1, 1, 1], 0.24, 5);
    sSil.addSurface(
      8,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.24;
        const dome = Math.cos(v * Math.PI * 0.5) * 0.05;
        return [Math.cos(a) * r, 0.49 + dome, Math.sin(a) * r];
      },
      silUV,
      [1, 1, 1],
      0.28,
      5,
      { thick: 0.022, metal: 0.24, uvFn: silUV },
      true
    );

    // 4. Cutaway molded polymer emitter barrel revealing labyrinth core inside
    const sCase = createMeshBuilder();
    sCase.addSurface(
      14,
      26,
      (u, v) => {
        // 260-degree cutaway sleeve revealing internal maze & diaphragm!
        const a = Math.PI * 0.78 + u * Math.PI * 1.44;
        const r = 0.28 + Math.sin(v * Math.PI) * 0.02;
        const y = -0.16 + v * 0.72;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      pipeUV,
      [1, 1, 1],
      0.28,
      4,
      { thick: 0.030, metal: 0.24, uvFn: pipeUV },
      true
    );
    // Top cap outlet collar
    sCase.addTaperedTube([[0, 0.54, 0], [0, 0.68, 0]], [0.30, 0.18], 20, pipeUV, [1, 1, 1], 0.28, 5);

    // 5. Brass outlet turret & arching micro-tube root emitter spout
    const sSpout = createMeshBuilder();
    sSpout.addTaperedTube([[0, 0.66, 0], [0, 0.80, 0]], [0.11, 0.09], 12, brassUV, [1, 1, 1], 0.94, 5);
    sSpout.addTaperedTube(
      [[0, 0.78, 0], [0.16, 0.92, 0.06], [0.42, 0.84, 0.14], [0.60, 0.52, 0.16]],
      [0.044, 0.038, 0.034, 0.028],
      10,
      pipeUV,
      [1, 1, 1],
      0.26,
      4
    );
    // Aqua water droplet tip emerging at micro-spout end
    sSpout.addEllipsoid(0.60, 0.44, 0.16, 0.042, 0.065, 0.042, 12, 8, silUV, [1, 1, 1], 0.42, 5);

    return {
      texCanvas: createDripEmitterTextureAtlas(),
      pieces: [
        { id: 'supply_pipe', label: '① 黑色高密度聚乙烯供水支管與岩座', initYaw: 1, initPitch: 0, ...sPipe.finish() },
        { id: 'labyrinth_core', label: '② 鋸齒迷宮式降壓流道內芯', initYaw: 2, initPitch: 1, ...sMaze.finish() },
        { id: 'silicone_diaphragm', label: '③ 彈性矽膠穩壓薄膜與濾網閥座', initYaw: 3, initPitch: 1, ...sSil.finish() },
        { id: 'emitter_casing', label: '④ 半剖視防曬工程外殼與頂蓋', initYaw: 1, initPitch: 2, ...sCase.finish() },
        { id: 'root_riser', label: '⑤ 黃銅出水接頭與微管導流滴嘴', initYaw: 2, initPitch: 1, ...sSpout.finish() }
      ]
    };
  }
};
