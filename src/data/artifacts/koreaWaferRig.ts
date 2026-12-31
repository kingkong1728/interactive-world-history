import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createKoreaWaferTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 198306;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Iridescent silicon wafer die grid
  const rg1 = g.createRadialGradient(256, 256, 16, 256, 256, 256);
  rg1.addColorStop(0, '#58B4D8');
  rg1.addColorStop(0.42, '#2B4E84');
  rg1.addColorStop(0.76, '#483476');
  rg1.addColorStop(1, '#1A243C');
  g.fillStyle = rg1;
  g.fillRect(0, 0, 512, 512);
  // Crisp micro-die grid lines & rainbow diffraction chips
  for (let y = 16; y < 496; y += 28) {
    for (let x = 16; x < 496; x += 28) {
      const k = (x + y) % 56;
      g.fillStyle = k === 0 ? 'rgba(130,225,255,0.28)' : 'rgba(180,150,255,0.16)';
      g.fillRect(x + 2, y + 2, 22, 22);
    }
  }
  g.strokeStyle = 'rgba(220,242,255,0.45)';
  g.lineWidth = 2;
  for (let i = 16; i <= 496; i += 28) {
    g.beginPath(); g.moveTo(i, 12); g.lineTo(i, 500); g.stroke();
    g.beginPath(); g.moveTo(12, i); g.lineTo(500, i); g.stroke();
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Brushed aerospace cleanroom anodized aluminum
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#EAEFF5');
  g2.addColorStop(0.5, '#C0C8D4');
  g2.addColorStop(1, '#7D8798');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  for (let y = 4; y < 512; y += 8) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(40,52,68,0.10)';
    g.fillRect(512, y, 512, 3);
  }
  g.strokeStyle = '#384252';
  g.lineWidth = 6;
  g.strokeRect(528, 16, 480, 480);

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Electrostatic vacuum chuck rings & gold traces
  g.fillStyle = '#202632';
  g.fillRect(0, 512, 512, 512);
  [72, 128, 184, 232].forEach((r) => {
    g.strokeStyle = '#E8B848';
    g.lineWidth = 6;
    g.beginPath(); g.arc(256, 768, r, 0, Math.PI * 2); g.stroke();
  });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.strokeStyle = '#D9A434';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(256 + Math.cos(a) * 40, 768 + Math.sin(a) * 40);
    g.lineTo(256 + Math.cos(a) * 232, 768 + Math.sin(a) * 232);
    g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Deep-UV quartz optical lens & gold probe bar
  const rg4 = g.createRadialGradient(768, 768, 18, 768, 768, 240);
  rg4.addColorStop(0, '#E8FBFF');
  rg4.addColorStop(0.45, '#6C9CE8');
  rg4.addColorStop(0.85, '#3E2A82');
  rg4.addColorStop(1, '#121830');
  g.fillStyle = rg4;
  g.fillRect(512, 512, 512, 512);
  g.fillStyle = '#E8B844';
  g.fillRect(512, 920, 512, 104);
  return c;
}

export const KOREA_WAFER_RIG_ARTIFACT: ArtifactSpec = {
  id: 'korea_wafer_rig',
  polityId: 'kr_e6',
  era: 6,
  name: '韓國半導體光刻晶圓台',
  eraTag: 'ERA 6 · 1990s–當代 · 韓國京畿道半導體無塵室',
  icon: '💾',
  material: '航空鋁合金氣浮基座 × 十二吋單晶矽晶圓 × 深紫外光刻物鏡柱',
  desc: '韓國由代工逆襲成為全球記憶體核心嘅無塵室精微平台：靜電真空吸盤承載佈滿數千顆微米級電路晶粒嘅十二吋鏡面單晶矽晶圓，配合深紫外光學鏡柱與精密機械臂完成奈米級曝光檢測。',
  camZDone: -4.95,
  camZWork: -5.75,
  build() {
    const waferUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.23, 0.75 + Math.sin(a) * v * 0.23];
    };
    const alumUV: [number, number, number, number] = [0.52, 0.52, 0.98, 0.98];
    const alumFn = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const chuckUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.25 + Math.cos(a) * v * 0.23, 0.25 + Math.sin(a) * v * 0.23];
    };
    const lensUV = (u: number, v: number): [number, number] => {
      const a = u * Math.PI * 2;
      return [0.75 + Math.cos(a) * v * 0.19, 0.28 + Math.sin(a) * v * 0.19];
    };
    const goldFn = (): [number, number] => [0.75, 0.05];

    // 1. Aerospace aluminum vibration-damped base & precision X-Y slide rails
    const sBase = createMeshBuilder();
    sBase.addBox(-0.88, 0.88, -0.84, -0.68, -0.64, 0.64, { all: alumUV }, [1, 1, 1], 0.82);
    // Corner air-bearing damper feet
    [[-0.74, -0.52], [0.74, -0.52], [-0.74, 0.52], [0.74, 0.52]].forEach(([fx, fz]) => {
      sBase.addTaperedTube([[fx, -0.94, fz], [fx, -0.84, fz]], [0.10, 0.08], 12, alumFn, [0.4, 0.45, 0.52], 0.78, 5);
    });
    // Twin X-axis linear guide rails
    ([-0.44, 0.44] as const).forEach((rz) => {
      sBase.addBox(-0.78, 0.78, -0.68, -0.60, rz - 0.05, rz + 0.05, { all: alumUV }, [1, 1, 1], 0.90);
    });

    // 2. Electrostatic vacuum rotary chuck platter & gold alignment pins
    const sChuck = createMeshBuilder();
    sChuck.addTaperedTube([[0, -0.60, 0], [0, -0.44, 0]], [0.42, 0.56], 24, alumFn, [1, 1, 1], 0.86, 4);
    sChuck.addSurface(
      10,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = v * 0.62;
        return [Math.cos(a) * r, -0.42, Math.sin(a) * r];
      },
      chuckUV,
      [1, 1, 1],
      0.84,
      6,
      { thick: 0.036, metal: 0.82, uvFn: chuckUV },
      true
    );
    // 3 gold wafer alignment pins around rim
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.3;
      sChuck.addTaperedTube([[Math.cos(a) * 0.59, -0.42, Math.sin(a) * 0.59], [Math.cos(a) * 0.59, -0.32, Math.sin(a) * 0.59]], [0.022, 0.018], 8, goldFn, [1, 1, 1], 0.96, 5);
    }

    // 3. 300mm (12-inch) iridescent patterned monocrystalline silicon wafer disc
    const sWafer = createMeshBuilder();
    sWafer.addSurface(
      12,
      36,
      (u, v) => {
        const a = u * Math.PI * 2;
        // Slight flat notch at front
        const notch = Math.abs(Math.sin(a - Math.PI * 0.5)) < 0.08 && Math.sin(a) > 0 ? 0.94 : 1.0;
        const r = v * 0.56 * notch;
        return [Math.cos(a) * r, -0.34, Math.sin(a) * r];
      },
      waferUV,
      [1, 1, 1],
      0.95,
      6,
      { thick: 0.020, metal: 0.90, uvFn: waferUV },
      true
    );

    // 4. Deep-UV lithography optical projection lens column & gantry bridge
    const sOptics = createMeshBuilder();
    // Rear gantry support stanchions & overhead bridge
    ([-0.74, 0.74] as const).forEach((gx) => {
      sOptics.addBox(gx - 0.07, gx + 0.07, -0.68, 0.76, -0.52, -0.34, { all: alumUV }, [1, 1, 1], 0.84);
    });
    sOptics.addBox(-0.82, 0.82, 0.66, 0.82, -0.54, 0.14, { all: alumUV }, [1, 1, 1], 0.86);
    // Stepped deep-UV cylindrical lens barrel descending toward wafer
    sOptics.addTaperedTube(
      [[0, 0.82, 0], [0, 0.54, 0], [0, 0.24, 0], [0, -0.02, 0]],
      [0.24, 0.22, 0.17, 0.12],
      20,
      alumFn,
      [1, 1, 1],
      0.90,
      4
    );
    // Glowing blue-violet UV projection objective glass at bottom of barrel
    sOptics.addEllipsoid(0, -0.04, 0, 0.105, 0.045, 0.105, 16, 10, lensUV, [1, 1, 1], 0.94, 5);

    // 5. Twin-axis cleanroom robotic wafer-transfer arm & gold inspection probe head
    const sRobot = createMeshBuilder();
    sRobot.addTaperedTube([[0.68, -0.68, 0.44], [0.68, -0.22, 0.44]], [0.068, 0.056], 12, alumFn, [1, 1, 1], 0.88, 5);
    sRobot.addTaperedTube(
      [[0.68, -0.24, 0.44], [0.46, -0.20, 0.36], [0.22, -0.24, 0.22]],
      [0.036, 0.032, 0.024],
      10,
      alumFn,
      [1, 1, 1],
      0.90,
      5
    );
    // Gold micro-probe inspection tip hovering near wafer die
    sRobot.addBox(0.10, 0.28, -0.28, -0.21, 0.16, 0.28, { all: [0.52, 0.02, 0.98, 0.10] }, [1, 1, 1], 0.95);
    sRobot.addTaperedTube([[0.16, -0.28, 0.22], [0.10, -0.33, 0.18]], [0.014, 0.004], 6, goldFn, [1, 1, 1], 0.96, 5);

    return {
      texCanvas: createKoreaWaferTextureAtlas(),
      pieces: [
        { id: 'chuck_base', label: '① 航空鋁氣浮防震底座與精密滑軌', initYaw: 1, initPitch: 0, ...sBase.finish() },
        { id: 'vacuum_platter', label: '② 靜電真空旋轉吸盤與對準金針', initYaw: 2, initPitch: 1, ...sChuck.finish() },
        { id: 'silicon_wafer', label: '③ 十二吋虹彩微電路單晶矽晶圓', initYaw: 3, initPitch: 1, ...sWafer.finish() },
        { id: 'optical_lens', label: '④ 龍門橋架與深紫外光學物鏡柱', initYaw: 1, initPitch: 2, ...sOptics.finish() },
        { id: 'robot_arm', label: '⑤ 無塵室雙軸機械臂與金線探針頭', initYaw: 2, initPitch: 1, ...sRobot.finish() }
      ]
    };
  }
};
