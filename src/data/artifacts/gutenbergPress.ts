import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createGutenbergPressTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 145504;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Quartered Rhenish aged oak frame grain
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#8C5E36');
  g1.addColorStop(0.5, '#6E4524');
  g1.addColorStop(1, '#4C2E16');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 14) {
    g.fillStyle = (x / 14) % 2 === 0 ? 'rgba(255,224,180,0.06)' : 'rgba(22,12,4,0.14)';
    g.fillRect(x, 0, 8, 512);
  }
  for (let i = 0; i < 160; i++) {
    g.strokeStyle = 'rgba(32,16,6,0.22)';
    g.lineWidth = 1.6;
    const y = rnd() * 512;
    g.beginPath(); g.moveTo(0, y); g.lineTo(512, y + (rnd() - 0.5) * 16); g.stroke();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Cast brass screw & forged dark iron type forme
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#F5D882');
  g2.addColorStop(0.45, '#C48E24');
  g2.addColorStop(1, '#6E4B10');
  g.fillStyle = g2;
  g.fillRect(512, 0, 256, 512);
  // Helical screw thread lines
  g.strokeStyle = '#4A2C06';
  g.lineWidth = 8;
  for (let y = 16; y < 512; y += 34) {
    g.beginPath(); g.moveTo(512, y); g.lineTo(768, y + 18); g.stroke();
  }
  // Right half of Q2: Lead-antimony movable type grid inside forged iron chase
  g.fillStyle = '#363A42';
  g.fillRect(768, 0, 256, 512);
  for (let y = 24; y < 488; y += 22) {
    for (let x = 786; x < 1008; x += 14) {
      g.fillStyle = rnd() > 0.3 ? '#8C94A2' : '#58606E';
      g.fillRect(x, y, 10, 16);
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): 42-line Gutenberg Bible parchment folio sheet
  g.fillStyle = '#F2E4C4';
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#8C261E';
  g.lineWidth = 4;
  g.strokeRect(24, 536, 464, 464);
  // Two crisp blackletter text columns + rubricated red initial
  g.fillStyle = '#B8241C';
  g.fillRect(46, 562, 52, 62);
  g.fillStyle = '#F5E8C8';
  g.font = '700 42px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('I', 72, 594);
  for (let col = 0; col < 2; col++) {
    const cx = 46 + col * 224;
    for (let y = 564; y < 972; y += 16) {
      const startX = (col === 0 && y < 632) ? cx + 62 : cx;
      const w = (col === 0 && y < 632) ? 132 : 194;
      g.fillStyle = '#241A12';
      g.fillRect(startX, y, w, 7);
    }
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Inked calfskin leather ink-balls & dark walnut
  const rg4 = g.createRadialGradient(768, 768, 24, 768, 768, 240);
  rg4.addColorStop(0, '#3C322C');
  rg4.addColorStop(0.55, '#241C18');
  rg4.addColorStop(1, '#5E3820');
  g.fillStyle = rg4;
  g.fillRect(512, 512, 512, 512);
  return c;
}

export const GUTENBERG_PRESS_ARTIFACT: ArtifactSpec = {
  id: 'gutenberg_press',
  polityId: 'hre_e4',
  era: 4,
  name: '古騰堡木製螺旋印刷機',
  eraTag: 'ERA 4 · 1455 CE · 神聖羅馬帝國美因茨工坊',
  icon: '📖',
  material: '萊茵橡木主框架 × 黃銅螺旋壓軸 × 鉛錫銻活字盤 × 羊皮對開書頁',
  desc: '1450 年代美因茨金匠古騰堡整合葡萄壓榨螺旋機構、鉛錫銻合金活字模與亞麻籽油性墨水，令原本要手抄一年嘅對開本《聖經》可以快速清晰量產，引爆歐洲閱讀革命。',
  camZDone: -5.05,
  camZWork: -5.85,
  build() {
    const oakUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const oakFn = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const brassFn = (u: number, v: number): [number, number] => [0.52 + u * 0.22, 0.52 + v * 0.46];
    const ironUV: [number, number, number, number] = [0.77, 0.52, 0.98, 0.98];
    const pageUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const inkUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    // 1. Heavy Rhenish oak twin-post cheeks, trestle feet & top cap beam
    const sFrame = createMeshBuilder();
    // Trestle feet
    ([-0.58, 0.58] as const).forEach((fx) => {
      sFrame.addBox(fx - 0.11, fx + 0.11, -1.02, -0.86, -0.46, 0.46, { all: oakUV }, [1, 1, 1], 0.24);
      // Twin upright cheek posts
      sFrame.addBox(fx - 0.09, fx + 0.09, -0.86, 0.92, -0.14, 0.14, { all: oakUV }, [1, 1, 1], 0.24);
    });
    // Lower winter crossbeam & upper crown head beam
    sFrame.addBox(-0.68, 0.68, -0.42, -0.26, -0.16, 0.16, { all: oakUV }, [1, 1, 1], 0.24);
    sFrame.addBox(-0.76, 0.76, 0.78, 0.98, -0.18, 0.18, { all: oakUV }, [1, 1, 1], 0.26);

    // 2. Central brass-and-oak screw spindle & square till guide box
    const sScrew = createMeshBuilder();
    sScrew.addTaperedTube([[0, 0.24, 0], [0, 1.06, 0]], [0.11, 0.11], 14, brassFn, [1, 1, 1], 0.90, 4);
    // Helical protruding collar rings along spindle
    [0.52, 0.62, 0.72, 1.02].forEach((sy) => {
      sScrew.addTaperedTube([[0, sy - 0.025, 0], [0, sy + 0.025, 0]], [0.135, 0.135], 14, brassFn, [1, 1, 1], 0.94, 5);
    });
    // Till guide shelf supporting spindle
    sScrew.addBox(-0.52, 0.52, 0.36, 0.48, -0.14, 0.14, { all: oakUV }, [1, 1, 1], 0.26);

    // 3. Sliding oak carriage rails, press bed & forged-iron movable type forme
    const sBed = createMeshBuilder();
    // Twin carriage rails extending forward
    ([-0.34, 0.34] as const).forEach((rx) => {
      sBed.addBox(rx - 0.045, rx + 0.045, -0.32, -0.22, -0.38, 0.72, { all: oakUV }, [1, 1, 1], 0.24);
    });
    // Front support leg under extended carriage
    sBed.addBox(-0.38, 0.38, -1.02, -0.92, 0.54, 0.72, { all: oakUV }, [1, 1, 1], 0.24);
    sBed.addTaperedTube([[-0.30, -0.94, 0.63], [-0.30, -0.30, 0.63]], [0.045, 0.042], 8, oakFn, [1, 1, 1], 0.24, 5);
    sBed.addTaperedTube([[0.30, -0.94, 0.63], [0.30, -0.30, 0.63]], [0.045, 0.042], 8, oakFn, [1, 1, 1], 0.24, 5);
    // Sliding coffin bed & movable lead-antimony type chase
    sBed.addBox(-0.44, 0.44, -0.22, -0.10, -0.32, 0.56, { all: oakUV }, [1, 1, 1], 0.26);
    sBed.addBox(-0.36, 0.36, -0.10, -0.04, -0.24, 0.46, { all: ironUV }, [1, 1, 1], 0.82);

    // 4. Heavy pressure platen & long wrought-iron/oak pulling lever arm
    const sPlaten = createMeshBuilder();
    sPlaten.addBox(-0.38, 0.38, 0.06, 0.16, -0.26, 0.26, { all: ironUV }, [1, 1, 1], 0.84);
    sPlaten.addTaperedTube([[0, 0.15, 0], [0, 0.32, 0]], [0.13, 0.09], 12, brassFn, [1, 1, 1], 0.92, 5);
    // Long lever arm extending from spindle hub out to the right
    sPlaten.addTaperedTube(
      [[0.08, 0.26, 0.04], [0.48, 0.22, 0.22], [0.92, 0.16, 0.36]],
      [0.042, 0.036, 0.046],
      10,
      oakFn,
      [1, 1, 1],
      0.34,
      5
    );
    sPlaten.addEllipsoid(0.95, 0.155, 0.37, 0.065, 0.055, 0.065, 10, 8, brassFn, [1, 1, 1], 0.92, 5);

    // 5. Open hinged tympan folio sheet (42-line Gutenberg Bible) & leather ink-balls
    const sFolio = createMeshBuilder();
    // Hinged tympan sheet rising cleanly at front-facing angle on carriage extension
    sFolio.addSurface(
      10,
      10,
      (u, v) => {
        const x = (u - 0.5) * 0.62;
        const y = -0.02 + v * 0.34;
        const z = 0.04 + v * 0.44 + Math.sin(v * Math.PI) * 0.02;
        return [x, y, z];
      },
      pageUV,
      [1, 1, 1],
      0.14,
      4,
      { thick: 0.018, metal: 0.12, uvFn: pageUV },
      false
    );
    // Twin leather-stuffed ink-balls resting on side cheek bracket
    ([0.16, 0.38] as const).forEach((iz) => {
      sFolio.addEllipsoid(-0.62, -0.14, iz, 0.10, 0.09, 0.10, 12, 10, inkUV, [1, 1, 1], 0.24, 5);
      sFolio.addTaperedTube([[-0.62, -0.14, iz], [-0.82, -0.02, iz]], [0.032, 0.022], 8, oakFn, [1, 1, 1], 0.28, 5);
    });

    return {
      texCanvas: createGutenbergPressTextureAtlas(),
      pieces: [
        { id: 'oak_frame', label: '① 雙立柱萊茵橡木主框架與底座', initYaw: 1, initPitch: 0, ...sFrame.finish() },
        { id: 'screw_spindle', label: '② 黃銅螺旋壓軸與導向橫樑', initYaw: 2, initPitch: 1, ...sScrew.finish() },
        { id: 'type_bed', label: '③ 滑動式版床與鉛錫銻活字盤', initYaw: 3, initPitch: 1, ...sBed.finish() },
        { id: 'platen_lever', label: '④ 重型壓印平板與施壓槓桿臂', initYaw: 1, initPitch: 2, ...sPlaten.finish() },
        { id: 'folio_tympan', label: '⑤ 四十二行羊皮書頁與雙皮墨球', initYaw: 2, initPitch: 1, ...sFolio.finish() }
      ]
    };
  }
};
