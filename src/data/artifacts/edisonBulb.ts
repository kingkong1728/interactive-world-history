import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createEdisonBulbTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Menlo Park dark walnut laboratory socket base
  g.fillStyle = '#4A2B16';
  g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 14) {
    g.fillStyle = (y / 14) % 2 === 0 ? '#5C371D' : '#3E2210';
    g.fillRect(0, y, 512, 12);
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Threaded brass Edison screw base
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#FFF1B8');
  g2.addColorStop(0.5, '#E0AC34');
  g2.addColorStop(1, '#8C5B12');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = 'rgba(72,42,8,0.48)';
  for (let y = 24; y < 480; y += 46) g.fillRect(512, y, 512, 14);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Warm amber glowing glass bulb tint
  const rg3 = g.createRadialGradient(256, 768, 20, 256, 768, 240);
  rg3.addColorStop(0, '#FFFBE0');
  rg3.addColorStop(0.45, '#FFE099');
  rg3.addColorStop(0.85, '#C8A878');
  rg3.addColorStop(1, '#6C6458');
  g.fillStyle = rg3;
  g.fillRect(0, 512, 512, 512);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Glowing carbonized bamboo filament & porcelain insulator
  g.fillStyle = '#FFE484';
  g.fillRect(512, 512, 256, 512);
  g.fillStyle = '#E8E4DA';
  g.fillRect(768, 512, 256, 512);
  return c;
}

export const EDISON_BULB_ARTIFACT: ArtifactSpec = {
  id: 'edison_bulb',
  polityId: 'usa_e5',
  era: 5,
  name: '愛迪生碳絲電燈泡',
  eraTag: 'ERA 5 · 1879 CE · 美國新澤西門洛帕克實驗室',
  icon: '💡',
  material: '吹製真空玻璃泡 × 炭化竹絲 × 黃銅螺旋燈座',
  desc: '1879 年愛迪生團隊測試逾千種燈絲材料後成功研製耐用碳絲白熾燈泡，結合發電廠與電網系統，令電力照明走出實驗室、改寫全球城市夜生活。',
  camZDone: -4.55,
  camZWork: -5.35,
  build() {
    const woodUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const brassUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const glassUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const filUV = (): [number, number] => [0.64, 0.25];
    const porcUV = (): [number, number] => [0.88, 0.25];

    // 1. Menlo Park walnut socket pedestal & brass knife switch
    const sSock = createMeshBuilder();
    sSock.addTaperedTube([[0, -0.92, 0], [0, -0.72, 0]], [0.56, 0.46], 18, (u, v) => [0.02 + u * 0.46, 0.52 + v * 0.46], [1, 1, 1], 0.30, 4);
    // Porcelain top mounting ring
    sSock.addTaperedTube([[0, -0.72, 0], [0, -0.60, 0]], [0.34, 0.28], 16, porcUV, [1, 1, 1], 0.42, 5);
    // Small brass binding posts on base
    ([-0.38, 0.38] as const).forEach((px) => {
      sSock.addTaperedTube([[px, -0.74, 0.22], [px, -0.60, 0.22]], [0.044, 0.036], 10, brassUV, [1, 1, 1], 0.94, 5);
    });

    // 2. Threaded brass Edison screw base
    const sBase = createMeshBuilder();
    sBase.addTaperedTube([[0, -0.62, 0], [0, -0.44, 0], [0, -0.26, 0]], [0.22, 0.24, 0.26], 18, brassUV, [1, 1, 1], 0.95, 4);
    sBase.addTaperedTube([[0, -0.26, 0], [0, -0.18, 0]], [0.27, 0.24], 18, porcUV, [1, 1, 1], 0.36, 5);

    // 3. Internal glass stem & platinum lead-in wires
    const sStem = createMeshBuilder();
    sStem.addTaperedTube([[0, -0.20, 0], [0, 0.14, 0]], [0.10, 0.056], 12, glassUV, [1, 1, 1], 0.72, 5);
    ([-0.08, 0.08] as const).forEach((wx) => {
      sStem.addTaperedTube([[wx * 0.4, 0.02, 0], [wx, 0.28, 0]], [0.012, 0.012], 6, brassUV, [0.95, 0.95, 0.98], 0.96, 6);
    });

    // 4. Glowing carbonized bamboo horseshoe filament
    const sFil = createMeshBuilder();
    const fPts: [number, number, number][] = [];
    for (let i = 0; i <= 18; i++) {
      const a = Math.PI - (i / 18) * Math.PI;
      fPts.push([Math.cos(a) * 0.18, 0.28 + Math.sin(a) * 0.36, Math.sin(a * 2) * 0.04]);
    }
    sFil.addTaperedTube(fPts, Array(19).fill(0.016), 8, filUV, [1.0, 0.95, 0.65], 0.92, 5);
    // Warm core glow halo sphere inside filament loop
    sFil.addEllipsoid(0, 0.42, 0, 0.11, 0.15, 0.08, 12, 8, filUV, [1.0, 0.94, 0.72], 0.86, 5);

    // 5. Hand-blown pear-shaped vacuum glass envelope & top exhaust pip
    const sBulb = createMeshBuilder();
    sBulb.addSurface(
      16,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const y = -0.18 + v * 1.12;
        const r = v < 0.26
          ? 0.22 + (v / 0.26) * 0.10
          : v < 0.88
            ? 0.32 + Math.sin(((v - 0.26) / 0.62) * Math.PI) * 0.19
            : 0.32 * Math.max(0.12, 1 - (v - 0.88) / 0.12);
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      glassUV,
      [1.0, 0.96, 0.86],
      0.86,
      6,
      null,
      true
    );
    // Exhaust seal glass tip at crown
    sBulb.addTaperedTube([[0, 0.92, 0], [0, 1.06, 0]], [0.055, 0.014], 10, glassUV, [1, 1, 1], 0.88, 5);

    return {
      texCanvas: createEdisonBulbTextureAtlas(),
      pieces: [
        { id: 'wood_socket', label: '① 門洛帕克胡桃木實驗燈座與銅開關', initYaw: 1, initPitch: 0, ...sSock.finish() },
        { id: 'screw_base', label: '② 黃銅螺旋燈頭與石膏絕緣環', initYaw: 2, initPitch: 1, ...sBase.finish() },
        { id: 'glass_stem', label: '③ 內部玻璃導線芯柱與鉑金引線', initYaw: 3, initPitch: 1, ...sStem.finish() },
        { id: 'carbon_filament', label: '④ 炭化竹絲馬蹄形發光燈絲', initYaw: 1, initPitch: 2, ...sFil.finish() },
        { id: 'glass_bulb', label: '⑤ 梨形手工吹製真空玻璃泡殼與排氣尖', initYaw: 2, initPitch: 1, ...sBulb.finish() }
      ]
    };
  }
};
