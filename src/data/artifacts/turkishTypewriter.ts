import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createTurkishTypewriterTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Glossy olive-charcoal cast-iron chassis with gold/crimson pinstripe
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#3C463A');
  g1.addColorStop(0.55, '#252C24');
  g1.addColorStop(1, '#141814');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#DFB654';
  g.lineWidth = 8;
  g.strokeRect(20, 20, 472, 472);
  g.strokeStyle = '#B82E26';
  g.lineWidth = 4;
  g.strokeRect(32, 32, 448, 448);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Ivory & brass circular keycaps with Turkish Latin characters
  g.fillStyle = '#242628';
  g.fillRect(512, 0, 512, 512);
  const letters = ['F', 'G', 'Ğ', 'I', 'O', 'Ç', 'Ü', 'Ş', 'İ', 'Ö', 'A', 'E', 'K', 'T', 'R', 'M'];
  g.font = '700 28px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 4; col++) {
      const kx = 576 + col * 128;
      const ky = 64 + r * 128;
      g.fillStyle = '#C9A24E';
      g.beginPath(); g.arc(kx, ky, 46, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#F7EFE0';
      g.beginPath(); g.arc(kx, ky, 38, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1E1A16';
      g.fillText(letters[r * 4 + col], kx, ky);
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Steel typebar fan & red/black ink ribbon spools
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#DCE2E8');
  g3.addColorStop(0.5, '#9BA4B0');
  g3.addColorStop(1, '#58606A');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.fillStyle = '#A82622';
  g.fillRect(24, 540, 464, 56);
  g.fillStyle = '#1C1E22';
  g.fillRect(24, 600, 464, 56);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Cream paper document typed with crisp 1928 Turkish Latin lines
  g.fillStyle = '#F5ECD8';
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#C4B294';
  g.lineWidth = 6;
  g.strokeRect(528, 528, 480, 480);
  g.fillStyle = '#242C3D';
  g.font = '700 32px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('1928 YENİ TÜRK ALFABESİ', 556, 600);
  g.fillStyle = '#384052';
  for (let y = 656; y < 960; y += 44) {
    g.fillRect(556, y, 400 - ((y % 3) * 45), 10);
  }

  return c;
}

export const TURKISH_TYPEWRITER_ARTIFACT: ArtifactSpec = {
  id: 'turkish_typewriter',
  polityId: 'tr_e6',
  era: 6,
  name: '土耳其拉丁字母打字機',
  eraTag: 'ERA 6 · 1928 – 1935 年 · 土耳其安卡拉共和國公文署',
  icon: '⌨️',
  material: '墨綠烤漆鑄鐵機身 × Ç/Ğ/İ/Ö/Ş/Ü 專用鍵盤 × 橡膠滾筒滑架',
  desc: '1928 年凱末爾推行「字母革命」將千年阿拉伯字母改為廿九個土耳其拉丁字母後，政府機關同報館迅速換裝特別訂製嘅打字機——新增 Ç、Ğ、İ、Ö、Ş、Ü 六個專用按鍵，令公文、教科書同新聞印刷徹底告別舊文字時代。',
  camZDone: -4.55,
  camZWork: -5.40,
  build() {
    const bodyUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const keyUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const keyFn = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const steelUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const steelFn = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const paperUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];

    // 1. Cast-iron olive-charcoal stepped typewriter chassis
    const pChassis = createMeshBuilder();
    pChassis.addBox(-0.74, 0.74, -0.56, -0.34, -0.56, 0.62, { all: bodyUV }, [1, 1, 1], 0.52);
    // Raised rear carriage housing walls
    pChassis.addBox(-0.74, -0.54, -0.34, 0.04, -0.54, 0.08, { all: bodyUV }, [1, 1, 1], 0.56);
    pChassis.addBox(0.54, 0.74, -0.34, 0.04, -0.54, 0.08, { all: bodyUV }, [1, 1, 1], 0.56);
    pChassis.addBox(-0.56, 0.56, -0.34, 0.00, -0.54, -0.32, { all: bodyUV }, [1, 1, 1], 0.56);

    // 2. Stepped 4-row Turkish Latin circular key bank + spacebar
    const pKeys = createMeshBuilder();
    for (let row = 0; row < 4; row++) {
      const ky = -0.26 + row * 0.055;
      const kz = 0.52 - row * 0.125;
      const cols = row === 0 ? 7 : 8;
      for (let col = 0; col < cols; col++) {
        const kx = -0.52 + (col + (row === 0 ? 0.5 : 0)) * 0.148;
        pKeys.addTaperedTube([[kx, -0.34, kz], [kx, ky, kz]], [0.012, 0.012], 6, steelFn, [0.85, 0.88, 0.92], 0.85, 4);
        pKeys.addEllipsoid(
          kx, ky + 0.018, kz,
          0.044, 0.018, 0.044,
          12, 6,
          () => [0.58 + (col % 4) * 0.11, 0.58 + row * 0.11],
          [1, 0.98, 0.92],
          0.42,
          4
        );
      }
    }
    // Front wooden/ebonite spacebar
    pKeys.addBox(-0.42, 0.42, -0.32, -0.27, 0.56, 0.63, { all: steelUV }, [0.22, 0.20, 0.18], 0.35);

    // 3. Radial steel typebar fan basket & twin ink-ribbon spools
    const pTypebars = createMeshBuilder();
    pTypebars.addSurface(
      4, 16,
      (u, v) => {
        const a = (u - 0.5) * Math.PI * 0.85;
        const r = 0.12 + v * 0.26;
        return [Math.sin(a) * r, -0.18 + v * 0.14, -0.18 + Math.cos(a) * r * 0.65];
      },
      steelFn,
      [0.90, 0.93, 0.96],
      0.88,
      3,
      { thick: 0.018, metal: 0.86, uvFn: steelFn },
      false
    );
    // Twin red-and-black ink ribbon spools
    [-0.44, 0.44].forEach((sx) => {
      pTypebars.addTaperedTube([[sx, -0.08, -0.06], [sx, 0.02, -0.06]], [0.10, 0.10], 14, steelFn, [0.92, 0.88, 0.82], 0.78, 4);
    });
    // Ribbon span across strike point
    pTypebars.addBox(-0.44, 0.44, -0.04, 0.01, -0.08, -0.05, { all: keyUV }, [0.95, 0.35, 0.30], 0.25);

    // 4. Sliding rubber platen roller carriage & chrome return lever
    const pCarriage = createMeshBuilder();
    pCarriage.addTaperedTube(
      [[-0.78, 0.12, -0.26], [0.78, 0.12, -0.26]],
      [0.105, 0.105],
      18,
      steelFn,
      [0.28, 0.30, 0.32],
      0.34,
      4
    );
    // Knurled platen knobs on both ends
    [-0.86, 0.86].forEach((kx) => {
      pCarriage.addEllipsoid(kx, 0.12, -0.26, 0.045, 0.095, 0.095, 12, 8, steelFn, [0.85, 0.88, 0.92], 0.84, 4);
    });
    // Chrome carriage-return lever on left
    pCarriage.addTaperedTube(
      [[-0.74, 0.16, -0.20], [-0.84, 0.26, 0.02], [-0.74, 0.28, 0.18]],
      [0.018, 0.016, 0.024],
      8,
      steelFn,
      [0.95, 0.97, 1.0],
      0.92,
      4
    );

    // 5. Cream paper sheet wrapped around platen & printed with 1928 Turkish reform lines
    const pPaper = createMeshBuilder();
    pPaper.addSurface(
      14, 6,
      (u, v) => {
        const x = (u - 0.5) * 0.92;
        const y = 0.08 + v * 0.64;
        const z = -0.15 - Math.sin(v * Math.PI * 0.6) * 0.14;
        return [x, y, z];
      },
      paperUV,
      [1, 1, 1],
      0.14,
      3,
      { thick: 0.012, metal: 0.12, uvFn: paperUV },
      false
    );
    // Chrome paper bail bar pressing sheet against roller
    pPaper.addTaperedTube(
      [[-0.56, 0.18, -0.14], [0.56, 0.18, -0.14]],
      [0.015, 0.015],
      8,
      steelFn,
      [0.95, 0.97, 1.0],
      0.94,
      4
    );

    return {
      texCanvas: createTurkishTypewriterTextureAtlas(),
      pieces: [
        { id: 'cast_iron_chassis', label: '① 墨綠烤漆鑄鐵機身外殼', initYaw: 1, initPitch: 0, ...pChassis.finish() },
        { id: 'turkish_key_bank', label: '② 土耳其拉丁字母專用鍵盤組', initYaw: 2, initPitch: 1, ...pKeys.finish() },
        { id: 'typebar_basket_ribbon', label: '③ 扇形鋼質字錘籃與紅黑色帶', initYaw: 3, initPitch: 1, ...pTypebars.finish() },
        { id: 'sliding_carriage_roller', label: '④ 橡膠滾筒滑架與撥紙拉桿', initYaw: 1, initPitch: 2, ...pCarriage.finish() },
        { id: 'printed_reform_sheet', label: '⑤ 夾紙公文頁與鍍鉻壓紙桿', initYaw: 2, initPitch: 1, ...pPaper.finish() }
      ]
    };
  }
};
