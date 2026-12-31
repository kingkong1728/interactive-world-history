import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createIncaQuipuTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 143804;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function drawTwistedFibers(x0: number, y0: number, w: number, h: number, base: string, hi: string, lo: string) {
    const gr = g.createLinearGradient(x0, y0, x0 + w, y0 + h);
    gr.addColorStop(0, hi);
    gr.addColorStop(0.5, base);
    gr.addColorStop(1, lo);
    g.fillStyle = gr;
    g.fillRect(x0, y0, w, h);
    g.strokeStyle = 'rgba(255,244,216,0.22)';
    g.lineWidth = 4;
    for (let y = y0 - 256; y < y0 + h + 256; y += 22) {
      g.beginPath();
      g.moveTo(x0, y);
      g.lineTo(x0 + w, y + w * 0.45);
      g.stroke();
    }
    g.strokeStyle = 'rgba(28,14,6,0.24)';
    g.lineWidth = 3;
    for (let y = y0 - 256; y < y0 + h + 256; y += 22) {
      g.beginPath();
      g.moveTo(x0, y + 10);
      g.lineTo(x0 + w, y + 10 + w * 0.45);
      g.stroke();
    }
  }

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Natural undyed cotton & cream alpaca main cord
  drawTwistedFibers(0, 0, 512, 512, '#DFCFAF', '#F4E9CF', '#A89470');

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Split cochineal crimson (left) & Andean indigo (right)
  drawTwistedFibers(512, 0, 256, 512, '#A42E26', '#D4564A', '#641812');
  drawTwistedFibers(768, 0, 256, 512, '#2B4B72', '#4D78A6', '#162A44');

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Golden ochre alpaca wool & earth brown secondary cord
  drawTwistedFibers(0, 512, 256, 512, '#D49834', '#F2C668', '#8C5B16');
  drawTwistedFibers(256, 512, 256, 512, '#7A5234', '#A67854', '#4A2E1A');

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Dark ebony wood stand & brushed brass museum plaque
  const wg = g.createLinearGradient(512, 512, 1024, 1024);
  wg.addColorStop(0, '#4A3120');
  wg.addColorStop(0.5, '#342014');
  wg.addColorStop(1, '#20130B');
  g.fillStyle = wg;
  g.fillRect(512, 512, 512, 512);
  for (let i = 0; i < 180; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,220,180,0.06)' : 'rgba(10,5,2,0.22)';
    g.fillRect(512 + rnd() * 512, 512 + rnd() * 256, 4 + rnd() * 4, 24 + rnd() * 48);
  }
  // Brass plaque strip in lower half of Q4
  g.fillStyle = '#D9A438';
  g.fillRect(512, 768, 512, 256);
  g.strokeStyle = '#5C3A0C';
  g.lineWidth = 10;
  g.strokeRect(528, 784, 480, 224);
  return c;
}

export const INCA_QUIPU_ARTIFACT: ArtifactSpec = {
  id: 'inca_quipu',
  polityId: 'aztec_inca_e4',
  era: 4,
  name: '印加奇普結繩帳冊',
  eraTag: 'ERA 4 · 約 1480 CE · 印加帝國庫斯科與王道驛站',
  icon: '🧶',
  material: '羊駝毛與棉絨雙股編繩 × 十進位繩結系統 × 黑檀展架',
  desc: '冇傳統文字卻管理橫跨四千公里帝國嘅秘密武器：印加書記官（Quipucamayoc）透過唔同染色、繩結形態同垂直距離，精準記錄十進位糧倉存量、人口普查與米塔勞役帳目。',
  camZDone: -4.70,
  camZWork: -5.50,
  build() {
    const cottonUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const crimsonUV = (u: number, v: number): [number, number] => [0.52 + u * 0.21, 0.52 + v * 0.46];
    const indigoUV = (u: number, v: number): [number, number] => [0.77 + u * 0.21, 0.52 + v * 0.46];
    const goldUV = (u: number, v: number): [number, number] => [0.02 + u * 0.21, 0.02 + v * 0.46];
    const brownUV = (u: number, v: number): [number, number] => [0.27 + u * 0.21, 0.02 + v * 0.46];
    const woodUV: [number, number, number, number] = [0.52, 0.27, 0.98, 0.48];
    const woodFn = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.27 + v * 0.21];
    const brassUV: [number, number, number, number] = [0.52, 0.02, 0.98, 0.23];

    // 1. Museum ebony A-frame dual-pillar stand & brass plaque
    const sStand = createMeshBuilder();
    sStand.addBox(-1.02, 1.02, -0.96, -0.84, -0.34, 0.34, { all: woodUV }, [1, 1, 1], 0.26);
    ([-0.86, 0.86] as const).forEach((px) => {
      sStand.addTaperedTube([[px, -0.84, 0], [px, 0.66, 0]], [0.052, 0.038], 10, woodFn, [1, 1, 1], 0.28, 5);
      sStand.addEllipsoid(px, 0.69, 0, 0.052, 0.044, 0.052, 10, 8, () => [0.75, 0.12], [1, 1, 1], 0.92, 5);
    });
    sStand.addBox(-0.34, 0.34, -0.94, -0.86, 0.33, 0.36, { all: brassUV }, [1, 1, 1], 0.94, false);

    // 2. Heavy braided cotton primary horizontal cord & suspension loops
    const sMain = createMeshBuilder();
    const mainPts: [number, number, number][] = [];
    const mainRad: number[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const x = -0.86 + t * 1.72;
      const sag = Math.sin(t * Math.PI) * 0.09;
      mainPts.push([x, 0.60 - sag, Math.sin(t * Math.PI * 2) * 0.025]);
      mainRad.push(0.038 + Math.sin(t * Math.PI) * 0.008);
    }
    sMain.addTaperedTube(mainPts, mainRad, 12, cottonUV, [1, 1, 1], 0.16, 4);
    ([-0.86, 0.86] as const).forEach((ex) => {
      sMain.addEllipsoid(ex, 0.60, 0, 0.055, 0.055, 0.055, 10, 8, cottonUV, [1, 1, 1], 0.18, 5);
    });

    // Helper to build a knotted pendant cord hanging down from main cord
    const addKnottedCord = (
      builder: ReturnType<typeof createMeshBuilder>,
      x: number,
      z: number,
      len: number,
      uvFn: (u: number, v: number) => [number, number],
      knotYs: number[]
    ) => {
      const t = (x + 0.86) / 1.72;
      const yTop = 0.60 - Math.sin(t * Math.PI) * 0.09;
      const pts: [number, number, number][] = [
        [x, yTop, z],
        [x + 0.012, yTop - len * 0.35, z + 0.018],
        [x - 0.010, yTop - len * 0.72, z - 0.012],
        [x + 0.006, yTop - len, z]
      ];
      builder.addTaperedTube(pts, [0.024, 0.019, 0.017, 0.010], 8, uvFn, [1, 1, 1], 0.16, 5);
      // Hitch collar on primary cord
      builder.addEllipsoid(x, yTop - 0.01, z, 0.044, 0.032, 0.044, 10, 8, uvFn, [1, 1, 1], 0.18, 5);
      // Decimal place-value knots along cord
      knotYs.forEach((ky, idx) => {
        const yK = yTop - ky * len;
        builder.addEllipsoid(x, yK, z + 0.004, 0.036, 0.028 + (idx % 2) * 0.012, 0.036, 10, 8, uvFn, [1, 1, 1], 0.20, 5);
      });
    };

    // 3. Outer cochineal crimson & Andean indigo decimal pendant cords
    const sOuter = createMeshBuilder();
    addKnottedCord(sOuter, -0.68, 0.02, 1.12, crimsonUV, [0.24, 0.56, 0.82]);
    addKnottedCord(sOuter, -0.52, -0.02, 1.24, crimsonUV, [0.28, 0.62]);
    addKnottedCord(sOuter, -0.36, 0.02, 1.06, indigoUV, [0.22, 0.48, 0.78]);
    addKnottedCord(sOuter, 0.38, 0.02, 1.18, indigoUV, [0.26, 0.54, 0.84]);
    addKnottedCord(sOuter, 0.54, -0.02, 1.22, crimsonUV, [0.30, 0.68]);
    addKnottedCord(sOuter, 0.70, 0.02, 1.04, indigoUV, [0.25, 0.58]);

    // 4. Central golden-ochre alpaca summary cords & upward sum cord
    const sGold = createMeshBuilder();
    addKnottedCord(sGold, -0.18, 0.02, 1.32, goldUV, [0.20, 0.46, 0.72, 0.88]);
    addKnottedCord(sGold, 0.00, 0.03, 1.38, goldUV, [0.22, 0.50, 0.78]);
    addKnottedCord(sGold, 0.18, 0.02, 1.28, goldUV, [0.24, 0.54, 0.82]);
    // Upward-pointing summary cord (totals the adjacent group!)
    sGold.addTaperedTube([[0, 0.51, 0.02], [0.04, 0.78, 0.05], [0.10, 0.94, 0.04]], [0.024, 0.020, 0.012], 8, goldUV, [1, 1, 1], 0.18, 5);
    sGold.addEllipsoid(0.06, 0.82, 0.045, 0.038, 0.034, 0.038, 10, 8, goldUV, [1, 1, 1], 0.20, 5);

    // 5. Subsidiary audit cords, woven tassel end-band & museum textile tag
    const sSub = createMeshBuilder();
    // Subsidiary branch cords sprouting off main pendants
    [
      [-0.52, 0.12, 0.46],
      [-0.18, 0.04, 0.52],
      [0.18, -0.04, 0.48],
      [0.54, -0.10, 0.42]
    ].forEach(([bx, yOff, blen]) => {
      sSub.addTaperedTube(
        [[bx, 0.14 + yOff, 0.02], [bx + 0.07, -0.06 + yOff, 0.08], [bx + 0.10, 0.14 + yOff - blen, 0.07]],
        [0.016, 0.014, 0.010],
        8,
        brownUV,
        [1, 1, 1],
        0.16,
        5
      );
      sSub.addEllipsoid(bx + 0.085, -0.14 + yOff, 0.075, 0.028, 0.026, 0.028, 8, 6, brownUV, [1, 1, 1], 0.18, 6);
    });
    // Left woven polychrome tassel sample ribbon
    sSub.addSurface(
      8,
      6,
      (u, v) => [-0.80 + (u - 0.5) * 0.10, 0.54 - v * 0.46, 0.04 + Math.sin(v * Math.PI) * 0.03],
      goldUV,
      [1, 1, 1],
      0.16,
      4,
      { thick: 0.016, metal: 0.14, uvFn: crimsonUV },
      false
    );

    return {
      texCanvas: createIncaQuipuTextureAtlas(),
      pieces: [
        { id: 'display_stand', label: '① 博物館黑檀木雙柱陳列底座', initYaw: 1, initPitch: 0, ...sStand.finish() },
        { id: 'main_cord', label: '② 棉絨雙股編織主橫繩與繫扣', initYaw: 2, initPitch: 1, ...sMain.finish() },
        { id: 'upper_cords', label: '③ 赭紅與靛藍十進位垂繩組', initYaw: 3, initPitch: 1, ...sOuter.finish() },
        { id: 'gold_cords', label: '④ 金黃羊駝毛核心合計數值繩組', initYaw: 1, initPitch: 2, ...sGold.finish() },
        { id: 'subsidiary_cords', label: '⑤ 附屬核算副繩與編織流蘇', initYaw: 2, initPitch: 1, ...sSub.finish() }
      ]
    };
  }
};
