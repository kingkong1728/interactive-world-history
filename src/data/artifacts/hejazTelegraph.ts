import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createHejazTelegraphTextureAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Polished Anatolian walnut/mahogany base with brass crescent plaque
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#6B3E24');
  g1.addColorStop(0.5, '#4E2A16');
  g1.addColorStop(1, '#331A0C');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(220,174,116,0.20)';
  g.lineWidth = 3;
  for (let y = 12; y < 512; y += 16) {
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(170, y + 6, 340, y - 6, 512, y + 2);
    g.stroke();
  }
  // Engraved brass plaque trim
  g.strokeStyle = '#D9AA4E';
  g.lineWidth = 8;
  g.strokeRect(24, 24, 464, 464);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Copper electromagnetic wire windings & insulated terminal collars
  const g2 = g.createLinearGradient(512, 0, 1024, 512);
  g2.addColorStop(0, '#D97B48');
  g2.addColorStop(0.5, '#B35728');
  g2.addColorStop(1, '#783412');
  g.fillStyle = g2;
  g.fillRect(512, 0, 512, 512);
  g.strokeStyle = 'rgba(255,214,168,0.34)';
  g.lineWidth = 3;
  for (let y = 8; y < 512; y += 10) {
    g.beginPath(); g.moveTo(512, y); g.lineTo(1024, y); g.stroke();
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): Brushed brass Morse key mechanism & ebonite ivory knob
  const g3 = g.createLinearGradient(0, 512, 512, 1024);
  g3.addColorStop(0, '#F5D67A');
  g3.addColorStop(0.5, '#C99838');
  g3.addColorStop(1, '#855C18');
  g.fillStyle = g3;
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = 'rgba(255,248,210,0.28)';
  g.lineWidth = 2.5;
  for (let x = 16; x < 512; x += 22) {
    g.beginPath(); g.moveTo(x, 512); g.lineTo(x, 1024); g.stroke();
  }

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Cream paper Morse dispatch tape with inked dots & dashes
  g.fillStyle = '#F2E7CE';
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#9C8868';
  g.lineWidth = 4;
  g.strokeRect(524, 524, 488, 488);
  g.fillStyle = '#1E2842';
  for (let row = 0; row < 5; row++) {
    const ry = 588 + row * 84;
    let x = 556;
    for (let k = 0; k < 7; k++) {
      if ((row + k) % 2 === 0) {
        g.beginPath(); g.arc(x + 8, ry, 8, 0, Math.PI * 2); g.fill();
        x += 34;
      } else {
        g.fillRect(x, ry - 6, 36, 12);
        x += 58;
      }
    }
  }

  return c;
}

export const HEJAZ_TELEGRAPH_ARTIFACT: ArtifactSpec = {
  id: 'hejaz_telegraph',
  polityId: 'ottoman_e5',
  era: 5,
  name: '漢志鐵路莫爾斯電報機',
  eraTag: 'ERA 5 · 1900 – 1908 年 · 鄂圖曼大馬士革－麥地那鐵路局',
  icon: '📡',
  material: '安納托利亞胡桃木座 × 雙線圈銅電磁鐵 × 黃銅發報電鍵與紙帶機',
  desc: '鄂圖曼帝國喺修築大馬士革通往麥地那嘅「漢志鐵路」時，沿線同步架設電報銅線。車站站長靠呢部黃銅發報電鍵將車次調度同邊疆軍情瞬間傳返伊斯坦堡，將原本幾十日嘅沙漠騎行聯絡縮短到幾分鐘內完成。',
  camZDone: -4.50,
  camZWork: -5.35,
  build() {
    const woodUV: [number, number, number, number] = [0.02, 0.52, 0.48, 0.98];
    const coilUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.52 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const brassUV: [number, number, number, number] = [0.02, 0.02, 0.48, 0.48];
    const brassFn = (u: number, v: number): [number, number] => [
      0.02 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];
    const tapeUV = (u: number, v: number): [number, number] => [
      0.52 + Math.max(0, Math.min(1, u)) * 0.46,
      0.02 + Math.max(0, Math.min(1, v)) * 0.46
    ];

    // 1. Anatolian walnut insulated instrument base with brass corner feet & Ottoman plaque
    const pBase = createMeshBuilder();
    pBase.addBox(-0.84, 0.84, -0.44, -0.28, -0.52, 0.52, { all: woodUV }, [1, 1, 1], 0.24);
    pBase.addBox(-0.78, 0.78, -0.28, -0.22, -0.46, 0.46, { all: woodUV }, [1, 1, 1], 0.26);
    // Brass corner plates & binding posts
    [[-0.70, 0.36], [0.70, 0.36], [-0.70, -0.36], [0.70, -0.36]].forEach(([bx, bz]) => {
      pBase.addTaperedTube([[bx, -0.22, bz], [bx, -0.10, bz]], [0.036, 0.030], 10, brassFn, [0.98, 0.86, 0.48], 0.90, 4);
    });

    // 2. Twin copper-wound electromagnetic solenoid coils on iron yoke
    const pCoils = createMeshBuilder();
    pCoils.addBox(-0.46, -0.02, -0.22, -0.14, -0.22, 0.22, { all: brassUV }, [0.96, 0.82, 0.46], 0.88);
    [[-0.34, -0.08], [-0.14, 0.08]].forEach(([cx, cz]) => {
      pCoils.addTaperedTube(
        [[cx, -0.14, cz], [cx, 0.24, cz]],
        [0.095, 0.095],
        16,
        coilUV,
        [1, 0.92, 0.86],
        0.84,
        4
      );
      // Brass top coil caps
      pCoils.addEllipsoid(cx, 0.25, cz, 0.105, 0.025, 0.105, 14, 6, brassFn, [0.98, 0.86, 0.48], 0.90, 4);
    });

    // 3. Brass Morse tapping key lever & turned ebonite/ivory finger knob on front-right
    const pKey = createMeshBuilder();
    pKey.addBox(0.14, 0.56, -0.22, -0.16, 0.06, 0.34, { all: brassUV }, [0.98, 0.84, 0.46], 0.88);
    // Fulcrum trunnion pillar
    pKey.addBox(0.24, 0.34, -0.16, 0.02, 0.12, 0.28, { all: brassUV }, [0.98, 0.86, 0.48], 0.90);
    // Pivoting brass key bar extending forward
    pKey.addTaperedTube(
      [[0.16, -0.02, 0.20], [0.32, 0.00, 0.20], [0.64, 0.03, 0.20]],
      [0.028, 0.032, 0.024],
      10,
      brassFn,
      [0.98, 0.86, 0.48],
      0.92,
      4
    );
    // Finger knob (ebonite dark disc + brass collar)
    pKey.addEllipsoid(0.66, 0.07, 0.20, 0.095, 0.038, 0.095, 16, 8, () => [0.25, 0.75], [0.25, 0.22, 0.20], 0.35, 4);

    // 4. Brass inking armature bridge & clockwork register frame
    const pArmature = createMeshBuilder();
    // Vertical brass side plates housing the sounder/inker mechanism
    [-0.22, 0.18].forEach((sz) => {
      pArmature.addBox(-0.44, 0.06, -0.22, 0.42, sz - 0.025, sz + 0.025, { all: brassUV }, [0.98, 0.86, 0.48], 0.90);
    });
    // Pivoting sounder armature bar above coils
    pArmature.addTaperedTube(
      [[-0.38, 0.32, 0], [-0.14, 0.34, 0], [0.14, 0.30, 0]],
      [0.026, 0.030, 0.022],
      10,
      brassFn,
      [0.98, 0.86, 0.48],
      0.92,
      4
    );

    // 5. Paper Morse dispatch tape reel & printed dot-dash ribbon feed
    const pTape = createMeshBuilder();
    // Spool side flanges & paper core above bridge
    pTape.addSurface(
      4, 28,
      (u, v) => {
        const a = u * Math.PI * 2;
        const r = 0.08 + v * 0.22;
        return [-0.18 + Math.cos(a) * r, 0.56 + Math.sin(a) * r, -0.04];
      },
      brassFn,
      [0.98, 0.86, 0.48],
      0.90,
      4,
      { thick: 0.085, metal: 0.88, uvFn: brassUV ? brassFn : tapeUV },
      false
    );
    // Paper ribbon cascading down from spool through inker rollers
    pTape.addSurface(
      12, 4,
      (u, v) => {
        const z = (u - 0.5) * 0.09;
        const y = 0.50 - v * 0.64;
        const x = 0.02 + Math.sin(v * Math.PI * 1.4) * 0.14 + v * 0.36;
        return [x, y, z];
      },
      tapeUV,
      [1, 1, 1],
      0.16,
      3,
      { thick: 0.012, metal: 0.14, uvFn: tapeUV },
      false
    );

    return {
      texCanvas: createHejazTelegraphTextureAtlas(),
      pieces: [
        { id: 'walnut_base', label: '① 安納托利亞胡桃木絕緣機座', initYaw: 1, initPitch: 0, ...pBase.finish() },
        { id: 'electromagnet_coils', label: '② 雙銅線繞組電磁鐵芯組', initYaw: 2, initPitch: 1, ...pCoils.finish() },
        { id: 'morse_tapping_key', label: '③ 黃銅莫爾斯發報電鍵與手柄', initYaw: 3, initPitch: 1, ...pKey.finish() },
        { id: 'inker_armature_bridge', label: '④ 印碼槓桿臂與黃銅機架橋', initYaw: 1, initPitch: 2, ...pArmature.finish() },
        { id: 'paper_tape_reel', label: '⑤ 點劃電報紙帶卷軸與出紙帶', initYaw: 2, initPitch: 1, ...pTape.finish() }
      ]
    };
  }
};
