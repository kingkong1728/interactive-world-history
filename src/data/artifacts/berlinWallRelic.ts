import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createBerlinWallTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): West Berlin colorful graffiti concrete wall face
  g.fillStyle = '#B8B4AC';
  g.fillRect(0, 0, 512, 512);
  // Concrete grit mottling
  for (let i = 0; i < 320; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(60,58,54,0.12)' : 'rgba(240,236,228,0.14)';
    g.fillRect((i * 83) % 512, (i * 47) % 512, 10, 6);
  }
  // Vibrant spray-paint arcs & freedom motifs
  g.fillStyle = '#E0483B'; g.beginPath(); g.arc(140, 220, 118, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#2B7AD9'; g.fillRect(210, 120, 260, 210);
  g.fillStyle = '#F2C14E'; g.beginPath(); g.moveTo(40, 440); g.lineTo(290, 240); g.lineTo(480, 440); g.closePath(); g.fill();
  g.fillStyle = '#26A678'; g.beginPath(); g.arc(380, 160, 64, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#FFFFFF';
  g.font = '900 72px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('1989', 256, 256);
  g.font = '800 38px system-ui, sans-serif';
  g.fillText('FREIHEIT', 256, 336);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Bare raw weathered East-side concrete
  g.fillStyle = '#8F8D88';
  g.fillRect(512, 0, 512, 512);
  for (let i = 0; i < 360; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(42,40,38,0.16)' : 'rgba(210,208,200,0.12)';
    g.fillRect(512 + ((i * 71) % 512), (i * 59) % 512, 12, 8);
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Commemorative bronze plaque 1989·11·9
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#5E4932');
  g3.addColorStop(0.5, '#3E3022');
  g3.addColorStop(1, '#261D14');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#E8BC54';
  g.lineWidth = 10;
  g.strokeRect(24, 536, 464, 464);
  g.fillStyle = '#F7CF68';
  g.font = '900 56px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('BERLIN', 256, 704);
  g.font = '700 42px monospace';
  g.fillText('1989 · 11 · 09', 256, 804);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Rusted steel rebar & dark granite plinth
  g.fillStyle = '#383B42';
  g.fillRect(512, 512, 512, 512);
  g.fillStyle = '#8C4828';
  g.fillRect(512, 768, 512, 256);
  return c;
}

export const BERLIN_WALL_RELIC_ARTIFACT: ArtifactSpec = {
  id: 'berlin_wall_relic',
  polityId: 'de_e6',
  era: 6,
  name: '1989 柏林圍牆彩繪歷史碑石',
  eraTag: 'ERA 6 · 1989 CE · 德國柏林波茨坦廣場',
  icon: '🧱',
  material: '鋼筋混凝土牆體 × 西側自由塗鴉 × 歷史銅銘牌',
  desc: '象徵冷戰鐵幕長達二十八年嘅混凝土牆體，西側佈滿市民追求自由嘅彩繪塗鴉；1989 年 11 月 9 日晚間和平開放，成為兩德統一與歐洲和解嘅不朽歷史碑石。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const grafUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const rawUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const plaqueUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const graniteUV: [number, number, number, number] = [0.52, 0.26, 0.98, 0.48];
    const rustUV = (): [number, number] => [0.75, 0.12];

    // 1. Granite commemorative plinth & 1989·11·9 bronze plaque
    const sPlinth = createMeshBuilder();
    sPlinth.addBox(-0.82, 0.82, -0.94, -0.78, -0.44, 0.44, { all: graniteUV }, [1, 1, 1], 0.28);
    sPlinth.addBox(-0.46, 0.46, -0.92, -0.74, 0.44, 0.49, { front: plaqueUV, back: plaqueUV, side: graniteUV, top: graniteUV, bot: graniteUV }, [1, 1, 1], 0.84);

    // 2. Classic L-shaped concrete Wall base foot
    const sFoot = createMeshBuilder();
    sFoot.addBox(-0.56, 0.56, -0.78, -0.62, -0.34, 0.34, { all: rawUV }, [1, 1, 1], 0.16);
    sFoot.addBox(-0.56, 0.56, -0.62, -0.46, -0.14, 0.16, { front: grafUV, back: rawUV, side: rawUV, top: rawUV, bot: rawUV }, [1, 1, 1], 0.16);

    // 3. West Berlin graffiti concrete main slab
    const sSlab = createMeshBuilder();
    sSlab.addBox(-0.54, 0.54, -0.46, 0.68, -0.10, 0.12, {
      front: grafUV, back: rawUV, side: rawUV, top: rawUV, bot: rawUV
    }, [1, 1, 1], 0.18);

    // 4. Exposed twisted steel rebar bars along chipped side edge
    const sRebar = createMeshBuilder();
    [-0.24, 0.06, 0.34, 0.56].forEach((ry, idx) => {
      sRebar.addTaperedTube([[0.52, ry, -0.02], [0.68, ry + (idx % 2 === 0 ? 0.04 : -0.05), 0.04], [0.76, ry + 0.02, -0.03]], [0.018, 0.016, 0.012], 6, rustUV, [1, 1, 1], 0.72, 5);
      sRebar.addTaperedTube([[-0.52, ry, 0.02], [-0.66, ry - 0.04, 0.05]], [0.016, 0.012], 6, rustUV, [1, 1, 1], 0.72, 5);
    });

    // 5. Rounded top anti-climb concrete pipe crown
    const sPipe = createMeshBuilder();
    sPipe.addTaperedTube([[-0.56, 0.74, 0.01], [0.56, 0.74, 0.01]], [0.145, 0.145], 16, (u, v) => [0.54 + u * 0.42, 0.54 + v * 0.42], [1, 1, 1], 0.18, 4);

    return {
      texCanvas: createBerlinWallTextureAtlas(),
      pieces: [
        { id: 'plinth', label: '① 紀念石座與 1989·11·9 銅銘牌', initYaw: 1, initPitch: 0, ...sPlinth.finish() },
        { id: 'concrete_foot', label: '② L 型鋼筋混凝土牆腳底塊', initYaw: 2, initPitch: 1, ...sFoot.finish() },
        { id: 'wall_slab', label: '③ 西柏林彩繪塗鴉混凝土主牆體', initYaw: 3, initPitch: 1, ...sSlab.finish() },
        { id: 'rebar_core', label: '④ 裸露扭曲鋼筋與破牆鑿痕邊緣', initYaw: 1, initPitch: 2, ...sRebar.finish() },
        { id: 'pipe_crown', label: '⑤ 頂部圓筒混凝土防攀緣管頂', initYaw: 2, initPitch: 1, ...sPipe.finish() }
      ]
    };
  }
};
