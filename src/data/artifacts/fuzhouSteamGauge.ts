import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createFuzhouGaugeTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 186605;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Crisp ivory-white porcelain bilingual boiler pressure dial
  g.fillStyle = '#F7F2E4';
  g.fillRect(0, 0, 512, 512);
  const cx = 256, cy = 256;
  g.strokeStyle = '#1D2228';
  g.lineWidth = 7;
  g.beginPath(); g.arc(cx, cy, 232, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 3;
  g.beginPath(); g.arc(cx, cy, 212, 0, Math.PI * 2); g.stroke();
  // Red high-pressure danger arc from 120 to 160 PSI
  g.strokeStyle = '#B82820';
  g.lineWidth = 14;
  g.beginPath(); g.arc(cx, cy, 200, -0.05 * Math.PI, 0.25 * Math.PI); g.stroke();
  // Scale ticks 0..160 PSI (spanning 270 deg from 135 deg to 405 deg)
  for (let i = 0; i <= 32; i++) {
    const a = (Math.PI * 0.75) + (i / 32) * (Math.PI * 1.5);
    const major = i % 4 === 0;
    g.strokeStyle = i >= 24 ? '#A8241C' : '#1D2228';
    g.lineWidth = major ? 5 : 2;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * (major ? 182 : 196), cy + Math.sin(a) * (major ? 182 : 196));
    g.lineTo(cx + Math.cos(a) * 212, cy + Math.sin(a) * 212);
    g.stroke();
    if (major) {
      g.fillStyle = i >= 24 ? '#A8241C' : '#1D2228';
      g.font = '700 24px Georgia, serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(i * 5), cx + Math.cos(a) * 148, cy + Math.sin(a) * 148);
    }
  }
  g.fillStyle = '#242A32';
  g.font = '700 24px serif';
  g.textAlign = 'center';
  g.fillText('福州船政局造', cx, cy - 66);
  g.font = '700 18px Georgia, serif';
  g.fillText('STEAM · PSI', cx, cy + 74);
  g.fillStyle = '#8C221A';
  g.font = '700 18px serif';
  g.fillText('汽壓每方吋磅', cx, cy + 104);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Polished cast naval brass housing & gear plate
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#FCE48A');
  g2.addColorStop(0.5, '#D49A2A');
  g2.addColorStop(1, '#7D5410');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let i = 0; i < 160; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,248,210,0.09)' : 'rgba(65,40,6,0.11)';
    g.fillRect(512 + rnd() * 512, rnd() * 512, 16, 4);
  }
  g.strokeStyle = '#523208';
  g.lineWidth = 6;
  g.beginPath(); g.arc(768, 256, 180, 0, Math.PI * 2); g.stroke();

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Warm red-copper Bourdon tube & siphon coil
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#F0A474');
  g3.addColorStop(0.5, '#C86E3E');
  g3.addColorStop(1, '#7A3818');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let y = 524; y < 1024; y += 20) {
    g.fillStyle = 'rgba(255,220,190,0.14)';
    g.fillRect(0, y, 512, 6);
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Riveted cast-iron boiler flange & blued pointer steel
  g.fillStyle = '#2A303A';
  g.fillRect(512, 512, 512, 512);
  for (let i = 0; i < 240; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(180,195,215,0.08)' : 'rgba(10,14,20,0.22)';
    g.fillRect(512 + rnd() * 512, 512 + rnd() * 512, 8, 8);
  }
  // Heat-blued steel strip at bottom-right corner
  g.fillStyle = '#183C74';
  g.fillRect(768, 768, 256, 256);
  return c;
}

export const FUZHOU_STEAM_GAUGE_ARTIFACT: ArtifactSpec = {
  id: 'fuzhou_steam_gauge',
  polityId: 'qing_e5',
  era: 5,
  name: '福州船政蒸氣壓力錶',
  eraTag: 'ERA 5 · 約 1874 CE · 晚清洋務福州船政局',
  icon: '⚙️',
  material: '重型鑄銅錶殼 × 盤曲紫銅虹吸管 × 白瓷琺瑯雙語錶盤',
  desc: '十九世紀七十年代福州船政局為自製蒸氣砲艦鍋爐裝配嘅船用壓力計：底部盤曲紫銅虹吸管以冷凝水隔絕高溫蒸汽，內部弧形波登管隨氣壓張開帶動齒輪與指針，見證晚清首批自主輪機工程實踐。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const dialUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.235, 0.75 + Math.sin(a) * v * 0.235];
    };
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const copperUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const ironUV: [number, number, number, number] = [0.52, 0.26, 0.73, 0.48];
    const ironFn = (u: number, v: number): [number, number] => [0.52 + u * 0.21, 0.26 + v * 0.22];
    const blueFn = (): [number, number] => [0.88, 0.12];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Cast-iron boiler manifold flange & coiled red-copper pigtail siphon pipe
    const sManifold = createMeshBuilder();
    sManifold.addBox(-0.62, 0.62, -1.06, -0.94, -0.44, 0.44, { all: ironUV }, [1, 1, 1], 0.72);
    sManifold.addTaperedTube([[0, -0.94, 0], [0, -0.78, 0]], [0.22, 0.16], 16, ironFn, [1, 1, 1], 0.75, 5);
    // Pigtail steam siphon coil (protects gauge from live steam!)
    const coilPts: [number, number, number][] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const ang = t * Math.PI * 2;
      coilPts.push([
        Math.sin(ang) * 0.22,
        -0.58 + (1 - Math.cos(ang)) * 0.16 + t * 0.14,
        Math.sin(t * Math.PI) * 0.12
      ]);
    }
    sManifold.addTaperedTube([[0, -0.78, 0], ...coilPts, [0, -0.34, 0]], [0.052, ...Array(25).fill(0.044), 0.054], 12, copperUV, [1, 1, 1], 0.88, 4);
    // Hexagonal brass union nut under gauge body
    sManifold.addTaperedTube([[0, -0.36, 0], [0, -0.26, 0]], [0.095, 0.095], 6, brassUV, [1, 1, 1], 0.94, 5);

    // 2. Heavy cylindrical cast-brass gauge drum housing & rear mounting lugs
    const sHousing = createMeshBuilder();
    sHousing.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.68 - Math.pow(Math.max(0, 0.2 - v), 1.5) * 0.12;
        const z = -0.22 + v * 0.24;
        return [Math.cos(a) * r, 0.34 + Math.sin(a) * r, z];
      },
      brassUV,
      [1, 1, 1],
      0.92,
      5,
      { thick: 0.032, metal: 0.88, uvFn: brassUV },
      true
    );
    // Solid brass backplate
    sHousing.addSurface(
      8,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.68;
        return [Math.cos(a) * r, 0.34 + Math.sin(a) * r, -0.22];
      },
      brassUV,
      [1, 1, 1],
      0.90,
      6,
      { thick: 0.036, metal: 0.88, uvFn: brassUV },
      true
    );
    // Rear flanged mounting ears
    ([-0.68, 0.68] as const).forEach((ex) => {
      sHousing.addEllipsoid(ex, 0.34, -0.22, 0.10, 0.10, 0.032, 10, 8, brassUV, [1, 1, 1], 0.92, 5);
    });

    // 3. Internal phosphor-bronze C-shaped Bourdon tube & sector gear link
    const sBourdon = createMeshBuilder();
    const bPts: [number, number, number][] = [];
    for (let i = 0; i <= 18; i++) {
      const a = -Math.PI * 0.35 + (i / 18) * Math.PI * 1.55;
      bPts.push([Math.cos(a) * 0.45, 0.34 + Math.sin(a) * 0.45, -0.09]);
    }
    sBourdon.addTaperedTube(bPts, Array(19).fill([0.042, 0.024]), 10, copperUV, [1, 1, 1], 0.90, 5);
    // Brass socket block & central gear pinion
    sBourdon.addBox(-0.10, 0.10, -0.22, 0.08, -0.14, -0.04, { all: [0.54, 0.54, 0.94, 0.94] }, [1, 1, 1], 0.94);
    sBourdon.addTaperedTube([[0, 0.34, -0.14], [0, 0.34, 0.04]], [0.065, 0.048], 12, brassUV, [1, 1, 1], 0.95, 5);
    // Linkage rod connecting Bourdon tip to pinion
    const tip = bPts[bPts.length - 1];
    sBourdon.addTaperedTube([[tip[0], tip[1], -0.09], [0, 0.34, -0.09]], [0.016, 0.016], 6, brassUV, [1, 1, 1], 0.94, 5);

    // 4. White enamel bilingual dial face & heat-blued steel pointer needle
    const sDial = createMeshBuilder();
    sDial.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.62;
        return [Math.cos(a) * r, 0.34 + Math.sin(a) * r, 0.03];
      },
      dialUV,
      [1, 1, 1],
      0.24,
      6,
      { thick: 0.022, metal: 0.35, uvFn: () => [0.25, 0.75] },
      false
    );
    // Heat-blued needle pivoting cleanly from center hub (0, 0.34)
    sDial.addTaperedTube([[-0.08, 0.26, 0.065], [0.24, 0.58, 0.065]], [[0.026, 0.014], [0.006, 0.005]], 6, blueFn, [1, 1, 1], 0.92, 5);
    sDial.addEllipsoid(0, 0.34, 0.068, 0.056, 0.056, 0.026, 10, 8, brassUV, [1, 1, 1], 0.96, 5);

    // 5. Riveted brass glass bezel rim & 6-spoke red-copper steam stopcock handwheel
    const sBezel = createMeshBuilder();
    sBezel.addTaperedTube(mkCirclePts(0, 0.34, 0.075, 0.67, 36), Array(37).fill([0.044, 0.036]), 10, brassUV, [1, 1, 1], 0.96, 6);
    // Red-copper valve stem & 6-spoke handwheel protruding on right side of siphon
    sBezel.addTaperedTube([[0.06, -0.78, 0], [0.46, -0.78, 0]], [0.032, 0.026], 8, brassUV, [1, 1, 1], 0.94, 5);
    const wheelPts: [number, number, number][] = [];
    for (let i = 0; i <= 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      wheelPts.push([0.46, -0.78 + Math.cos(a) * 0.22, Math.sin(a) * 0.22]);
    }
    sBezel.addTaperedTube(wheelPts, Array(21).fill(0.026), 8, copperUV, [1, 1, 1], 0.90, 5);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI;
      sBezel.addTaperedTube(
        [[0.46, -0.78 - Math.cos(a) * 0.21, -Math.sin(a) * 0.21], [0.46, -0.78 + Math.cos(a) * 0.21, Math.sin(a) * 0.21]],
        [0.015, 0.015],
        6,
        copperUV,
        [1, 1, 1],
        0.90,
        5
      );
    }

    return {
      texCanvas: createFuzhouGaugeTextureAtlas(),
      pieces: [
        { id: 'manifold_siphon', label: '① 鑄鐵管座法蘭與盤曲紫銅虹吸管', initYaw: 1, initPitch: 0, ...sManifold.finish() },
        { id: 'brass_housing', label: '② 重型鑄銅圓柱錶殼與固定背板', initYaw: 2, initPitch: 1, ...sHousing.finish() },
        { id: 'bourdon_gear', label: '③ 弧形磷銅波登彈簧管與齒輪傳動軸', initYaw: 3, initPitch: 1, ...sBourdon.finish() },
        { id: 'enamel_dial', label: '④ 雙語刻度白瓷琺瑯錶盤與藍鋼指針', initYaw: 1, initPitch: 2, ...sDial.finish() },
        { id: 'bezel_valve', label: '⑤ 拋光黃銅面框與六輻紫銅蒸汽閥輪', initYaw: 2, initPitch: 1, ...sBezel.finish() }
      ]
    };
  }
};
