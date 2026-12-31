import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createCarnationTransistorAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1974;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 214748646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): 1970s stitched burgundy-walnut leather radio case
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#6E2522');
  g1.addColorStop(0.5, '#4E1816');
  g1.addColorStop(1, '#320E0D');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 650; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(180,90,78,0.12)' : 'rgba(20,5,5,0.22)';
    g.fillRect(rand() * 512, rand() * 512, 3, 2);
  }
  g.strokeStyle = '#D8BA88';
  g.lineWidth = 4;
  g.setLineDash([12, 10]);
  g.strokeRect(24, 24, 464, 464);
  g.setLineDash([]);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Brushed perforated chrome speaker grille
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#EEF3F8');
  g2.addColorStop(0.5, '#B8C2CE');
  g2.addColorStop(1, '#7C8694');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#252A33';
  for (let y = 36; y < 486; y += 22) {
    for (let x = 536; x < 1000; x += 22) {
      g.beginPath();
      g.arc(x, y, 5.5, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.strokeStyle = '#525B66';
  g.lineWidth = 10;
  g.strokeRect(524, 12, 488, 488);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Warm glowing MW/FM frequency glass dial
  const g3 = g.createLinearGradient(0, 512, 0, 1024);
  g3.addColorStop(0, '#231D16');
  g3.addColorStop(0.25, '#3D2E1B');
  g3.addColorStop(0.75, '#4A361E');
  g3.addColorStop(1, '#1E1812');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  // Illuminated amber dial strip
  const ag = g.createLinearGradient(24, 620, 488, 910);
  ag.addColorStop(0, '#FFE394');
  ag.addColorStop(1, '#E6A63E');
  g.fillStyle = ag;
  g.fillRect(28, 636, 456, 260);
  // Frequency ticks & indicator needle
  g.fillStyle = '#24180C';
  for (let x = 48; x < 468; x += 20) {
    const h = (x - 48) % 60 === 0 ? 48 : 26;
    g.fillRect(x, 650, 3, h);
  }
  g.fillStyle = '#C92B24';
  g.fillRect(298, 636, 7, 260);
  g.fillStyle = '#24180C';
  g.font = '700 32px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('FM 99.5 · 25 ABRIL 1974', 256, 770);
  g.font = '700 24px Georgia, serif';
  g.fillText('GRÂNDOLA · VILA MORENA', 256, 840);

  // Q4 upper (x:512..1024, y:512..768 -> UV u:0.5..1.0, v:0.25..0.5): Crimson carnation petals
  const g4u = g.createRadialGradient(768, 640, 12, 768, 640, 240);
  g4u.addColorStop(0, '#E83A3E');
  g4u.addColorStop(0.65, '#B81C24');
  g4u.addColorStop(1, '#750E14');
  g.fillStyle = g4u;
  g.fillRect(512, 512, 512, 256);
  g.strokeStyle = 'rgba(255,190,190,0.35)';
  g.lineWidth = 3;
  for (let x = 528; x < 1012; x += 24) {
    g.beginPath();
    g.moveTo(x, 512);
    g.lineTo(768, 768);
    g.stroke();
  }

  // Q4 lower (x:512..1024, y:768..1024 -> UV u:0.5..1.0, v:0.0..0.25): Green calyx stem + chrome steel
  g.fillStyle = '#2E6238';
  g.fillRect(512, 768, 256, 256);
  g.fillStyle = '#D5DEE8';
  g.fillRect(768, 768, 256, 256);

  return c;
}

export const CARNATION_TRANSISTOR_ARTIFACT: ArtifactSpec = {
  id: 'carnation_transistor',
  polityId: 'es_e6',
  era: 6,
  name: '1974 康乃馨革命午夜電台晶體管收音機',
  eraTag: 'ERA 6 · 1974 CE · 葡萄牙里斯本商業廣場',
  icon: '📻',
  material: '棗紅縫線皮革機殼 × 鍍鉻喇叭網格 × 四月廿五日紅康乃馨',
  desc: '1974 年 4 月 25 日凌晨，葡萄牙「武裝部隊運動」透過電台接連播出暗號歌曲啟動和平變革；市民隨身攜帶嘅便攜晶體管收音機見證咗不流血革命，與插滿槍口嘅鮮紅康乃馨一齊成為伊比利亞民主象徵。',
  camZDone: -4.85,
  camZWork: -5.65,
  build() {
    const leatherRect: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const leatherUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const grilleRect: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const dialRect: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const petalUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.27 + v * 0.21];
    const greenUV = (u: number, v: number): [number, number] => [0.52 + u * 0.22, 0.02 + v * 0.21];
    const chromeUV = (u: number, v: number): [number, number] => [0.77 + u * 0.21, 0.02 + v * 0.21];
    const chromeRect: [number, number, number, number] = [0.77, 0.02, 0.98, 0.23];

    // 1. Stitched burgundy-walnut leather cabinet & carry handle strap
    const sCase = createMeshBuilder();
    sCase.addBox(-0.64, 0.64, -0.46, 0.36, -0.20, 0.18, { all: leatherRect }, [1, 1, 1], 0.22);
    // Arched top carry strap
    sCase.addTaperedTube(
      [[-0.50, 0.36, 0], [-0.46, 0.54, 0], [0, 0.58, 0], [0.46, 0.54, 0], [0.50, 0.36, 0]],
      [[0.028, 0.055], [0.028, 0.055], [0.028, 0.055], [0.028, 0.055], [0.028, 0.055]],
      10,
      leatherUV,
      [1, 1, 1],
      0.26,
      5
    );
    // Chrome strap anchor rivets
    ([-0.50, 0.50] as const).forEach((rx) => {
      sCase.addEllipsoid(rx, 0.38, 0, 0.045, 0.032, 0.068, 8, 6, chromeUV, [1, 1, 1], 0.94, 5);
    });

    // 2. Perforated chrome speaker grille & front trim rails
    const sGrille = createMeshBuilder();
    sGrille.addBox(-0.56, 0.56, -0.38, 0.07, 0.18, 0.22, { all: grilleRect }, [1, 1, 1], 0.90);
    // Chrome horizontal surround rails
    sGrille.addBox(-0.58, 0.58, 0.07, 0.11, 0.18, 0.23, { all: chromeRect }, [1, 1, 1], 0.94, false);
    sGrille.addBox(-0.58, 0.58, -0.41, -0.38, 0.18, 0.23, { all: chromeRect }, [1, 1, 1], 0.94, false);

    // 3. Illuminated MW/FM tuning dial window & twin knurled knobs
    const sDial = createMeshBuilder();
    sDial.addBox(-0.54, 0.20, 0.12, 0.31, 0.18, 0.23, { all: dialRect }, [1, 1, 1], 0.62);
    // Twin knurled chrome tuning & volume knobs
    ([0.34, 0.50] as const).forEach((kx) => {
      sDial.addTaperedTube([[kx, 0.215, 0.18], [kx, 0.215, 0.26]], [0.062, 0.058], 14, chromeUV, [1, 1, 1], 0.94, 5);
    });

    // 4. Telescopic chrome whip antenna & rear battery cover
    const sAnt = createMeshBuilder();
    sAnt.addTaperedTube(
      [[-0.50, 0.35, -0.08], [-0.28, 0.84, -0.09], [-0.08, 1.24, -0.10]],
      [0.024, 0.016, 0.010],
      10,
      chromeUV,
      [1, 1, 1],
      0.96,
      5
    );
    sAnt.addEllipsoid(-0.08, 1.25, -0.10, 0.024, 0.024, 0.024, 8, 6, chromeUV, [1, 1, 1], 0.98, 5);
    sAnt.addBox(-0.52, 0.52, -0.38, 0.14, -0.23, -0.20, { all: leatherRect }, [0.92, 0.86, 0.84], 0.24);

    // 5. Sculpted crimson Carnation flower & green stem tucked into strap
    const sFlower = createMeshBuilder();
    // Green stem & calyx cup
    sFlower.addTaperedTube(
      [[0.46, 0.12, 0.19], [0.50, 0.38, 0.16], [0.54, 0.54, 0.16]],
      [0.018, 0.022, 0.044],
      10,
      greenUV,
      [1, 1, 1],
      0.24,
      5
    );
    // Ruffled crimson carnation petal crown (outer & inner ruffled rings with backCfg!)
    ([0.16, 0.10] as const).forEach((rad, ringIdx) => {
      const yOff = 0.57 + ringIdx * 0.04;
      sFlower.addSurface(
        6,
        24,
        (u, v) => {
          const a = u * Math.PI * 2;
          const ruffle = 1 + 0.18 * Math.sin(a * 9 + ringIdx);
          const r = (0.03 + v * rad) * ruffle;
          const py = yOff + Math.sin(v * Math.PI * 0.7) * 0.09 + 0.025 * Math.cos(a * 9);
          return [0.54 + Math.cos(a) * r, py, 0.16 + Math.sin(a) * r];
        },
        petalUV,
        [1, 1, 1],
        0.22,
        6,
        { thick: 0.016, metal: 0.18, uvFn: petalUV },
        false
      );
    });

    return {
      texCanvas: createCarnationTransistorAtlas(),
      pieces: [
        { id: 'leather_cabinet', label: '① 1970 年代棗紅皮革機殼與手提皮帶', initYaw: 1, initPitch: 0, ...sCase.finish() },
        { id: 'chrome_grille', label: '② 鍍鉻網格揚聲器面板與飾條', initYaw: 2, initPitch: 1, ...sGrille.finish() },
        { id: 'tuning_dial', label: '③ MW/FM 頻率刻度玻璃窗與雙旋鈕', initYaw: 3, initPitch: 1, ...sDial.finish() },
        { id: 'telescopic_antenna', label: '④ 伸縮鍍鉻天線桿與電池背蓋', initYaw: 1, initPitch: 2, ...sAnt.finish() },
        { id: 'carnation_bloom', label: '⑤ 「四月廿五日」鮮紅康乃馨與花枝', initYaw: 2, initPitch: 1, ...sFlower.finish() }
      ]
    };
  }
};
