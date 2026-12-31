import { showToast, store } from '../state';
import type { ArtifactPieceMesh, ArtifactSpec } from '../types';

export interface BackSurfaceConfig {
  thick?: number;
  metal?: number;
  col?: [number, number, number];
  uvFn: (u: number, v: number) => [number, number];
}

export interface UVFaceMap {
  all?: [number, number, number, number];
  front?: [number, number, number, number];
  back?: [number, number, number, number];
  top?: [number, number, number, number];
  bot?: [number, number, number, number];
  side?: [number, number, number, number];
}

export interface MeshBuilder {
  addQuad: (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    d: [number, number, number],
    uvRect: [number, number, number, number],
    col?: [number, number, number],
    metal?: number,
    wire?: boolean
  ) => void;
  addSurface: (
    rows: number,
    cols: number,
    evalFn: (u: number, v: number) => [number, number, number],
    uvFn: (u: number, v: number) => [number, number],
    col?: [number, number, number],
    metal?: number,
    wireStep?: number,
    backCfg?: BackSurfaceConfig | null,
    flipNorm?: boolean
  ) => void;
  addEllipsoid: (
    cx: number, cy: number, cz: number,
    rx: number, ry: number, rz: number,
    segU: number, segV: number,
    uvFn: (u: number, v: number) => [number, number],
    col?: [number, number, number],
    metal?: number,
    wireStep?: number
  ) => void;
  addTaperedTube: (
    pts: [number, number, number][],
    radiiXY: (number | [number, number])[],
    segs: number,
    uvFn: (u: number, v: number) => [number, number],
    col?: [number, number, number],
    metal?: number,
    wireStep?: number
  ) => void;
  addBox: (
    x0: number, x1: number, y0: number, y1: number, z0: number, z1: number,
    uvFaces: UVFaceMap,
    col?: [number, number, number],
    metal?: number,
    wire?: boolean
  ) => void;
  finish: () => Omit<ArtifactPieceMesh, 'id' | 'label' | 'initYaw' | 'initPitch'>;
}

/**
 * Parametric UV-mapped 3D mesh builder with real shell thickness (zero Z-fighting).
 * Vertex layout (12 floats = 48 bytes): px,py,pz, nx,ny,nz, u,v, r,g,b, metal
 */
export function createMeshBuilder(): MeshBuilder {
  const verts: number[] = [];
  const lineVerts: number[] = [];
  let sx = 0, sy = 0, sz = 0, vc = 0;

  function pushVert(
    p: [number, number, number],
    n: [number, number, number],
    uv: [number, number],
    col: [number, number, number],
    metal: number
  ): void {
    verts.push(p[0], p[1], p[2], n[0], n[1], n[2], uv[0], uv[1], col[0], col[1], col[2], metal);
    sx += p[0]; sy += p[1]; sz += p[2]; vc++;
  }

  function pushTri(
    p0: [number, number, number], p1: [number, number, number], p2: [number, number, number],
    n0: [number, number, number], n1: [number, number, number], n2: [number, number, number],
    uv0: [number, number], uv1: [number, number], uv2: [number, number],
    col: [number, number, number], metal: number
  ): void {
    pushVert(p0, n0, uv0, col, metal);
    pushVert(p1, n1, uv1, col, metal);
    pushVert(p2, n2, uv2, col, metal);
  }

  function addQuad(
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    d: [number, number, number],
    uvRect: [number, number, number, number],
    col: [number, number, number] = [1, 1, 1],
    metal = 0.5,
    wire = true
  ): void {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    const n: [number, number, number] = [nx / l, ny / l, nz / l];
    const [u0, v0, u1, v1] = uvRect;
    pushTri(a, b, c, n, n, n, [u0, v0], [u1, v0], [u1, v1], col, metal);
    pushTri(a, c, d, n, n, n, [u0, v0], [u1, v1], [u0, v1], col, metal);
    if (wire) lineVerts.push(...a, ...b, ...b, ...c, ...c, ...d, ...d, ...a);
  }

  function addSurface(
    rows: number,
    cols: number,
    evalFn: (u: number, v: number) => [number, number, number],
    uvFn: (u: number, v: number) => [number, number],
    col: [number, number, number] = [1, 1, 1],
    metal = 0.7,
    wireStep = 3,
    backCfg: BackSurfaceConfig | null = null,
    flipNorm = false
  ): void {
    const grid: [number, number, number][][] = [];
    const uvs: [number, number][][] = [];
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      const row: [number, number, number][] = [];
      const uvRow: [number, number][] = [];
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        row.push(evalFn(u, v));
        uvRow.push(uvFn(u, v));
      }
      grid.push(row);
      uvs.push(uvRow);
    }
    const norms: [number, number, number][][] = [];
    for (let r = 0; r <= rows; r++) {
      const nrow: [number, number, number][] = [];
      for (let c = 0; c <= cols; c++) {
        const pL = grid[r][Math.max(0, c - 1)];
        const pR = grid[r][Math.min(cols, c + 1)];
        const pD = grid[Math.max(0, r - 1)][c];
        const pU = grid[Math.min(rows, r + 1)][c];
        const tx = pR[0] - pL[0], ty = pR[1] - pL[1], tz = pR[2] - pL[2];
        const bx = pU[0] - pD[0], by = pU[1] - pD[1], bz = pU[2] - pD[2];
        let nx = ty * bz - tz * by, ny = tz * bx - tx * bz, nz = tx * by - ty * bx;
        if (flipNorm) { nx = -nx; ny = -ny; nz = -nz; }
        const l = Math.hypot(nx, ny, nz) || 1;
        nrow.push([nx / l, ny / l, nz / l]);
      }
      norms.push(nrow);
    }

    let bGrid: [number, number, number][][] | null = null;
    let bUVs: [number, number][][] | null = null;
    if (backCfg) {
      bGrid = [];
      bUVs = [];
      const thick = backCfg.thick ?? 0.032;
      for (let r = 0; r <= rows; r++) {
        const brow: [number, number, number][] = [];
        const buvRow: [number, number][] = [];
        for (let c = 0; c <= cols; c++) {
          const p = grid[r][c], n = norms[r][c];
          brow.push([p[0] - n[0] * thick, p[1] - n[1] * thick, p[2] - n[2] * thick]);
          buvRow.push(backCfg.uvFn(c / cols, r / rows));
        }
        bGrid.push(brow);
        bUVs.push(buvRow);
      }
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p00 = grid[r][c], p10 = grid[r][c + 1], p11 = grid[r + 1][c + 1], p01 = grid[r + 1][c];
        const n00 = norms[r][c], n10 = norms[r][c + 1], n11 = norms[r + 1][c + 1], n01 = norms[r + 1][c];
        const t00 = uvs[r][c], t10 = uvs[r][c + 1], t11 = uvs[r + 1][c + 1], t01 = uvs[r + 1][c];
        if (!flipNorm) {
          pushTri(p00, p10, p11, n00, n10, n11, t00, t10, t11, col, metal);
          pushTri(p00, p11, p01, n00, n11, n01, t00, t11, t01, col, metal);
        } else {
          pushTri(p10, p00, p01, n10, n00, n01, t10, t00, t01, col, metal);
          pushTri(p10, p01, p11, n10, n01, n11, t10, t01, t11, col, metal);
        }
        if (bGrid && bUVs && backCfg) {
          const b00 = bGrid[r][c], b10 = bGrid[r][c + 1], b11 = bGrid[r + 1][c + 1], b01 = bGrid[r + 1][c];
          const in00: [number, number, number] = [-n00[0], -n00[1], -n00[2]];
          const in10: [number, number, number] = [-n10[0], -n10[1], -n10[2]];
          const in11: [number, number, number] = [-n11[0], -n11[1], -n11[2]];
          const in01: [number, number, number] = [-n01[0], -n01[1], -n01[2]];
          const bt00 = bUVs[r][c], bt10 = bUVs[r][c + 1], bt11 = bUVs[r + 1][c + 1], bt01 = bUVs[r + 1][c];
          const bCol: [number, number, number] = backCfg.col ?? [1, 1, 1];
          const bMet = backCfg.metal ?? 0.35;
          if (!flipNorm) {
            pushTri(b10, b00, b01, in10, in00, in01, bt10, bt00, bt01, bCol, bMet);
            pushTri(b10, b01, b11, in10, in01, in11, bt10, bt01, bt11, bCol, bMet);
          } else {
            pushTri(b00, b10, b11, in00, in10, in11, bt00, bt10, bt11, bCol, bMet);
            pushTri(b00, b11, b01, in00, in11, in01, bt00, bt11, bt01, bCol, bMet);
          }
          const rimUV: [number, number, number, number] = [bt00[0], bt00[1], bt00[0], bt00[1]];
          if (r === 0) addQuad(b00, b10, p10, p00, rimUV, bCol, 0.45, false);
          if (r === rows - 1) addQuad(p01, p11, b11, b01, rimUV, bCol, 0.45, false);
          if (c === 0) addQuad(p00, p01, b01, b00, rimUV, bCol, 0.45, false);
          if (c === cols - 1) addQuad(b10, b11, p11, p10, rimUV, bCol, 0.45, false);
        }
        if (r % wireStep === 0) lineVerts.push(...p00, ...p10);
        if (c % wireStep === 0) lineVerts.push(...p00, ...p01);
        if (r === rows - 1) lineVerts.push(...p01, ...p11);
        if (c === cols - 1) lineVerts.push(...p10, ...p11);
      }
    }
  }

  function addEllipsoid(
    cx: number, cy: number, cz: number,
    rx: number, ry: number, rz: number,
    segU: number, segV: number,
    uvFn: (u: number, v: number) => [number, number],
    col: [number, number, number] = [1, 1, 1],
    metal = 0.7,
    wireStep = 4
  ): void {
    addSurface(segV, segU, (u, v) => {
      const phi = u * Math.PI * 2;
      const th = (v - 0.5) * Math.PI;
      const ct = Math.cos(th);
      return [cx + Math.cos(phi) * ct * rx, cy + Math.sin(th) * ry, cz + Math.sin(phi) * ct * rz];
    }, uvFn, col, metal, wireStep, null, true);
  }

  function addTaperedTube(
    pts: [number, number, number][],
    radiiXY: (number | [number, number])[],
    segs: number,
    uvFn: (u: number, v: number) => [number, number],
    col: [number, number, number] = [1, 1, 1],
    metal = 0.75,
    wireStep = 4
  ): void {
    const rings: [number, number, number][][] = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      let tx = next[0] - prev[0], ty = next[1] - prev[1], tz = next[2] - prev[2];
      const tl = Math.hypot(tx, ty, tz) || 1;
      tx /= tl; ty /= tl; tz /= tl;
      const up = Math.abs(ty) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      let ux = up[1] * tz - up[2] * ty, uy = up[2] * tx - up[0] * tz, uz = up[0] * ty - up[1] * tx;
      const ul = Math.hypot(ux, uy, uz) || 1;
      ux /= ul; uy /= ul; uz /= ul;
      const vx = ty * uz - tz * uy, vy = tz * ux - tx * uz, vz = tx * uy - ty * ux;
      const rSpec = radiiXY[i];
      const rA = Array.isArray(rSpec) ? rSpec[0] : rSpec;
      const rB = Array.isArray(rSpec) ? rSpec[1] : rSpec;
      const ring: [number, number, number][] = [];
      for (let s = 0; s <= segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        ring.push([
          p[0] + ux * ca * rA + vx * sa * rB,
          p[1] + uy * ca * rA + vy * sa * rB,
          p[2] + uz * ca * rA + vz * sa * rB
        ]);
      }
      rings.push(ring);
    }
    addSurface(pts.length - 1, segs, (u, v) => {
      const ri = Math.round(v * (pts.length - 1));
      const si = Math.round(u * segs);
      return rings[ri][si];
    }, uvFn, col, metal, wireStep);
  }

  function addBox(
    x0: number, x1: number, y0: number, y1: number, z0: number, z1: number,
    uvFaces: UVFaceMap,
    col: [number, number, number] = [1, 1, 1],
    metal = 0.5,
    wire = true
  ): void {
    const fallback: [number, number, number, number] = [0, 0, 1, 1];
    const uF = uvFaces.front ?? uvFaces.all ?? fallback;
    const uB = uvFaces.back ?? uvFaces.all ?? fallback;
    const uT = uvFaces.top ?? uvFaces.all ?? fallback;
    const uD = uvFaces.bot ?? uvFaces.all ?? fallback;
    const uS = uvFaces.side ?? uvFaces.all ?? fallback;
    const a: [number, number, number] = [x0, y0, z1];
    const b: [number, number, number] = [x1, y0, z1];
    const c: [number, number, number] = [x1, y1, z1];
    const d: [number, number, number] = [x0, y1, z1];
    const e: [number, number, number] = [x0, y0, z0];
    const f: [number, number, number] = [x1, y0, z0];
    const g: [number, number, number] = [x1, y1, z0];
    const h: [number, number, number] = [x0, y1, z0];
    addQuad(a, b, c, d, uF, col, metal, wire);
    addQuad(f, e, h, g, uB, col, metal, wire);
    addQuad(d, c, g, h, uT, col, metal, wire);
    addQuad(e, f, b, a, uD, col, metal, wire);
    addQuad(e, a, d, h, uS, col, metal, wire);
    addQuad(b, f, g, c, uS, col, metal, wire);
  }

  return {
    addQuad,
    addSurface,
    addEllipsoid,
    addTaperedTube,
    addBox,
    finish() {
      return {
        verts: new Float32Array(verts),
        vCount: verts.length / 12,
        lines: new Float32Array(lineVerts),
        lCount: lineVerts.length / 3,
        pivot: vc ? [sx / vc, sy / vc, sz / vc] : [0, 0, 0]
      };
    }
  };
}

// ============================================================================
// WebGL PBR Shaders (Studio IBL Gold Reflection + Micro-Bump + ACES Filmic)
// ============================================================================
const VS_SOLID = `
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute vec2 aUV;
  attribute vec3 aCol;
  attribute float aMetal;
  uniform mat4 uMVP;
  uniform mat3 uNormMat;
  varying vec3 vN;
  varying vec2 vUV;
  varying vec3 vCol;
  varying float vMetal;
  void main() {
    vN = normalize(uNormMat * aNorm);
    vUV = aUV;
    vCol = aCol;
    vMetal = aMetal;
    gl_Position = uMVP * vec4(aPos, 1.0);
  }
`;

const FS_SOLID = `
  precision highp float;
  uniform sampler2D uTex;
  uniform float uHighlight;
  varying vec3 vN;
  varying vec2 vUV;
  varying vec3 vCol;
  varying float vMetal;

  vec3 studioEnv(vec3 R) {
    float y = clamp(R.y, -1.0, 1.0);
    vec3 bg = mix(vec3(0.08, 0.09, 0.13), vec3(0.22, 0.28, 0.40), smoothstep(-0.3, 0.85, y));
    float soft1 = pow(max(0.0, dot(R, normalize(vec3(-0.38, 0.72, 0.58)))), 14.0);
    float soft2 = pow(max(0.0, dot(R, normalize(vec3(0.76, 0.24, 0.45)))), 18.0);
    float soft3 = pow(max(0.0, dot(R, normalize(vec3(0.15, 0.45, -0.88)))), 10.0);
    return bg + vec3(1.25, 1.12, 0.90) * soft1 + vec3(0.95, 0.82, 0.60) * soft2 + vec3(0.45, 0.68, 1.0) * soft3;
  }

  vec3 acesTone(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  }

  void main() {
    vec3 tex = texture2D(uTex, vUV).rgb;
    vec3 albedo = tex * vCol;

    float e = 1.0 / 1024.0;
    float hC = dot(tex, vec3(0.299, 0.587, 0.114));
    float hU = dot(texture2D(uTex, vUV + vec2(e, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
    float hV = dot(texture2D(uTex, vUV + vec2(0.0, e)).rgb, vec3(0.299, 0.587, 0.114));

    vec3 N = normalize(vN);
    if (!gl_FrontFacing) N = -N;
    vec3 upRef = abs(N.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 T = normalize(cross(upRef, N));
    vec3 B = cross(N, T);
    N = normalize(N + (T * (hC - hU) + B * (hC - hV)) * 1.45);

    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 R = reflect(-V, N);
    float NdotV = max(0.001, dot(N, V));

    vec3 L1 = normalize(vec3(-0.42, 0.65, 0.72));
    vec3 L2 = normalize(vec3(0.75, 0.20, 0.42));
    float d1 = max(0.0, dot(N, L1));
    float d2 = max(0.0, dot(N, L2));

    vec3 F0 = mix(vec3(0.04), albedo, vMetal);
    vec3 F = F0 + (1.0 - F0) * pow(1.0 - NdotV, 4.0);

    vec3 H1 = normalize(L1 + V);
    float shin = mix(22.0, 68.0, vMetal);
    float spec1 = pow(max(0.0, dot(N, H1)), shin) * mix(0.24, 1.15, vMetal);

    vec3 env = studioEnv(R);
    vec3 diff = albedo * (1.0 - vMetal * 0.58) * (0.34 + d1 * 0.88 + d2 * 0.28);
    vec3 refl = env * mix(vec3(0.08), albedo * 1.18, vMetal) * (0.36 + 0.64 * F);
    vec3 spec = mix(vec3(1.0), albedo * 0.55 + vec3(0.45), vMetal) * spec1;

    vec3 col = diff + refl + spec;
    if (uHighlight > 0.5) {
      float rim = pow(1.0 - NdotV, 2.5);
      col += vec3(0.14, 0.85, 0.56) * rim * 0.85;
    }
    col = acesTone(col * 1.08);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const VS_GHOST = `
  attribute vec3 aPos;
  attribute vec3 aNorm;
  uniform mat4 uMVP;
  uniform mat3 uNormMat;
  varying vec3 vN;
  void main() {
    vN = normalize(uNormMat * aNorm);
    gl_Position = uMVP * vec4(aPos, 1.0);
  }
`;

const FS_GHOST = `
  precision highp float;
  uniform vec4 uBaseColor;
  uniform vec4 uRimColor;
  varying vec3 vN;
  void main() {
    vec3 N = normalize(vN);
    float rim = pow(1.0 - abs(dot(N, vec3(0.0, 0.0, 1.0))), 2.1);
    vec3 col = mix(uBaseColor.rgb, uRimColor.rgb, rim);
    float alpha = clamp(uBaseColor.a + rim * uRimColor.a, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

const VS_WIRE = `
  attribute vec3 aPos;
  uniform mat4 uMVP;
  void main() { gl_Position = uMVP * vec4(aPos, 1.0); }
`;

const FS_WIRE = `
  precision highp float;
  uniform vec4 uColor;
  void main() { gl_FragColor = uColor; }
`;

function matMul(a: Float32Array, b: Float32Array): Float32Array {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      o[c * 4 + r] =
        a[0 * 4 + r] * b[c * 4 + 0] +
        a[1 * 4 + r] * b[c * 4 + 1] +
        a[2 * 4 + r] * b[c * 4 + 2] +
        a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return o;
}

function matPersp(fovY: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1 / Math.tan(fovY / 2), nf = 1 / (near - far);
  const o = new Float32Array(16);
  o[0] = f / aspect; o[5] = f; o[10] = (far + near) * nf; o[11] = -1; o[14] = 2 * far * near * nf;
  return o;
}
function matTrans(x: number, y: number, z: number): Float32Array {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
}
function matScale(s: number): Float32Array {
  return new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1]);
}
function matRotY(a: number): Float32Array {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
}
function matRotX(a: number): Float32Array {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
}
function upper3(m: Float32Array): Float32Array {
  return new Float32Array([m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]]);
}
function projectWorldToScreen(pt: [number, number, number], mvp: Float32Array, w: number, h: number): [number, number] {
  const x = pt[0], y = pt[1], z = pt[2];
  const cx = mvp[0] * x + mvp[4] * y + mvp[8] * z + mvp[12];
  const cy = mvp[1] * x + mvp[5] * y + mvp[9] * z + mvp[13];
  const cw = mvp[3] * x + mvp[7] * y + mvp[11] * z + mvp[15] || 1;
  return [(cx / cw * 0.5 + 0.5) * w, (0.5 - cy / cw * 0.5) * h];
}

function mod4(n: number): number {
  return ((n % 4) + 4) % 4;
}

function oriMat(yawStep: number, pitchStep: number): Float32Array {
  return matMul(
    matRotY(mod4(yawStep) * (Math.PI / 2)),
    matRotX(mod4(pitchStep) * (Math.PI / 2))
  );
}

function oriMatches(m1: Float32Array, m2: Float32Array): boolean {
  // Frobenius inner product of upper 3x3 rotation blocks; identical SO(3) matrices yield 3.0
  const dot =
    m1[0] * m2[0] + m1[1] * m2[1] + m1[2] * m2[2] +
    m1[4] * m2[4] + m1[5] * m2[5] + m1[6] * m2[6] +
    m1[8] * m2[8] + m1[9] * m2[9] + m1[10] * m2[10];
  return dot > 2.95;
}

interface PiecePlayState {
  snapped: boolean;
  yawStep: number;
  pitchStep: number;
  curYaw: number;
  curPitch: number;
  dragX: number;
  dragY: number;
  tgtDragX: number;
  tgtDragY: number;
}

export interface ArtifactLabMountOpts {
  /** If true, renders completed artifact immediately in 360° free-orbit showcase mode (for Vault). */
  showcaseOnly?: boolean;
  onOpenVault?: () => void;
  onUnlocked?: (artifactId: string) => void;
}

/**
 * Mounts the unified-stage Textured WebGL 3D Artifact Reconstruction Lab (or Vault Showcase).
 * - Independent 90° turntable (NEVER rotates floating loose pieces)
 * - Discrete horizontal/vertical 90° loose-piece rotation + magnetic slot snap
 * - Post-completion 360° free finger/mouse orbit with smooth momentum
 */
export function mountArtifactLab3D(
  root: HTMLElement,
  spec: ArtifactSpec,
  opts: ArtifactLabMountOpts = {}
): () => void {
  const built = spec.build();
  const pieces = built.pieces;
  const alreadyUnlocked = store.hasArtifact(spec.id);
  const startAssembled = Boolean(opts.showcaseOnly || alreadyUnlocked);

  const pieceStates: Record<string, PiecePlayState> = {};
  const pieceRadius: Record<string, number> = {};
  pieces.forEach((p) => {
    pieceStates[p.id] = {
      snapped: startAssembled,
      yawStep: startAssembled ? 0 : p.initYaw,
      pitchStep: startAssembled ? 0 : p.initPitch,
      curYaw: (startAssembled ? 0 : p.initYaw) * (Math.PI / 2),
      curPitch: (startAssembled ? 0 : p.initPitch) * (Math.PI / 2),
      dragX: 0, dragY: 0, tgtDragX: 0, tgtDragY: 0
    };
    let maxR = 0;
    const [px, py, pz] = p.pivot;
    for (let i = 0; i < p.verts.length; i += 12) {
      const d = Math.hypot(p.verts[i] - px, p.verts[i + 1] - py, p.verts[i + 2] - pz);
      if (d > maxR) maxR = d;
    }
    pieceRadius[p.id] = maxR || 0.5;
  });

  let selectedPid: string | null = startAssembled ? null : (pieces[0]?.id ?? null);
  let camStep = 0;
  let camPitchStep = 0;
  let curBpYaw = 0;
  let curBpPitch = 0;
  let bpDragging = false;
  let bpDragLastX = 0;
  let bpDragLastY = 0;
  let bpDragYaw = 0;
  let bpDragPitch = 0;
  let camYaw = 0.22;
  let camPitch = -0.15;
  let freeOrbitActive = startAssembled;
  let freeYaw = 0.22;
  let freePitch = -0.15;
  let freeVelYaw = 0;
  let freeVelPitch = 0;
  let orbitDragging = false;
  let orbitLastX = 0;
  let orbitLastY = 0;
  let draggingPiece = false;
  let dragStartX = 0, dragStartY = 0, dragInitX = 0, dragInitY = 0;
  let activePieceBox: { x: number; y: number; slotX: number; slotY: number } | null = null;
  let stageFeedback = '';
  let feedbackTimer: number | null = null;
  const sparks: { x: number; y: number; vx: number; vy: number; life: number; r: number }[] = [];

  const getDoneCount = () => Object.values(pieceStates).filter((s) => s.snapped).length;
  const isAllDone = () => getDoneCount() === pieces.length;
  const isAligned = (ps: PiecePlayState) =>
    oriMatches(oriMat(ps.yawStep, ps.pitchStep), oriMat(camStep, camPitchStep));

  root.innerHTML = `
    <div class="lab3d-stage" data-artifact-id="${spec.id}">
      <canvas class="lab3d-canvas" id="iwh-gl3d" style="pointer-events:none;"></canvas>
      <canvas class="lab3d-canvas" id="iwh-hud2d" style="touch-action:none;cursor:grab;"></canvas>
      <div id="iwh-lab-pill" class="lab3d-top-pill ${startAssembled ? 'is-done' : ''}"></div>
      <div id="iwh-lab-fb" class="lab3d-feedback"></div>
      <div class="lab3d-cam-bar">
        <div class="cam-btn-group">
          <button id="iwh-cam-ccw" type="button" class="stage-cam-btn">↺ 橫</button>
          <button id="iwh-cam-cw" type="button" class="stage-cam-btn">↻ 橫</button>
        </div>
        <button id="iwh-cam-reset" type="button" class="stage-cam-btn" style="display:${startAssembled ? 'inline-flex' : 'none'};">🎯 正面</button>
        <div class="cam-btn-group">
          <button id="iwh-cam-up" type="button" class="stage-cam-btn">⬆ 豎</button>
          <button id="iwh-cam-down" type="button" class="stage-cam-btn">⬇ 豎</button>
        </div>
      </div>
    </div>
    <div id="iwh-lab-dock" class="lab3d-dock-wrap"></div>
  `;

  const glCanvas = root.querySelector('#iwh-gl3d') as HTMLCanvasElement;
  const hudCanvas = root.querySelector('#iwh-hud2d') as HTMLCanvasElement;
  const pillEl = root.querySelector('#iwh-lab-pill') as HTMLElement;
  const fbEl = root.querySelector('#iwh-lab-fb') as HTMLElement;
  const resetViewBtn = root.querySelector('#iwh-cam-reset') as HTMLButtonElement;
  const dockEl = root.querySelector('#iwh-lab-dock') as HTMLElement;

  function showNote(msg: string): void {
    stageFeedback = msg;
    fbEl.textContent = msg;
    fbEl.style.opacity = msg ? '1' : '0';
    if (feedbackTimer) window.clearTimeout(feedbackTimer);
    if (msg) {
      feedbackTimer = window.setTimeout(() => {
        stageFeedback = '';
        fbEl.style.opacity = '0';
      }, 2400);
    }
  }

  function renderDock(): void {
    const done = getDoneCount();
    const total = pieces.length;
    const allDone = done === total;

    pillEl.textContent = allDone
      ? '修復完成 · 360° 細賞'
      : `已拼合 ${done} / ${total}`;
    pillEl.classList.toggle('is-done', allDone);
    resetViewBtn.style.display = (allDone || mod4(camStep) !== 0 || mod4(camPitchStep) !== 0) ? 'inline-flex' : 'none';

    const MYSTERY_NUMS = ['①', '②', '③', '④', '⑤', '⑥'];
    const mysteryLabel = (idx: number) => `殘片 ${MYSTERY_NUMS[idx] ?? String(idx + 1)}`;

    if (allDone) {
      dockEl.innerHTML = `
        <div class="unlock-card">
          <div class="unlock-head">
            <div class="unlock-title">🏆 鑑定揭曉：${spec.name}</div>
            <div class="unlock-btns">
              <button id="iwh-reset-art" type="button" class="unlock-btn" style="background:var(--bg-3);color:var(--ink);">↺ 再拼一次</button>
              ${opts.onOpenVault ? `<button id="iwh-open-vault" type="button" class="unlock-btn" style="background:var(--gold);color:#140E05;">收藏館 →</button>` : ''}
            </div>
          </div>
          <div style="font-size:var(--fs-xs);color:var(--ok);font-weight:700;">${spec.eraTag} · ${spec.material}</div>
          <div style="font-size:calc(var(--body-size) * 0.9);line-height:1.68;color:var(--ink-muted);">${spec.desc}</div>
          <div style="font-size:var(--fs-xs);line-height:1.55;color:var(--ink-muted);opacity:0.85;padding-top:2px;">已復原部件：${pieces.map((p) => p.label).join(' · ')}</div>
        </div>
      `;
      dockEl.querySelector('#iwh-reset-art')?.addEventListener('click', resetPuzzle);
      dockEl.querySelector('#iwh-open-vault')?.addEventListener('click', () => opts.onOpenVault?.());
      return;
    }

    const selIdx = pieces.findIndex((p) => p.id === selectedPid);
    const selLabel = selIdx >= 0 ? mysteryLabel(selIdx) : '';
    const selState = selectedPid ? pieceStates[selectedPid] : null;
    const selAligned = selState ? isAligned(selState) : false;

    dockEl.innerHTML = `
      <div class="ctrl-dock">
        <div class="piece-strip">
          ${pieces.map((p, idx) => {
            const ps = pieceStates[p.id];
            const isSel = selectedPid === p.id && !ps.snapped;
            const al = !ps.snapped && isAligned(ps);
            const cls = ps.snapped ? 'is-done' : isSel ? (al ? 'is-aligned' : 'is-sel') : '';
            return `<button type="button" class="piece-chip ${cls}" data-pid="${p.id}">${mysteryLabel(idx)}</button>`;
          }).join('')}
        </div>
        <div class="rot-bar">
          <button id="iwh-rot-yaw" type="button" class="rot-btn">↔ 橫轉</button>
          <button id="iwh-rot-pitch" type="button" class="rot-btn">↕ 豎轉</button>
          <button id="iwh-reset-dock" type="button" class="rot-btn is-icon" title="重新開始">↺</button>
        </div>
        <div style="font-size:var(--fs-xs);font-weight:700;color:${selAligned ? 'var(--ok)' : 'var(--gold)'};">
          ${selAligned
            ? `✓ 「${selLabel}」已對齊藍圖，拖去綠色發光位`
            : selState && mod4(selState.pitchStep) === mod4(camPitchStep)
              ? '按「↔ 橫轉」調整水平角度再拖過去'
              : selState && mod4(selState.yawStep) === mod4(camStep)
                ? '按「↕ 豎轉」調整垂直角度再拖過去'
                : '按「↔ 橫轉 / ↕ 豎轉」對齊藍圖（亦可直接拖動藍圖轉角）'}
        </div>
      </div>
    `;

    dockEl.querySelectorAll<HTMLButtonElement>('[data-pid]').forEach((b) => {
      b.addEventListener('click', () => {
        const pid = b.dataset.pid!;
        if (!pieceStates[pid].snapped) {
          store.haptic(8);
          selectedPid = pid;
          renderDock();
        }
      });
    });
    dockEl.querySelector('#iwh-rot-yaw')?.addEventListener('click', () => rotateSelected('yaw'));
    dockEl.querySelector('#iwh-rot-pitch')?.addEventListener('click', () => rotateSelected('pitch'));
    dockEl.querySelector('#iwh-reset-dock')?.addEventListener('click', resetPuzzle);
  }

  function rotateSelected(axis: 'yaw' | 'pitch'): void {
    if (!selectedPid) return;
    const ps = pieceStates[selectedPid];
    if (!ps || ps.snapped) return;
    store.haptic(10);
    if (axis === 'yaw') ps.yawStep += 1;
    else ps.pitchStep += 1;
    if (isAligned(ps)) showNote('已對齊底盤，拖向發光點磁吸');
    renderDock();
  }

  function rotateTurntable(delta: number): void {
    store.haptic(10);
    if (isAllDone()) {
      freeOrbitActive = true;
      freeVelYaw = 0; freeVelPitch = 0;
      const step = Math.round((freeYaw - 0.22) / (Math.PI / 2)) + delta;
      camStep = step;
      freeYaw = 0.22 + step * (Math.PI / 2);
    } else {
      camStep += delta;
    }
    renderDock();
  }

  function rotateTurntablePitch(delta: number): void {
    store.haptic(10);
    if (isAllDone()) {
      freeOrbitActive = true;
      freeVelYaw = 0; freeVelPitch = 0;
      freePitch = Math.max(-0.95, Math.min(0.85, freePitch + delta * 0.45));
    } else {
      camPitchStep += delta;
    }
    renderDock();
  }

  function resetView(): void {
    store.haptic(8);
    camStep = 0;
    camPitchStep = 0;
    bpDragYaw = 0;
    bpDragPitch = 0;
    freeYaw = 0.22;
    freePitch = -0.15;
    freeVelYaw = 0;
    freeVelPitch = 0;
    renderDock();
  }

  function resetPuzzle(): void {
    store.haptic(12);
    pieces.forEach((p) => {
      pieceStates[p.id] = {
        snapped: false,
        yawStep: p.initYaw,
        pitchStep: p.initPitch,
        curYaw: p.initYaw * (Math.PI / 2),
        curPitch: p.initPitch * (Math.PI / 2),
        dragX: 0, dragY: 0, tgtDragX: 0, tgtDragY: 0
      };
    });
    selectedPid = pieces[0]?.id ?? null;
    freeOrbitActive = false;
    resetView();
    showNote('');
    renderDock();
  }

  function snapPieceIn(pid: string): void {
    const ps = pieceStates[pid];
    ps.snapped = true;
    ps.dragX = 0; ps.dragY = 0; ps.tgtDragX = 0; ps.tgtDragY = 0;
    store.haptic(18);
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2, spd = 1.6 + Math.random() * 3.8;
      sparks.push({ x: 0, y: 0, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1, r: 1.8 + Math.random() * 2.2 });
    }
    if (isAllDone()) {
      selectedPid = null;
      freeOrbitActive = true;
      freeYaw = 0.22 + curBpYaw;
      freePitch = -0.15;
      camYaw = freeYaw;
      camPitch = freePitch;
      freeVelYaw = 0; freeVelPitch = 0;
      const isNew = store.unlockArtifact(spec.id);
      if (isNew) showToast(`🎉 鑑定揭曉！成功修復並收藏「${spec.name}」！`);
      opts.onUnlocked?.(spec.id);
      showNote('');
      for (let i = 0; i < 42; i++) {
        const a = Math.random() * Math.PI * 2, spd = 2.0 + Math.random() * 4.8;
        sparks.push({ x: 0, y: 0, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1.4, r: 2 + Math.random() * 2.6 });
      }
    } else {
      const next = pieces.find((p) => !pieceStates[p.id].snapped);
      selectedPid = next ? next.id : null;
      showNote('✨ 啪！組件已精準扣合歸位！');
    }
    renderDock();
  }

  // Expose light QA handle on root element for automated Playwright WebGL verification
  (root as unknown as { __lab3d?: Record<string, unknown> }).__lab3d = {
    getState: () => ({
      camStep,
      camPitchStep,
      freeYaw,
      freePitch,
      allDone: isAllDone(),
      selectedPid,
      pieces: Object.fromEntries(Object.entries(pieceStates).map(([k, v]) => [k, { snapped: v.snapped, yawStep: v.yawStep, pitchStep: v.pitchStep }]))
    }),
    snapAll: () => {
      camStep = 0; camPitchStep = 0; curBpYaw = 0; curBpPitch = 0; camYaw = 0.22; camPitch = -0.15;
      pieces.forEach((p) => {
        if (!pieceStates[p.id].snapped) {
          pieceStates[p.id].yawStep = 0;
          pieceStates[p.id].pitchStep = 0;
          snapPieceIn(p.id);
        }
      });
      sparks.length = 0;
    },
    setOrbit: (yaw: number, pitch: number) => {
      freeOrbitActive = true;
      freeYaw = yaw; freePitch = pitch;
      camYaw = yaw; camPitch = pitch;
      freeVelYaw = 0; freeVelPitch = 0;
    }
  };

  root.querySelector('#iwh-cam-ccw')!.addEventListener('click', () => rotateTurntable(-1));
  root.querySelector('#iwh-cam-cw')!.addEventListener('click', () => rotateTurntable(1));
  root.querySelector('#iwh-cam-up')!.addEventListener('click', () => rotateTurntablePitch(-1));
  root.querySelector('#iwh-cam-down')!.addEventListener('click', () => rotateTurntablePitch(1));
  resetViewBtn.addEventListener('click', resetView);

  // Pointer interaction: Free 360° orbit when complete, piece drag or blueprint turntable drag during assembly
  const onPointerDown = (e: PointerEvent) => {
    const rect = hudCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    if (isAllDone()) {
      orbitDragging = true;
      freeOrbitActive = true;
      orbitLastX = mx; orbitLastY = my;
      freeVelYaw = 0; freeVelPitch = 0;
      hudCanvas.style.cursor = 'grabbing';
      hudCanvas.setPointerCapture(e.pointerId);
      return;
    }
    if (activePieceBox && selectedPid && Math.hypot(mx - activePieceBox.x, my - activePieceBox.y) <= 96) {
      const ps = pieceStates[selectedPid];
      draggingPiece = true;
      dragStartX = mx; dragStartY = my;
      dragInitX = ps.dragX; dragInitY = ps.dragY;
      hudCanvas.style.cursor = 'grabbing';
      hudCanvas.setPointerCapture(e.pointerId);
      return;
    }
    bpDragging = true;
    bpDragLastX = mx;
    bpDragLastY = my;
    bpDragYaw = 0;
    bpDragPitch = 0;
    hudCanvas.style.cursor = 'grabbing';
    hudCanvas.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = hudCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    if (orbitDragging && isAllDone()) {
      const dx = mx - orbitLastX, dy = my - orbitLastY;
      orbitLastX = mx; orbitLastY = my;
      freeVelYaw = dx * 0.012;
      freeVelPitch = dy * 0.009;
      freeYaw += freeVelYaw;
      freePitch = Math.max(-0.95, Math.min(0.85, freePitch + freeVelPitch));
      return;
    }
    if (draggingPiece && selectedPid) {
      const ps = pieceStates[selectedPid];
      ps.dragX = dragInitX + (mx - dragStartX);
      ps.dragY = dragInitY + (my - dragStartY);
      ps.tgtDragX = ps.dragX; ps.tgtDragY = ps.dragY;
      return;
    }
    if (bpDragging) {
      const dx = mx - bpDragLastX, dy = my - bpDragLastY;
      bpDragLastX = mx; bpDragLastY = my;
      bpDragYaw += dx * 0.013;
      bpDragPitch += dy * 0.013;
    }
  };

  const onPointerUp = () => {
    hudCanvas.style.cursor = 'grab';
    if (orbitDragging) { orbitDragging = false; return; }
    if (bpDragging) {
      bpDragging = false;
      camStep += Math.round(bpDragYaw / (Math.PI / 2));
      camPitchStep += Math.round(bpDragPitch / (Math.PI / 2));
      bpDragYaw = 0;
      bpDragPitch = 0;
      store.haptic(8);
      renderDock();
      return;
    }
    if (!draggingPiece || !selectedPid) return;
    draggingPiece = false;
    const pid = selectedPid;
    const ps = pieceStates[pid];
    if (!activePieceBox || !ps) return;
    if (Math.hypot(activePieceBox.x - activePieceBox.slotX, activePieceBox.y - activePieceBox.slotY) < 68) {
      if (isAligned(ps)) {
        snapPieceIn(pid);
      } else {
        ps.tgtDragX = 0; ps.tgtDragY = 0;
        showNote('⚠️ 位置啱咗，但方向未對齊藍圖！先按「↔ 橫轉 / ↕ 豎轉」');
      }
    } else {
      ps.tgtDragX = 0; ps.tgtDragY = 0;
    }
  };

  hudCanvas.addEventListener('pointerdown', onPointerDown);
  hudCanvas.addEventListener('pointermove', onPointerMove);
  hudCanvas.addEventListener('pointerup', onPointerUp);

  // Initialize WebGL context & GPU VBOs/Texture
  const gl = glCanvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  let rafId = 0;
  let disposed = false;

  if (gl) {
    const makeProg = (vs: string, fs: string) => {
      const s1 = gl.createShader(gl.VERTEX_SHADER)!; gl.shaderSource(s1, vs); gl.compileShader(s1);
      const s2 = gl.createShader(gl.FRAGMENT_SHADER)!; gl.shaderSource(s2, fs); gl.compileShader(s2);
      const p = gl.createProgram()!; gl.attachShader(p, s1); gl.attachShader(p, s2); gl.linkProgram(p);
      return p;
    };
    const pSolid = makeProg(VS_SOLID, FS_SOLID);
    const pGhost = makeProg(VS_GHOST, FS_GHOST);
    const pWire = makeProg(VS_WIRE, FS_WIRE);

    const sLoc = {
      aPos: gl.getAttribLocation(pSolid, 'aPos'),
      aNorm: gl.getAttribLocation(pSolid, 'aNorm'),
      aUV: gl.getAttribLocation(pSolid, 'aUV'),
      aCol: gl.getAttribLocation(pSolid, 'aCol'),
      aMetal: gl.getAttribLocation(pSolid, 'aMetal'),
      uMVP: gl.getUniformLocation(pSolid, 'uMVP'),
      uNormMat: gl.getUniformLocation(pSolid, 'uNormMat'),
      uTex: gl.getUniformLocation(pSolid, 'uTex'),
      uHighlight: gl.getUniformLocation(pSolid, 'uHighlight')
    };
    const gLoc = {
      aPos: gl.getAttribLocation(pGhost, 'aPos'),
      aNorm: gl.getAttribLocation(pGhost, 'aNorm'),
      uMVP: gl.getUniformLocation(pGhost, 'uMVP'),
      uNormMat: gl.getUniformLocation(pGhost, 'uNormMat'),
      uBaseColor: gl.getUniformLocation(pGhost, 'uBaseColor'),
      uRimColor: gl.getUniformLocation(pGhost, 'uRimColor')
    };
    const wLoc = {
      aPos: gl.getAttribLocation(pWire, 'aPos'),
      uMVP: gl.getUniformLocation(pWire, 'uMVP'),
      uColor: gl.getUniformLocation(pWire, 'uColor')
    };

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, built.texCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const gpuMeshes: Record<string, { vb: WebGLBuffer; vCount: number; lb: WebGLBuffer; lCount: number }> = {};
    pieces.forEach((p) => {
      const vb = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, vb);
      gl.bufferData(gl.ARRAY_BUFFER, p.verts, gl.STATIC_DRAW);
      const lb = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, lb);
      gl.bufferData(gl.ARRAY_BUFFER, p.lines, gl.STATIC_DRAW);
      gpuMeshes[p.id] = { vb, vCount: p.vCount, lb, lCount: p.lCount };
    });

    const drawSolid = (pid: string, mvp: Float32Array, modelMat: Float32Array, highlight: boolean) => {
      const m = gpuMeshes[pid]; if (!m) return;
      gl.useProgram(pSolid);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(sLoc.uTex, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.vb);
      const stride = 48;
      gl.enableVertexAttribArray(sLoc.aPos);
      gl.vertexAttribPointer(sLoc.aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(sLoc.aNorm);
      gl.vertexAttribPointer(sLoc.aNorm, 3, gl.FLOAT, false, stride, 12);
      gl.enableVertexAttribArray(sLoc.aUV);
      gl.vertexAttribPointer(sLoc.aUV, 2, gl.FLOAT, false, stride, 24);
      gl.enableVertexAttribArray(sLoc.aCol);
      gl.vertexAttribPointer(sLoc.aCol, 3, gl.FLOAT, false, stride, 32);
      gl.enableVertexAttribArray(sLoc.aMetal);
      gl.vertexAttribPointer(sLoc.aMetal, 1, gl.FLOAT, false, stride, 44);
      gl.uniformMatrix4fv(sLoc.uMVP, false, mvp);
      gl.uniformMatrix3fv(sLoc.uNormMat, false, upper3(modelMat));
      gl.uniform1f(sLoc.uHighlight, highlight ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, m.vCount);
    };

    const drawGhost = (pid: string, mvp: Float32Array, modelMat: Float32Array, baseRgba: number[], rimRgba: number[]) => {
      const m = gpuMeshes[pid]; if (!m) return;
      gl.useProgram(pGhost);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.vb);
      const stride = 48;
      gl.disableVertexAttribArray(sLoc.aUV);
      gl.disableVertexAttribArray(sLoc.aCol);
      gl.disableVertexAttribArray(sLoc.aMetal);
      gl.enableVertexAttribArray(gLoc.aPos);
      gl.vertexAttribPointer(gLoc.aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(gLoc.aNorm);
      gl.vertexAttribPointer(gLoc.aNorm, 3, gl.FLOAT, false, stride, 12);
      gl.uniformMatrix4fv(gLoc.uMVP, false, mvp);
      gl.uniformMatrix3fv(gLoc.uNormMat, false, upper3(modelMat));
      gl.uniform4fv(gLoc.uBaseColor, baseRgba);
      gl.uniform4fv(gLoc.uRimColor, rimRgba);
      gl.drawArrays(gl.TRIANGLES, 0, m.vCount);
    };

    const drawWire = (pid: string, mvp: Float32Array, rgba: number[]) => {
      const m = gpuMeshes[pid]; if (!m) return;
      gl.useProgram(pWire);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.lb);
      gl.disableVertexAttribArray(sLoc.aNorm);
      gl.disableVertexAttribArray(sLoc.aUV);
      gl.disableVertexAttribArray(sLoc.aCol);
      gl.disableVertexAttribArray(sLoc.aMetal);
      gl.enableVertexAttribArray(wLoc.aPos);
      gl.vertexAttribPointer(wLoc.aPos, 3, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(wLoc.uMVP, false, mvp);
      gl.uniform4fv(wLoc.uColor, rgba);
      gl.drawArrays(gl.LINES, 0, m.lCount);
    };

    const frame = () => {
      if (disposed || !document.body.contains(glCanvas)) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = glCanvas.clientWidth || 390;
      const h = glCanvas.clientHeight || 380;
      const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
      if (glCanvas.width !== pw || glCanvas.height !== ph) {
        glCanvas.width = pw; glCanvas.height = ph;
        hudCanvas.width = pw; hudCanvas.height = ph;
      }

      const allDone = isAllDone();
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const viewBase = matMul(matRotX(-0.15), matRotY(0.22));
      let bpRot: Float32Array;

      if (allDone && freeOrbitActive) {
        if (!orbitDragging) {
          freeYaw += freeVelYaw;
          freePitch = Math.max(-0.95, Math.min(0.85, freePitch + freeVelPitch));
          freeVelYaw *= 0.92;
          freeVelPitch *= 0.92;
        }
        camYaw += (freeYaw - camYaw) * 0.25;
        camPitch += (freePitch - camPitch) * 0.25;
        bpRot = matMul(matRotX(camPitch), matRotY(camYaw));
      } else {
        const tgtBpYaw = camStep * (Math.PI / 2) + bpDragYaw;
        const tgtBpPitch = camPitchStep * (Math.PI / 2) + bpDragPitch;
        const lerpF = bpDragging ? 0.35 : 0.16;
        curBpYaw += (tgtBpYaw - curBpYaw) * lerpF;
        curBpPitch += (tgtBpPitch - curBpPitch) * lerpF;
        bpRot = matMul(viewBase, matMul(matRotY(curBpYaw), matRotX(curBpPitch)));
      }

      gl.viewport(0, 0, pw, ph);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const aspect = w / h;
      const proj = matPersp(34 * Math.PI / 180, aspect, 0.4, 30);
      const workZ = spec.camZWork || -5.25;
      const doneZ = spec.camZDone || -4.25;
      const bpZ = allDone ? doneZ : workZ;
      const zRatio = (-workZ) / 5.25;
      const viewHAtZ = 2 * Math.tan(17 * Math.PI / 180) * (-workZ);
      const halfW = viewHAtZ * 0.5 * aspect;
      const bpX = allDone ? 0.0 : -Math.min(0.42 * zRatio, halfW * 0.28);
      const bpY = allDone ? -0.05 : -0.04;
      const bpMVP = matMul(proj, matMul(matTrans(bpX, bpY, bpZ), bpRot));

      const hctx = hudCanvas.getContext('2d')!;
      hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hctx.clearRect(0, 0, w, h);

      // True 3D-projected pedestal ring + front orientation marker (tilts naturally on yaw & pitch!)
      const bpCenter = projectWorldToScreen([0, 0, 0], bpMVP, w, h);
      const bpCx = bpCenter[0];
      const pedR = 0.88;
      const pedY = -0.96;
      hctx.save();
      hctx.strokeStyle = allDone
        ? (isLight ? 'rgba(160,110,24,0.55)' : 'rgba(242,184,75,0.52)')
        : (isLight ? 'rgba(30,78,190,0.42)' : 'rgba(96,165,250,0.42)');
      hctx.lineWidth = 1.4;
      hctx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const pt = projectWorldToScreen([Math.cos(a) * pedR, pedY, Math.sin(a) * pedR], bpMVP, w, h);
        if (i === 0) hctx.moveTo(pt[0], pt[1]);
        else hctx.lineTo(pt[0], pt[1]);
      }
      hctx.closePath();
      hctx.stroke();
      const fPt = projectWorldToScreen([0, pedY, pedR], bpMVP, w, h);
      hctx.fillStyle = '#F2B84B';
      hctx.beginPath(); hctx.arc(fPt[0], fPt[1], 4.2, 0, Math.PI * 2); hctx.fill();
      if (!allDone) {
        hctx.font = '700 12px sans-serif';
        hctx.textAlign = 'center';
        hctx.fillStyle = isLight ? '#7A5210' : '#FFE29A';
        hctx.fillText('正面', fPt[0], fPt[1] + 14);
      }
      hctx.restore();

      // 1. Snapped solid parts + Holographic translucent ghost + crisp blueprint wireframe
      let targetSlotPt: { x: number; y: number; aligned: boolean } | null = null;
      const ghostDraws: { id: string; base: number[]; rim: number[]; wire: number[] }[] = [];
      pieces.forEach((p) => {
        const ps = pieceStates[p.id];
        const isSel = selectedPid === p.id && !ps.snapped;
        const aligned = isAligned(ps);
        if (ps.snapped) {
          drawSolid(p.id, bpMVP, bpRot, false);
        } else {
          let base: number[];
          let rim: number[];
          let wire: number[];
          if (isLight) {
            if (isSel && aligned) {
              base = [0.04, 0.56, 0.38, 0.30];
              rim = [0.02, 0.50, 0.32, 0.72];
              wire = [0.04, 0.58, 0.38, 0.98];
            } else if (isSel) {
              base = [0.10, 0.38, 0.88, 0.28];
              rim = [0.06, 0.32, 0.85, 0.68];
              wire = [0.06, 0.30, 0.84, 0.96];
            } else {
              base = [0.12, 0.28, 0.66, 0.16];
              rim = [0.10, 0.30, 0.78, 0.40];
              wire = [0.12, 0.32, 0.76, 0.54];
            }
          } else {
            if (isSel && aligned) {
              base = [0.12, 0.82, 0.56, 0.30];
              rim = [0.35, 1.0, 0.76, 0.78];
              wire = [0.25, 0.96, 0.68, 0.98];
            } else if (isSel) {
              base = [0.20, 0.62, 1.0, 0.28];
              rim = [0.62, 0.90, 1.0, 0.72];
              wire = [0.60, 0.88, 1.0, 0.96];
            } else {
              base = [0.22, 0.48, 0.92, 0.15];
              rim = [0.48, 0.78, 1.0, 0.36];
              wire = [0.48, 0.76, 1.0, 0.48];
            }
          }
          ghostDraws.push({ id: p.id, base, rim, wire });
          if (isSel) {
            const spt = projectWorldToScreen(p.pivot, bpMVP, w, h);
            targetSlotPt = { x: spt[0], y: spt[1], aligned };
          }
        }
      });

      if (ghostDraws.length) {
        gl.depthMask(false);
        ghostDraws.forEach((gd) => drawGhost(gd.id, bpMVP, bpRot, gd.base, gd.rim));
        gl.depthMask(true);
        ghostDraws.forEach((gd) => drawWire(gd.id, bpMVP, gd.wire));
      }

      if (targetSlotPt) {
        const slot = targetSlotPt as { x: number; y: number; aligned: boolean };
        const pulse = 1 + Math.sin(performance.now() * 0.006) * 0.1;
        hctx.save();
        hctx.strokeStyle = slot.aligned ? 'rgba(52,211,153,0.72)' : 'rgba(242,184,75,0.68)';
        hctx.lineWidth = 1.6;
        hctx.beginPath();
        hctx.arc(slot.x, slot.y, 16 * pulse, 0, Math.PI * 2);
        hctx.stroke();

        hctx.strokeStyle = slot.aligned ? '#34D399' : '#F2B84B';
        hctx.fillStyle = slot.aligned ? 'rgba(52,211,153,0.32)' : 'rgba(242,184,75,0.22)';
        hctx.lineWidth = 1.9;
        hctx.beginPath();
        hctx.arc(slot.x, slot.y, 9, 0, Math.PI * 2);
        hctx.fill();
        hctx.stroke();
        hctx.restore();
      }

      // 2. Floating loose piece in lower-right foreground (100% independent of turntable!)
      activePieceBox = null;
      if (!allDone && selectedPid) {
        const piece = pieces.find((p) => p.id === selectedPid);
        const ps = pieceStates[selectedPid];
        if (piece && ps && !ps.snapped) {
          const aligned = isAligned(ps);
          ps.curYaw += (ps.yawStep * (Math.PI / 2) - ps.curYaw) * 0.22;
          ps.curPitch += (ps.pitchStep * (Math.PI / 2) - ps.curPitch) * 0.22;
          if (!draggingPiece) {
            ps.dragX += (ps.tgtDragX - ps.dragX) * 0.18;
            ps.dragY += (ps.tgtDragY - ps.dragY) * 0.18;
          }

          const pxToWorld = viewHAtZ / h;
          const restWx = Math.min(0.95 * zRatio, halfW * 0.52);
          const wx = restWx + ps.dragX * pxToWorld;
          const wy = -0.16 - ps.dragY * pxToWorld;

          const inspectScale = Math.min(2.6, Math.max(0.84, 0.56 / Math.max(0.14, pieceRadius[piece.id] ?? 0.5)));
          let sc = inspectScale;
          if (draggingPiece && targetSlotPt) {
            const slot = targetSlotPt as { x: number; y: number; aligned: boolean };
            const approxPx = projectWorldToScreen([wx, wy, workZ], proj, w, h);
            const distToSlot = Math.hypot(approxPx[0] - slot.x, approxPx[1] - slot.y);
            if (distToSlot < 150) {
              const t = Math.max(0, Math.min(1, distToSlot / 150));
              sc = 1.0 + (inspectScale - 1.0) * t;
            }
          }

          const pieceRot = matMul(
            viewBase,
            matMul(matRotY(ps.curYaw), matRotX(ps.curPitch))
          );
          const pivOff = matTrans(-piece.pivot[0], -piece.pivot[1], -piece.pivot[2]);
          const floatMVP = matMul(proj, matMul(matTrans(wx, wy, workZ), matMul(pieceRot, matMul(matScale(sc), pivOff))));

          const pieceScreen = projectWorldToScreen(piece.pivot, floatMVP, w, h);
          if (!draggingPiece) {
            // Subtle translucent inspection pad behind floating piece so dark pieces pop cleanly
            hctx.save();
            const padR = 54;
            const padG = hctx.createRadialGradient(pieceScreen[0], pieceScreen[1], 8, pieceScreen[0], pieceScreen[1], padR);
            if (isLight) {
              padG.addColorStop(0, aligned ? 'rgba(16,185,129,0.20)' : 'rgba(255,252,245,0.68)');
              padG.addColorStop(1, 'rgba(255,252,245,0)');
            } else {
              padG.addColorStop(0, aligned ? 'rgba(52,211,153,0.22)' : 'rgba(148,197,255,0.18)');
              padG.addColorStop(1, 'rgba(10,16,30,0)');
            }
            hctx.fillStyle = padG;
            hctx.beginPath(); hctx.arc(pieceScreen[0], pieceScreen[1], padR, 0, Math.PI * 2); hctx.fill();
            hctx.restore();
          }

          gl.clear(gl.DEPTH_BUFFER_BIT);
          drawSolid(piece.id, floatMVP, pieceRot, aligned);

          if (!draggingPiece) {
            hctx.save();
            const rg = hctx.createRadialGradient(pieceScreen[0], pieceScreen[1] + 54, 4, pieceScreen[0], pieceScreen[1] + 54, 46);
            rg.addColorStop(0, aligned ? 'rgba(52,211,153,0.34)' : 'rgba(96,165,250,0.22)');
            rg.addColorStop(1, 'rgba(0,0,0,0)');
            hctx.fillStyle = rg;
            hctx.beginPath(); hctx.ellipse(pieceScreen[0], pieceScreen[1] + 54, 46, 12, 0, 0, Math.PI * 2); hctx.fill();
            hctx.font = '700 13px sans-serif';
            hctx.fillStyle = aligned ? (isLight ? '#047857' : '#34D399') : (isLight ? '#1D4ED8' : '#93C5FD');
            hctx.textAlign = 'center';
            hctx.fillText(aligned ? '✋ 拖去發光接駁位！' : '🔄 先轉正角度', pieceScreen[0], pieceScreen[1] + 72);
            hctx.restore();
          }

          if (targetSlotPt && (aligned || draggingPiece)) {
            const slot = targetSlotPt as { x: number; y: number; aligned: boolean };
            const dist = Math.hypot(pieceScreen[0] - slot.x, pieceScreen[1] - slot.y);
            hctx.save();
            hctx.strokeStyle = aligned
              ? (dist < 68 ? '#34D399' : (isLight ? 'rgba(5,150,105,0.55)' : 'rgba(52,211,153,0.50)'))
              : (isLight ? 'rgba(180,120,20,0.50)' : 'rgba(242,184,75,0.44)');
            hctx.lineWidth = dist < 68 && aligned ? 2.4 : 1.3;
            hctx.setLineDash([4, 4]);
            hctx.beginPath();
            hctx.moveTo(pieceScreen[0], pieceScreen[1]);
            hctx.lineTo(slot.x, slot.y);
            hctx.stroke();
            hctx.setLineDash([]);
            hctx.restore();
          }

          activePieceBox = {
            x: pieceScreen[0], y: pieceScreen[1],
            slotX: targetSlotPt ? (targetSlotPt as { x: number; y: number }).x : bpCx,
            slotY: targetSlotPt ? (targetSlotPt as { x: number; y: number }).y : h * 0.5
          };
        }
      }

      // Sparks
      const spCx = allDone ? w * 0.5 : bpCx;
      const spCy = h * 0.5;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx; sp.y += sp.vy; sp.vx *= 0.94; sp.vy *= 0.94; sp.life -= 0.026;
        if (sp.life <= 0) { sparks.splice(i, 1); continue; }
        hctx.fillStyle = `rgba(255, 224, 128, ${Math.min(1, sp.life)})`;
        hctx.beginPath(); hctx.arc(spCx + sp.x, spCy + sp.y, sp.r, 0, Math.PI * 2); hctx.fill();
      }

      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);
  }

  renderDock();

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    if (feedbackTimer) window.clearTimeout(feedbackTimer);
    hudCanvas.removeEventListener('pointerdown', onPointerDown);
    hudCanvas.removeEventListener('pointermove', onPointerMove);
    hudCanvas.removeEventListener('pointerup', onPointerUp);
  };
}
