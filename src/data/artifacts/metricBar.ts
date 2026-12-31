import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createMetricBarTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): French archive mahogany box wood
  g.fillStyle = '#5B2618';
  g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 10) {
    g.fillStyle = (y / 10) % 2 === 0 ? '#6C2F1E' : '#4E2014';
    g.fillRect(0, y, 512, 9);
  }
  g.strokeStyle = '#E0B24C';
  g.lineWidth = 8;
  g.strokeRect(18, 18, 476, 476);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Royal blue velvet cushion lining
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#1D3C7A');
  g2.addColorStop(0.5, '#152C5E');
  g2.addColorStop(1, '#0E1F42');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Pure brushed platinum metre-bar surface with metric ticks
  const g3 = g.createLinearGradient(0, 512, 0, 1024);
  g3.addColorStop(0, '#F5F7FA');
  g3.addColorStop(0.5, '#CFD6E0');
  g3.addColorStop(1, '#9BA5B4');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  // Crisp millimeter & centimeter scale ticks
  g.fillStyle = '#1E242E';
  for (let x = 16; x <= 496; x += 8) {
    const h = (x - 16) % 80 === 0 ? 74 : (x - 16) % 40 === 0 ? 50 : 28;
    g.fillRect(x, 512, 2.4, h);
  }
  g.font = '700 32px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('MÈTRE DES ARCHIVES · 1799', 256, 804);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Brass plaque & caliper scale
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#FCE48A');
  g4.addColorStop(0.5, '#D49D28');
  g4.addColorStop(1, '#8C5C14');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#3B2206';
  g.lineWidth = 8;
  g.strokeRect(536, 536, 464, 464);
  g.fillStyle = '#3B2206';
  g.font = '900 44px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('1799 · PARIS', 768, 720);
  g.font = '700 28px Georgia, serif';
  g.fillText('LIBERTÉ · ÉGALITÉ', 768, 816);
  return c;
}

export const METRIC_BAR_ARTIFACT: ArtifactSpec = {
  id: 'metric_platinum_bar',
  polityId: 'france_e5',
  era: 5,
  name: '法國大革命鉑銥原器「檔案米」',
  eraTag: 'ERA 5 · 1799 CE · 巴黎法國國家檔案館',
  icon: '📏',
  material: '純鉑金端面基準尺 × 紅木藍絨盒 × 黃銅比對架',
  desc: '法國大革命後科學家實測地球子午線長度，於 1799 年鑄成首支純鉑金「檔案米」（Mètre des Archives），以理性自然基準取代各地混亂舊尺，奠定現代國際公制。',
  camZDone: -5.05,
  camZWork: -5.85,
  build() {
    const woodUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const velvetUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const platUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const brassUV: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];

    // 1. Paris archive mahogany display case
    const sCase = createMeshBuilder();
    sCase.addBox(-1.26, 1.26, -0.34, -0.18, -0.36, 0.36, { all: woodUV }, [1, 1, 1], 0.32);
    sCase.addBox(-1.26, 1.26, -0.18, -0.02, -0.36, -0.28, { all: woodUV }, [1, 1, 1], 0.32);
    sCase.addBox(-1.26, 1.26, -0.18, -0.02, 0.28, 0.36, { all: woodUV }, [1, 1, 1], 0.32);
    sCase.addBox(-1.26, -1.16, -0.18, -0.02, -0.28, 0.28, { all: woodUV }, [1, 1, 1], 0.32);
    sCase.addBox(1.16, 1.26, -0.18, -0.02, -0.28, 0.28, { all: woodUV }, [1, 1, 1], 0.32);

    // 2. Royal blue velvet cushion cradle & Airy support blocks
    const sVelvet = createMeshBuilder();
    sVelvet.addBox(-1.16, 1.16, -0.18, -0.08, -0.28, 0.28, { all: velvetUV }, [1, 1, 1], 0.14);
    ([-0.64, 0.64] as const).forEach((sx) => {
      sVelvet.addBox(sx - 0.09, sx + 0.09, -0.08, 0.05, -0.14, 0.14, { all: brassUV }, [1, 1, 1], 0.90, false);
    });

    // 3. Pure platinum metre-bar body
    const sBar = createMeshBuilder();
    sBar.addBox(-1.02, 1.02, 0.05, 0.125, -0.085, 0.085, {
      front: platUV, back: platUV, top: platUV, bot: platUV, side: [0.06, 0.06, 0.44, 0.44]
    }, [1, 1, 1], 0.96);

    // 4. Precision zero-degree end reference blocks
    const sEnds = createMeshBuilder();
    ([-1.05, 1.05] as const).forEach((ex) => {
      sEnds.addBox(ex - 0.032, ex + 0.032, 0.04, 0.16, -0.105, 0.105, { all: platUV }, [0.95, 0.97, 1.0], 0.97);
    });

    // 5. Brass vernier caliper bridge & 1799 commemorative plaque
    const sPlaque = createMeshBuilder();
    sPlaque.addBox(-0.46, 0.46, -0.28, -0.04, 0.36, 0.41, { front: brassUV, back: brassUV, side: brassUV, top: brassUV, bot: brassUV }, [1, 1, 1], 0.92);
    // Sliding brass reading magnifier frame over center of bar
    sPlaque.addBox(-0.08, 0.08, 0.125, 0.24, -0.11, 0.11, { all: brassUV }, [1, 1, 1], 0.94);
    sPlaque.addTaperedTube([[0, 0.24, 0], [0, 0.38, 0]], [0.024, 0.024], 8, () => [0.75, 0.25], [1, 1, 1], 0.95, 5);
    sPlaque.addEllipsoid(0, 0.44, 0, 0.12, 0.12, 0.03, 14, 10, () => [0.75, 0.75], [0.82, 0.94, 1.0], 0.88, 5);

    return {
      texCanvas: createMetricBarTextureAtlas(),
      pieces: [
        { id: 'mahogany_case', label: '① 巴黎國家檔案館紅木展示盒', initYaw: 1, initPitch: 0, ...sCase.finish() },
        { id: 'velvet_cradle', label: '② 藍絨防震雙支撐卡槽墊', initYaw: 2, initPitch: 1, ...sVelvet.finish() },
        { id: 'platinum_bar', label: '③ 純鉑金端面基準「檔案米」尺身', initYaw: 3, initPitch: 1, ...sBar.finish() },
        { id: 'end_blocks', label: '④ 零度精磨端面校準塊與法文銘印', initYaw: 1, initPitch: 2, ...sEnds.finish() },
        { id: 'caliper_plaque', label: '⑤ 黃銅游標比對架與「1799」紀念牌', initYaw: 2, initPitch: 1, ...sPlaque.finish() }
      ]
    };
  }
};
