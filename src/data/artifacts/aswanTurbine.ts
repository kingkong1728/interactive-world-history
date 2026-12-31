import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createAswanTurbineTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  let seed = 197001;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Brushed stainless steel Francis runner blades
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#F0F5FA');
  g1.addColorStop(0.5, '#BCC6D4');
  g1.addColorStop(1, '#6C7686');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  for (let y = 6; y < 512; y += 10) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(30,42,58,0.10)';
    g.fillRect(0, y, 512, 4);
  }

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Industrial Nile-blue painted cast steel spiral scroll casing
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#4E82A8');
  g2.addColorStop(0.55, '#2E587A');
  g2.addColorStop(1, '#1A344B');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = 'rgba(220,240,255,0.22)';
  g.lineWidth = 5;
  for (let x = 540; x < 1000; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Wound copper synchronous generator coils & brass bearings
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#F4AC7C');
  g3.addColorStop(0.5, '#C86E38');
  g3.addColorStop(1, '#783416');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  for (let y = 524; y < 1024; y += 16) {
    g.strokeStyle = 'rgba(50,18,6,0.35)';
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Aswan rose-granite dam concrete & brass plaque
  g.fillStyle = '#9C7E6A';
  g.fillRect(512, 512, 512, 256);
  for (let i = 0; i < 240; i++) {
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,235,220,0.14)' : 'rgba(42,26,18,0.16)';
    g.fillRect(512 + rnd() * 512, 512 + rnd() * 256, 8, 8);
  }
  g.fillStyle = '#D9A438';
  g.fillRect(512, 768, 512, 256);
  g.strokeStyle = '#523208';
  g.lineWidth = 10;
  g.strokeRect(528, 784, 480, 224);
  g.fillStyle = '#2B1B06';
  g.font = '700 40px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('ASWAN · 2.1 GW', 768, 896);
  return c;
}

export const ASWAN_TURBINE_ARTIFACT: ArtifactSpec = {
  id: 'aswan_turbine',
  polityId: 'eg_e6',
  era: 6,
  name: '阿斯旺高壩混流式水輪機',
  eraTag: 'ERA 6 · 1970 CE · 埃及阿斯旺高壩水電站',
  icon: '⚡',
  material: '不鏽鋼雙曲度葉輪 × 尼羅藍鑄鋼蝸殼 × 紫銅同步發電機組',
  desc: '1970 年全面竣工嘅阿斯旺高壩心臟機組：尼羅河巨量蓄水沿鑄鋼蝸殼螺旋衝入十六葉片混流式葉輪，推動頂部紫銅繞組同步發電機產生高達二點一吉瓦潔淨電力，點亮現代埃及城鄉。',
  camZDone: -4.95,
  camZWork: -5.75,
  build() {
    const steelUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const casingUV = (u: number, v: number): [number, number] => [0.52 + u * 0.46, 0.52 + v * 0.46];
    const copperUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.02 + v * 0.46];
    const graniteUV: [number, number, number, number] = [0.52, 0.26, 0.98, 0.48];
    const plaqueUV: [number, number, number, number] = [0.54, 0.02, 0.96, 0.22];
    const brassFn = (u: number, v: number): [number, number] => [0.54 + u * 0.42, 0.02 + v * 0.20];

    const bladeBack = { thick: 0.022, metal: 0.90, uvFn: steelUV };

    // 1. Aswan rose-granite powerhouse draft tube plinth & brass nameplate
    const sBase = createMeshBuilder();
    sBase.addBox(-0.88, 0.88, -0.96, -0.78, -0.58, 0.58, { all: graniteUV }, [1, 1, 1], 0.24);
    sBase.addBox(-0.44, 0.44, -0.93, -0.81, 0.56, 0.61, { front: plaqueUV, back: plaqueUV, side: graniteUV, top: graniteUV, bot: graniteUV }, [1, 1, 1], 0.90, false);
    // Flared draft tube discharge cone beneath runner
    sBase.addTaperedTube([[0, -0.78, 0], [0, -0.34, 0]], [0.52, 0.34], 22, steelUV, [1, 1, 1], 0.78, 4);

    // 2. Cutaway Nile-blue spiral scroll volute casing & guide wicket ring
    const sScroll = createMeshBuilder();
    // 250-degree cutaway spiral casing wrapping around turbine runner so blades stay visible in front!
    sScroll.addSurface(
      14,
      26,
      (u, v) => {
        const a = Math.PI * 0.72 + u * Math.PI * 1.48;
        const tubeA = v * Math.PI * 2;
        const majorR = 0.58 + u * 0.20;
        const minorR = 0.14 + u * 0.09;
        const r = majorR + Math.cos(tubeA) * minorR;
        const y = -0.06 + Math.sin(tubeA) * minorR;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
      },
      casingUV,
      [1, 1, 1],
      0.76,
      5,
      { thick: 0.028, metal: 0.72, uvFn: casingUV },
      true
    );
    // Inlet penstock mouth entering at back-left
    sScroll.addTaperedTube([[-0.98, -0.06, -0.36], [-0.58, -0.06, -0.36]], [0.22, 0.20], 16, casingUV, [1, 1, 1], 0.78, 5);

    // 3. 14-blade curved stainless-steel Francis turbine runner wheel
    const sRunner = createMeshBuilder();
    // Runner crown & lower shroud band
    sRunner.addTaperedTube([[0, 0.08, 0], [0, 0.20, 0]], [0.36, 0.22], 22, steelUV, [1, 1, 1], 0.94, 4);
    sRunner.addTaperedTube([[0, -0.26, 0], [0, -0.18, 0]], [0.44, 0.40], 22, steelUV, [1, 1, 1], 0.94, 5);
    // 10 curved hydrofoil blades arranged radially
    for (let b = 0; b < 10; b++) {
      const baseA = (b / 10) * Math.PI * 2;
      sRunner.addSurface(
        5,
        6,
        (u, v) => {
          const r = 0.18 + u * 0.24;
          const a = baseA + u * 0.55 - v * 0.35;
          const y = -0.22 + v * 0.34;
          return [Math.cos(a) * r, y, Math.sin(a) * r];
        },
        steelUV,
        [1, 1, 1],
        0.95,
        4,
        bladeBack,
        false
      );
    }

    // 4. Forged vertical steel main shaft & brass thrust bearing collar
    const sShaft = createMeshBuilder();
    sShaft.addTaperedTube([[0, -0.22, 0], [0, 0.58, 0]], [0.11, 0.10], 16, steelUV, [1, 1, 1], 0.95, 4);
    sShaft.addTaperedTube([[0, 0.26, 0], [0, 0.40, 0]], [0.22, 0.22], 18, brassFn, [1, 1, 1], 0.94, 5);

    // 5. Top copper-wound synchronous generator rotor & Nile-blue stator crown
    const sGen = createMeshBuilder();
    // Copper stator coil ring
    sGen.addTaperedTube([[0, 0.54, 0], [0, 0.80, 0]], [0.56, 0.56], 24, copperUV, [1, 1, 1], 0.90, 4);
    // Painted Nile-blue outer generator crown & top exciter dome
    sGen.addTaperedTube([[0, 0.78, 0], [0, 0.90, 0]], [0.62, 0.54], 24, casingUV, [1, 1, 1], 0.78, 5);
    sGen.addEllipsoid(0, 0.92, 0, 0.28, 0.11, 0.28, 18, 10, brassFn, [1, 1, 1], 0.92, 5);

    return {
      texCanvas: createAswanTurbineTextureAtlas(),
      pieces: [
        { id: 'draft_base', label: '① 花崗岩尾水管底座與銘牌', initYaw: 1, initPitch: 0, ...sBase.finish() },
        { id: 'spiral_casing', label: '② 尼羅藍半剖鑄鋼渦流引水殼', initYaw: 2, initPitch: 1, ...sScroll.finish() },
        { id: 'francis_runner', label: '③ 雙曲度不鏽鋼混流式葉輪轉子', initYaw: 3, initPitch: 1, ...sRunner.finish() },
        { id: 'main_shaft', label: '④ 鍛鋼主軸與黃銅止推軸承環', initYaw: 1, initPitch: 2, ...sShaft.finish() },
        { id: 'generator_crown', label: '⑤ 紫銅繞組同步發電機冠蓋', initYaw: 2, initPitch: 1, ...sGen.finish() }
      ]
    };
  }
};
