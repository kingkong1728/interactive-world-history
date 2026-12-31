import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createIndusSealTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Fired ivory-white glazed steatite square stamp face
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#EFE6D2');
  g1.addColorStop(0.55, '#D8CCB4');
  g1.addColorStop(1, '#B8AA92');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#6E604A';
  g.lineWidth = 10;
  g.strokeRect(22, 22, 468, 468);
  // Intaglio carved Indus script row at top
  g.fillStyle = '#4E4334';
  g.font = '700 48px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('Ψ  ◊  ∩  ‖  U', 256, 108);
  // Carved stylized unicorn bull motif in recessed dark shadow
  g.strokeStyle = '#463C2E';
  g.lineWidth = 16;
  g.lineCap = 'round';
  g.beginPath(); g.ellipse(276, 316, 118, 62, -0.08, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#544838';
  g.beginPath(); g.ellipse(276, 316, 108, 54, -0.08, 0, Math.PI * 2); g.fill();
  // Legs & curving forward horn
  g.lineWidth = 14;
  g.beginPath(); g.moveTo(204, 356); g.lineTo(192, 444); g.stroke();
  g.beginPath(); g.moveTo(334, 352); g.lineTo(346, 444); g.stroke();
  g.beginPath(); g.moveTo(164, 276); g.quadraticCurveTo(118, 220, 128, 168); g.stroke();

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Warm terracotta/stone edges & boss back
  g.fillStyle = '#C9B99B';
  g.fillRect(512, 0, 512, 512);
  for (let i = 0; i < 220; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(92,76,54,0.12)' : 'rgba(255,248,232,0.16)';
    g.fillRect(512 + ((i * 73) % 512), (i * 41) % 512, 10, 6);
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Recessed dark ochre carving pigment
  g.fillStyle = '#5A4A36';
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#9C8A6D';
  g.lineWidth = 8;
  g.strokeRect(28, 540, 456, 456);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Glazed sandstone ritual brazier & script trim
  g.fillStyle = '#8F7B5E';
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#EFE4CC';
  g.lineWidth = 6;
  for (let x = 536; x < 1000; x += 48) g.strokeRect(x, 544, 32, 448);
  return c;
}

export const INDUS_SEAL_ARTIFACT: ArtifactSpec = {
  id: 'indus_seal',
  polityId: 'indus_e1',
  era: 1,
  name: '印度河滑石印章',
  eraTag: 'ERA 1 · 前 2200 年 · 印度河摩亨佐-達羅',
  icon: '🦄',
  material: '高溫燒釉滑石 × 陰刻神獸 × 未解印章文字',
  desc: '哈拉帕與摩亨佐-達羅遺址出土過千枚細膩嘅滑石方印，壓喺濕泥封條上作跨城商貿防偽；上方一排短促象形符號至今仍係古代世界最著名嘅未解文字之一。',
  camZDone: -4.25,
  camZWork: -5.05,
  build() {
    const faceUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const stoneUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const carveUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const trimUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    // 1. Fired ivory-white glazed steatite square block
    const sBlock = createMeshBuilder();
    sBlock.addBox(-0.68, 0.68, -0.68, 0.68, -0.14, 0.14, {
      front: faceUV, back: stoneUV, side: stoneUV, top: stoneUV, bot: stoneUV
    }, [1, 1, 1], 0.18);

    // 2. Perforated arched suspension boss handle on back
    const sBoss = createMeshBuilder();
    sBoss.addTaperedTube([[-0.22, 0, -0.14], [0, 0, -0.44], [0.22, 0, -0.14]], [0.14, 0.16, 0.14], 12, (u, v) => [0.54 + u * 0.40, 0.54 + v * 0.40], [1, 1, 1], 0.22, 4);
    sBoss.addBox(-0.32, 0.32, -0.20, 0.20, -0.22, -0.12, { all: stoneUV }, [1, 1, 1], 0.18, false);

    // 3. Carved stylized unicorn bull relief on front face
    const sUni = createMeshBuilder();
    sUni.addEllipsoid(0.06, -0.10, 0.165, 0.30, 0.15, 0.035, 16, 10, () => [0.25, 0.25], [1, 1, 1], 0.24, 5);
    sUni.addTaperedTube([[-0.18, -0.02, 0.165], [-0.30, 0.12, 0.175], [-0.36, 0.22, 0.175]], [0.065, 0.048, 0.024], 10, () => [0.25, 0.25], [1, 1, 1], 0.24, 5);
    // Long single curved horn
    sUni.addTaperedTube([[-0.30, 0.18, 0.18], [-0.38, 0.34, 0.185], [-0.28, 0.42, 0.185]], [0.024, 0.016, 0.008], 8, () => [0.25, 0.25], [1, 1, 1], 0.26, 5);
    // Carved legs
    [-0.12, 0.22].forEach((lx) => {
      sUni.addTaperedTube([[lx, -0.20, 0.16], [lx, -0.46, 0.16]], [0.032, 0.022], 8, () => [0.25, 0.25], [1, 1, 1], 0.24, 6);
    });

    // 4. Twin-tiered ritual brazier stand before the unicorn
    const sStand = createMeshBuilder();
    sStand.addTaperedTube([[-0.42, -0.46, 0.16], [-0.42, -0.14, 0.16]], [0.028, 0.028], 8, trimUV, [1, 1, 1], 0.28, 5);
    sStand.addBox(-0.50, -0.34, -0.16, -0.06, 0.13, 0.20, { all: carveUV }, [1, 1, 1], 0.24);
    sStand.addBox(-0.51, -0.33, -0.34, -0.24, 0.13, 0.20, { all: carveUV }, [1, 1, 1], 0.24);

    // 5. Undeciphered Indus pictographic script inscription band at top edge
    const sScript = createMeshBuilder();
    sScript.addBox(-0.58, 0.58, 0.40, 0.60, 0.13, 0.18, { all: carveUV }, [1, 1, 1], 0.26);
    for (let i = 0; i < 5; i++) {
      const sx = -0.42 + i * 0.21;
      sScript.addBox(sx - 0.045, sx + 0.045, 0.44, 0.56, 0.18, 0.205, { all: stoneUV }, [1, 1, 1], 0.22, false);
    }

    return {
      texCanvas: createIndusSealTextureAtlas(),
      pieces: [
        { id: 'seal_block', label: '① 燒製釉面白色滑石方印體', initYaw: 1, initPitch: 0, ...sBlock.finish() },
        { id: 'boss_back', label: '② 背面穿孔拱形繫繩印鈕', initYaw: 2, initPitch: 1, ...sBoss.finish() },
        { id: 'unicorn_relief', label: '③ 陰刻獨角神獸主體浮雕面', initYaw: 3, initPitch: 1, ...sUni.finish() },
        { id: 'ritual_stand', label: '④ 神獸前雙層祭器與香爐刻紋', initYaw: 1, initPitch: 2, ...sStand.finish() },
        { id: 'script_band', label: '⑤ 頂部未解印度河象形文字銘帶', initYaw: 2, initPitch: 1, ...sScript.finish() }
      ]
    };
  }
};
