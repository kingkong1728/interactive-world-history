import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createByzMosaicTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Gold-leaf glass tesserae mosaic field
  g.fillStyle = '#C99020';
  g.fillRect(0, 0, 512, 512);
  let seed = 537;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let y = 0; y < 512; y += 16) {
    for (let x = 0; x < 512; x += 16) {
      const l = rand();
      g.fillStyle = l > 0.72 ? '#FFF0A6' : l > 0.35 ? '#E5B43B' : '#B57B14';
      g.fillRect(x + 1, y + 1, 14, 14);
    }
  }
  // Royal Tyrian purple inner sunburst halo
  const rg = g.createRadialGradient(256, 256, 20, 256, 256, 175);
  rg.addColorStop(0, 'rgba(92,24,84,0.65)');
  rg.addColorStop(1, 'rgba(92,24,84,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, 512, 512);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Imperial jewel-studded gold frame
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#FFF1B8');
  g2.addColorStop(0.5, '#D99E28');
  g2.addColorStop(1, '#8C5B12');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let x = 544; x < 1000; x += 64) {
    g.fillStyle = (x / 64) % 2 === 0 ? '#9E1B3A' : '#1E6C56';
    g.beginPath(); g.arc(x, 256, 18, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#FFF0B4'; g.lineWidth = 4; g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Imperial porphyry marble backing
  g.fillStyle = '#4B2138';
  g.fillRect(0, 512, 512, 512);
  for (let i = 0; i < 200; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(130,68,98,0.22)' : 'rgba(220,192,204,0.12)';
    g.beginPath(); g.arc((i * 73) % 512, 512 + ((i * 59) % 512), 4 + (i % 10), 0, Math.PI * 2); g.fill();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Imperial purple & gold double-eagle crest enamel
  g.fillStyle = '#561E46';
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#F7CD5E';
  g.lineWidth = 10;
  g.strokeRect(536, 536, 464, 464);
  g.fillStyle = '#F7CD5E';
  g.beginPath(); g.arc(768, 768, 120, 0, Math.PI * 2); g.fill();
  return c;
}

export const BYZ_MOSAIC_ARTIFACT: ArtifactSpec = {
  id: 'byz_mosaic_medallion',
  polityId: 'byzantium_e3',
  era: 3,
  name: '拜占庭金箔馬賽克帝國徽章',
  eraTag: 'ERA 3 · 537 CE · 君士坦丁堡聖索菲亞',
  icon: '✨',
  material: '玻璃夾金箔鑲嵌 × 帝王紫斑岩 × 寶石金框',
  desc: '以透明玻璃夾金箔燒製成細小馬賽克磚塊（Tesserae），微斜角度鑲嵌令穹頂同壁徽喺燭光下閃耀神聖金輝，係千年東羅馬皇室藝術嘅極致工藝。',
  camZDone: -4.25,
  camZWork: -5.05,
  build() {
    const mosaicUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.235, 0.75 + Math.sin(a) * v * 0.235];
    };
    const frameUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const marbleUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const purpleUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Constantinople porphyry marble round backing slab
    const sBack = createMeshBuilder();
    sBack.addSurface(10, 36, (u, v) => {
      const a = u * Math.PI * 2;
      return [Math.cos(a) * v * 0.80, Math.sin(a) * v * 0.80, -0.06];
    }, marbleUV, [1, 1, 1], 0.36, 6, { thick: 0.08, metal: 0.32, uvFn: marbleUV }, false);

    // 2. Double jeweled imperial gold frame ring
    const sFrame = createMeshBuilder();
    sFrame.addTaperedTube(mkCirclePts(0, 0, 0.01, 0.78, 36), Array(37).fill(0.056), 10, frameUV, [1, 1, 1], 0.94, 6);
    sFrame.addTaperedTube(mkCirclePts(0, 0, 0.04, 0.68, 36), Array(37).fill(0.026), 8, frameUV, [1, 0.95, 0.78], 0.96, 6);
    // 8 cabochon ruby/emerald bosses around the frame
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const col: [number, number, number] = i % 2 === 0 ? [0.88, 0.22, 0.32] : [0.18, 0.72, 0.54];
      sFrame.addEllipsoid(Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0.065, 0.052, 0.052, 0.036, 8, 6, () => [0.75, 0.75], col, 0.68, 5);
    }

    // 3. Gold-leaf glass tesserae mosaic field disc
    const sMosaic = createMeshBuilder();
    sMosaic.addSurface(10, 36, (u, v) => {
      const a = u * Math.PI * 2;
      return [Math.cos(a) * v * 0.67, Math.sin(a) * v * 0.67, 0.01];
    }, mosaicUV, [1, 1, 1], 0.90, 6, { thick: 0.028, metal: 0.86, uvFn: mosaicUV }, false);

    // 4. Imperial double-headed eagle relief & purple shield
    const sEagle = createMeshBuilder();
    sEagle.addEllipsoid(0, -0.04, 0.07, 0.16, 0.24, 0.06, 12, 10, purpleUV, [1, 1, 1], 0.62, 5);
    ([-1, 1] as const).forEach((side) => {
      // Sweeping twin wings
      sEagle.addSurface(8, 10, (u, v) => {
        const x = side * (0.12 + u * 0.38);
        const y = -0.16 + v * 0.42 + u * 0.12;
        const z = 0.06 + Math.sin(v * Math.PI) * 0.03;
        return [x, y, z];
      }, frameUV, [1, 1, 1], 0.95, 4, { thick: 0.022, metal: 0.90, uvFn: frameUV }, side < 0);
      // Twin eagle heads facing left & right
      sEagle.addTaperedTube([[side * 0.05, 0.16, 0.07], [side * 0.16, 0.29, 0.08], [side * 0.24, 0.28, 0.08]], [0.046, 0.040, 0.022], 8, frameUV, [1, 1, 1], 0.96, 5);
    });
    // Tail fan
    sEagle.addSurface(6, 8, (u, v) => [(u - 0.5) * (0.12 + v * 0.20), -0.26 - v * 0.20, 0.05], frameUV, [1, 1, 1], 0.94, 4, { thick: 0.018, metal: 0.9, uvFn: frameUV }, true);

    // 5. Hagia Sophia-inspired imperial crown & hanging gold chain
    const sCrown = createMeshBuilder();
    sCrown.addEllipsoid(0, 0.42, 0.08, 0.16, 0.10, 0.06, 12, 8, frameUV, [1, 1, 1], 0.96, 5);
    sCrown.addTaperedTube([[0, 0.50, 0.08], [0, 0.64, 0.08]], [0.018, 0.018], 6, frameUV, [1, 1, 1], 0.96, 5);
    sCrown.addTaperedTube([[-0.06, 0.58, 0.08], [0.06, 0.58, 0.08]], [0.016, 0.016], 6, frameUV, [1, 1, 1], 0.96, 5);
    // Suspension loop at top rim
    sCrown.addTaperedTube(mkCirclePts(0, 0.93, 0, 0.12, 20), Array(21).fill(0.022), 8, frameUV, [1, 1, 1], 0.96, 6);

    return {
      texCanvas: createByzMosaicTextureAtlas(),
      pieces: [
        { id: 'stone_backing', label: '① 君士坦丁堡大理石圓底板', initYaw: 1, initPitch: 0, ...sBack.finish() },
        { id: 'gold_frame', label: '② 雙重寶石鑲嵌帝國金框', initYaw: 2, initPitch: 1, ...sFrame.finish() },
        { id: 'mosaic_field', label: '③ 金箔玻璃馬賽克光輝底紋', initYaw: 3, initPitch: 1, ...sMosaic.finish() },
        { id: 'eagle_crest', label: '④ 帝國雙頭鷹浮雕與紫袍徽', initYaw: 1, initPitch: 2, ...sEagle.finish() },
        { id: 'imperial_crown', label: '⑤ 聖索菲亞圓頂冠與懸掛金鍊', initYaw: 2, initPitch: 1, ...sCrown.finish() }
      ]
    };
  }
};
