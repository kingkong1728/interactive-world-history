import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createChronometerTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Crisp white enamel Roman-numeral H4 dial
  g.fillStyle = '#F7F5EE';
  g.fillRect(0, 0, 512, 512);
  const cx = 256, cy = 256;
  g.strokeStyle = '#181A1E';
  g.lineWidth = 6;
  g.beginPath(); g.arc(cx, cy, 232, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 3;
  g.beginPath(); g.arc(cx, cy, 214, 0, Math.PI * 2); g.stroke();
  // Minute railroad track ticks
  for (let m = 0; m < 60; m++) {
    const a = (m / 60) * Math.PI * 2 - Math.PI / 2;
    g.lineWidth = m % 5 === 0 ? 5 : 2;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * (m % 5 === 0 ? 202 : 214), cy + Math.sin(a) * (m % 5 === 0 ? 202 : 214));
    g.lineTo(cx + Math.cos(a) * 230, cy + Math.sin(a) * 230);
    g.stroke();
  }
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  g.fillStyle = '#181A1E';
  g.font = '700 32px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  numerals.forEach((n, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    g.fillText(n, cx + Math.cos(a) * 166, cy + Math.sin(a) * 166);
  });
  g.font = 'italic 600 22px Georgia, serif';
  g.fillText('John Harrison', cx, cy - 68);
  g.font = '700 18px Georgia, serif';
  g.fillText('LONDON · H4', cx, cy + 72);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Hallmarked sterling silver double-case
  const rg2 = g.createRadialGradient(768, 256, 20, 768, 256, 256);
  rg2.addColorStop(0, '#FFFFFF');
  rg2.addColorStop(0.55, '#CFD6E0');
  rg2.addColorStop(1, '#7A8392');
  g.fillStyle = rg2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = 'rgba(70,80,96,0.35)';
  g.lineWidth = 4;
  for (let r = 48; r < 250; r += 28) {
    g.beginPath(); g.arc(768, 256, r, 0, Math.PI * 2); g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Ornate engraved gilded brass movement & diamond jewel
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#FCE48B');
  g3.addColorStop(0.5, '#D49E2A');
  g3.addColorStop(1, '#8C6214');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(84,52,10,0.5)';
  g.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.beginPath(); g.arc(256 + Math.cos(a) * 140, 768 + Math.sin(a) * 140, 46, 0, Math.PI * 2); g.stroke();
  }
  // Ruby / diamond capstone center
  g.fillStyle = '#C8223A';
  g.beginPath(); g.arc(256, 768, 28, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#E8F6FF';
  g.beginPath(); g.arc(250, 762, 9, 0, Math.PI * 2); g.fill();

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Heat-blued steel hands & bright brass bezel
  g.fillStyle = '#183C78';
  g.fillRect(512, 512, 256, 512);
  g.fillStyle = '#E8BC4E';
  g.fillRect(768, 512, 256, 512);
  return c;
}

export const CHRONOMETER_H4_ARTIFACT: ArtifactSpec = {
  id: 'chronometer_h4',
  polityId: 'britain_e5',
  era: 5,
  name: 'H4 航海經度精密計時器',
  eraTag: 'ERA 5 · 1759 CE · 英國倫敦約翰·哈里森',
  icon: '⏱️',
  material: '純銀雙層錶殼 × 白色琺瑯錶盤 × 鑽石軸承鍍金機芯',
  desc: '英國木匠兼鐘錶師約翰·哈里森花咗數十年心血發明嘅 H4 懷錶式海鐘，喺跨大西洋實測中兩個月僅誤差五秒，徹底破解困擾全球航海家嘅「經度難題」。',
  camZDone: -4.25,
  camZWork: -5.05,
  build() {
    const dialUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.235, 0.75 + Math.sin(a) * v * 0.235];
    };
    const silverUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const movUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const blueUV = (): [number, number] => [0.62, 0.25];
    const goldUV = (): [number, number] => [0.88, 0.25];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Sterling silver double pocket-watch case
    const sCase = createMeshBuilder();
    sCase.addSurface(
      12,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = Math.sin(v * Math.PI * 0.5) * 0.80;
        const z = -0.22 + (1 - Math.cos(v * Math.PI * 0.5)) * 0.22;
        return [Math.cos(a) * r, Math.sin(a) * r, z];
      },
      silverUV,
      [1, 1, 1],
      0.95,
      6,
      { thick: 0.032, metal: 0.92, uvFn: silverUV },
      true
    );
    sCase.addTaperedTube(mkCirclePts(0, 0, 0.02, 0.80, 36), Array(37).fill([0.044, 0.075]), 10, silverUV, [1, 1, 1], 0.96, 6);

    // 2. Openwork gilded brass movement & diamond-bearing balance wheel (visible slightly recessed behind dial / on back)
    const sMov = createMeshBuilder();
    sMov.addSurface(
      8,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.68;
        return [Math.cos(a) * r, Math.sin(a) * r, -0.06];
      },
      movUV,
      [1, 1, 1],
      0.94,
      6,
      { thick: 0.055, metal: 0.92, uvFn: movUV },
      true
    );
    // Balance wheel ring & bridge visible at rear/edge
    sMov.addTaperedTube(mkCirclePts(0, 0.14, -0.14, 0.30, 26), Array(27).fill(0.022), 8, goldUV, [1, 1, 1], 0.96, 6);
    sMov.addTaperedTube([[-0.30, 0.14, -0.14], [0.30, 0.14, -0.14]], [0.020, 0.020], 6, goldUV, [1, 1, 1], 0.96, 6);
    sMov.addEllipsoid(0, 0.14, -0.15, 0.065, 0.065, 0.030, 10, 8, () => [0.25, 0.25], [1, 0.92, 0.92], 0.95, 5);

    // 3. White enamel Roman-numeral longitude dial
    const sDial = createMeshBuilder();
    sDial.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.71;
        return [Math.cos(a) * r, Math.sin(a) * r, 0.06];
      },
      dialUV,
      [1, 1, 1],
      0.22,
      6,
      { thick: 0.024, metal: 0.35, uvFn: () => [0.25, 0.75] },
      false
    );

    // 4. Heat-blued steel hands & brass snap bezel ring
    const sHands = createMeshBuilder();
    sHands.addTaperedTube(mkCirclePts(0, 0, 0.105, 0.74, 36), Array(37).fill([0.042, 0.032]), 8, goldUV, [1, 1, 1], 0.96, 6);
    // Hour hand (~10 o'clock)
    sHands.addTaperedTube([[0, 0, 0.10], [-0.30, 0.20, 0.10]], [[0.028, 0.012], [0.008, 0.006]], 6, blueUV, [1, 1, 1], 0.92, 5);
    // Minute hand (~2 o'clock)
    sHands.addTaperedTube([[0, 0, 0.11], [0.44, 0.28, 0.11]], [[0.022, 0.010], [0.006, 0.004]], 6, blueUV, [1, 1, 1], 0.92, 5);
    // Long precision sweep seconds hand
    sHands.addTaperedTube([[0, -0.14, 0.12], [0, 0.56, 0.12]], [0.008, 0.005], 6, goldUV, [1, 0.92, 0.65], 0.96, 5);
    sHands.addEllipsoid(0, 0, 0.115, 0.052, 0.052, 0.025, 10, 8, goldUV, [1, 1, 1], 0.97, 5);

    // 5. 12 o'clock stem pendant, silver suspension bow & brass winding key
    const sCrown = createMeshBuilder();
    sCrown.addTaperedTube([[0, 0.78, 0], [0, 0.96, 0]], [0.088, 0.068], 12, silverUV, [1, 1, 1], 0.96, 5);
    sCrown.addEllipsoid(0, 0.97, 0, 0.105, 0.065, 0.075, 12, 8, silverUV, [1, 1, 1], 0.96, 5);
    sCrown.addTaperedTube(mkCirclePts(0, 1.07, 0, 0.16, 22), Array(23).fill(0.024), 8, silverUV, [1, 1, 1], 0.96, 6);
    // Accompanying brass winding key beside the watch
    sCrown.addTaperedTube([[0.90, -0.34, 0], [0.90, 0.22, 0]], [0.024, 0.022], 8, goldUV, [1, 1, 1], 0.95, 5);
    sCrown.addTaperedTube(mkCirclePts(0.90, 0.34, 0, 0.11, 18), Array(19).fill(0.020), 6, goldUV, [1, 1, 1], 0.96, 6);

    return {
      texCanvas: createChronometerTextureAtlas(),
      pieces: [
        { id: 'silver_case', label: '① 純銀雙層懷錶外殼與防潮錶底', initYaw: 1, initPitch: 0, ...sCase.finish() },
        { id: 'movement', label: '② 鏤空雕花鍍金機芯與鑽石擺輪', initYaw: 2, initPitch: 1, ...sMov.finish() },
        { id: 'enamel_dial', label: '③ 白色琺瑯羅馬數字經度錶盤', initYaw: 3, initPitch: 1, ...sDial.finish() },
        { id: 'hands_bezel', label: '④ 烤藍鋼三針與黃銅鎖扣玻璃圈', initYaw: 1, initPitch: 2, ...sHands.finish() },
        { id: 'pendant_bow', label: '⑤ 十二點位錶冠、懸掛銀環與上鏈鎖匙', initYaw: 2, initPitch: 1, ...sCrown.finish() }
      ]
    };
  }
};
