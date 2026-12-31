import { createMeshBuilder } from '../../engine/artifact3d';
import type { ArtifactSpec } from '../../types';

function createOlivettiP101Atlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;

  // Q1 (top-left, UV u:0..0.5 v:0.5..1.0): Iconic Mario Bellini sloped warm-ivory & anodized grey aluminum body
  const g1 = g.createLinearGradient(0, 0, 512, 512);
  g1.addColorStop(0, '#F0ECE0');
  g1.addColorStop(0.6, '#DFD9C8');
  g1.addColorStop(1, '#BFB8A6');
  g.fillStyle = g1;
  g.fillRect(0, 0, 512, 512);
  // Subtle cooling louver lines
  g.fillStyle = 'rgba(42,46,52,0.45)';
  for (let y = 36; y < 148; y += 22) {
    g.fillRect(48, y, 416, 8);
  }
  g.strokeStyle = '#6C685E';
  g.lineWidth = 6;
  g.strokeRect(18, 18, 476, 476);

  // Q2 (top-right, UV u:0.5..1.0 v:0.5..1.0): Charcoal keypad bay with ivory numeric & teal/coral function keys
  g.fillStyle = '#2A2D32';
  g.fillRect(512, 0, 512, 512);
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 5; col++) {
      const kx = 544 + col * 92;
      const ky = 48 + r * 108;
      g.fillStyle = col === 4 ? '#C44234' : col === 3 ? '#2B7268' : '#EDE8D8';
      g.beginPath();
      g.roundRect(kx, ky, 72, 76, 10);
      g.fill();
      g.strokeStyle = '#14161A';
      g.lineWidth = 4;
      g.stroke();
    }
  }

  // Q3 (bottom-left, UV u:0..0.5 v:0..0.5): White printer paper roll with dark numeric print lines & magnetic card
  g.fillStyle = '#F7F3E8';
  g.fillRect(0, 512, 512, 260);
  g.fillStyle = '#2B3038';
  for (let y = 542; y < 746; y += 34) {
    g.fillRect(48, y, 280, 10);
    g.fillRect(360, y, 96, 10);
  }
  // Bottom half: Dark maroon/charcoal magnetic program card strip
  g.fillStyle = '#382A2E';
  g.fillRect(0, 772, 512, 252);
  g.fillStyle = '#1D181A';
  g.fillRect(0, 860, 512, 68);
  g.fillStyle = '#DFD6C0';
  g.fillRect(32, 796, 448, 36);

  // Q4 (bottom-right, UV u:0.5..1.0 v:0..0.5): Early discrete transistor PCB (emerald/olive phenolic + brushed aluminum badge)
  g.fillStyle = '#244A36';
  g.fillRect(512, 512, 512, 512);
  g.strokeStyle = '#C9A44E';
  g.lineWidth = 4;
  for (let x = 544; x < 1000; x += 48) {
    g.beginPath(); g.moveTo(x, 524); g.lineTo(x, 1004); g.stroke();
  }
  for (let y = 544; y < 1000; y += 48) {
    g.beginPath(); g.moveTo(524, y); g.lineTo(1004, y); g.stroke();
  }
  return c;
}

export const OLIVETTI_P101_ARTIFACT: ArtifactSpec = {
  id: 'olivetti_p101',
  polityId: 'it_e6',
  era: 6,
  name: 'Olivetti Programma 101 桌上電腦',
  eraTag: 'ERA 6 · 1965 CE · 意大利伊夫雷亞奧利維蒂工坊',
  icon: '🖥️',
  material: '馬里奧·貝里尼流線鋁合金殼 × 磁卡程式插槽 × 條形列印機',
  desc: '1965 年由意大利工程師皮耶羅托與設計大師貝里尼聯手打造，被公認為世界首批商業化「桌上型可編程個人電腦」：毋須佔用整間機房，插上磁卡即可運行程式並印出數據，連美國太空總署 NASA 都採購輔助阿波羅十一號登月運算！',
  camZDone: -4.95,
  camZWork: -5.75,
  build() {
    const shellUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.52 + v * 0.46];
    const shellRect: [number, number, number, number] = [0.03, 0.53, 0.47, 0.97];
    const keysRect: [number, number, number, number] = [0.53, 0.53, 0.97, 0.97];
    const tapeUV = (u: number, v: number): [number, number] => [0.02 + u * 0.46, 0.27 + v * 0.22];
    const cardRect: [number, number, number, number] = [0.03, 0.03, 0.47, 0.22];
    const pcbRect: [number, number, number, number] = [0.53, 0.03, 0.97, 0.47];
    const metalUV = (): [number, number] => [0.25, 0.75];

    // 1. Sloped Mario Bellini sculpted aluminum chassis shell
    const sChassis = createMeshBuilder();
    sChassis.addBox(-0.74, 0.74, -0.36, -0.18, -0.68, 0.68, { all: shellRect }, [1, 1, 1], 0.42, true);
    // Sloped upper rear deck housing printer & logic
    sChassis.addSurface(
      6,
      10,
      (u, v) => {
        const x = -0.74 + u * 1.48;
        const z = -0.68 + v * 0.88;
        const y = 0.22 - v * 0.28;
        return [x, y, z];
      },
      shellUV,
      [1, 1, 1],
      0.46,
      4,
      { thick: 0.08, metal: 0.42, uvFn: shellUV },
      false
    );
    // Side walls closing upper wedge
    ([-0.74, 0.74] as const).forEach((sx) => {
      sChassis.addBox(sx - 0.03, sx + 0.03, -0.18, 0.16, -0.68, 0.14, { all: shellRect }, [1, 1, 1], 0.44, false);
    });

    // 2. Angled charcoal numeric & function keypad bay on front deck
    const sKeypad = createMeshBuilder();
    sKeypad.addBox(-0.66, 0.44, -0.18, -0.10, 0.16, 0.64, { all: keysRect }, [1, 1, 1], 0.34, true);
    // Sculpted tactile stepped key rows
    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 5; col++) {
        const kx = -0.56 + col * 0.22;
        const kz = 0.24 + r * 0.14;
        const kCol: [number, number, number] = col === 4 ? [0.85, 0.32, 0.26] : col === 3 ? [0.24, 0.56, 0.50] : [0.94, 0.92, 0.86];
        sKeypad.addBox(kx - 0.06, kx + 0.06, -0.10, -0.04, kz - 0.045, kz + 0.045, { all: [0.04, 0.54, 0.46, 0.96] }, kCol, 0.24, true);
      }
    }

    // 3. Built-in drum printer cover & curling printed paper tape
    const sPrinter = createMeshBuilder();
    sPrinter.addBox(-0.64, -0.08, 0.04, 0.26, -0.58, -0.10, { all: [0.54, 0.54, 0.96, 0.96] }, [0.35, 0.38, 0.42], 0.48, true);
    // Emerging curved numeric paper tape roll
    sPrinter.addSurface(
      10,
      8,
      (u, v) => {
        const x = -0.52 + u * 0.32;
        const y = 0.22 + Math.sin(v * Math.PI * 0.85) * 0.34;
        const z = -0.34 + v * 0.44;
        return [x, y, z];
      },
      tapeUV,
      [1, 1, 1],
      0.14,
      4,
      { thick: 0.016, metal: 0.12, uvFn: tapeUV },
      false
    );

    // 4. Magnetic program card reader slot & protruding magnetic card
    const sMagCard = createMeshBuilder();
    // Card reader bezel on right side of front deck
    sMagCard.addBox(0.46, 0.70, -0.18, -0.04, -0.08, 0.62, { all: [0.54, 0.54, 0.96, 0.96] }, [0.24, 0.26, 0.30], 0.44, true);
    // Slender magnetic program card sliding out of reader slot
    sMagCard.addBox(0.49, 0.67, -0.06, -0.03, 0.32, 0.86, { all: cardRect }, [1, 1, 1], 0.28, true);

    // 5. Internal discrete-transistor logic PCB & brushed aluminum badge
    const sLogic = createMeshBuilder();
    sLogic.addBox(-0.58, 0.58, -0.44, -0.36, -0.58, 0.56, { all: pcbRect }, [1, 1, 1], 0.48, true);
    // Row of discrete metallic transistor cans on logic board
    for (let i = -2; i <= 2; i++) {
      sLogic.addTaperedTube([[i * 0.20, -0.36, -0.22], [i * 0.20, -0.22, -0.22]], [0.044, 0.044], 10, metalUV, [0.85, 0.88, 0.94], 0.90, 5);
      sLogic.addTaperedTube([[i * 0.20, -0.36, 0.06], [i * 0.20, -0.24, 0.06]], [0.038, 0.038], 10, metalUV, [0.25, 0.48, 0.76], 0.72, 5);
    }

    return {
      texCanvas: createOlivettiP101Atlas(),
      pieces: [
        { id: 'sloped_chassis', label: '① 貝里尼流線鋁合金斜坡主機殼', initYaw: 1, initPitch: 0, ...sChassis.finish() },
        { id: 'numeric_keypad', label: '② 復古機械數字與運算按鍵盤', initYaw: 2, initPitch: 1, ...sKeypad.finish() },
        { id: 'printer_deck', label: '③ 內建滾筒列印機與數據紙捲', initYaw: 3, initPitch: 1, ...sPrinter.finish() },
        { id: 'magnetic_card_slot', label: '④ 磁條程式卡讀寫槽與可攜磁卡', initYaw: 1, initPitch: 2, ...sMagCard.finish() },
        { id: 'logic_board', label: '⑤ 早期電晶體邏輯運算主底板', initYaw: 2, initPitch: 1, ...sLogic.finish() }
      ]
    };
  }
};
