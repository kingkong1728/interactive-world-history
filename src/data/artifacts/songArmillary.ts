import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createSongArmillaryTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Patinated Song Dynasty bronze ring scale ticks
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#8A7348');
  g1.addColorStop(0.5, '#685534');
  g1.addColorStop(1, '#443722');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Engraved star-degree graduations (365.25 Chinese du ticks)
  g.strokeStyle = '#E5BE66';
  for (let x = 0; x < 512; x += 16) {
    g.lineWidth = x % 64 === 0 ? 4 : 2;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, x % 64 === 0 ? 72 : 40); g.stroke();
    g.beginPath(); g.moveTo(x, 512); g.lineTo(x, x % 64 === 0 ? 440 : 472); g.stroke();
  }
  g.strokeStyle = '#4B826E';
  g.lineWidth = 6;
  g.strokeRect(20, 120, 472, 272);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Gilded bronze dragon relief & cloud scrollwork
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#F6D67B');
  g2.addColorStop(0.5, '#C49434');
  g2.addColorStop(1, '#785418');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = 'rgba(72,44,10,0.52)';
  g.lineWidth = 4;
  for (let r = 0; r < 10; r++) {
    for (let k = 0; k < 10; k++) {
      g.beginPath();
      g.arc(536 + k * 50 + (r % 2) * 25, 28 + r * 50, 22, 0, Math.PI);
      g.stroke();
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Imperial lacquer pedestal & bronze trim
  g.fillStyle = '#521E18';
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#E4B84E';
  g.lineWidth = 14;
  g.strokeRect(24, 536, 464, 464);
  g.strokeStyle = '#A67822';
  g.lineWidth = 5;
  g.strokeRect(52, 564, 408, 408);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Escapement wheel bronze & aged verdigris
  g.fillStyle = '#3B564D';
  g.fillRect(512, 512, 512, 512);
  const cx = 768, cy = 768;
  g.strokeStyle = '#E6C062';
  g.lineWidth = 10;
  g.beginPath(); g.arc(cx, cy, 180, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.lineWidth = 5;
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 180, cy + Math.sin(a) * 180); g.stroke();
  }
  return c;
}

export const SONG_ARMILLARY_ARTIFACT: ArtifactSpec = {
  id: 'song_armillary',
  polityId: 'tangsong_e3',
  era: 3,
  name: '北宋水運儀象台銅渾天儀',
  eraTag: 'ERA 3 · 1088 CE · 北宋開封蘇頌監造',
  icon: '🔭',
  material: '精鑄青銅儀環 × 龍紋支架 × 天衡擒縱齒輪',
  desc: '北宋元祐年間由蘇頌與韓公廉主持建造嘅水力驅動天文鐘核心，首創「天衡」水力擒縱器令銅渾天儀同步追蹤天球自轉，領先歐洲機械鐘擒縱機構數百年。',
  camZDone: -4.85,
  camZWork: -5.65,
  build() {
    const bronzeUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const goldUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const pedUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const gearUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    const mkRing = (
      segs: number,
      r: number,
      tubeR: number | [number, number],
      mapFn: (a: number) => [number, number, number],
      uvFn: (u: number, v: number) => [number, number],
      metal = 0.88
    ) => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= segs; i++) pts.push(mapFn((i / segs) * Math.PI * 2));
      return { pts, rads: Array(segs + 1).fill(tubeR), uvFn, metal };
    };

    // 1. Sumeru bronze pedestal & four dragon pillar supports
    const sPed = createMeshBuilder();
    sPed.addBox(-0.62, 0.62, -0.96, -0.82, -0.62, 0.62, { all: pedUV }, [1, 1, 1], 0.52);
    sPed.addBox(-0.50, 0.50, -0.82, -0.72, -0.50, 0.50, { all: [0.54, 0.54, 0.94, 0.94] }, [1, 1, 1], 0.88);
    // 4 curving dragon columns rising to horizon ring
    ([[1, 1], [1, -1], [-1, 1], [-1, -1]] as [number, number][]).forEach(([sx, sz]) => {
      sPed.addTaperedTube(
        [
          [sx * 0.40, -0.74, sz * 0.40],
          [sx * 0.56, -0.42, sz * 0.56],
          [sx * 0.46, -0.02, sz * 0.46]
        ],
        [0.048, 0.036, 0.040],
        10,
        goldUV,
        [1, 1, 1],
        0.90,
        4
      );
    });

    // 2. Horizon ring & outer meridian twin ring frame
    const sOuter = createMeshBuilder();
    const rHoriz = mkRing(36, 0.68, [0.042, 0.024], (a) => [Math.cos(a) * 0.68, 0.0, Math.sin(a) * 0.68], bronzeUV, 0.88);
    sOuter.addTaperedTube(rHoriz.pts, rHoriz.rads, 8, rHoriz.uvFn, [1, 1, 1], rHoriz.metal, 6);
    const rMer1 = mkRing(36, 0.66, [0.034, 0.024], (a) => [0, 0.0 + Math.sin(a) * 0.66, Math.cos(a) * 0.66], bronzeUV, 0.90);
    sOuter.addTaperedTube(rMer1.pts, rMer1.rads, 8, rMer1.uvFn, [1, 1, 1], rMer1.metal, 6);
    const rColure = mkRing(36, 0.64, [0.028, 0.020], (a) => [Math.cos(a) * 0.64, Math.sin(a) * 0.64, 0], goldUV, 0.92);
    sOuter.addTaperedTube(rColure.pts, rColure.rads, 8, rColure.uvFn, [1, 1, 1], rColure.metal, 6);

    // 3. Tilted equatorial & ecliptic inner armillary rings
    const sInner = createMeshBuilder();
    const tiltEq = 0.60; // ~34° Kaifeng latitude
    const rEq = mkRing(34, 0.52, [0.030, 0.018], (a) => {
      const x = Math.cos(a) * 0.52;
      const z0 = Math.sin(a) * 0.52;
      return [x, z0 * Math.sin(tiltEq), z0 * Math.cos(tiltEq)];
    }, goldUV, 0.94);
    sInner.addTaperedTube(rEq.pts, rEq.rads, 8, rEq.uvFn, [1, 1, 1], rEq.metal, 6);
    const tiltEc = -0.40;
    const rEc = mkRing(34, 0.46, [0.026, 0.018], (a) => {
      const y0 = Math.sin(a) * 0.46;
      const x = Math.cos(a) * 0.46;
      return [x * Math.cos(tiltEc) - y0 * Math.sin(tiltEc), x * Math.sin(tiltEc) + y0 * Math.cos(tiltEc), Math.sin(a + 0.8) * 0.24];
    }, bronzeUV, 0.90);
    sInner.addTaperedTube(rEc.pts, rEc.rads, 8, rEc.uvFn, [1, 0.95, 0.78], rEc.metal, 6);

    // 4. Polar axis shaft & central sighting tube (kuiguan)
    const sTube = createMeshBuilder();
    const pa = 0.58;
    sTube.addTaperedTube(
      [[0, -Math.sin(pa) * 0.74, -Math.cos(pa) * 0.74], [0, Math.sin(pa) * 0.74, Math.cos(pa) * 0.74]],
      [0.024, 0.024],
      10,
      goldUV,
      [1, 1, 1],
      0.95,
      5
    );
    // Sighting tube angled inside center
    sTube.addTaperedTube([[-0.42, -0.22, 0.16], [0.42, 0.22, -0.16]], [0.036, 0.036], 10, bronzeUV, [1, 1, 1], 0.92, 4);
    // Central miniature golden celestial earth sphere
    sTube.addEllipsoid(0, 0, 0, 0.095, 0.095, 0.095, 14, 10, goldUV, [1, 1, 1], 0.96, 5);

    // 5. Base hydraulic escapement gear & vertical drive shaft
    const sDrive = createMeshBuilder();
    const rGear = mkRing(28, 0.34, 0.030, (a) => [Math.cos(a) * 0.34, -0.66, Math.sin(a) * 0.34], gearUV, 0.86);
    sDrive.addTaperedTube(rGear.pts, rGear.rads, 8, rGear.uvFn, [1, 1, 1], rGear.metal, 6);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      sDrive.addTaperedTube([[0, -0.66, 0], [Math.cos(a) * 0.34, -0.66, Math.sin(a) * 0.34]], [0.018, 0.018], 6, gearUV, [1, 1, 1], 0.88, 6);
    }
    // Vertical power shaft linking water-wheel gear to center sphere
    sDrive.addTaperedTube([[0, -0.82, 0], [0, -0.22, 0]], [0.032, 0.028], 10, goldUV, [1, 1, 1], 0.94, 5);
    // Balance lever arm (tianheng)
    sDrive.addTaperedTube([[-0.56, -0.66, 0], [0.56, -0.66, 0]], [0.018, 0.018], 6, goldUV, [1, 1, 1], 0.92, 5);

    return {
      texCanvas: createSongArmillaryTextureAtlas(),
      pieces: [
        { id: 'pedestal', label: '① 青銅須彌底座與四柱龍紋支架', initYaw: 1, initPitch: 0, ...sPed.finish() },
        { id: 'horizon_meridian', label: '② 地平圈與子午雙環外架', initYaw: 2, initPitch: 1, ...sOuter.finish() },
        { id: 'equator_ecliptic', label: '③ 赤道圈與斜交黃道雙重儀環', initYaw: 3, initPitch: 1, ...sInner.finish() },
        { id: 'polar_tube', label: '④ 貫穿北極軸與窺管瞄準筒', initYaw: 1, initPitch: 2, ...sTube.finish() },
        { id: 'escapement_drive', label: '⑤ 底部水運齒輪與天衡擒縱聯動軸', initYaw: 2, initPitch: 1, ...sDrive.finish() }
      ]
    };
  }
};
