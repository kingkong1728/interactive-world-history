import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createHeianScrollBoxAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1008;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Deep Urushi black-brown lacquer with Nashiji gold dust
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#2E1A14');
  g1.addColorStop(0.5, '#1B0E0B');
  g1.addColorStop(1, '#120806');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 650; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 0.7 + rand() * 1.9;
    g.fillStyle = rand() > 0.35 ? 'rgba(228,184,78,0.58)' : 'rgba(248,224,140,0.75)';
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  g.strokeStyle = '#C48828';
  g.lineWidth = 8;
  g.strokeRect(18, 18, 476, 476);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Maki-e gold waves, autumn maple leaves & plovers
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#261510');
  g2.addColorStop(0.55, '#180D0A');
  g2.addColorStop(1, '#311C13');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let i = 0; i < 550; i++) {
    const x = 512 + rand() * 512;
    const y = rand() * 512;
    g.fillStyle = rand() > 0.4 ? 'rgba(224,178,70,0.50)' : 'rgba(255,232,162,0.68)';
    g.fillRect(x, y, 2, 2);
  }
  // Gold Maki-e flowing river / wave bands (Seigaiha-inspired arcs)
  g.strokeStyle = '#ECC458';
  g.lineWidth = 4.5;
  for (let row = 0; row < 4; row++) {
    const baseY = 310 + row * 44;
    for (let col = 0; col < 6; col++) {
      const cx = 540 + col * 92 + (row % 2) * 46;
      for (let k = 1; k <= 3; k++) {
        g.beginPath();
        g.arc(cx, baseY, k * 14, Math.PI, Math.PI * 2);
        g.stroke();
      }
    }
  }
  // Gold & silver autumn maple leaves (Momiji)
  const drawMaple = (lx: number, ly: number, sc: number, col: string) => {
    g.save();
    g.translate(lx, ly);
    g.scale(sc, sc);
    g.fillStyle = col;
    g.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.56;
      g.lineTo(Math.cos(a) * 28, Math.sin(a) * 28);
      g.lineTo(Math.cos(a + 0.25) * 11, Math.sin(a + 0.25) * 11);
    }
    g.closePath();
    g.fill();
    g.restore();
  };
  drawMaple(620, 120, 1.15, '#F0C556');
  drawMaple(745, 92, 0.9, '#D8823A');
  drawMaple(880, 155, 1.2, '#F7DC88');
  drawMaple(690, 225, 0.95, '#E4A842');
  drawMaple(835, 250, 1.05, '#DCE4EE');
  // Twin soaring silver-gold plovers (Chidori)
  g.strokeStyle = '#F7E7B4';
  g.lineWidth = 4.5;
  [[670, 170], [790, 145], [910, 205]].forEach(([bx, by]) => {
    g.beginPath();
    g.moveTo(bx - 22, by + 6);
    g.quadraticCurveTo(bx - 8, by - 12, bx, by);
    g.quadraticCurveTo(bx + 10, by - 12, bx + 22, by + 6);
    g.stroke();
  });
  g.strokeStyle = '#F2C964';
  g.lineWidth = 10;
  g.strokeRect(528, 16, 480, 480);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Chased gilt-bronze corner fittings & chrysanthemum studs
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#FCE38A');
  g3.addColorStop(0.5, '#D5A032');
  g3.addColorStop(1, '#855B16');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(84,48,8,0.45)';
  g.lineWidth = 3.5;
  for (let y = 548; y < 1000; y += 64) {
    for (let x = 36; x < 490; x += 64) {
      g.beginPath();
      g.arc(x, y, 18, 0, Math.PI * 2);
      g.stroke();
      for (let p = 0; p < 8; p++) {
        const a = (p / 8) * Math.PI * 2;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 16);
        g.stroke();
      }
    }
  }

  // Q4 upper (x:512..1024, y:512..768 -> UV u:0.5..1.0, v:0.25..0.5): Gold-leaf Washi handscroll paper
  const g4u = g.createLinearGradient(512, 512, 1024, 768);
  g4u.addColorStop(0, '#F6E8C8');
  g4u.addColorStop(0.5, '#EAD4A2');
  g4u.addColorStop(1, '#DEC082');
  g.fillStyle = g4u;
  g.fillRect(512, 512, 512, 256);
  for (let i = 0; i < 45; i++) {
    g.fillStyle = 'rgba(226,180,68,0.48)';
    g.fillRect(524 + rand() * 480, 520 + rand() * 236, 6 + rand() * 10, 6 + rand() * 10);
  }
  g.strokeStyle = 'rgba(38,28,22,0.75)';
  g.lineWidth = 2.4;
  for (let col = 0; col < 12; col++) {
    const cx = 544 + col * 38;
    for (let row = 0; row < 5; row++) {
      const cy = 540 + row * 40;
      g.beginPath();
      g.moveTo(cx, cy);
      g.bezierCurveTo(cx + 10, cy + 8, cx - 8, cy + 16, cx + 4, cy + 26);
      g.stroke();
    }
  }

  // Q4 lower (x:512..1024, y:768..1024 -> UV u:0.5..1.0, v:0.0..0.25): Braided crimson-violet silk Kumihimo cord
  g.fillStyle = '#7A1F46';
  g.fillRect(512, 768, 512, 256);
  for (let x = 512; x < 1024; x += 18) {
    g.strokeStyle = (x / 18) % 2 === 0 ? '#C23864' : '#E6B85C';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(x, 768);
    g.lineTo(x + 28, 1024);
    g.stroke();
    g.beginPath();
    g.moveTo(x + 28, 768);
    g.lineTo(x, 1024);
    g.stroke();
  }

  return c;
}

export const HEIAN_SCROLL_BOX_ARTIFACT: ArtifactSpec = {
  id: 'heian_scroll_box',
  polityId: 'heian_e3',
  era: 3,
  name: '平安時代金銀蒔繪文箱',
  eraTag: 'ERA 3 · 11 世紀 · 平安京都宮廷',
  icon: '📜',
  material: '梨地黑漆木胎 × 金銀蒔繪楓鳥 × 鍍金銅金具 × 紫緋組紐',
  desc: '平安貴族用以珍藏和歌抄本、書信與《物語》繪卷嘅頂級「蒔繪文箱」：工匠喺黑漆未乾前撒入金銀細粉描出秋楓千鳥與水波，再以紫緋絲繩「組紐」繫結，見證日本國風工藝高峰。',
  camZDone: -4.85,
  camZWork: -5.65,
  build() {
    const lacquerRect: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const lacquerUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const lidUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const metalRect: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const metalUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const paperUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.27 + v * 0.21];
    const cordUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.21];

    // 1. Hollow Nashiji black-lacquer rectangular box body (bottom + 4 walls + inner rim)
    const sBox = createMeshBuilder();
    sBox.addBox(-0.62, 0.62, -0.44, -0.32, -0.36, 0.42, { all: lacquerRect }, [1, 1, 1], 0.34);
    sBox.addBox(-0.62, 0.62, -0.32, -0.02, 0.35, 0.42, { all: lacquerRect }, [1, 1, 1], 0.34);
    sBox.addBox(-0.62, 0.62, -0.32, -0.02, -0.36, -0.29, { all: lacquerRect }, [1, 1, 1], 0.34);
    sBox.addBox(-0.62, -0.55, -0.32, -0.02, -0.29, 0.35, { all: lacquerRect }, [1, 1, 1], 0.34);
    sBox.addBox(0.55, 0.62, -0.32, -0.02, -0.29, 0.35, { all: lacquerRect }, [1, 1, 1], 0.34);
    // Gold-lacquer inner tray ledge (kichōmen rim)
    sBox.addBox(-0.56, 0.56, -0.02, 0.03, 0.35, 0.40, { all: metalRect }, [1, 0.95, 0.82], 0.68, false);
    sBox.addBox(-0.56, 0.56, -0.02, 0.03, -0.34, -0.29, { all: metalRect }, [1, 0.95, 0.82], 0.68, false);
    sBox.addBox(-0.56, -0.51, -0.02, 0.03, -0.29, 0.35, { all: metalRect }, [1, 0.95, 0.82], 0.68, false);
    sBox.addBox(0.51, 0.56, -0.02, 0.03, -0.29, 0.35, { all: metalRect }, [1, 0.95, 0.82], 0.68, false);

    // 2. Chased gilt-bronze corner mounts & side ring clasps
    const sFittings = createMeshBuilder();
    ([-1, 1] as const).forEach((sx) => {
      ([-1, 1] as const).forEach((sz) => {
        const x0 = sx < 0 ? -0.64 : 0.52;
        const x1 = sx < 0 ? -0.52 : 0.64;
        const z0 = sz < 0 ? -0.38 : 0.32;
        const z1 = sz < 0 ? -0.26 : 0.44;
        sFittings.addBox(x0, x1, -0.46, -0.26, z0, z1, { all: metalRect }, [1, 1, 1], 0.92, false);
        sFittings.addBox(x0, x1, -0.10, -0.01, z0, z1, { all: metalRect }, [1, 1, 1], 0.92, false);
      });
      const sideX = sx * 0.64;
      sFittings.addEllipsoid(sideX, -0.18, 0.03, 0.035, 0.072, 0.092, 10, 8, metalUV, [1, 1, 1], 0.94, 5);
      const rPts: [number, number, number][] = [];
      for (let i = 0; i <= 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        rPts.push([sideX + sx * 0.03, -0.23 + Math.sin(a) * 0.072, 0.03 + Math.cos(a) * 0.072]);
      }
      sFittings.addTaperedTube(rPts, Array(19).fill(0.016), 8, metalUV, [1, 1, 1], 0.95, 6);
    });
    sFittings.addEllipsoid(0, -0.17, 0.43, 0.095, 0.095, 0.025, 12, 8, metalUV, [1, 1, 1], 0.95, 5);

    // 3. Domed Maki-e lacquer lid propped on museum display angle behind box facing viewer
    const sLid = createMeshBuilder();
    sLid.addSurface(
      14,
      18,
      (u, v) => {
        const x = (u - 0.5) * 1.28;
        const y = -0.02 + v * 0.82;
        const dome = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.10;
        const z = -0.36 - v * 0.24 + dome;
        return [x, y, z];
      },
      lidUV,
      [1, 1, 1],
      0.58,
      4,
      { thick: 0.048, metal: 0.34, uvFn: lacquerUV },
      false
    );
    // Gold maki-e rim tube framing the lid perimeter
    sLid.addTaperedTube(
      [[-0.64, -0.02, -0.36], [0.64, -0.02, -0.36], [0.64, 0.80, -0.60], [-0.64, 0.80, -0.60], [-0.64, -0.02, -0.36]],
      [0.024, 0.024, 0.024, 0.024, 0.024],
      8,
      metalUV,
      [1, 1, 1],
      0.94,
      6
    );

    // 4. Pair of rolled Heian Emaki illuminated scrolls resting visibly inside tray + draped calligraphy sheet
    const sScrolls = createMeshBuilder();
    ([-0.10, 0.16] as const).forEach((sz, idx) => {
      const sy = -0.06 + idx * 0.03;
      sScrolls.addTaperedTube(
        [[-0.45, sy, sz], [0.45, sy, sz]],
        [0.088, 0.088],
        14,
        paperUV,
        [1, 1, 1],
        0.18,
        5
      );
      ([-1, 1] as const).forEach((sx) => {
        sScrolls.addEllipsoid(sx * 0.48, sy, sz, 0.034, 0.046, 0.046, 10, 8, metalUV, [0.98, 0.90, 0.68], 0.86, 5);
      });
    });
    // Unfurled gold-flecked calligraphy tail draping gracefully over front rim
    sScrolls.addSurface(
      8,
      10,
      (u, v) => {
        const x = (u - 0.5) * 0.58;
        const z = 0.16 + v * 0.34;
        const y = 0.01 + Math.sin(v * Math.PI) * 0.10 - v * 0.05;
        return [x, y, z];
      },
      paperUV,
      [1, 1, 1],
      0.16,
      4,
      { thick: 0.014, metal: 0.16, uvFn: paperUV },
      false
    );

    // 5. Braided crimson-violet silk Kumihimo cord & chrysanthemum knot
    const sCord = createMeshBuilder();
    ([-1, 1] as const).forEach((sx) => {
      sCord.addTaperedTube(
        [
          [sx * 0.67, -0.23, 0.03],
          [sx * 0.65, -0.27, 0.25],
          [sx * 0.36, -0.24, 0.44],
          [0, -0.23, 0.45]
        ],
        [0.024, 0.024, 0.024, 0.024],
        8,
        cordUV,
        [1, 1, 1],
        0.22,
        5
      );
      const kPts: [number, number, number][] = [];
      for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        kPts.push([sx * (0.10 + Math.cos(a) * 0.09), -0.23 + Math.sin(a) * 0.07, 0.47 + Math.sin(a) * 0.02]);
      }
      sCord.addTaperedTube(kPts, Array(15).fill(0.022), 8, cordUV, [1, 1, 1], 0.24, 6);
      sCord.addTaperedTube(
        [[sx * 0.04, -0.25, 0.46], [sx * 0.11, -0.44, 0.48], [sx * 0.15, -0.56, 0.46]],
        [0.020, 0.032, 0.046],
        8,
        cordUV,
        [1, 1, 1],
        0.20,
        5
      );
    });
    sCord.addEllipsoid(0, -0.23, 0.47, 0.055, 0.048, 0.042, 10, 8, cordUV, [1, 1, 1], 0.26, 5);

    return {
      texCanvas: createHeianScrollBoxAtlas(),
      pieces: [
        { id: 'box_base', label: '① 梨地黑漆長方文箱箱身', initYaw: 1, initPitch: 0, ...sBox.finish() },
        { id: 'corner_mounts', label: '② 鍍金銅菊花角金具與雙環釦', initYaw: 2, initPitch: 1, ...sFittings.finish() },
        { id: 'makie_lid', label: '③ 金銀蒔繪「楓與千鳥」弧面蓋頂', initYaw: 3, initPitch: 1, ...sLid.finish() },
        { id: 'inner_scrolls', label: '④ 金箔和紙《繪卷》與紫檀軸卷', initYaw: 1, initPitch: 2, ...sScrolls.finish() },
        { id: 'silk_cord', label: '⑤ 紫緋組紐「菊結」繫帶與流蘇', initYaw: 2, initPitch: 1, ...sCord.finish() }
      ]
    };
  }
};
