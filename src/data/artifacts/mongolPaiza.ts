import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createMongolPaizaTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Silver-inlaid dark forged iron tablet body
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#545B66');
  g1.addColorStop(0.5, '#343942');
  g1.addColorStop(1, '#1E2229');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#DCE4F0';
  g.lineWidth = 10;
  g.strokeRect(24, 24, 464, 464);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Phags-pa vertical silver-inlaid script panel
  g.fillStyle = '#2B303A';
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = '#E8B848';
  g.lineWidth = 10;
  g.strokeRect(536, 24, 464, 464);
  // Vertical geometric script columns evoking Phags-pa imperial edict
  g.fillStyle = '#E6ECF5';
  [652, 768, 884].forEach((cx, ci) => {
    for (let y = 74; y < 436; y += 44) {
      g.fillRect(cx - 18, y, 36, 8);
      g.fillRect(cx - (ci % 2 === 0 ? 18 : 4), y, 8, 30);
      if ((y + ci) % 3 === 0) g.fillRect(cx - 6, y + 16, 22, 8);
    }
  });

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Gilded dragon scrollwork border
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#FCE082');
  g3.addColorStop(0.5, '#CF9624');
  g3.addColorStop(1, '#7D5110');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(72,42,8,0.45)';
  g.lineWidth = 5;
  for (let x = 24; x < 490; x += 48) {
    g.beginPath(); g.arc(x, 768, 22, 0, Math.PI * 2); g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Imperial crimson silk tassel & aged bronze bell
  g.fillStyle = '#A8221A';
  g.fillRect(512, 512, 512, 512);
  for (let x = 516; x < 1020; x += 12) {
    g.fillStyle = x % 24 === 0 ? '#C93026' : '#7D1610';
    g.fillRect(x, 512, 8, 512);
  }
  return c;
}

export const MONGOL_PAIZA_ARTIFACT: ArtifactSpec = {
  id: 'mongol_paiza',
  polityId: 'mongol_e3',
  era: 3,
  name: '蒙古驛站金屬通行牌',
  eraTag: 'ERA 3 · 1280 CE · 蒙古歐亞站赤驛道',
  icon: '🐎',
  material: '鋄銀精鐵牌身 × 八思巴文敕令 × 鎏金雲龍頂耳',
  desc: '橫跨歐亞嘅蒙古「站赤」驛站通行牌（Paiza）：使者同特許商人憑牌可沿路免費換馬、取糧並獲保護，係馬可·波羅等旅人得以貫通歐亞大陸嘅「帝國通行證」。',
  camZDone: -4.65,
  camZWork: -5.45,
  build() {
    const ironUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const scriptUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const goldUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const goldRect: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const silkUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    // 1. Silver-inlaid iron rectangular paiza tablet body
    const sBody = createMeshBuilder();
    sBody.addBox(-0.34, 0.34, -0.78, 0.56, -0.055, 0.055, { all: ironUV }, [1, 1, 1], 0.84);

    // 2. Front & back Phags-pa script silver-inlaid铭面
    const sScript = createMeshBuilder();
    sScript.addBox(-0.28, 0.28, -0.68, 0.48, 0.055, 0.075, { all: scriptUV }, [1, 1, 1], 0.88);
    sScript.addBox(-0.28, 0.28, -0.68, 0.48, -0.075, -0.055, { all: scriptUV }, [1, 1, 1], 0.88);

    // 3. Sculpted gilded top eyelet arch
    const sTop = createMeshBuilder();
    const aPts: [number, number, number][] = [];
    for (let i = 0; i <= 16; i++) {
      const a = (i / 16) * Math.PI;
      aPts.push([Math.cos(a) * 0.26, 0.56 + Math.sin(a) * 0.30, 0]);
    }
    sTop.addTaperedTube(aPts, Array(17).fill([0.068, 0.052]), 10, goldUV, [1, 1, 1], 0.94, 4);
    // Top pearl finial
    sTop.addEllipsoid(0, 0.94, 0, 0.085, 0.085, 0.062, 12, 8, goldUV, [1, 1, 1], 0.96, 5);

    // 4. Gilded border rails & bottom cloud-scroll cap
    const sBorder = createMeshBuilder();
    sBorder.addBox(-0.39, -0.34, -0.82, 0.58, -0.068, 0.068, { all: goldRect }, [1, 1, 1], 0.94, false);
    sBorder.addBox(0.34, 0.39, -0.82, 0.58, -0.068, 0.068, { all: goldRect }, [1, 1, 1], 0.94, false);
    sBorder.addBox(-0.42, 0.42, -0.86, -0.78, -0.074, 0.074, { all: goldRect }, [1, 1, 1], 0.95);
    sBorder.addBox(-0.42, 0.42, 0.52, 0.58, -0.074, 0.074, { all: goldRect }, [1, 1, 1], 0.95);

    // 5. Imperial crimson silk hanging cord & bronze relay bell
    const sTassel = createMeshBuilder();
    sTassel.addTaperedTube([[0, -0.86, 0], [0, -1.04, 0]], [0.036, 0.048], 8, silkUV, [1, 1, 1], 0.24, 5);
    sTassel.addTaperedTube([[0, -0.96, 0], [0, -1.24, 0]], [0.046, 0.095], 10, silkUV, [1, 1, 1], 0.22, 4);
    // Small bronze relay bell attached to side
    sTassel.addEllipsoid(0.38, -0.84, 0, 0.065, 0.075, 0.065, 10, 8, goldUV, [1, 1, 1], 0.92, 5);

    return {
      texCanvas: createMongolPaizaTextureAtlas(),
      pieces: [
        { id: 'tablet_body', label: '① 銀鑲鐵質長方形站赤牌身', initYaw: 1, initPitch: 0, ...sBody.finish() },
        { id: 'script_panel', label: '② 八思巴文「長生天氣力裡」銀嵌銘面', initYaw: 2, initPitch: 1, ...sScript.finish() },
        { id: 'top_loop', label: '③ 雙龍戲珠雕花穿繩頂耳', initYaw: 3, initPitch: 1, ...sTop.finish() },
        { id: 'gold_border', label: '④ 鎏金捲草邊框與底部雲紋座', initYaw: 1, initPitch: 2, ...sBorder.finish() },
        { id: 'silk_tassel', label: '⑤ 絲質御賜繫帶與青銅驛站鈴', initYaw: 2, initPitch: 1, ...sTassel.finish() }
      ]
    };
  }
};
