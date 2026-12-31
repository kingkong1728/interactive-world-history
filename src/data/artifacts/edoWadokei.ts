import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createWadokeiTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1774;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Black & gold Maki-e lacquer stand with nashiji gold dust
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#2B211E');
  g1.addColorStop(0.5, '#1D1512');
  g1.addColorStop(1, '#120C0A');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 650; i++) {
    g.fillStyle = rand() > 0.35 ? 'rgba(228,180,68,0.28)' : 'rgba(176,120,34,0.20)';
    g.fillRect(rand() * 512, rand() * 512, 2 + rand() * 2, 2 + rand() * 2);
  }
  g.strokeStyle = '#DFAD3C';
  g.lineWidth = 6;
  g.strokeRect(20, 20, 472, 472);
  // Subtle gold wave arcs
  g.strokeStyle = 'rgba(224,178,66,0.45)';
  g.lineWidth = 3;
  for (let y = 120; y < 440; y += 96) {
    for (let x = 64; x < 460; x += 96) {
      g.beginPath();
      g.arc(x, y, 36, Math.PI, 0);
      g.stroke();
    }
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Engraved brass 12-branch (十二地支) wadokei dial
  const rg2 = g.createRadialGradient(768, 256, 18, 768, 256, 256);
  rg2.addColorStop(0, '#FFF0B4');
  rg2.addColorStop(0.45, '#DFAD3C');
  rg2.addColorStop(0.82, '#A3701C');
  rg2.addColorStop(1, '#583A0B');
  g.fillStyle = rg2;
  g.fillRect(512, 0, 512, 512);
  // Concentric chapter rings
  g.strokeStyle = '#2B1B05';
  [234, 198, 152, 92].forEach((r, idx) => {
    g.lineWidth = idx === 1 ? 4 : 2.5;
    g.beginPath();
    g.arc(768, 256, r, 0, Math.PI * 2);
    g.stroke();
  });
  // Dark lacquered hour-track ring
  g.strokeStyle = '#1E1510';
  g.lineWidth = 38;
  g.beginPath();
  g.arc(768, 256, 175, 0, Math.PI * 2);
  g.stroke();
  // 12 radial gold chapter markers & half-hour ticks
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const isMain = i % 2 === 0;
    g.strokeStyle = isMain ? '#F5D882' : 'rgba(245,216,130,0.55)';
    g.lineWidth = isMain ? 5 : 2;
    g.beginPath();
    g.moveTo(768 + Math.cos(a) * 155, 256 + Math.sin(a) * 155);
    g.lineTo(768 + Math.cos(a) * 195, 256 + Math.sin(a) * 195);
    g.stroke();
    if (isMain) {
      g.fillStyle = '#F7DFA0';
      g.fillRect(768 + Math.cos(a) * 175 - 6, 256 + Math.sin(a) * 175 - 6, 12, 12);
    }
  }
  // Engraved chrysanthemum motif at dial center
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.strokeStyle = 'rgba(72,44,8,0.65)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(768, 256);
    g.lineTo(768 + Math.cos(a) * 82, 256 + Math.sin(a) * 82);
    g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Patinated bronze temple bell (rin)
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#8E734B');
  g3.addColorStop(0.5, '#5C482C');
  g3.addColorStop(1, '#342716');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let i = 0; i < 380; i++) {
    g.fillStyle = rand() > 0.7 ? 'rgba(82,124,102,0.18)' : 'rgba(235,204,142,0.12)';
    g.fillRect(rand() * 512, 512 + rand() * 512, 3 + rand() * 6, 2);
  }
  g.fillStyle = '#B88D3B';
  g.fillRect(0, 580, 512, 14);
  g.fillRect(0, 920, 512, 18);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Brushed clockmaker brass for frame, gears & weights
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#FFF1BA');
  g4.addColorStop(0.48, '#D9A434');
  g4.addColorStop(1, '#855712');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  for (let y = 516; y < 1020; y += 12) {
    g.strokeStyle = 'rgba(72,44,8,0.22)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(512, y);
    g.lineTo(1024, y);
    g.stroke();
  }
  return c;
}

export const EDO_WADOKEI_ARTIFACT: ArtifactSpec = {
  id: 'edo_wadokei',
  polityId: 'edo_e4',
  era: 4,
  name: '江戶雙天平不定時法「和時計」',
  eraTag: 'ERA 4 · 1780s CE · 江戶日本細工所',
  icon: '🕰️',
  material: '蒔繪黑漆櫓台座 × 精雕黃銅齒輪雙天平 × 十二地支可調刻度盤',
  desc: '江戶日本將荷蘭傳入嘅機械鐘加以本土化改造嘅物理與工藝奇蹟：為配合日出日落平分晝夜各六刻嘅傳統「不定時法」，工匠設計出日夜自動切換嘅雙重天平擺輪與可滑動十二地支字牌，冬夏時辰長短皆能精準走時。',
  camZDone: -4.85,
  camZWork: -5.65,
  build() {
    const lacquerUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const lacquerRect: [number, number, number, number] = [0.03, 0.53, 0.47, 0.97];
    const dialUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.75 + Math.cos(a) * v * 0.23, 0.75 + Math.sin(a) * v * 0.23];
    };
    const bellUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];
    const brassRect: [number, number, number, number] = [0.53, 0.03, 0.97, 0.47];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Tapered black & gold Maki-e lacquer pyramidal yagura stand
    const sStand = createMeshBuilder();
    // Base shelf & upper shelf
    sStand.addBox(-0.46, 0.46, -1.04, -0.96, -0.42, 0.42, { all: lacquerRect }, [1, 1, 1], 0.28, true);
    sStand.addBox(-0.34, 0.34, -0.22, -0.14, -0.32, 0.32, { all: lacquerRect }, [1, 1, 1], 0.28, true);
    // 4 splayed corner legs with brass foot caps
    ([
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1]
    ] as const).forEach(([sx, sz]) => {
      sStand.addTaperedTube(
        [[sx * 0.44, -1.08, sz * 0.40], [sx * 0.38, -0.60, sz * 0.35], [sx * 0.30, -0.16, sz * 0.28]],
        [0.044, 0.042, 0.046],
        8,
        lacquerUV,
        [1, 1, 1],
        0.26,
        4
      );
      sStand.addEllipsoid(sx * 0.44, -1.10, sz * 0.40, 0.052, 0.038, 0.052, 8, 6, brassUV, [1, 1, 1], 0.92, 5);
    });

    // 2. Brass lantern-clock housing (4 turned pillars, top/bottom plates & visible central gear wheel)
    const sMovement = createMeshBuilder();
    sMovement.addBox(-0.30, 0.30, -0.14, -0.08, -0.28, 0.28, { all: brassRect }, [1, 1, 1], 0.92, true);
    sMovement.addBox(-0.30, 0.30, 0.48, 0.54, -0.28, 0.28, { all: brassRect }, [1, 1, 1], 0.92, true);
    ([
      [-0.25, -0.23],
      [0.25, -0.23],
      [-0.25, 0.23],
      [0.25, 0.23]
    ] as const).forEach(([px, pz]) => {
      sMovement.addTaperedTube(
        [[px, -0.08, pz], [px, 0.20, pz], [px, 0.48, pz]],
        [0.032, 0.042, 0.032],
        10,
        brassUV,
        [1, 1, 1],
        0.94,
        4
      );
    });
    // Spoked main brass gear wheels inside frame
    [-0.08, 0.08].forEach((gz) => {
      sMovement.addTaperedTube(mkCirclePts(0, 0.20, gz, 0.20, 24), Array(25).fill(0.022), 6, brassUV, [1, 1, 1], 0.95, 5);
      sMovement.addTaperedTube([[-0.20, 0.20, gz], [0.20, 0.20, gz]], [0.014, 0.014], 6, brassUV, [1, 1, 1], 0.95, 5);
      sMovement.addTaperedTube([[0, 0.0, gz], [0, 0.40, gz]], [0.014, 0.014], 6, brassUV, [1, 1, 1], 0.95, 5);
    });
    sMovement.addTaperedTube([[0, 0.20, -0.22], [0, 0.20, 0.30]], [0.026, 0.026], 8, brassUV, [1, 1, 1], 0.96, 5);

    // 3. Round 12-branch zodiac brass dial plate & ornate single hand
    const sDial = createMeshBuilder();
    sDial.addSurface(
      8,
      32,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.32;
        return [Math.cos(a) * r, 0.20 + Math.sin(a) * r, 0.295];
      },
      dialUV,
      [1, 1, 1],
      0.92,
      6,
      { thick: 0.024, metal: 0.88, uvFn: dialUV },
      false
    );
    // Decorative brass outer dial bezel
    sDial.addTaperedTube(mkCirclePts(0, 0.20, 0.30, 0.32, 32), Array(33).fill(0.020), 6, brassUV, [1, 1, 1], 0.95, 6);
    // Single rotating central hand pointing at ~2 o'clock
    sDial.addTaperedTube([[0, 0.20, 0.32], [0.16, 0.34, 0.32]], [0.022, 0.008], 6, brassUV, [1, 0.95, 0.78], 0.96, 5);
    sDial.addEllipsoid(0, 0.20, 0.32, 0.042, 0.042, 0.026, 10, 8, brassUV, [1, 1, 1], 0.96, 5);

    // 4. Twin horizontal foliot balance bars (day & night weights) + curved suspension gallows
    const sFoliot = createMeshBuilder();
    // Vertical verge spindle
    sFoliot.addTaperedTube([[0, 0.52, 0], [0, 0.78, 0]], [0.018, 0.016], 8, brassUV, [1, 1, 1], 0.95, 5);
    // Upper & lower horizontal foliot bars (day & night)
    [0.64, 0.73].forEach((fy, idx) => {
      const halfL = idx === 0 ? 0.36 : 0.30;
      const zOff = idx === 0 ? 0.03 : -0.03;
      sFoliot.addTaperedTube([[-halfL, fy, zOff], [halfL, fy, zOff]], [0.016, 0.016], 6, brassUV, [1, 1, 1], 0.95, 5);
      [-halfL + 0.05, halfL - 0.05].forEach((wx) => {
        sFoliot.addTaperedTube([[wx, fy, zOff], [wx, fy - 0.07, zOff]], [0.008, 0.008], 6, brassUV, [1, 1, 1], 0.94, 5);
        sFoliot.addEllipsoid(wx, fy - 0.085, zOff, 0.028, 0.038, 0.028, 8, 6, brassUV, [1, 1, 1], 0.96, 5);
      });
    });

    // 5. Crowned bronze temple bell (rin) on struts + twin hanging brass drive weights below
    const sBell = createMeshBuilder();
    // 4 scrolled brass bell struts from top plate corners to bell crown
    ([
      [-0.24, -0.22],
      [0.24, -0.22],
      [-0.24, 0.22],
      [0.24, 0.22]
    ] as const).forEach(([sx, sz]) => {
      sBell.addTaperedTube([[sx, 0.54, sz], [sx * 0.45, 0.74, sz * 0.45], [0, 0.88, 0]], [0.018, 0.016, 0.016], 6, brassUV, [1, 1, 1], 0.94, 4);
    });
    // Domed bronze striking bell
    sBell.addSurface(
      10,
      28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = Math.sin(v * Math.PI * 0.5) * 0.24;
        const y = 0.88 + Math.cos(v * Math.PI * 0.5) * 0.20;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      bellUV,
      [1, 1, 1],
      0.86,
      5,
      { thick: 0.022, metal: 0.84, uvFn: bellUV },
      false
    );
    sBell.addEllipsoid(0, 1.11, 0, 0.045, 0.055, 0.045, 10, 8, brassUV, [1, 1, 1], 0.95, 5);
    // Twin hanging brass cylindrical drive weights inside stand
    ([-0.14, 0.14] as const).forEach((wx, idx) => {
      const wy = idx === 0 ? -0.62 : -0.78;
      sBell.addTaperedTube([[wx, -0.22, 0], [wx, wy + 0.12, 0]], [0.008, 0.008], 6, brassUV, [1, 1, 1], 0.88, 6);
      sBell.addTaperedTube([[wx, wy - 0.14, 0], [wx, wy + 0.12, 0]], [0.052, 0.052], 12, brassUV, [1, 1, 1], 0.95, 5);
    });

    return {
      texCanvas: createWadokeiTextureAtlas(),
      pieces: [
        { id: 'lacquer_yagura', label: '① 蒔繪黑漆四柱櫓形台座', initYaw: 1, initPitch: 0, ...sStand.finish() },
        { id: 'brass_movement', label: '② 四柱黃銅機芯框與齒輪組', initYaw: 2, initPitch: 1, ...sMovement.finish() },
        { id: 'zodiac_dial', label: '③ 十二地支不定時法可調刻度盤', initYaw: 3, initPitch: 1, ...sDial.finish() },
        { id: 'foliot_balance', label: '④ 日夜自動切換雙重天平擺輪', initYaw: 1, initPitch: 2, ...sFoliot.finish() },
        { id: 'temple_bell', label: '⑤ 覆缽青銅鳴鐘與雙懸銅錘', initYaw: 2, initPitch: 1, ...sBell.finish() }
      ]
    };
  }
};
