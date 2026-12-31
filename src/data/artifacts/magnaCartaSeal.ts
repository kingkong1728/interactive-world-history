import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createMagnaCartaSealAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1215;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Aged crimson-amber beeswax seal relief (throne + beaded Latin legend)
  const rg1 = g.createRadialGradient(256, 256, 18, 256, 256, 256);
  rg1.addColorStop(0, '#D49546');
  rg1.addColorStop(0.58, '#A96728');
  rg1.addColorStop(0.86, '#7C4316');
  rg1.addColorStop(1, '#4E270B');
  g.fillStyle = rg1;
  g.fillRect(0, 0, 512, 512);
  // Wax organic stippling
  for (let i = 0; i < 650; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(255,220,165,0.10)' : 'rgba(42,18,6,0.16)';
    g.beginPath();
    g.arc(rand() * 512, rand() * 512, 1.5 + rand() * 3.5, 0, Math.PI * 2);
    g.fill();
  }
  // Concentric beaded inscription rings
  g.strokeStyle = 'rgba(54,26,8,0.68)';
  [236, 198, 158].forEach((r, idx) => {
    g.lineWidth = idx === 1 ? 3 : 4;
    g.beginPath();
    g.arc(256, 256, r, 0, Math.PI * 2);
    g.stroke();
  });
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    g.fillStyle = i % 2 === 0 ? '#E8B86D' : '#6A3710';
    g.beginPath();
    g.arc(256 + Math.cos(a) * 217, 256 + Math.sin(a) * 217, 5.5, 0, Math.PI * 2);
    g.fill();
    // Stylized Latin legend strokes between outer rings
    g.save();
    g.translate(256 + Math.cos(a) * 178, 256 + Math.sin(a) * 178);
    g.rotate(a + Math.PI / 2);
    g.fillStyle = 'rgba(244,208,142,0.75)';
    g.fillRect(-3, -10, 6, 20);
    if (i % 3 === 0) g.fillRect(-6, -10, 12, 4);
    g.restore();
  }
  // Central royal throne motif silhouette
  g.fillStyle = 'rgba(235,186,108,0.52)';
  g.fillRect(210, 196, 92, 130);
  g.strokeStyle = 'rgba(58,28,8,0.75)';
  g.lineWidth = 4;
  g.strokeRect(210, 196, 92, 130);
  g.beginPath();
  g.arc(256, 178, 24, 0, Math.PI * 2);
  g.fill();
  g.stroke();

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Engraved patinated bronze seal matrix
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#E7C16B');
  g2.addColorStop(0.5, '#AF8332');
  g2.addColorStop(1, '#5D4418');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  // Subtle brushed metal & verdigris patina
  for (let i = 0; i < 360; i++) {
    g.strokeStyle = rand() > 0.72 ? 'rgba(64,116,96,0.16)' : 'rgba(255,244,200,0.10)';
    g.lineWidth = 1.5;
    const y = rand() * 512;
    g.beginPath();
    g.moveTo(512, y);
    g.lineTo(1024, y + (rand() - 0.5) * 14);
    g.stroke();
  }
  g.strokeStyle = 'rgba(48,32,8,0.72)';
  [226, 186, 146].forEach((r) => {
    g.lineWidth = 3.5;
    g.beginPath();
    g.arc(768, 256, r, 0, Math.PI * 2);
    g.stroke();
  });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    g.beginPath();
    g.moveTo(768 + Math.cos(a) * 146, 256 + Math.sin(a) * 146);
    g.lineTo(768 + Math.cos(a) * 226, 256 + Math.sin(a) * 226);
    g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Calfskin parchment charter tag with Latin iron-gall ink lines
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#F3E7CB');
  g3.addColorStop(0.55, '#E4D0A6');
  g3.addColorStop(1, '#C5AB7B');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let i = 0; i < 500; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(130,98,54,0.08)' : 'rgba(255,250,236,0.14)';
    g.fillRect(rand() * 512, 512 + rand() * 512, 2 + rand() * 5, 1.5);
  }
  // Parchment ruled lines & medieval court-hand script bars
  g.strokeStyle = 'rgba(148,112,68,0.34)';
  g.lineWidth = 1.5;
  for (let y = 556; y < 984; y += 34) {
    g.beginPath();
    g.moveTo(34, y);
    g.lineTo(478, y);
    g.stroke();
    // Script strokes
    g.fillStyle = 'rgba(56,36,20,0.78)';
    let x = 44;
    while (x < 452) {
      const w = 14 + Math.floor(rand() * 28);
      if (x + w < 462) {
        g.fillRect(x, y - 13, w, 5.5);
        if (rand() > 0.45) g.fillRect(x + 2, y - 19, 3, 12);
      }
      x += w + 8 + rand() * 8;
    }
  }
  // Crimson illuminated initial box at top-left of parchment
  g.fillStyle = '#942922';
  g.fillRect(36, 540, 52, 52);
  g.strokeStyle = '#C99838';
  g.lineWidth = 3;
  g.strokeRect(36, 540, 52, 52);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Woven crimson & forest-green silk cord texture
  g.fillStyle = '#7F2320';
  g.fillRect(512, 512, 512, 512);
  for (let y = 512; y < 1024; y += 16) {
    for (let x = 512; x < 1024; x += 16) {
      const diag = ((x + y) / 16) % 2 === 0;
      g.fillStyle = diag ? '#9C2B27' : '#26593C';
      g.fillRect(x + 1, y + 1, 14, 14);
      g.fillStyle = 'rgba(250,224,158,0.22)';
      g.fillRect(x + 4, y + 4, 4, 4);
    }
  }
  return c;
}

export const MAGNA_CARTA_SEAL_ARTIFACT: ArtifactSpec = {
  id: 'magna_carta_seal',
  polityId: 'medieval_eu_e3',
  era: 3,
  name: '大憲章雙面青銅蜂蠟御璽',
  eraTag: 'ERA 3 · 1215 CE · 英格蘭蘭尼米德',
  icon: '📜',
  material: '天然蜂蠟雙面浮雕 × 鑄銅陰刻印模 × 紅綠編織絲帶',
  desc: '1215 年《大憲章》最核心嘅王室法律憑證：以開合青銅印模壓出雙面蜂蠟御璽（正面王者登基、背面騎士馳馬），再穿以紅綠絲帶懸繫於小牛皮紙憲章底部，象徵「連君主亦受成文契約約束」。',
  camZDone: -4.45,
  camZWork: -5.25,
  build() {
    const waxUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.23, 0.75 + Math.sin(a) * v * 0.23];
    };
    const bronzeUV = (u: number, v: number): [number, number] => [0.53 + u * 0.44, 0.53 + v * 0.44];
    const bronzeDiscUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.75 + Math.cos(a) * v * 0.22, 0.75 + Math.sin(a) * v * 0.22];
    };
    const parchmentUV = (u: number, v: number): [number, number] => [0.03 + u * 0.44, 0.03 + v * 0.44];
    const silkUV = (u: number, v: number): [number, number] => [0.53 + u * 0.44, 0.03 + v * 0.44];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Double-sided beeswax royal seal disc with raised legend rim & throne relief
    const sWax = createMeshBuilder();
    sWax.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.56;
        const relief = (r > 0.44 ? 0.024 : 0) + (r < 0.26 ? Math.cos(r * 6) * 0.022 : 0);
        return [Math.cos(a) * r, -0.18 + Math.sin(a) * r, 0.052 + relief];
      },
      waxUV,
      [1, 1, 1],
      0.18,
      6,
      { thick: 0.105, metal: 0.16, uvFn: waxUV },
      false
    );
    // Raised outer wax collar lip
    sWax.addTaperedTube(
      mkCirclePts(0, -0.18, 0.01, 0.55, 34),
      Array(35).fill([0.045, 0.062]),
      8,
      waxUV,
      [1, 1, 1],
      0.20,
      6
    );
    // Central carved royal figure boss
    sWax.addEllipsoid(0, -0.18, 0.075, 0.15, 0.24, 0.042, 12, 10, waxUV, [1, 0.94, 0.85], 0.22, 5);

    // 2. Lower heavy bronze matrix cradle with twin alignment lugs
    const sLowerMatrix = createMeshBuilder();
    sLowerMatrix.addSurface(
      8,
      34,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.65;
        return [Math.cos(a) * r, -0.18 + Math.sin(a) * r, -0.105];
      },
      bronzeDiscUV,
      [1, 1, 1],
      0.88,
      6,
      { thick: 0.065, metal: 0.86, uvFn: bronzeDiscUV },
      false
    );
    sLowerMatrix.addTaperedTube(
      mkCirclePts(0, -0.18, -0.095, 0.63, 34),
      Array(35).fill(0.042),
      8,
      bronzeUV,
      [1, 1, 1],
      0.90,
      6
    );
    // Alignment hinge lugs at left & right
    ([-1, 1] as const).forEach((side) => {
      sLowerMatrix.addBox(
        side * 0.62 - 0.06,
        side * 0.62 + 0.06,
        -0.24,
        -0.12,
        -0.16,
        -0.01,
        { all: [0.54, 0.54, 0.96, 0.96] },
        [1, 1, 1],
        0.90,
        true
      );
      sLowerMatrix.addTaperedTube(
        [[side * 0.62, -0.18, -0.16], [side * 0.62, -0.18, 0.06]],
        [0.028, 0.022],
        8,
        bronzeUV,
        [1, 1, 1],
        0.92,
        5
      );
    });

    // 3. Upper hinged bronze matrix lid & sculpted trefoil handle (slightly tilted open for museum display)
    const sUpperMatrix = createMeshBuilder();
    const tilt = -0.34;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const tiltPt = (x: number, y: number, z: number): [number, number, number] => {
      const dy = y - 0.48;
      return [x, 0.48 + dy * ct - z * st, dy * st + z * ct];
    };
    sUpperMatrix.addSurface(
      8,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.62;
        return tiltPt(Math.cos(a) * r, -0.18 + Math.sin(a) * r, 0.14);
      },
      bronzeDiscUV,
      [1, 1, 1],
      0.90,
      6,
      { thick: 0.055, metal: 0.88, uvFn: bronzeDiscUV },
      false
    );
    // Trefoil handle arch behind upper matrix
    sUpperMatrix.addTaperedTube(
      [tiltPt(-0.18, -0.18, 0.18), tiltPt(0, -0.18, 0.36), tiltPt(0.18, -0.18, 0.18)],
      [0.036, 0.044, 0.036],
      8,
      bronzeUV,
      [1, 1, 1],
      0.92,
      5
    );
    sUpperMatrix.addEllipsoid(...tiltPt(0, -0.18, 0.38), 0.065, 0.065, 0.055, 10, 8, bronzeUV, [1, 1, 1], 0.94, 5);

    // 4. Braided crimson & green silk cord linking seal to parchment tag
    const sCord = createMeshBuilder();
    sCord.addTaperedTube(
      [[-0.04, 0.34, 0.0], [-0.05, 0.50, 0.01], [-0.02, 0.66, 0.02]],
      [0.026, 0.026, 0.026],
      8,
      silkUV,
      [1, 1, 1],
      0.24,
      4
    );
    sCord.addTaperedTube(
      [[0.04, 0.34, 0.0], [0.05, 0.50, -0.01], [0.02, 0.66, 0.02]],
      [0.026, 0.026, 0.026],
      8,
      silkUV,
      [0.85, 0.98, 0.86],
      0.24,
      4
    );
    // Braided hanging loop below wax disc
    sCord.addTaperedTube(
      [[0, -0.72, 0.0], [-0.06, -0.84, 0.02], [0, -0.92, 0.0], [0.06, -0.84, -0.02], [0, -0.72, 0.0]],
      [0.024, 0.028, 0.032, 0.028, 0.024],
      8,
      silkUV,
      [1, 1, 1],
      0.24,
      4
    );

    // 5. Folded calfskin parchment charter tag with Latin calligraphy & gilt rod
    const sParchment = createMeshBuilder();
    sParchment.addSurface(
      10,
      14,
      (u, v) => {
        const x = (u - 0.5) * 1.18;
        const y = 0.62 + v * 0.58;
        const z = Math.sin(u * Math.PI * 2) * 0.022 + 0.02;
        return [x, y, z];
      },
      parchmentUV,
      [1, 1, 1],
      0.16,
      5,
      { thick: 0.022, metal: 0.14, uvFn: parchmentUV },
      false
    );
    // Folded lower plica hem where cord passes through
    sParchment.addBox(-0.60, 0.60, 0.58, 0.68, -0.005, 0.055, { all: [0.04, 0.04, 0.46, 0.18] }, [1, 1, 1], 0.18, true);

    return {
      texCanvas: createMagnaCartaSealAtlas(),
      pieces: [
        { id: 'seal_disc', label: '① 雙面浮雕御璽蜂蠟餅', initYaw: 1, initPitch: 0, ...sWax.finish() },
        { id: 'brass_matrix_lower', label: '② 下層鑄銅陰刻印模與雙耳定位柱', initYaw: 2, initPitch: 1, ...sLowerMatrix.finish() },
        { id: 'brass_matrix_upper', label: '③ 上層對扣印模與雕花提把', initYaw: 3, initPitch: 1, ...sUpperMatrix.finish() },
        { id: 'silk_cord', label: '④ 雙股紅綠編織絲帶與穿孔掛環', initYaw: 1, initPitch: 2, ...sCord.finish() },
        { id: 'parchment_tag', label: '⑤ 羊皮紙憲章附簽與拉丁花體尾款', initYaw: 2, initPitch: 1, ...sParchment.finish() }
      ]
    };
  }
};
