import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createAntikytheraTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Aged sea-patina bronze casing & Greek inscriptions
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#5E7A6C');
  g1.addColorStop(0.5, '#4A6256');
  g1.addColorStop(1, '#31443A');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(205,172,102,0.45)';
  g.lineWidth = 10;
  g.strokeRect(18, 18, 476, 476);
  // Subtle patina mottling
  g.fillStyle = 'rgba(130,178,150,0.12)';
  for (let i = 0; i < 200; i++) {
    g.beginPath();
    g.arc((i * 83) % 512, (i * 59) % 512, 6 + (i % 14), 0, Math.PI * 2);
    g.fill();
  }
  // Faint Greek astronomical inscription rows
  g.fillStyle = 'rgba(220,206,164,0.48)';
  g.font = '700 22px Georgia, serif';
  ['ΑΡΧΗΝ ΤΟΥ ΕΤΟΥΣ', 'ΗΛΙΟΣ · ΣΕΛΗΝΗ', 'ΚΥΚΛΟΣ ΜΕΤΩΝΟΣ', 'ΣΑΡΟΣ ΕΚΛΕΙΨΙΣ'].forEach((line, i) => {
    g.fillText(line, 44, 96 + i * 96);
  });

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Burnished bronze gear teeth & brushed radial sheen
  const rg2 = g.createRadialGradient(768, 256, 20, 768, 256, 256);
  rg2.addColorStop(0, '#ECCB72');
  rg2.addColorStop(0.65, '#B68A3E');
  rg2.addColorStop(1, '#685026');
  g.fillStyle = rg2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = 'rgba(54,38,14,0.42)';
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    g.lineWidth = i % 8 === 0 ? 4 : 2;
    g.beginPath();
    g.moveTo(768 + Math.cos(a) * 195, 256 + Math.sin(a) * 195);
    g.lineTo(768 + Math.cos(a) * 252, 256 + Math.sin(a) * 252);
    g.stroke();
  }
  g.lineWidth = 4;
  g.beginPath(); g.arc(768, 256, 195, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(768, 256, 118, 0, Math.PI * 2); g.stroke();

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Front Zodiac & solar calendar graduated bronze dial
  g.fillStyle = '#3C5448';
  g.fillRect(0, 512, 512, 512);
  const fx = 256, fy = 768;
  g.strokeStyle = '#DFBC6A';
  [238, 206, 174].forEach((r) => {
    g.lineWidth = 4;
    g.beginPath(); g.arc(fx, fy, r, 0, Math.PI * 2); g.stroke();
  });
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const r0 = i % 6 === 0 ? 176 : 210;
    g.lineWidth = i % 6 === 0 ? 3.5 : 1.8;
    g.beginPath();
    g.moveTo(fx + Math.cos(a) * r0, fy + Math.sin(a) * r0);
    g.lineTo(fx + Math.cos(a) * 238, fy + Math.sin(a) * 238);
    g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Back Metonic & Saros double-spiral eclipse dials
  g.fillStyle = '#33483F';
  g.fillRect(512, 512, 512, 512);
  [652, 884].forEach((sy) => {
    g.strokeStyle = '#E6C26D';
    g.lineWidth = 3.2;
    g.beginPath();
    for (let t = 0; t <= 120; t++) {
      const a = t * 0.25;
      const r = 18 + t * 0.72;
      const px = 768 + Math.cos(a) * r;
      const py = sy + Math.sin(a) * r;
      if (t === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
    g.beginPath(); g.arc(768, sy, 108, 0, Math.PI * 2); g.stroke();
  });
  return c;
}

export const ANTIKYTHERA_MECH_ARTIFACT: ArtifactSpec = {
  id: 'antikythera_mech',
  polityId: 'greece_e2',
  era: 2,
  name: '安提基特拉青銅齒輪儀',
  eraTag: 'ERA 2 · 前 100 年 · 愛琴海希臘化時期',
  icon: '⚙️',
  material: '精鑄青銅齒輪 × 刻字曆法銅盤 × 橡木框盒',
  desc: '1901 年喺愛琴海沉船撈出嘅精密青銅機械，內藏逾三十個互相咬合嘅差動齒輪，能預測日月食、行星週期與奧運舉行年份，被譽為古代世界第一部「類比電腦」。',
  camZDone: -4.35,
  camZWork: -5.15,
  build() {
    const caseUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const bronzeUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const frontDialUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.24, 0.25 + Math.sin(a) * v * 0.24];
    };
    const backDialUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Greek patina bronze frame & backplate
    const sCase = createMeshBuilder();
    sCase.addBox(-0.74, -0.62, -0.92, 0.92, -0.22, 0.22, { all: caseUV }, [1, 1, 1], 0.56);
    sCase.addBox(0.62, 0.74, -0.92, 0.92, -0.22, 0.22, { all: caseUV }, [1, 1, 1], 0.56);
    sCase.addBox(-0.62, 0.62, 0.80, 0.92, -0.22, 0.22, { all: caseUV }, [1, 1, 1], 0.56);
    sCase.addBox(-0.62, 0.62, -0.92, -0.80, -0.22, 0.22, { all: caseUV }, [1, 1, 1], 0.56);
    // Internal brass mounting plate
    sCase.addBox(-0.62, 0.62, -0.80, 0.80, -0.04, 0.02, { all: caseUV }, [0.88, 0.88, 0.82], 0.65);

    // 2. Four-spoke primary bronze drive gear (center front)
    const sMain = createMeshBuilder();
    sMain.addTaperedTube(mkCirclePts(0, 0, 0.08, 0.44, 32), Array(33).fill([0.042, 0.032]), 8, bronzeUV, [1, 1, 1], 0.90, 5);
    // 4 spokes + center hub
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      sMain.addTaperedTube(
        [[0, 0, 0.08], [Math.cos(a) * 0.44, Math.sin(a) * 0.44, 0.08]],
        [0.034, 0.028],
        6,
        bronzeUV,
        [1, 1, 1],
        0.92,
        5
      );
    }
    sMain.addTaperedTube([[0, 0, -0.10], [0, 0, 0.24]], [0.068, 0.068], 12, bronzeUV, [1, 1, 1], 0.94, 5);
    // Gear teeth knobs around circumference
    for (let t = 0; t < 24; t++) {
      const a = (t / 24) * Math.PI * 2;
      sMain.addEllipsoid(Math.cos(a) * 0.49, Math.sin(a) * 0.49, 0.08, 0.026, 0.026, 0.032, 6, 4, bronzeUV, [1, 1, 1], 0.90, 6);
    }

    // 3. Epicyclic differential secondary gears & shafts
    const sEpi = createMeshBuilder();
    ([
      [-0.36, 0.42, 0.14, 0.21],
      [0.34, 0.36, 0.12, 0.18],
      [-0.28, -0.44, 0.13, 0.22],
      [0.32, -0.42, 0.11, 0.16]
    ] as [number, number, number, number][]).forEach(([gx, gy, gz, gr]) => {
      sEpi.addTaperedTube(mkCirclePts(gx, gy, gz, gr, 22), Array(23).fill(0.026), 8, bronzeUV, [1, 1, 1], 0.90, 6);
      sEpi.addTaperedTube([[gx, gy, gz - 0.10], [gx, gy, gz + 0.06]], [0.042, 0.042], 10, bronzeUV, [1, 1, 1], 0.94, 5);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        sEpi.addTaperedTube([[gx, gy, gz], [gx + Math.cos(a) * gr, gy + Math.sin(a) * gr, gz]], [0.018, 0.016], 6, bronzeUV, [1, 1, 1], 0.92, 6);
      }
    });
    // Side winding crank axle
    sEpi.addTaperedTube([[0.64, 0.0, 0.06], [0.92, 0.0, 0.06]], [0.032, 0.026], 8, bronzeUV, [1, 1, 1], 0.92, 5);

    // 4. Front Zodiac & solar calendar graduated bronze ring
    const sFront = createMeshBuilder();
    sFront.addSurface(
      5,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.44 + v * 0.16;
        return [Math.cos(a) * r, Math.sin(a) * r, 0.21];
      },
      frontDialUV,
      [1, 1, 1],
      0.86,
      6,
      { thick: 0.028, metal: 0.84, uvFn: frontDialUV },
      false
    );
    // Solar pointer needle + moon orb
    sFront.addTaperedTube([[0, 0, 0.25], [0.46, 0.24, 0.25]], [0.024, 0.008], 6, bronzeUV, [1, 0.94, 0.72], 0.96, 5);
    sFront.addEllipsoid(-0.22, 0.20, 0.26, 0.055, 0.055, 0.055, 10, 8, () => [0.76, 0.76], [0.95, 0.96, 1.0], 0.94, 5);

    // 5. Rear Metonic & Saros double-spiral eclipse dials
    const sBack = createMeshBuilder();
    sBack.addBox(-0.56, 0.56, -0.74, 0.74, -0.22, -0.17, {
      front: [0.52, 0.02, 0.98, 0.48],
      back: [0.52, 0.02, 0.98, 0.48],
      side: caseUV,
      top: caseUV,
      bot: caseUV
    }, [1, 1, 1], 0.78);
    // Two raised spiral bezel rings on back plate
    ([0.34, -0.34] as const).forEach((dy) => {
      sBack.addTaperedTube(mkCirclePts(0, dy, -0.23, 0.29, 26), Array(27).fill(0.020), 6, bronzeUV, [1, 1, 1], 0.92, 6);
      sBack.addTaperedTube([[0, dy, -0.24], [0.22, dy + 0.14, -0.24]], [0.016, 0.006], 6, bronzeUV, [1, 0.94, 0.76], 0.95, 6);
    });

    return {
      texCanvas: createAntikytheraTextureAtlas(),
      pieces: [
        { id: 'case_frame', label: '① 希臘青銅外框與支撐底板', initYaw: 1, initPitch: 0, ...sCase.finish() },
        { id: 'main_gear', label: '② 四輻主驅動青銅大齒輪', initYaw: 2, initPitch: 1, ...sMain.finish() },
        { id: 'epicycle_gears', label: '③ 行星差動副齒輪組與連軸', initYaw: 3, initPitch: 1, ...sEpi.finish() },
        { id: 'front_dial', label: '④ 黃道十二宮與太陽曆正面刻度環', initYaw: 1, initPitch: 2, ...sFront.finish() },
        { id: 'back_dials', label: '⑤ 默冬週期與沙羅日月食雙螺旋背盤', initYaw: 2, initPitch: 1, ...sBack.finish() }
      ]
    };
  }
};
