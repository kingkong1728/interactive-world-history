import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createAquilaTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Burnished gold eagle feather plumage
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#FCE082');
  g1.addColorStop(0.5, '#D99E2C');
  g1.addColorStop(1, '#8C5B12');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 18; row++) {
    const y = row * 28;
    const shift = (row % 2) * 18;
    for (let x = -18; x < 530; x += 36) {
      const fx = x + shift;
      const fg = g.createLinearGradient(fx, y, fx + 24, y + 32);
      fg.addColorStop(0, '#FFEBA4');
      fg.addColorStop(0.55, '#D9A02E');
      fg.addColorStop(1, '#70450B');
      g.fillStyle = fg;
      g.beginPath();
      g.ellipse(fx + 18, y + 16, 17, 22, 0.14, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = 'rgba(72,42,8,0.58)';
      g.lineWidth = 2;
      g.stroke();
      g.strokeStyle = 'rgba(255,244,196,0.45)';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(fx + 18, y + 2);
      g.lineTo(fx + 18, y + 30);
      g.stroke();
    }
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Crimson vexillum banner with gold border & LEG XIII
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#9E1A18');
  g2.addColorStop(0.5, '#7E1212');
  g2.addColorStop(1, '#580B0B');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  // Subtle woven linen texture
  g.fillStyle = 'rgba(255,215,170,0.04)';
  for (let x = 512; x < 1024; x += 6) g.fillRect(x, 0, 1.5, 512);
  for (let y = 0; y < 512; y += 6) g.fillRect(512, y, 512, 1.5);
  // Outer gold frame + Greek-key style inner trim
  g.strokeStyle = '#F2C14E';
  g.lineWidth = 16;
  g.strokeRect(530, 18, 476, 424);
  g.strokeStyle = '#FFE496';
  g.lineWidth = 4;
  g.strokeRect(548, 36, 440, 388);
  for (let x = 556; x < 980; x += 28) {
    g.strokeStyle = '#E5B23A';
    g.lineWidth = 3;
    g.strokeRect(x, 42, 16, 12);
    g.strokeRect(x, 404, 16, 12);
  }
  // Golden laurel wreath in center
  g.save();
  g.translate(768, 224);
  g.strokeStyle = '#F7CA5E';
  g.lineWidth = 8;
  g.beginPath();
  g.arc(0, 0, 118, 0.18 * Math.PI, 0.82 * Math.PI, true);
  g.stroke();
  for (let i = 0; i < 14; i++) {
    const angL = Math.PI * 0.65 + (i / 13) * Math.PI * 0.72;
    const angR = Math.PI * 0.35 - (i / 13) * Math.PI * 0.72;
    [angL, angR].forEach((a) => {
      const lx = Math.cos(a) * 118;
      const ly = Math.sin(a) * 118;
      g.save();
      g.translate(lx, ly);
      g.rotate(a + Math.PI * 0.5);
      g.fillStyle = i % 2 === 0 ? '#FFE18A' : '#D99E2C';
      g.beginPath();
      g.ellipse(0, 0, 12, 6, 0.35, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });
  }
  g.fillStyle = '#FFE599';
  g.font = '900 58px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('LEG', 0, -24);
  g.fillText('XIII', 0, 32);
  g.font = '700 22px Georgia, serif';
  g.fillStyle = '#F0C058';
  g.fillText('GEMINA', 0, 74);
  g.restore();
  // Gold fringe along bottom
  for (let x = 512; x < 1024; x += 14) {
    g.fillStyle = (x / 14) % 2 === 0 ? '#F7CE66' : '#C99020';
    g.fillRect(x, 452, 9, 60);
    g.fillStyle = '#6A3E0A';
    g.fillRect(x + 9, 452, 5, 60);
  }
  g.fillStyle = '#E8B645';
  g.fillRect(512, 444, 512, 12);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Bronze-gold riveted S·P·Q·R plaque
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#E8B94A');
  g3.addColorStop(0.5, '#C48D22');
  g3.addColorStop(1, '#8D5C12');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  // Subtle patina stipple
  g.fillStyle = 'rgba(255,244,195,0.08)';
  for (let i = 0; i < 240; i++) {
    g.beginPath();
    g.arc((i * 97) % 512, 512 + ((i * 53) % 512), 2 + (i % 4), 0, Math.PI * 2);
    g.fill();
  }
  g.strokeStyle = '#5B340A';
  g.lineWidth = 14;
  g.strokeRect(20, 532, 472, 472);
  g.strokeStyle = '#FFE496';
  g.lineWidth = 5;
  g.strokeRect(38, 550, 436, 436);
  // Corner rivets
  [[62, 574], [450, 574], [62, 962], [450, 962]].forEach(([rx, ry]) => {
    const rg = g.createRadialGradient(rx - 4, ry - 4, 2, rx, ry, 16);
    rg.addColorStop(0, '#FFF2BA');
    rg.addColorStop(0.7, '#B87C18');
    rg.addColorStop(1, '#58320A');
    g.fillStyle = rg;
    g.beginPath();
    g.arc(rx, ry, 16, 0, Math.PI * 2);
    g.fill();
  });
  g.fillStyle = '#3B1E06';
  g.font = '900 102px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('S·P·Q·R', 258, 772);
  g.fillStyle = '#FFF0B6';
  g.fillText('S·P·Q·R', 254, 766);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Fluted dark oak staff & bronze phalerae medallions
  g.fillStyle = '#4A2C16';
  g.fillRect(512, 512, 512, 512);
  for (let x = 512; x < 1024; x += 18) {
    g.fillStyle = ((x - 512) / 18) % 2 === 0 ? '#5C381D' : '#3E2411';
    g.fillRect(x, 512, 16, 512);
    g.fillStyle = 'rgba(20,10,4,0.45)';
    g.fillRect(x + 15, 512, 3, 512);
  }
  // Iron/bronze collar bands (lower-mid strip)
  [540, 680, 820].forEach((by) => {
    const bg = g.createLinearGradient(512, by, 512, by + 34);
    bg.addColorStop(0, '#FFE084');
    bg.addColorStop(0.5, '#C48A20');
    bg.addColorStop(1, '#5E390C');
    g.fillStyle = bg;
    g.fillRect(512, by, 512, 34);
  });
  // Circular phalera medallion painted at bottom-right corner
  const mx = 896, my = 896;
  const mg = g.createRadialGradient(mx - 18, my - 18, 8, mx, my, 96);
  mg.addColorStop(0, '#FFF1B8');
  mg.addColorStop(0.55, '#D49A28');
  mg.addColorStop(1, '#6A420C');
  g.fillStyle = mg;
  g.beginPath();
  g.arc(mx, my, 94, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#522E08';
  g.lineWidth = 6;
  g.stroke();
  g.strokeStyle = '#FFF0B4';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(mx, my, 68, 0, Math.PI * 2);
  g.stroke();
  return c;
}

export const ROMAN_AQUILA_ARTIFACT: ArtifactSpec = {
  id: 'roman_aquila',
  polityId: 'rome_e2',
  era: 2,
  name: '第十三軍團鎏金鷹旗',
  eraTag: 'ERA 2 · 前 49 年 · 古羅馬盧比孔河',
  icon: '🦅',
  material: '鎏金青銅 × 緋紅軍團錦旗 × 鐵箍橡木桿',
  desc: '羅馬軍團最神聖嘅軍魂象徵：鎏金鷹像停棲於朱庇特雷電束之上，配合 S·P·Q·R 銘牌與緋紅錦旗。前 49 年凱撒率第十三軍團跨過盧比孔河，改寫地中海命運。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const goldBack = {
      thick: 0.026,
      metal: 0.88,
      uvFn: (u: number, v: number): [number, number] => [0.02 + u * 0.44, 0.52 + v * 0.44]
    };
    const clothBack = {
      thick: 0.022,
      metal: 0.28,
      col: [0.85, 0.24, 0.22] as [number, number, number],
      uvFn: (u: number, v: number): [number, number] => [0.54 + u * 0.42, 0.54 + v * 0.42]
    };

    // 1. Iron-bound oak staff & phalerae medallions
    const sStaff = createMeshBuilder();
    sStaff.addTaperedTube(
      [
        [0, -1.12, 0],
        [0, -0.92, 0],
        [0, -0.52, 0],
        [0, 0.05, 0],
        [0, 0.56, 0]
      ],
      [0.012, 0.044, 0.040, 0.038, 0.042],
      14,
      (u, v) => [0.52 + u * 0.30, 0.02 + v * 0.44],
      [1, 1, 1],
      0.52,
      4
    );
    // Bronze collar bands
    [-0.90, -0.40, 0.28, 0.54].forEach((cy) => {
      sStaff.addTaperedTube(
        [[0, cy - 0.028, 0], [0, cy + 0.028, 0]],
        [0.056, 0.056],
        14,
        (u, v) => [0.52 + u * 0.40, 0.30 + v * 0.14],
        [1, 1, 1],
        0.92,
        5
      );
    });
    // Twin bronze phalerae medallions lower on the staff
    [-0.58, -0.78].forEach((my) => {
      sStaff.addEllipsoid(0, my, 0, 0.115, 0.115, 0.042, 16, 10, (u, v) => [0.78 + u * 0.20, 0.02 + v * 0.20], [1, 1, 1], 0.92, 5);
    });

    // 2. Crimson horizontal crossbar banner (vexillum)
    const sVex = createMeshBuilder();
    sVex.addTaperedTube(
      [[-0.48, 0.28, 0], [0, 0.28, 0], [0.48, 0.28, 0]],
      [0.026, 0.028, 0.026],
      10,
      (u, v) => [0.05 + u * 0.35, 0.55 + v * 0.35],
      [1, 1, 1],
      0.92,
      5
    );
    [-0.50, 0.50].forEach((ex) => {
      sVex.addEllipsoid(ex, 0.28, 0, 0.042, 0.042, 0.042, 10, 8, () => [0.22, 0.72], [1, 1, 1], 0.95, 5);
    });
    sVex.addSurface(
      14,
      12,
      (u, v) => {
        const x = (u - 0.5) * 0.84;
        const y = 0.26 - v * 0.62;
        const billow = Math.sin(u * Math.PI) * Math.sin(v * Math.PI * 0.92) * 0.11 + Math.sin(v * Math.PI * 2.1) * 0.025;
        return [x, y, 0.02 + billow];
      },
      (u, v) => [0.51 + u * 0.48, 0.99 - v * 0.48],
      [1, 1, 1],
      0.34,
      4,
      clothBack,
      false
    );

    // 3. Bevelled S·P·Q·R tablet & golden laurel wreath
    const sPlaque = createMeshBuilder();
    const plqUV: [number, number, number, number] = [0.01, 0.01, 0.49, 0.49];
    const goldSide: [number, number, number, number] = [0.04, 0.54, 0.42, 0.92];
    sPlaque.addBox(-0.27, 0.27, 0.34, 0.56, -0.036, 0.058, { front: plqUV, back: plqUV, side: goldSide, top: goldSide, bot: goldSide }, [1, 1, 1], 0.92, true);
    // Laurel wreath framing the eagle pedestal
    const wPts: [number, number, number][] = [];
    const wRad: number[] = [];
    for (let i = 0; i <= 18; i++) {
      const a = -Math.PI * 0.5 + (i / 18) * Math.PI * 2;
      wPts.push([Math.cos(a) * 0.33, 0.72 + Math.sin(a) * 0.30, -0.03]);
      wRad.push(0.024 + 0.008 * Math.abs(Math.sin(i * 1.4)));
    }
    sPlaque.addTaperedTube(wPts, wRad, 8, (u, v) => [0.04 + u * 0.40, 0.54 + v * 0.40], [1, 1, 1], 0.94, 5);

    // 4. Gilded eagle body, head, beak, thunderbolt bar & tail
    const sBody = createMeshBuilder();
    sBody.addTaperedTube(
      [[-0.22, 0.60, 0.02], [0, 0.60, 0.02], [0.22, 0.60, 0.02]],
      [0.038, 0.048, 0.038],
      10,
      (u, v) => [0.04 + u * 0.42, 0.54 + v * 0.42],
      [1, 1, 1],
      0.95,
      5
    );
    // Eagle torso & chest
    sBody.addEllipsoid(0, 0.79, 0.03, 0.145, 0.195, 0.135, 16, 12, (u, v) => [0.02 + u * 0.46, 0.52 + v * 0.46], [1, 1, 1], 0.95, 4);
    // Neck & head turned slightly right
    sBody.addTaperedTube(
      [
        [0, 0.92, 0.04],
        [0.02, 1.01, 0.06],
        [0.05, 1.07, 0.08],
        [0.06, 1.09, 0.07]
      ],
      [0.086, 0.072, 0.068, 0.038],
      12,
      (u, v) => [0.04 + u * 0.42, 0.54 + v * 0.42],
      [1, 1, 1],
      0.95,
      4
    );
    // Hooked aquiline beak
    sBody.addTaperedTube(
      [
        [0.10, 1.075, 0.09],
        [0.15, 1.068, 0.105],
        [0.185, 1.042, 0.11],
        [0.19, 1.015, 0.11]
      ],
      [0.030, 0.024, 0.015, 0.005],
      8,
      () => [0.18, 0.76],
      [1, 0.94, 0.78],
      0.96,
      5
    );
    // Fanned tail feathers
    sBody.addSurface(
      8,
      10,
      (u, v) => {
        const w = 0.08 + v * 0.22;
        return [(u - 0.5) * w, 0.69 - v * 0.16, -0.07 - v * 0.08];
      },
      (u, v) => [0.04 + u * 0.42, 0.54 + v * 0.42],
      [1, 1, 1],
      0.92,
      4,
      goldBack,
      true
    );

    // 5. Symmetrical outspread gilded eagle wings
    const sWings = createMeshBuilder();
    ([-1, 1] as const).forEach((side) => {
      sWings.addSurface(
        14,
        16,
        (u, v) => {
          const span = u;
          const x = side * (0.12 + span * 0.74);
          const leadY = 0.88 + Math.sin(span * Math.PI * 0.82) * 0.30 + span * 0.08;
          const trailY = 0.62 + span * 0.26 - Math.sin(span * Math.PI) * 0.05;
          const y = trailY + v * (leadY - trailY);
          const scallop = (1 - v) * Math.sin(span * Math.PI * 9) * 0.022;
          const z = 0.02 - Math.pow(span, 1.35) * 0.24 + Math.sin(v * Math.PI) * 0.045;
          return [x, y + scallop, z];
        },
        (u, v) => [0.02 + u * 0.46, 0.52 + v * 0.46],
        [1, 1, 1],
        0.95,
        4,
        goldBack,
        side < 0
      );
      // Thick leading wing edge bone
      sWings.addTaperedTube(
        [
          [side * 0.12, 0.88, 0.03],
          [side * 0.38, 1.07, -0.03],
          [side * 0.66, 1.15, -0.11],
          [side * 0.85, 1.06, -0.20]
        ],
        [0.038, 0.032, 0.024, 0.012],
        8,
        (u, v) => [0.05 + u * 0.36, 0.55 + v * 0.36],
        [1, 1, 1],
        0.96,
        5
      );
    });

    return {
      texCanvas: createAquilaTextureAtlas(),
      pieces: [
        { id: 'staff', label: '① 鐵箍橡木旗桿與軍團勳盤', initYaw: 1, initPitch: 0, ...sStaff.finish() },
        { id: 'vexillum', label: '② 緋紅橫桿軍團錦旗', initYaw: 2, initPitch: 1, ...sVex.finish() },
        { id: 'plaque', label: '③ S·P·Q·R 鎏金銘牌與月桂環', initYaw: 3, initPitch: 1, ...sPlaque.finish() },
        { id: 'eagle_body', label: '④ 鎏金神鷹軀體與雷電座', initYaw: 1, initPitch: 2, ...sBody.finish() },
        { id: 'eagle_wings', label: '⑤ 雙展鎏金羽翼', initYaw: 2, initPitch: 1, ...sWings.finish() }
      ]
    };
  }
};
