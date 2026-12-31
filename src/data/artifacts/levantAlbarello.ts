import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createLevantAlbarelloAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1187;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Tin-glazed ivory ceramic body with cobalt blue & lustre bands
  const g1 = g.createLinearGradient(0, 0, 0, 512);
  g1.addColorStop(0, '#F5EFE0');
  g1.addColorStop(0.5, '#EAE0CB');
  g1.addColorStop(1, '#D7C8AA');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Subtle ceramic craze & glaze speckles
  for (let i = 0; i < 420; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(255,255,250,0.22)' : 'rgba(136,112,78,0.12)';
    g.fillRect(rand() * 512, rand() * 512, 2, 2);
  }
  // Horizontal cobalt blue decorative bands
  [54, 152, 360, 456].forEach((y) => {
    g.fillStyle = '#1D447C';
    g.fillRect(0, y, 512, 16);
    g.fillStyle = '#C9983A';
    g.fillRect(0, y + 18, 512, 6);
  });
  // Central Middle Eastern geometric lattice & botanical vine motifs
  g.strokeStyle = '#1D447C';
  g.lineWidth = 4;
  for (let x = 24; x < 512; x += 64) {
    g.beginPath();
    g.moveTo(x, 192);
    g.lineTo(x + 32, 256);
    g.lineTo(x, 320);
    g.lineTo(x - 32, 256);
    g.closePath();
    g.stroke();
    // Gold lustre centre leaf
    g.fillStyle = '#C48B28';
    g.beginPath();
    g.arc(x, 256, 12, 0, Math.PI * 2);
    g.fill();
  }
  // Pseudo-Kufic calligraphic band
  g.fillStyle = '#244F8C';
  for (let x = 16; x < 498; x += 24) {
    g.fillRect(x, 96, 6, 36);
    g.fillRect(x, 126, 16, 6);
    if (x % 48 === 16) g.fillRect(x + 10, 108, 6, 24);
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Cobalt-lustre neck collar & glazed medallion scroll
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#234C8A');
  g2.addColorStop(0.5, '#193769');
  g2.addColorStop(1, '#10254A');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let x = 528; x < 1012; x += 48) {
    g.strokeStyle = '#DFB252';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(x, 256, 20, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#F2E7CF';
    g.beginPath();
    g.arc(x, 256, 7, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#E0B24C';
  g.fillRect(512, 64, 512, 18);
  g.fillRect(512, 430, 512, 18);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Carved Damascus cedarwood plinth with geometric star inlay
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#8A5830');
  g3.addColorStop(0.5, '#683E1E');
  g3.addColorStop(1, '#472811');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let y = 516; y < 1020; y += 8) {
    g.strokeStyle = rand() > 0.5 ? 'rgba(42,20,6,0.28)' : 'rgba(182,126,72,0.16)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(170, y + (rand() - 0.5) * 12, 340, y + (rand() - 0.5) * 12, 512, y);
    g.stroke();
  }
  g.strokeStyle = '#E4C484';
  g.lineWidth = 5;
  g.strokeRect(26, 538, 460, 460);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Pleated parchment cover & brass spice spoon
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#EEDEC0');
  g4.addColorStop(0.6, '#C8A874');
  g4.addColorStop(1, '#9E773C');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  for (let x = 524; x < 1012; x += 22) {
    g.strokeStyle = 'rgba(104,72,34,0.34)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, 512);
    g.lineTo(x, 1024);
    g.stroke();
  }
  // Golden brass strip along lower right for ladle
  const gBrass = g.createLinearGradient(512, 840, 1024, 1024);
  gBrass.addColorStop(0, '#F5D882');
  gBrass.addColorStop(0.5, '#C4902C');
  gBrass.addColorStop(1, '#7D5414');
  g.fillStyle = gBrass;
  g.fillRect(512, 820, 512, 204);
  return c;
}

export const LEVANT_ALBARELLO_ARTIFACT: ArtifactSpec = {
  id: 'levant_albarello',
  polityId: 'jerusalem_e3',
  era: 3,
  name: '黎凡特錫釉彩陶藥罐',
  eraTag: 'ERA 3 · 12 世紀 · 耶路撒冷與阿卡港藥房',
  icon: '🏺',
  material: '錫釉青花陶土 × 金彩阿拉伯蔓草紋 × 羊皮紙封口',
  desc: '中世紀黎凡特同十字軍醫院藥房極具代表性嘅「束腰」貯藥陶罐（Albarello）：中間凹腰設計方便醫師單手由木架穩固抽出，罐身繪滿鈷藍伊斯蘭蔓草與金彩紋飾，用羊皮紙封口防潮，專盛大馬士革草藥、糖漿同阿拉伯香料。',
  camZDone: -4.55,
  camZWork: -5.35,
  build() {
    const ceramicUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const collarUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const woodUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const parchmentUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.22 + v * 0.26];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.16];

    // 1. Damascus carved octagonal cedarwood apothecary stand
    const sStand = createMeshBuilder();
    sStand.addSurface(
      6,
      8,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.64 - v * 0.10;
        const y = -0.82 + v * 0.18;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      woodUV,
      [1, 1, 1],
      0.18,
      2,
      { thick: 0.06, metal: 0.18, uvFn: woodUV },
      false
    );
    // Stand top disc
    sStand.addSurface(
      4,
      8,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.54;
        return [Math.cos(a) * r, -0.64, Math.sin(a) * r];
      },
      woodUV,
      [1, 1, 1],
      0.20,
      2,
      { thick: 0.035, metal: 0.18, uvFn: woodUV },
      true
    );

    // 2. Classic waisted cylindrical tin-glazed albarello ceramic body
    const sBody = createMeshBuilder();
    sBody.addSurface(
      18,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        // Classic concave waisted profile: wide foot (0.36) -> belly (0.44) -> waist (0.33) -> upper shoulder (0.43)
        const r =
          v < 0.16
            ? 0.34 + (v / 0.16) * 0.10
            : 0.44 - Math.sin(((v - 0.16) / 0.84) * Math.PI) * 0.105;
        const y = -0.63 + v * 1.06;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      ceramicUV,
      [1, 1, 1],
      0.28,
      6,
      { thick: 0.048, metal: 0.24, uvFn: ceramicUV },
      false
    );
    // Ceramic bottom foot disc
    sBody.addSurface(
      4,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        return [Math.cos(a) * v * 0.34, -0.625, Math.sin(a) * v * 0.34];
      },
      ceramicUV,
      [1, 1, 1],
      0.26,
      4,
      { thick: 0.03, metal: 0.22, uvFn: ceramicUV },
      false
    );

    // 3. Cobalt & lustre glazed shoulder, short neck & rolled lip
    const sCollar = createMeshBuilder();
    sCollar.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r =
          v < 0.45
            ? 0.43 - (v / 0.45) * 0.15
            : v < 0.80
              ? 0.28
              : 0.28 + ((v - 0.80) / 0.20) * 0.06;
        const y = 0.43 + v * 0.28;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      collarUV,
      [1, 1, 1],
      0.34,
      6,
      { thick: 0.042, metal: 0.30, uvFn: collarUV },
      false
    );

    // 4. Pleated parchment apothecary cap & tied hemp twine ring
    const sCap = createMeshBuilder();
    sCap.addSurface(
      10,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const pleat = Math.sin(a * 14) * 0.014 * (1 - v * 0.5);
        const r = v < 0.55 ? 0.37 - v * 0.10 + pleat : (1 - v) * 0.68;
        const y = v < 0.55 ? 0.56 + v * 0.32 : 0.74 + (v - 0.55) * 0.06;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      parchmentUV,
      [1, 1, 1],
      0.14,
      5,
      { thick: 0.02, metal: 0.12, uvFn: parchmentUV },
      false
    );
    // Hemp cord tied twice around the pleated neck
    const twinePts: [number, number, number][] = [];
    for (let i = 0; i <= 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      twinePts.push([Math.cos(a) * 0.355, 0.595, Math.sin(a) * 0.355]);
    }
    sCap.addTaperedTube(twinePts, Array(33).fill(0.020), 8, parchmentUV, [0.88, 0.78, 0.62], 0.15, 5);

    // 5. Slender brass apothecary measuring ladle & hanging label tag
    const sLadle = createMeshBuilder();
    sLadle.addTaperedTube(
      [[0.46, -0.62, 0.18], [0.49, 0.02, 0.18], [0.47, 0.58, 0.16]],
      [0.018, 0.015, 0.022],
      8,
      brassUV,
      [1, 1, 1],
      0.92,
      4
    );
    // Scoop bowl of ladle
    sLadle.addEllipsoid(0.46, -0.64, 0.18, 0.068, 0.042, 0.056, 10, 8, brassUV, [1, 1, 1], 0.94, 5);
    // Small hanging parchment prescription label on front rim
    sLadle.addBox(-0.18, 0.18, 0.32, 0.52, 0.38, 0.41, { all: [0.54, 0.24, 0.96, 0.46] }, [1, 1, 1], 0.18, true);

    return {
      texCanvas: createLevantAlbarelloAtlas(),
      pieces: [
        { id: 'cedar_stand', label: '① 大馬士革雕花雪松木底座', initYaw: 1, initPitch: 0, ...sStand.finish() },
        { id: 'glazed_body', label: '② 束腰圓筒錫釉青花陶罐身', initYaw: 2, initPitch: 1, ...sBody.finish() },
        { id: 'lustre_shoulder', label: '③ 鈷藍與金彩伊斯蘭蔓草肩頸環', initYaw: 3, initPitch: 1, ...sCollar.finish() },
        { id: 'parchment_cover', label: '④ 羊皮封口罩與亞麻藥房繩結', initYaw: 1, initPitch: 2, ...sCap.finish() },
        { id: 'brass_ladle', label: '⑤ 銅製長柄藥匙與銘文標籤牌', initYaw: 2, initPitch: 1, ...sLadle.finish() }
      ]
    };
  }
};
