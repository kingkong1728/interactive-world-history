import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createDeadSeaJarTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 194711;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Wheel-thrown Qumran terracotta clay ribs & kiln patina
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#D49A6A');
  g1.addColorStop(0.55, '#B8784A');
  g1.addColorStop(1, '#8C5230');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let y = 12; y < 512; y += 22) {
    g.fillStyle = 'rgba(255,222,190,0.12)';
    g.fillRect(0, y, 512, 6);
    g.fillStyle = 'rgba(72,34,14,0.18)';
    g.fillRect(0, y + 10, 512, 4);
  }
  for (let i = 0; i < 480; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,235,212,0.12)' : 'rgba(65,30,14,0.14)';
    g.beginPath();
    g.arc(rnd() * 512, rnd() * 512, 1 + rnd() * 2.8, 0, Math.PI * 2);
    g.fill();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Aged sheep parchment scroll with Hebrew script columns
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#EEDAB2');
  g2.addColorStop(0.55, '#DFC38D');
  g2.addColorStop(1, '#B8955E');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  // Ruled scribe dry-point lines & columns of square Hebrew script glyphs
  g.strokeStyle = 'rgba(110,78,38,0.35)';
  g.lineWidth = 2;
  for (let col = 0; col < 2; col++) {
    const cx0 = 536 + col * 238;
    g.strokeRect(cx0, 24, 212, 464);
    for (let y = 52; y < 476; y += 26) {
      g.beginPath();
      g.moveTo(cx0 + 10, y);
      g.lineTo(cx0 + 202, y);
      g.stroke();
      g.fillStyle = '#3E2712';
      for (let x = cx0 + 16; x < cx0 + 194; x += 16) {
        const glyph = Math.floor(rnd() * 4);
        if (glyph === 0) {
          g.fillRect(x, y - 13, 10, 3);
          g.fillRect(x + 7, y - 13, 3, 12);
        } else if (glyph === 1) {
          g.fillRect(x, y - 13, 11, 3);
          g.fillRect(x, y - 13, 3, 11);
          g.fillRect(x + 8, y - 9, 3, 8);
        } else if (glyph === 2) {
          g.fillRect(x + 2, y - 14, 3, 12);
          g.fillRect(x + 2, y - 5, 9, 3);
        } else {
          g.fillRect(x, y - 12, 9, 3);
          g.fillRect(x + 3, y - 12, 3, 11);
        }
      }
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Qumran limestone cave shelf & dark clay interior
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#9E8C72');
  g3.addColorStop(0.5, '#7A6B56');
  g3.addColorStop(1, '#584B3C');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let i = 0; i < 320; i++) {
    g.fillStyle = rnd() > 0.45 ? 'rgba(240,228,205,0.12)' : 'rgba(42,34,24,0.16)';
    g.fillRect(rnd() * 500, 516 + rnd() * 496, 8 + rnd() * 14, 4 + rnd() * 8);
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Coarse woven linen cloth wrapping & hemp cord
  g.fillStyle = '#DCD0B4';
  g.fillRect(512, 512, 512, 512);
  for (let x = 512; x < 1024; x += 10) {
    g.fillStyle = ((x - 512) / 10) % 2 === 0 ? 'rgba(130,104,68,0.14)' : 'rgba(255,248,232,0.18)';
    g.fillRect(x, 512, 6, 512);
  }
  for (let y = 512; y < 1024; y += 10) {
    g.fillStyle = ((y - 512) / 10) % 2 === 0 ? 'rgba(120,96,62,0.14)' : 'rgba(255,248,232,0.16)';
    g.fillRect(512, y, 512, 5);
  }
  // Hemp tie bands across linen
  [640, 820].forEach((by) => {
    g.fillStyle = '#7A5630';
    g.fillRect(512, by, 512, 24);
  });
  return c;
}

export const DEAD_SEA_JAR_ARTIFACT: ArtifactSpec = {
  id: 'dead_sea_jar',
  polityId: 'judea_e2',
  era: 2,
  name: '死海古卷陶罐',
  eraTag: 'ERA 2 · 約公元 1 世紀 · 猶大死海昆蘭山洞',
  icon: '🏺',
  material: '輪製紅陶圓筒罐 × 覆碗密封蓋 × 亞麻布包覆希伯來羊皮古卷',
  desc: '藏於死海西北岸乾燥石灰岩山洞嘅典型昆蘭圓筒陶罐，配有覆碗狀防潮陶蓋。公元一世紀猶太起義前夕，抄寫員將亞麻布包裹嘅羊皮聖經手稿密封藏於其中，令兩千年前嘅珍貴文獻奇蹟留存至今。',
  camZDone: -4.75,
  camZWork: -5.55,
  build() {
    const clayUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const scrollUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const stoneUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const innerClayUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const linenUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    const clayBack = {
      thick: 0.036,
      metal: 0.14,
      uvFn: innerClayUV
    };
    const scrollBack = {
      thick: 0.018,
      metal: 0.12,
      uvFn: scrollUV
    };

    // 1. Limestone cave base & wheel-thrown ring foot with lower tapering belly
    const sBase = createMeshBuilder();
    sBase.addBox(-0.68, 0.68, -1.06, -0.92, -0.64, 0.64, { all: stoneUV }, [1, 1, 1], 0.16);
    sBase.addSurface(
      10,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.25 + Math.pow(v, 0.72) * 0.20;
        const y = -0.92 + v * 0.36;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      clayUV,
      [1, 1, 1],
      0.18,
      4,
      clayBack,
      true
    );
    // Solid circular clay bottom floor inside jar base
    sBase.addEllipsoid(0, -0.84, 0, 0.28, 0.04, 0.28, 16, 8, innerClayUV, [1, 1, 1], 0.16, 5);

    // 2. Cylindrical ribbed terracotta body with front archaeological cutaway revealing scroll
    const sBody = createMeshBuilder();
    sBody.addSurface(
      16,
      26,
      (u, v) => {
        // Leave a 68-degree front viewing window (centered around +Z: PI/2)
        const startA = Math.PI * 0.69;
        const spanA = Math.PI * 1.62;
        const a = startA + u * spanA;
        const rib = Math.sin(v * Math.PI * 10) * 0.011;
        const r = 0.45 + Math.sin(v * Math.PI) * 0.025 + rib;
        const y = -0.56 + v * 0.96;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      clayUV,
      [1, 1, 1],
      0.18,
      4,
      clayBack,
      true
    );

    // 3. Carinated shoulder, rolled jar rim & twin lug handles
    const sRim = createMeshBuilder();
    sRim.addSurface(
      10,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v < 0.65
          ? 0.45 - (v / 0.65) * 0.13
          : 0.32 + Math.sin(((v - 0.65) / 0.35) * Math.PI) * 0.045;
        const y = 0.40 + v * 0.22;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      clayUV,
      [1, 1, 1],
      0.18,
      4,
      clayBack,
      true
    );
    ([-1, 1] as const).forEach((side) => {
      sRim.addTaperedTube(
        [
          [side * 0.43, 0.34, 0],
          [side * 0.52, 0.42, 0],
          [side * 0.39, 0.49, 0]
        ],
        [0.030, 0.026, 0.028],
        8,
        clayUV,
        [1, 1, 1],
        0.20,
        5
      );
    });

    // 4. Inverted-bowl sealing lid resting atop the jar mouth
    const sLid = createMeshBuilder();
    sLid.addSurface(
      12,
      24,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.43 - Math.pow(v, 1.35) * 0.39;
        const y = 0.57 + Math.sin(v * Math.PI * 0.52) * 0.24;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      clayUV,
      [1, 1, 1],
      0.18,
      4,
      clayBack,
      true
    );
    sLid.addEllipsoid(0, 0.82, 0, 0.075, 0.045, 0.075, 12, 8, clayUV, [1, 1, 1], 0.20, 5);

    // 5. Linen-wrapped Hebrew parchment scroll nestled inside the jar cavity
    const sScroll = createMeshBuilder();
    // Linen-wrapped lower scroll cylinder
    sScroll.addTaperedTube(
      [[0, -0.78, 0.04], [0, -0.34, 0.04], [0, 0.04, 0.04]],
      [0.14, 0.145, 0.135],
      16,
      linenUV,
      [1, 1, 1],
      0.12,
      4
    );
    // Upper exposed parchment scroll & slightly unfurled Hebrew script sheet
    sScroll.addTaperedTube(
      [[0, 0.02, 0.04], [0, 0.44, 0.04]],
      [0.115, 0.115],
      16,
      scrollUV,
      [1, 1, 1],
      0.14,
      4
    );
    sScroll.addSurface(
      10,
      10,
      (u, v) => {
        const x = 0.04 + u * 0.24;
        const y = 0.00 + v * 0.40;
        const z = 0.12 + Math.sin(u * Math.PI * 0.85) * 0.11;
        return [x, y, z];
      },
      scrollUV,
      [1, 1, 1],
      0.12,
      4,
      scrollBack,
      false
    );

    return {
      texCanvas: createDeadSeaJarTextureAtlas(),
      pieces: [
        { id: 'jar_base', label: '① 昆蘭窯燒紅陶平底足座與岩臺', initYaw: 1, initPitch: 0, ...sBase.finish() },
        { id: 'jar_body', label: '② 輪製圓筒形厚壁陶罐主體', initYaw: 2, initPitch: 1, ...sBody.finish() },
        { id: 'jar_rim', label: '③ 斂肩圓口與雙耳繫繩頸圈', initYaw: 3, initPitch: 1, ...sRim.finish() },
        { id: 'jar_lid', label: '④ 覆碗式防潮密封陶蓋', initYaw: 1, initPitch: 2, ...sLid.finish() },
        { id: 'scroll_bundle', label: '⑤ 亞麻布包覆希伯來羊皮古卷', initYaw: 2, initPitch: 1, ...sScroll.finish() }
      ]
    };
  }
};
