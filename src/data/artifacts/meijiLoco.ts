import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createMeijiLocoTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Glossy Meiji black riveted iron boiler + brass bands
  const g1 = g.createLinearGradient(0, 0, 0, 512);
  g1.addColorStop(0, '#363D49');
  g1.addColorStop(0.35, '#1D222B');
  g1.addColorStop(0.75, '#14181F');
  g1.addColorStop(1, '#262C36');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Brass boiler barrel bands
  [92, 224, 356].forEach((bx) => {
    const bg = g.createLinearGradient(bx, 0, bx + 18, 0);
    bg.addColorStop(0, '#8F6014');
    bg.addColorStop(0.5, '#F9D672');
    bg.addColorStop(1, '#784E0E');
    g.fillStyle = bg;
    g.fillRect(bx, 0, 18, 512);
  });
  // Rivet rows
  g.fillStyle = '#4A5466';
  for (let x = 24; x < 500; x += 26) {
    for (let y = 32; y < 490; y += 64) {
      g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill();
    }
  }
  // Golden '1' smokebox crest
  g.fillStyle = '#F2C04E';
  g.font = '900 84px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('1', 452, 256);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Polished brass dome, funnel crown & steam pipes
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#FFF1B8');
  g2.addColorStop(0.45, '#E4B13A');
  g2.addColorStop(0.85, '#B27C1A');
  g2.addColorStop(1, '#70490D');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.fillStyle = 'rgba(255,250,224,0.22)';
  g.fillRect(620, 0, 74, 512);
  g.fillStyle = 'rgba(72,44,8,0.25)';
  g.fillRect(512, 390, 512, 122);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Vermilion-red cab/tank panels, gold pinstripes & number plate
  const g3 = g.createLinearGradient(0, 512, 0, 1024);
  g3.addColorStop(0, '#C82B22');
  g3.addColorStop(0.55, '#9F1E18');
  g3.addColorStop(1, '#681210');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = '#F5C754';
  g.lineWidth = 10;
  g.strokeRect(22, 534, 468, 468);
  g.strokeStyle = '#1D222B';
  g.lineWidth = 4;
  g.strokeRect(38, 550, 436, 436);
  // Dark circular brass-rimmed spectacle plate
  g.fillStyle = '#0F1824';
  g.beginPath(); g.arc(256, 676, 56, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#F2C14E';
  g.lineWidth = 9;
  g.stroke();
  // Oval gold number '1' builder plate
  g.fillStyle = '#1F140A';
  g.beginPath(); g.ellipse(256, 868, 96, 56, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#F7CA5E';
  g.lineWidth = 7;
  g.stroke();
  g.fillStyle = '#FFE392';
  g.font = '900 54px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('1', 256, 870);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Dark iron chassis + crimson spoked wheels
  g.fillStyle = '#252A33';
  g.fillRect(512, 512, 512, 512);
  // Spoked crimson wheel graphic in center of Q4
  const wx = 768, wy = 768;
  g.fillStyle = '#8F1E18';
  g.beginPath(); g.arc(wx, wy, 200, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#C9D2DF';
  g.lineWidth = 26;
  g.stroke();
  g.strokeStyle = '#38100E';
  g.lineWidth = 10;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx + Math.cos(a) * 184, wy + Math.sin(a) * 184); g.stroke();
  }
  g.fillStyle = '#D99E2C';
  g.beginPath(); g.arc(wx, wy, 48, 0, Math.PI * 2); g.fill();
  return c;
}

export const MEIJI_LOCO_ARTIFACT: ArtifactSpec = {
  id: 'meiji_loco',
  polityId: 'meiji_e5',
  era: 5,
  name: '明治新橋一號蒸氣火車頭',
  eraTag: 'ERA 5 · 1872 CE · 東京新橋－橫濱鐵道',
  icon: '🚂',
  material: '鉚釘鑄鐵鍋爐 × 拋光黃銅煙囪 × 紅漆輪組',
  desc: '1872 年（明治五年）通車嘅新橋至橫濱鐵道首代英國製 150 形蒸氣機車（俗稱「一號機關車」），標誌日本由鎖國幕府全速駛入蒸氣工業化新時代。',
  camZDone: -5.10,
  camZWork: -5.90,
  build() {
    const roofBack = {
      thick: 0.026,
      metal: 0.65,
      uvFn: (u: number, v: number): [number, number] => [0.02 + u * 0.42, 0.54 + v * 0.40]
    };

    const ironUV: [number, number, number, number] = [0.51, 0.01, 0.60, 0.14];
    const redUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const brassUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];

    // 1. Cast-iron chassis, buffer beams & 3 pairs of red coupled wheels
    const sChassis = createMeshBuilder();
    sChassis.addBox(-1.02, 1.04, -0.34, -0.18, -0.30, 0.30, { all: ironUV }, [1, 1, 1], 0.72);
    // Front & rear crimson buffer beams
    sChassis.addBox(-1.08, -1.00, -0.36, -0.16, -0.44, 0.44, { all: redUV }, [1, 1, 1], 0.55);
    sChassis.addBox(1.02, 1.10, -0.36, -0.16, -0.44, 0.44, { all: redUV }, [1, 1, 1], 0.55);
    // Twin buffers front & back
    [-1.12, 1.14].forEach((bx) => {
      [-0.28, 0.28].forEach((bz) => {
        sChassis.addTaperedTube([[bx > 0 ? 1.08 : -1.06, -0.26, bz], [bx, -0.26, bz]], [0.042, 0.058], 10, () => [0.76, 0.26], [0.85, 0.88, 0.92], 0.90, 5);
      });
    });
    // 3 pairs of coupled driving wheels
    [-0.62, -0.02, 0.58].forEach((wx, idx) => {
      const wr = idx === 0 ? 0.175 : 0.235;
      const wy = -0.48 + wr;
      ([-0.34, 0.34] as const).forEach((wz) => {
        sChassis.addTaperedTube(
          [[wx, wy, wz - 0.045], [wx, wy, wz + 0.045]],
          [wr, wr],
          18,
          (u, v) => [0.52 + u * 0.46, 0.02 + v * 0.46],
          [1, 1, 1],
          0.72,
          5
        );
        // Wheel hub
        sChassis.addEllipsoid(wx, wy, wz + (wz > 0 ? 0.042 : -0.042), 0.06, 0.06, 0.022, 10, 8, () => [0.75, 0.75], [1, 1, 1], 0.92, 5);
      });
    });
    // Coupling rods connecting middle & rear driving wheels
    ([-0.40, 0.40] as const).forEach((rz) => {
      sChassis.addBox(-0.62, 0.58, -0.34, -0.29, rz - 0.014, rz + 0.014, { all: brassUV }, [0.92, 0.92, 0.95], 0.92, false);
    });

    // 2. Riveted glossy black horizontal boiler + smokebox door + brass headlamp
    const sBoiler = createMeshBuilder();
    sBoiler.addTaperedTube(
      [
        [-0.94, 0.09, 0],
        [-0.64, 0.09, 0],
        [-0.30, 0.09, 0],
        [0.02, 0.09, 0],
        [0.34, 0.09, 0]
      ],
      [0.275, 0.285, 0.285, 0.285, 0.285],
      20,
      (u, v) => [0.02 + v * 0.46, 0.52 + u * 0.46],
      [1, 1, 1],
      0.78,
      4
    );
    // Front smokebox door convex cap
    sBoiler.addEllipsoid(-0.95, 0.09, 0, 0.08, 0.25, 0.25, 16, 12, (u, v) => [0.06 + u * 0.28, 0.56 + v * 0.38], [0.22, 0.25, 0.30], 0.80, 5);
    // Central dart locking handle
    sBoiler.addTaperedTube([[-1.04, 0.09, 0], [-1.00, 0.09, 0]], [0.028, 0.028], 8, () => [0.75, 0.75], [1, 1, 1], 0.95, 5);
    // Brass front headlamp
    sBoiler.addBox(-1.02, -0.88, -0.14, 0.03, -0.075, 0.075, { all: brassUV }, [1, 1, 1], 0.94);

    // 3. Tall flared brass-rimmed smokestack + gleaming steam dome + safety valve
    const sStack = createMeshBuilder();
    sStack.addTaperedTube(
      [
        [-0.74, 0.28, 0],
        [-0.74, 0.46, 0],
        [-0.74, 0.72, 0],
        [-0.74, 0.88, 0],
        [-0.74, 0.94, 0]
      ],
      [0.125, 0.088, 0.080, 0.112, 0.132],
      16,
      (u, v) => v > 0.72 ? [0.54 + u * 0.40, 0.54 + v * 0.40] : [0.06 + u * 0.30, 0.56 + v * 0.34],
      [1, 1, 1],
      0.86,
      4
    );
    // Gleaming hemispherical brass steam dome
    sStack.addEllipsoid(-0.14, 0.36, 0, 0.155, 0.205, 0.155, 16, 12, (u, v) => [0.52 + u * 0.44, 0.52 + v * 0.44], [1, 1, 1], 0.96, 4);
    // Safety valve / brass whistle column
    sStack.addTaperedTube([[0.18, 0.34, 0], [0.18, 0.56, 0]], [0.052, 0.040], 10, (u, v) => [0.54 + u * 0.40, 0.54 + v * 0.40], [1, 1, 1], 0.95, 5);

    // 4. Twin Meiji vermilion-and-gold side water tanks
    const sTanks = createMeshBuilder();
    ([-1, 1] as const).forEach((side) => {
      const z0 = side > 0 ? 0.25 : -0.44;
      const z1 = side > 0 ? 0.44 : -0.25;
      sTanks.addBox(-0.56, 0.34, -0.18, 0.19, z0, z1, { all: redUV }, [1, 1, 1], 0.58);
      // Brass handrail running along top edge
      sTanks.addTaperedTube(
        [[-0.52, 0.22, side * 0.36], [0.30, 0.22, side * 0.36]],
        [0.015, 0.015],
        8,
        () => [0.75, 0.75],
        [1, 1, 1],
        0.95,
        5
      );
    });

    // 5. Rear driver's cab with arched roof & coal bunker
    const sCab = createMeshBuilder();
    // Cab base / rear bunker
    sCab.addBox(0.32, 1.04, -0.18, 0.26, -0.44, 0.44, { all: redUV }, [1, 1, 1], 0.56);
    // Front spectacle bulkhead wall
    sCab.addBox(0.32, 0.40, 0.26, 0.76, -0.42, 0.42, { front: redUV, back: redUV, side: ironUV, top: ironUV, bot: ironUV }, [1, 1, 1], 0.62);
    // Rear cab wall & corner pillars
    sCab.addBox(0.96, 1.04, 0.26, 0.76, -0.42, 0.42, { all: redUV }, [1, 1, 1], 0.56);
    ([-0.40, 0.40] as const).forEach((pz) => {
      sCab.addBox(0.64, 0.70, 0.26, 0.76, pz - 0.025, pz + 0.025, { all: brassUV }, [1, 1, 1], 0.88, false);
    });
    // Curved arched iron cab roof
    sCab.addSurface(
      10,
      14,
      (u, v) => {
        const x = 0.26 + u * 0.82;
        const z = (v - 0.5) * 0.96;
        const y = 0.75 + Math.cos((v - 0.5) * Math.PI) * 0.14;
        return [x, y, z];
      },
      (u, v) => [0.06 + u * 0.32, 0.56 + v * 0.32],
      [0.24, 0.27, 0.32],
      0.72,
      4,
      roofBack,
      false
    );

    return {
      texCanvas: createMeijiLocoTextureAtlas(),
      pieces: [
        { id: 'chassis', label: '① 鑄鐵底盤、緩衝器與聯動輪組', initYaw: 1, initPitch: 0, ...sChassis.finish() },
        { id: 'boiler', label: '② 鉚釘黑色臥式蒸氣鍋爐', initYaw: 2, initPitch: 1, ...sBoiler.finish() },
        { id: 'stack_dome', label: '③ 黃銅高煙囪與圓頂蒸氣包', initYaw: 3, initPitch: 1, ...sStack.finish() },
        { id: 'tanks', label: '④ 兩側水箱與「一號」金字銘牌', initYaw: 1, initPitch: 2, ...sTanks.finish() },
        { id: 'cab', label: '⑤ 紅黑漆面駕駛室與弧形鐵頂', initYaw: 2, initPitch: 1, ...sCab.finish() }
      ]
    };
  }
};
