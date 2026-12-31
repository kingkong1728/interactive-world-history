import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createPiraeusCraneTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Aegean concrete wharf apron, steel crane rails & yellow-black hazard strip
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#B8C0C8');
  g1.addColorStop(0.55, '#96A0AA');
  g1.addColorStop(1, '#6C7682');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Hazard yellow-black quay edge stripe
  for (let x = 0; x < 512; x += 48) {
    g.fillStyle = (x / 48) % 2 === 0 ? '#E8B838' : '#262A30';
    g.fillRect(x, 456, 48, 56);
  }
  g.fillStyle = '#384452';
  g.fillRect(0, 110, 512, 24);
  g.fillRect(0, 360, 512, 24);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Safety crimson-red & white steel portal gantry frame
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#D43A2C');
  g2.addColorStop(0.5, '#B22A1E');
  g2.addColorStop(1, '#7A1912');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#F4F6F8';
  for (let y = 0; y < 512; y += 128) {
    g.fillRect(512, y, 512, 42);
  }
  g.strokeStyle = 'rgba(20,24,28,0.28)';
  g.lineWidth = 3;
  g.strokeRect(524, 16, 488, 480);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Elevated boom truss, trolley cab window & counterweight steel
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#F0F4F8');
  g3.addColorStop(0.5, '#C8D2DC');
  g3.addColorStop(1, '#8A96A4');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.fillStyle = '#2A5878';
  g.fillRect(64, 568, 384, 190);
  g.strokeStyle = '#1E2832';
  g.lineWidth = 6;
  g.strokeRect(64, 568, 384, 190);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Corrugated cobalt-blue & terracotta ISO shipping containers
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#225A8C');
  g4.addColorStop(0.5, '#19436B');
  g4.addColorStop(1, '#102C48');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  // Vertical corrugated ribs
  for (let x = 524; x < 1016; x += 24) {
    g.fillStyle = (x / 24) % 2 === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(10,18,28,0.28)';
    g.fillRect(x, 512, 12, 512);
  }
  g.fillStyle = '#FFFFFF';
  g.fillRect(560, 720, 416, 48);

  return c;
}

export const PIRAEUS_CRANE_ARTIFACT: ArtifactSpec = {
  id: 'piraeus_crane',
  polityId: 'gr_e6',
  era: 6,
  name: '比雷埃夫斯貨櫃起重機',
  eraTag: 'ERA 6 · 1970s – 當代 · 希臘比雷埃夫斯深水貨櫃港',
  icon: '🏗️',
  material: '重型門式鋼結構 × 高空軌道吊臂 × 標準遠洋貨櫃吊具系統',
  desc: '坐落於愛琴海門戶比雷埃夫斯港嘅大型岸邊貨櫃橋式起重機：憑藉希臘連通蘇彝士運河與巴爾幹鐵路網嘅深水良港位置，加上希臘龐大遠洋商船隊，成為地中海東岸最繁忙嘅歐亞非轉運樞紐。',
  camZDone: -5.15,
  camZWork: -6.00,
  build() {
    const wharfUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const redUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const redFn = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const cabUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const cabFn = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const boxUV: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];

    // 1. Concrete deep-water wharf base & stacked dockside container
    const pWharf = createMeshBuilder();
    pWharf.addBox(-0.88, 0.88, -0.82, -0.68, -0.58, 0.58, { all: wharfUV }, [1, 1, 1], 0.24);
    // Steel crane rail beams along Z
    [-0.46, 0.46].forEach((rx) => {
      pWharf.addBox(rx - 0.04, rx + 0.04, -0.68, -0.62, -0.54, 0.54, { all: cabUV }, [0.75, 0.78, 0.84], 0.80);
    });
    // Grounded orange-red resting container on dock left
    pWharf.addBox(-0.74, -0.26, -0.68, -0.44, -0.24, 0.24, { all: redUV }, [0.95, 0.65, 0.35], 0.55);

    // 2. Red-and-white A-frame gantry portal legs & upper machinery bridge
    const pPortal = createMeshBuilder();
    [[-0.46, -0.36], [-0.46, 0.36], [0.46, -0.36], [0.46, 0.36]].forEach(([lx, lz]) => {
      pPortal.addTaperedTube(
        [[lx, -0.62, lz], [lx * 0.78, 0.05, lz * 0.94], [lx * 0.52, 0.56, lz * 0.90]],
        [0.052, 0.046, 0.040],
        8,
        redFn,
        [1, 0.96, 0.94],
        0.65,
        4
      );
    });
    // Cross tie beams connecting legs
    [-0.40, 0.10, 0.52].forEach((by) => {
      const f = (by + 0.62) / 1.18;
      const xSpan = 0.46 * (1 - f * 0.44);
      pPortal.addBox(-xSpan, xSpan, by - 0.035, by + 0.035, -0.34, -0.28, { all: redUV }, [1, 1, 1], 0.65);
      pPortal.addBox(-xSpan, xSpan, by - 0.035, by + 0.035, 0.28, 0.34, { all: redUV }, [1, 1, 1], 0.65);
    });
    // Apex machinery house
    pPortal.addBox(-0.28, 0.28, 0.52, 0.74, -0.32, 0.32, { all: cabUV }, [1, 1, 1], 0.62);

    // 3. Elevated horizontal waterside boom arm & landside counterweight truss
    const pBoom = createMeshBuilder();
    pBoom.addBox(-0.72, 0.96, 0.24, 0.34, -0.26, -0.18, { all: redUV }, [1, 1, 1], 0.68);
    pBoom.addBox(-0.72, 0.96, 0.24, 0.34, 0.18, 0.26, { all: redUV }, [1, 1, 1], 0.68);
    // Steel forestay & backstay suspension cables from apex to boom tips
    [-0.22, 0.22].forEach((cz) => {
      pBoom.addTaperedTube([[0, 0.74, cz], [0.92, 0.34, cz]], [0.014, 0.014], 6, cabFn, [0.88, 0.92, 0.96], 0.85, 4);
      pBoom.addTaperedTube([[0, 0.74, cz], [-0.68, 0.34, cz]], [0.014, 0.014], 6, cabFn, [0.88, 0.92, 0.96], 0.85, 4);
    });
    // Landside concrete counterweight block
    pBoom.addBox(-0.72, -0.52, 0.22, 0.40, -0.24, 0.24, { all: wharfUV }, [0.90, 0.92, 0.95], 0.30);

    // 4. Rolling trolley carriage, glass operator cab & steel hoisting cables
    const pTrolley = createMeshBuilder();
    pTrolley.addBox(0.32, 0.66, 0.20, 0.30, -0.22, 0.22, { all: cabUV }, [0.96, 0.98, 1.0], 0.72);
    // Underslung glass operator cabin
    pTrolley.addBox(0.40, 0.60, 0.04, 0.20, 0.08, 0.24, { all: cabUV }, [0.92, 0.96, 1.0], 0.56);
    // Four vertical steel hoist cables descending to spreader
    [[0.36, -0.14], [0.36, 0.14], [0.62, -0.14], [0.62, 0.14]].forEach(([hx, hz]) => {
      pTrolley.addTaperedTube([[hx, 0.22, hz], [hx, -0.14, hz]], [0.010, 0.010], 6, cabFn, [0.85, 0.90, 0.95], 0.88, 4);
    });

    // 5. Twist-lock spreader frame & hoisted cobalt-blue ISO shipping container
    const pContainer = createMeshBuilder();
    pContainer.addBox(0.30, 0.68, -0.16, -0.10, -0.18, 0.18, { all: redUV }, [1, 0.88, 0.45], 0.72);
    pContainer.addBox(0.24, 0.74, -0.44, -0.16, -0.20, 0.20, { all: boxUV }, [1, 1, 1], 0.58);

    return {
      texCanvas: createPiraeusCraneTextureAtlas(),
      pieces: [
        { id: 'wharf_rail_base', label: '① 地中海深水碼頭鋼軌基座', initYaw: 1, initPitch: 0, ...pWharf.finish() },
        { id: 'gantry_portal_legs', label: '② 紅白塗裝門式鋼架支柱群', initYaw: 2, initPitch: 1, ...pPortal.finish() },
        { id: 'horizontal_boom_arm', label: '③ 跨海懸臂桁架與配重吊臂', initYaw: 3, initPitch: 1, ...pBoom.finish() },
        { id: 'trolley_hoist_cab', label: '④ 高空移動駕駛室與鋼索滑輪', initYaw: 1, initPitch: 2, ...pTrolley.finish() },
        { id: 'container_spreader_load', label: '⑤ 貨櫃吊具與標準遠洋貨櫃', initYaw: 2, initPitch: 1, ...pContainer.finish() }
      ]
    };
  }
};
