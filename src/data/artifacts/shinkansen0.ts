import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createShinkansenTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Iconic ivory-white & Tokaido blue livery with windows
  g.fillStyle = '#F2F4F7';
  g.fillRect(0, 0, 512, 512);
  // Blue bottom skirt & window band
  g.fillStyle = '#14479E';
  g.fillRect(0, 360, 512, 152);
  g.fillRect(0, 178, 512, 134);
  // Row of rounded passenger windows
  for (let x = 22; x < 490; x += 68) {
    g.fillStyle = '#1A263A';
    g.beginPath(); g.roundRect(x, 198, 48, 86, 12); g.fill();
    g.strokeStyle = '#C9D6E8'; g.lineWidth = 4; g.stroke();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Nose cone ivory-white with blue nose ring accent
  g.fillStyle = '#F5F7FA';
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = '#14479E';
  g.fillRect(512, 244, 512, 46);
  g.fillStyle = '#FFEFA8';
  g.beginPath(); g.arc(640, 360, 34, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(896, 360, 34, 0, Math.PI * 2); g.fill();

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Dark steel bogies, rails & concrete ballast bed
  g.fillStyle = '#383E48';
  g.fillRect(0, 512, 512, 512);
  g.fillStyle = '#8C8880';
  g.fillRect(0, 768, 512, 256);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Brushed stainless roof AC shroud & pantograph metal
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#DCE2EC');
  g4.addColorStop(0.5, '#A4B0C0');
  g4.addColorStop(1, '#687382');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  return c;
}

export const SHINKANSEN_0_ARTIFACT: ArtifactSpec = {
  id: 'shinkansen_0',
  polityId: 'jp_e6',
  era: 6,
  name: '0 系新幹線子彈列車',
  eraTag: 'ERA 6 · 1964 CE · 日本東海道新幹線東京－新大阪',
  icon: '🚄',
  material: '流線鋁鋼車體 × 藍白塗裝 × 菱形高速集電弓',
  desc: '1964 年東京奧運開幕前夕通車嘅首代東海道新幹線 0 系列車，時速達 210 公里；經典「團子鼻」流線車頭同藍白塗裝成為戰後日本技術復興嘅全球象徵。',
  camZDone: -5.35,
  camZWork: -6.15,
  build() {
    const sideUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const whiteUV: [number, number, number, number] = [0.54, 0.78, 0.96, 0.96];
    const blueUV: [number, number, number, number] = [0.54, 0.54, 0.96, 0.62];
    const bogieUV: [number, number, number, number] = [0.02, 0.26, 0.48, 0.48];
    const bedUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.24];
    const metalUV = (): [number, number] => [0.75, 0.25];

    // 1. Standard-gauge track bed & twin high-speed bogies
    const sBogies = createMeshBuilder();
    sBogies.addBox(-1.32, 1.32, -0.56, -0.46, -0.42, 0.42, { all: bedUV }, [1, 1, 1], 0.14);
    ([-0.22, 0.22] as const).forEach((rz) => {
      sBogies.addBox(-1.32, 1.32, -0.46, -0.40, rz - 0.022, rz + 0.022, { all: bogieUV }, [0.85, 0.88, 0.92], 0.82, false);
    });
    ([-0.56, 0.62] as const).forEach((bx) => {
      sBogies.addBox(bx - 0.26, bx + 0.26, -0.40, -0.24, -0.32, 0.32, { all: bogieUV }, [1, 1, 1], 0.68);
      ([-0.14, 0.14] as const).forEach((wx) => {
        ([-0.24, 0.24] as const).forEach((wz) => {
          sBogies.addTaperedTube([[bx + wx, -0.33, wz - 0.032], [bx + wx, -0.33, wz + 0.032]], [0.085, 0.085], 12, metalUV, [0.78, 0.82, 0.88], 0.86, 6);
        });
      });
    });

    // 2. Ivory-white & Tokaido blue streamlined passenger car body
    const sBody = createMeshBuilder();
    sBody.addBox(-0.62, 1.18, -0.24, 0.30, -0.36, 0.36, {
      front: sideUV, back: sideUV, top: whiteUV, bot: bogieUV, side: blueUV
    }, [1, 1, 1], 0.46);
    // Smooth arched roof spine
    sBody.addSurface(
      8,
      14,
      (u, v) => {
        const x = -0.62 + u * 1.80;
        const z = (v - 0.5) * 0.72;
        const y = 0.28 + Math.cos((v - 0.5) * Math.PI) * 0.14;
        return [x, y, z];
      },
      () => [0.75, 0.88],
      [0.95, 0.96, 0.98],
      0.50,
      5,
      { thick: 0.022, metal: 0.40, uvFn: () => [0.75, 0.88] },
      false
    );

    // 3. Iconic conical "dango" bullet nose cone (-X front)
    const sNose = createMeshBuilder();
    sNose.addTaperedTube(
      [
        [-0.62, 0.04, 0],
        [-0.86, 0.01, 0],
        [-1.08, -0.02, 0],
        [-1.24, -0.05, 0],
        [-1.32, -0.07, 0]
      ],
      [[0.36, 0.34], [0.33, 0.28], [0.25, 0.21], [0.14, 0.12], [0.04, 0.04]],
      18,
      (u, v) => v > 0.76 ? [0.75, 0.88] : [0.54 + u * 0.42, 0.54 + v * 0.36],
      [1, 1, 1],
      0.52,
      4
    );
    // Rounded iconic nose cap
    sNose.addEllipsoid(-1.32, -0.07, 0, 0.08, 0.08, 0.08, 12, 8, () => [0.75, 0.88], [0.95, 0.97, 1.0], 0.62, 5);

    // 4. Elevated cockpit windshield, headlights & blue front cowcatcher skirt
    const sCab = createMeshBuilder();
    sCab.addBox(-0.84, -0.60, 0.14, 0.32, -0.26, 0.26, { all: [0.04, 0.68, 0.46, 0.82] }, [0.22, 0.30, 0.44], 0.72);
    // Twin round sealed-beam headlights
    ([-0.19, 0.19] as const).forEach((hz) => {
      sCab.addEllipsoid(-1.02, -0.04, hz, 0.065, 0.058, 0.062, 10, 8, () => [0.64, 0.64], [1.0, 0.96, 0.74], 0.88, 5);
    });
    // Blue aerodynamic lower front skirt
    sCab.addBox(-1.12, -0.62, -0.28, -0.14, -0.32, 0.32, { all: blueUV }, [1, 1, 1], 0.48);

    // 5. Roof AC pods & diamond high-speed pantograph
    const sPanto = createMeshBuilder();
    ([-0.18, 0.24] as const).forEach((ax) => {
      sPanto.addBox(ax - 0.16, ax + 0.16, 0.40, 0.48, -0.22, 0.22, { all: [0.54, 0.04, 0.94, 0.44] }, [1, 1, 1], 0.64, false);
    });
    // Diamond pantograph arms on rear roof
    const px = 0.76;
    sPanto.addBox(px - 0.16, px + 0.16, 0.40, 0.45, -0.16, 0.16, { all: bogieUV }, [1, 1, 1], 0.78, false);
    ([-0.10, 0.10] as const).forEach((pz) => {
      sPanto.addTaperedTube([[px, 0.45, pz], [px - 0.18, 0.60, pz], [px, 0.74, pz]], [0.012, 0.010, 0.012], 6, metalUV, [0.92, 0.95, 1.0], 0.92, 5);
      sPanto.addTaperedTube([[px, 0.45, pz], [px + 0.18, 0.60, pz], [px, 0.74, pz]], [0.012, 0.010, 0.012], 6, metalUV, [0.92, 0.95, 1.0], 0.92, 5);
    });
    // Upper contact bow bar
    sPanto.addTaperedTube([[px, 0.75, -0.28], [px, 0.75, 0.28]], [0.016, 0.016], 8, metalUV, [0.95, 0.97, 1.0], 0.94, 5);

    return {
      texCanvas: createShinkansenTextureAtlas(),
      pieces: [
        { id: 'bogies_track', label: '① 標準軌路基與雙組高速轉向架', initYaw: 1, initPitch: 0, ...sBogies.finish() },
        { id: 'car_body', label: '② 象牙白×東海道藍條紋流線車廂', initYaw: 2, initPitch: 1, ...sBody.finish() },
        { id: 'bullet_nose', label: '③ 標誌性圓錐「團子鼻」光罩車頭', initYaw: 3, initPitch: 1, ...sNose.finish() },
        { id: 'cab_windows', label: '④ 駕駛室雙窗與排障器光燈組', initYaw: 1, initPitch: 2, ...sCab.finish() },
        { id: 'pantograph', label: '⑤ 車頂空調罩與菱形高速集電弓', initYaw: 2, initPitch: 1, ...sPanto.finish() }
      ]
    };
  }
};
