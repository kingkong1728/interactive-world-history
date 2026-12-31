import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createSputnik1TextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Mirror-polished AMg6T aluminum-magnesium sphere skin
  const g1 = g.createRadialGradient(180, 180, 20, 256, 256, 280);
  g1.addColorStop(0, '#FFFFFF');
  g1.addColorStop(0.35, '#DDE4ED');
  g1.addColorStop(0.75, '#A7B4C4');
  g1.addColorStop(1, '#6C7888');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Fine orbital brushed aluminum highlight bands
  g.strokeStyle = 'rgba(255,255,255,0.28)';
  g.lineWidth = 2;
  for (let y = 12; y < 512; y += 16) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Equatorial bolt flange ring & thermal seal
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#C8D0DC');
  g2.addColorStop(0.5, '#8A96A8');
  g2.addColorStop(1, '#4C5664');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#2A3038';
  for (let x = 528; x < 1016; x += 28) {
    g.beginPath(); g.arc(x, 256, 7, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = '#E5ECF5';
  g.lineWidth = 4;
  g.strokeRect(524, 24, 488, 464);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Silver-zinc battery pack & dual-frequency VHF radio core
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#3C4654');
  g3.addColorStop(0.5, '#252C36');
  g3.addColorStop(1, '#161B22');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  // Copper coil & silver-zinc battery block highlights
  g.fillStyle = '#D18242';
  g.fillRect(42, 554, 190, 180);
  g.fillStyle = '#C9D3E0';
  g.fillRect(268, 554, 200, 180);
  g.strokeStyle = '#E6B856';
  g.lineWidth = 4;
  g.strokeRect(42, 764, 426, 206);
  g.fillStyle = '#E6B856';
  g.beginPath(); g.arc(140, 868, 48, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(350, 868, 48, 0, Math.PI * 2); g.fill();

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Dark aerospace steel cradle & stainless whip antennas
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#4E5A68');
  g4.addColorStop(0.5, '#2E3642');
  g4.addColorStop(1, '#1A2028');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = 'rgba(210,224,240,0.22)';
  g.lineWidth = 3;
  for (let x = 528; x < 1016; x += 32) {
    g.beginPath(); g.moveTo(x, 512); g.lineTo(x, 1024); g.stroke();
  }

  return c;
}

export const SPUTNIK_1_ARTIFACT: ArtifactSpec = {
  id: 'sputnik_1',
  polityId: 'ru_e6',
  era: 6,
  name: '史普尼克一號衛星',
  eraTag: 'ERA 6 · 1957 年 10 月 4 日 · 拜科努爾發射場 PS-1',
  icon: '🛰️',
  material: '拋光鋁鎂合金加壓球殼 × 雙頻 VHF 無線電發報器 × 四根後掠鞭狀天線',
  desc: '1957 年 10 月蘇聯科羅廖夫團隊發射嘅人類首顆人造地球衛星（PS-1）：直徑僅 58 厘米、重 83.6 公斤嘅拋光鋁鎂合金球體，靠內置銀鋅電池持續向全球發出「嗶—嗶—」雙頻無線電脈衝二十一日，正式揭開人類太空時代序幕。',
  camZDone: -4.80,
  camZWork: -5.65,
  build() {
    const aluUV = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const flangeUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const coreUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const steelUV: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];
    const steelFn = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];

    const cY = 0.22;
    const R = 0.46;

    // 1. Baikonur aerospace museum pedestal & crescent cradle ring
    const pCradle = createMeshBuilder();
    pCradle.addBox(-0.48, 0.48, -0.84, -0.70, -0.48, 0.48, { all: steelUV }, [0.85, 0.88, 0.92], 0.72);
    pCradle.addTaperedTube([[0, -0.70, 0], [0, -0.34, 0]], [0.10, 0.065], 12, steelFn, [0.82, 0.86, 0.92], 0.82, 4);
    pCradle.addTaperedTube(
      [[-0.38, -0.10, 0], [-0.22, -0.30, 0], [0, -0.35, 0], [0.22, -0.30, 0], [0.38, -0.10, 0]],
      [0.028, 0.036, 0.044, 0.036, 0.028],
      10,
      steelFn,
      [0.86, 0.90, 0.95],
      0.86,
      4
    );

    // 2. Pressurized lower aluminum-magnesium hemisphere shell
    const pLower = createMeshBuilder();
    pLower.addSurface(
      12, 32,
      (u, v) => {
        const phi = u * Math.PI * 2;
        const th = -Math.PI * 0.5 + v * (Math.PI * 0.5);
        const ct = Math.cos(th);
        return [Math.cos(phi) * ct * R, cY + Math.sin(th) * R, Math.sin(phi) * ct * R];
      },
      aluUV,
      [0.95, 0.97, 1.0],
      0.92,
      4,
      { thick: 0.032, metal: 0.88, uvFn: flangeUV },
      false
    );

    // 3. Internal silver-zinc battery & dual-frequency VHF radio transmitter core
    const pCore = createMeshBuilder();
    pCore.addBox(-0.24, 0.24, cY - 0.16, cY + 0.14, -0.24, 0.24, { all: coreUV }, [1, 1, 1], 0.65);
    pCore.addEllipsoid(0, cY + 0.15, 0, 0.16, 0.06, 0.16, 14, 6, flangeUV, [0.95, 0.84, 0.52], 0.88, 4);
    pCore.addTaperedTube([[0, cY + 0.15, 0], [0, cY + 0.28, 0]], [0.04, 0.02], 8, flangeUV, [0.95, 0.88, 0.65], 0.90, 4);

    // 4. Mirror-polished upper hemisphere shell & equatorial 36-bolt flange collar
    const pUpper = createMeshBuilder();
    pUpper.addSurface(
      12, 32,
      (u, v) => {
        const phi = u * Math.PI * 2;
        const th = v * (Math.PI * 0.5);
        const ct = Math.cos(th);
        return [Math.cos(phi) * ct * R, cY + Math.sin(th) * R, Math.sin(phi) * ct * R];
      },
      aluUV,
      [0.98, 0.99, 1.0],
      0.94,
      4,
      { thick: 0.032, metal: 0.88, uvFn: flangeUV },
      false
    );
    // Equatorial titanium flange rim ring
    pUpper.addSurface(
      3, 36,
      (u, v) => {
        const phi = u * Math.PI * 2;
        const r = R + 0.028;
        return [Math.cos(phi) * r, cY - 0.022 + v * 0.044, Math.sin(phi) * r];
      },
      flangeUV,
      [0.90, 0.93, 0.98],
      0.90,
      4,
      { thick: 0.034, metal: 0.88, uvFn: flangeUV },
      false
    );

    // 5. Four iconic 35-degree swept-back stainless whip antennas & mounts
    const pAntennas = createMeshBuilder();
    [0.25, 0.75, 1.25, 1.75].forEach((mult) => {
      const a = mult * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const r0 = R * 0.86;
      const y0 = cY + R * 0.44;
      // Antenna root collar
      pAntennas.addEllipsoid(ca * r0, y0, sa * r0, 0.055, 0.045, 0.055, 10, 6, flangeUV, [0.92, 0.95, 1.0], 0.92, 4);
      // Long swept whip antenna extending backward/downward (-Y / outward radial)
      pAntennas.addTaperedTube(
        [
          [ca * r0, y0, sa * r0],
          [ca * (r0 + 0.48), y0 - 0.34, sa * (r0 + 0.48)],
          [ca * (r0 + 0.98), y0 - 0.72, sa * (r0 + 0.98)]
        ],
        [0.024, 0.015, 0.007],
        8,
        steelFn,
        [0.95, 0.97, 1.0],
        0.95,
        4
      );
    });

    return {
      texCanvas: createSputnik1TextureAtlas(),
      pieces: [
        { id: 'museum_cradle', label: '① 拜科努爾展示支架與托座', initYaw: 1, initPitch: 0, ...pCradle.finish() },
        { id: 'lower_hemisphere', label: '② 鋁鎂合金加壓下半球殼體', initYaw: 2, initPitch: 1, ...pLower.finish() },
        { id: 'transmitter_core', label: '③ 銀鋅電池組與雙頻發報機芯', initYaw: 3, initPitch: 1, ...pCore.finish() },
        { id: 'upper_hemisphere', label: '④ 拋光反光半球殼與赤道螺栓環', initYaw: 1, initPitch: 2, ...pUpper.finish() },
        { id: 'swept_antennas', label: '⑤ 四根後掠式不鏽鋼鞭狀天線陣', initYaw: 2, initPitch: 1, ...pAntennas.finish() }
      ]
    };
  }
};
