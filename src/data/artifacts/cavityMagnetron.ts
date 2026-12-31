import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createMagnetronTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 194002;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Precision-machined OFHC copper 8-cavity anode face
  const rg1 = g.createRadialGradient(256, 256, 22, 256, 256, 250);
  rg1.addColorStop(0, '#F5B084');
  rg1.addColorStop(0.55, '#C86D3E');
  rg1.addColorStop(1, '#7D3B1B');
  g.fillStyle = rg1;
  g.fillRect(0, 0, 512, 512);
  // Central interaction space & 8 radial keyhole resonator cavities
  g.fillStyle = '#24140C';
  g.beginPath(); g.arc(256, 256, 54, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    // Narrow slot
    g.strokeStyle = '#1E1008';
    g.lineWidth = 14;
    g.beginPath();
    g.moveTo(256 + Math.cos(a) * 52, 256 + Math.sin(a) * 52);
    g.lineTo(256 + Math.cos(a) * 124, 256 + Math.sin(a) * 124);
    g.stroke();
    // Cylindrical resonant cavity hole
    g.fillStyle = '#1E1008';
    g.beginPath();
    g.arc(256 + Math.cos(a) * 144, 256 + Math.sin(a) * 144, 28, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#F7C49E';
    g.lineWidth = 3;
    g.stroke();
  }
  g.strokeStyle = '#52240E';
  g.lineWidth = 8;
  g.beginPath(); g.arc(256, 256, 232, 0, Math.PI * 2); g.stroke();

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Brushed red-copper outer barrel & strapping rings
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#F4AE82');
  g2.addColorStop(0.5, '#C46838');
  g2.addColorStop(1, '#753416');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let y = 16; y < 512; y += 16) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,228,200,0.14)' : 'rgba(48,18,6,0.12)';
    g.fillRect(512, y, 512, 5);
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Painted cobalt-steel horseshoe magnet & museum plaque
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#4A5B72');
  g3.addColorStop(0.5, '#2E3A4C');
  g3.addColorStop(1, '#1A222E');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  // Museum brass label in bottom half of Q3
  g.fillStyle = '#D9A438';
  g.fillRect(24, 784, 464, 216);
  g.strokeStyle = '#4A2E08';
  g.lineWidth = 8;
  g.strokeRect(36, 796, 440, 192);
  g.fillStyle = '#2B1B06';
  g.font = '700 34px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('BIRMINGHAM · 1940', 256, 892);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Aluminum cooling fins & white ceramic insulator
  g.fillStyle = '#C8D2DF';
  g.fillRect(512, 512, 512, 256);
  for (let y = 524; y < 760; y += 22) {
    g.fillStyle = '#7D8796';
    g.fillRect(512, y, 512, 8);
  }
  g.fillStyle = '#F2EFE6';
  g.fillRect(512, 768, 512, 256);
  return c;
}

export const CAVITY_MAGNETRON_ARTIFACT: ArtifactSpec = {
  id: 'cavity_magnetron',
  polityId: 'gb_e6',
  era: 6,
  name: '1940 伯明翰八腔磁控管',
  eraTag: 'ERA 6 · 1940 CE · 英國伯明翰大學物理實驗室',
  icon: '📡',
  material: '無氧紫銅八腔共振塊 × 鋁質散熱鰭片 × 鈷鋼強磁鐵軛架',
  desc: '1940 年不列顛戰役危急關頭，伯明翰大學物理學家蘭德爾與布特設計出劃時代高功率「八腔共振銅塊」微波發射器，令機載厘米波雷達效能暴增百倍，戰後更意外催生出家用微波爐技術。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const faceUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.23, 0.75 + Math.sin(a) * v * 0.23];
    };
    const copperUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const steelUV: [number, number, number, number] = [0.02, 0.28, 0.48, 0.48];
    const steelFn = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.28 + v * 0.20];
    const plaqueUV: [number, number, number, number] = [0.04, 0.02, 0.46, 0.22];
    const finUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.26 + v * 0.22];
    const ceramicFn = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.22];

    const mkCirclePts = (cx: number, cy: number, cz: number, r: number, segs: number): [number, number, number][] => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz]);
      }
      return pts;
    };

    // 1. Solid OFHC copper 8-cavity resonant anode cylinder block
    const sAnode = createMeshBuilder();
    sAnode.addTaperedTube([[0, 0.04, -0.22], [0, 0.04, 0.22]], [0.50, 0.50], 28, copperUV, [1, 1, 1], 0.92, 4);
    // Front & rear machined 8-cavity copper faces
    ([-0.22, 0.22] as const).forEach((fz, idx) => {
      sAnode.addSurface(
        10,
        32,
        (u, v) => {
          const a = u * Math.PI * 2;
          const r = v * 0.49;
          return [Math.cos(a) * r, 0.04 + Math.sin(a) * r, fz];
        },
        faceUV,
        [1, 1, 1],
        0.92,
        6,
        { thick: 0.022, metal: 0.88, uvFn: faceUV },
        idx === 0
      );
    });

    // 2. Central tungsten cathode stem & rear ceramic high-voltage insulator leads
    const sCathode = createMeshBuilder();
    sCathode.addTaperedTube([[0, 0.04, -0.44], [0, 0.04, 0.34]], [0.09, 0.09], 14, ceramicFn, [1, 1, 1], 0.32, 5);
    sCathode.addTaperedTube([[0, 0.04, -0.72], [0, 0.04, -0.44]], [0.068, 0.088], 12, ceramicFn, [1, 1, 1], 0.28, 5);
    ([-0.04, 0.04] as const).forEach((lx) => {
      sCathode.addTaperedTube([[lx, 0.04, -0.72], [lx, 0.04, -0.86]], [0.016, 0.014], 8, copperUV, [1, 1, 1], 0.94, 5);
    });

    // 3. Copper coupling loop, coaxial waveguide output stub & brass flange
    const sWave = createMeshBuilder();
    sWave.addTaperedTube(mkCirclePts(0, 0.04, 0.26, 0.24, 24), Array(25).fill(0.020), 8, copperUV, [1, 1, 1], 0.94, 6);
    // Lateral coaxial microwave output waveguide arm extending to +X
    sWave.addTaperedTube([[0.46, 0.04, 0], [0.88, 0.04, 0]], [0.088, 0.088], 16, copperUV, [1, 1, 1], 0.92, 4);
    sWave.addTaperedTube([[0.86, 0.04, 0], [0.94, 0.04, 0]], [0.16, 0.16], 16, copperUV, [1, 1, 1], 0.94, 5);
    sWave.addEllipsoid(0.95, 0.04, 0, 0.03, 0.075, 0.075, 12, 8, ceramicFn, [1, 1, 1], 0.30, 5);

    // 4. Multi-fin radial aluminum cooling stack & brass clamping bolts
    const sFins = createMeshBuilder();
    [-0.14, -0.05, 0.05, 0.14].forEach((fz) => {
      sFins.addSurface(
        4,
        28,
        (u, v) => {
          const a = u * Math.PI * 2;
          const r = 0.50 + v * 0.24;
          return [Math.cos(a) * r, 0.04 + Math.sin(a) * r, fz];
        },
        finUV,
        [1, 1, 1],
        0.86,
        6,
        { thick: 0.018, metal: 0.84, uvFn: finUV },
        false
      );
    });

    // 5. Cobalt-steel U-shaped permanent magnet yoke & museum display plinth
    const sMagnet = createMeshBuilder();
    sMagnet.addBox(-0.78, 0.78, -0.96, -0.80, -0.44, 0.44, { all: steelUV }, [1, 1, 1], 0.72);
    sMagnet.addBox(-0.46, 0.46, -0.93, -0.82, 0.43, 0.47, { front: plaqueUV, back: plaqueUV, side: steelUV, top: steelUV, bot: steelUV }, [1, 1, 1], 0.88, false);
    // Heavy U-shaped cobalt-steel magnet arch wrapping around the copper block along Z
    const magPts: [number, number, number][] = [
      [0, 0.04, -0.34],
      [0, 0.62, -0.34],
      [0, 0.82, 0],
      [0, 0.62, 0.34],
      [0, 0.04, 0.34]
    ];
    sMagnet.addTaperedTube(magPts, [0.14, 0.16, 0.18, 0.16, 0.14], 12, steelFn, [1, 1, 1], 0.76, 4);
    // Support cradle pedestal connecting lower block to display base
    sMagnet.addBox(-0.24, 0.24, -0.80, -0.46, -0.18, 0.18, { all: steelUV }, [1, 1, 1], 0.74);

    return {
      texCanvas: createMagnetronTextureAtlas(),
      pieces: [
        { id: 'copper_anode', label: '① 無氧紫銅八腔共振陽極塊', initYaw: 1, initPitch: 0, ...sAnode.finish() },
        { id: 'cathode_stem', label: '② 中央陰極芯柱與陶瓷高壓絕緣套', initYaw: 2, initPitch: 1, ...sCathode.finish() },
        { id: 'strapping_rings', label: '③ 相位耦合銅環與同軸波導輸出埠', initYaw: 3, initPitch: 1, ...sWave.finish() },
        { id: 'cooling_fins', label: '④ 徑向多層鋁質散熱鰭片組', initYaw: 1, initPitch: 2, ...sFins.finish() },
        { id: 'horseshoe_magnet', label: '⑤ 鈷鋼 U 型強磁鐵軛架與底座', initYaw: 2, initPitch: 1, ...sMagnet.finish() }
      ]
    };
  }
};
