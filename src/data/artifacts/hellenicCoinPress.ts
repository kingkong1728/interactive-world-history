import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createHellenicCoinPressAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 1828;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Heavy cast-iron mint frame with hammered texture
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#4C525C');
  g1.addColorStop(0.5, '#343942');
  g1.addColorStop(1, '#20242B');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 600; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(180,192,208,0.12)' : 'rgba(12,14,18,0.28)';
    g.beginPath();
    g.arc(rand() * 512, rand() * 512, 1.5 + rand() * 4.5, 0, Math.PI * 2);
    g.fill();
  }
  g.strokeStyle = '#B88D3E';
  g.lineWidth = 8;
  g.strokeRect(20, 20, 472, 472);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Turned steel & brass helical screw threads + meander border
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#D4DCE6');
  g2.addColorStop(0.5, '#929CA8');
  g2.addColorStop(1, '#58606B');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let y = 16; y < 500; y += 24) {
    g.fillStyle = '#363C44';
    g.fillRect(512, y, 512, 8);
    g.fillStyle = '#EEF4FA';
    g.fillRect(512, y + 8, 512, 4);
  }
  g.strokeStyle = '#C99A3B';
  g.lineWidth = 10;
  g.strokeRect(528, 16, 480, 480);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): 1828 Hellenic Phoenix Silver Coin relief medallion
  const cx = 256;
  const cy = 768;
  const cg = g.createRadialGradient(cx, cy, 20, cx, cy, 240);
  cg.addColorStop(0, '#F5F7FA');
  cg.addColorStop(0.65, '#C8D0DC');
  cg.addColorStop(1, '#7E8896');
  g.fillStyle = cg;
  g.fillRect(0, 512, 512, 512);
  // Milled coin edge & beaded ring
  g.strokeStyle = '#5B6470';
  g.lineWidth = 14;
  g.beginPath();
  g.arc(cx, cy, 212, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = '#FAFBFD';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(cx, cy, 186, 0, Math.PI * 2);
  g.stroke();
  // Sunburst rays behind Phoenix
  g.strokeStyle = 'rgba(255,255,255,0.55)';
  g.lineWidth = 4;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44);
    g.lineTo(cx + Math.cos(a) * 145, cy + Math.sin(a) * 145);
    g.stroke();
  }
  // Stylized rising Phoenix silhouette with spread wings & laurel cross
  g.fillStyle = '#4B5360';
  g.beginPath();
  g.moveTo(cx, cy - 86);
  g.quadraticCurveTo(cx + 18, cy - 55, cx + 12, cy - 28);
  g.quadraticCurveTo(cx + 85, cy - 72, cx + 126, cy - 22);
  g.quadraticCurveTo(cx + 76, cy + 12, cx + 24, cy + 8);
  g.lineTo(cx + 42, cy + 84);
  g.lineTo(cx, cy + 58);
  g.lineTo(cx - 42, cy + 84);
  g.lineTo(cx - 24, cy + 8);
  g.quadraticCurveTo(cx - 76, cy + 12, cx - 126, cy - 22);
  g.quadraticCurveTo(cx - 85, cy - 72, cx - 12, cy - 28);
  g.quadraticCurveTo(cx - 18, cy - 55, cx, cy - 86);
  g.closePath();
  g.fill();
  g.fillStyle = '#38404B';
  g.font = '700 32px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('ΕΛΛΗΝΙΚΗ ΠΟΛΙΤΕΙΑ · 1828', cx, cy + 148);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Burnished bronze momentum spheres & brass mint tray
  const g4 = g.createLinearGradient(512, 512, 1024, 1024);
  g4.addColorStop(0, '#FBE288');
  g4.addColorStop(0.5, '#D29B2A');
  g4.addColorStop(1, '#7D5412');
  g.fillStyle = g4;
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#4A2E08';
  g.lineWidth = 8;
  g.strokeRect(534, 534, 468, 468);
  g.strokeStyle = 'rgba(255,244,196,0.35)';
  g.lineWidth = 4;
  g.strokeRect(556, 556, 424, 424);

  return c;
}

export const HELLENIC_COIN_PRESS_ARTIFACT: ArtifactSpec = {
  id: 'hellenic_coin_press',
  polityId: 'greece_e5',
  era: 5,
  name: '希臘第一共和國鳳凰幣鑄幣壓模',
  eraTag: 'ERA 5 · 1828 CE · 希臘埃伊納造幣廠',
  icon: '🪙',
  material: '鍛鑄生鐵門架 × 螺旋鋼絲桿 × 浴火鳳凰銀幣鋼模',
  desc: '1828 年希臘首任總統卡波季斯第亞斯喺埃伊納島設立國家造幣廠，以螺旋壓力機鑄造獨立後首款貨幣「鳳凰銀幣」（Phoenix），象徵古國經歷戰火後浴火重生並確立財政主權。',
  camZDone: -4.95,
  camZWork: -5.75,
  build() {
    const ironRect: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const steelUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const steelRect: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const coinUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.225, 0.25 + Math.sin(a) * v * 0.225];
    };
    const bronzeRect: [number, number, number, number] = [0.52, 0.02, 0.98, 0.48];
    const bronzeUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.02 + v * 0.46];

    // 1. Cast-iron H-frame mint press bed, twin columns & arched yoke
    const sFrame = createMeshBuilder();
    sFrame.addBox(-0.74, 0.74, -0.88, -0.68, -0.44, 0.44, { all: ironRect }, [1, 1, 1], 0.72);
    // Twin vertical cast-iron press columns
    ([-0.54, 0.54] as const).forEach((cx) => {
      sFrame.addBox(cx - 0.11, cx + 0.11, -0.68, 0.40, -0.18, 0.18, { all: ironRect }, [1, 1, 1], 0.74);
    });
    // Heavy upper crosshead yoke & bronze guide sleeve
    sFrame.addBox(-0.68, 0.68, 0.36, 0.58, -0.22, 0.22, { all: ironRect }, [1, 1, 1], 0.76);
    sFrame.addTaperedTube([[0, 0.34, 0], [0, 0.62, 0]], [0.16, 0.15], 14, bronzeUV, [1, 1, 1], 0.92, 5);

    // 2. Central helical steel screw shaft & vertical ram slide block
    const sScrew = createMeshBuilder();
    sScrew.addTaperedTube([[0, -0.16, 0], [0, 0.90, 0]], [0.088, 0.088], 14, steelUV, [1, 1, 1], 0.92, 5);
    // Raised helical screw collars
    [0.06, 0.14, 0.22, 0.64, 0.72, 0.80].forEach((sy) => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        pts.push([Math.cos(a) * 0.095, sy + (i / 20) * 0.025, Math.sin(a) * 0.095]);
      }
      sScrew.addTaperedTube(pts, Array(21).fill(0.018), 8, steelUV, [1, 1, 1], 0.95, 6);
    });
    // Guided ram slide head
    sScrew.addBox(-0.24, 0.24, -0.18, 0.02, -0.18, 0.18, { all: steelRect }, [1, 1, 1], 0.88);

    // 3. Twin-arm weighted flywheel lever bar & bronze balance spheres
    const sFly = createMeshBuilder();
    sFly.addBox(-0.14, 0.14, 0.84, 0.98, -0.14, 0.14, { all: bronzeRect }, [1, 1, 1], 0.92);
    // Gentle S-sweep twin flywheel arms
    sFly.addTaperedTube(
      [[-0.92, 0.89, 0.08], [-0.46, 0.91, 0.05], [0, 0.91, 0], [0.46, 0.91, -0.05], [0.92, 0.89, -0.08]],
      [0.042, 0.046, 0.056, 0.046, 0.042],
      10,
      steelUV,
      [1, 1, 1],
      0.92,
      5
    );
    // Heavy burnished bronze momentum spheres at both tips
    sFly.addEllipsoid(-0.92, 0.89, 0.08, 0.145, 0.145, 0.145, 14, 10, bronzeUV, [1, 1, 1], 0.95, 5);
    sFly.addEllipsoid(0.92, 0.89, -0.08, 0.145, 0.145, 0.145, 14, 10, bronzeUV, [1, 1, 1], 0.95, 5);

    // 4. Lower anvil bolster & engraved upper/lower cylindrical steel coining dies
    const sDies = createMeshBuilder();
    sDies.addBox(-0.30, 0.30, -0.68, -0.46, -0.28, 0.28, { all: ironRect }, [1, 1, 1], 0.78);
    sDies.addTaperedTube([[0, -0.46, 0], [0, -0.35, 0]], [0.165, 0.155], 16, steelUV, [1, 1, 1], 0.94, 5);
    // Upper suspended striking die
    sDies.addTaperedTube([[0, -0.25, 0], [0, -0.18, 0]], [0.155, 0.165], 16, steelUV, [1, 1, 1], 0.94, 5);
    // Die collar sleeve
    sDies.addBox(-0.20, 0.20, -0.46, -0.37, 0.16, 0.22, { all: bronzeRect }, [1, 1, 1], 0.92, false);

    // 5. Brass coin-catching chute tray & minted 1828 Phoenix silver coins
    const sTray = createMeshBuilder();
    sTray.addSurface(
      6,
      10,
      (u, v) => {
        const x = (u - 0.5) * 0.62;
        const z = 0.24 + v * 0.44;
        const y = -0.48 - v * 0.16 + Math.pow(Math.abs(u - 0.5) * 2, 2.2) * 0.06;
        return [x, y, z];
      },
      bronzeUV,
      [1, 1, 1],
      0.90,
      4,
      { thick: 0.024, metal: 0.86, uvFn: bronzeUV },
      false
    );
    // 3 freshly struck 1828 Phoenix silver coins resting on tray & anvil
    (
      [
        [0, -0.34, 0, 0.135, 0.0],
        [-0.14, -0.54, 0.45, 0.125, -0.34],
        [0.14, -0.57, 0.52, 0.125, -0.34]
      ] as [number, number, number, number, number][]
    ).forEach(([cx, cy, cz, cr, tilt]) => {
      sTray.addSurface(
        6,
        24,
        (u, v) => {
          const a = u * Math.PI * 2;
          const lx = Math.cos(a) * v * cr;
          const lz = Math.sin(a) * v * cr;
          const ct = Math.cos(tilt);
          const st = Math.sin(tilt);
          return [cx + lx, cy - lz * st, cz + lz * ct];
        },
        coinUV,
        [1, 1, 1],
        0.96,
        6,
        { thick: 0.022, metal: 0.94, uvFn: coinUV },
        false
      );
    });

    return {
      texCanvas: createHellenicCoinPressAtlas(),
      pieces: [
        { id: 'cast_iron_frame', label: '① 鑄鐵重型拱門壓鑄機架與底座', initYaw: 1, initPitch: 0, ...sFrame.finish() },
        { id: 'bronze_screw', label: '② 螺旋主軸鋼絲桿與壓印滑塊', initYaw: 2, initPitch: 1, ...sScrew.finish() },
        { id: 'flywheel_arms', label: '③ 雙臂慣性旋轉槓桿與配重銅球', initYaw: 3, initPitch: 1, ...sFly.finish() },
        { id: 'coining_dies', label: '④ 「ΕΛΛΗΝΙΚΗ ΠΟΛΙΤΕΙΑ」上下鋼模與鐵砧', initYaw: 1, initPitch: 2, ...sDies.finish() },
        { id: 'phoenix_coin_tray', label: '⑤ 1828 浴火鳳凰銀幣胚與集幣銅盤', initYaw: 2, initPitch: 1, ...sTray.finish() }
      ]
    };
  }
};
