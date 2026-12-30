import { store } from '../state';
import type { EraNum } from '../types';

// Dense Clustered "萬家燈火" Megacity Twinkle Accents (layered over 4K Black Marble city-light web)
const CITY_HUBS = [
  { lon: 114.2, lat: 22.3, n: 6, sp: 1.8, eraMin: 1850 },
  { lon: 121.4, lat: 31.2, n: 7, sp: 2.2, eraMin: 1800 },
  { lon: 116.4, lat: 39.8, n: 6, sp: 2.1, eraMin: 1750 },
  { lon: 127.0, lat: 37.5, n: 4, sp: 1.4, eraMin: 1920 },
  { lon: 139.2, lat: 35.6, n: 7, sp: 2.0, eraMin: 1860 },
  { lon: 103.8, lat: 1.4,  n: 4, sp: 1.5, eraMin: 1910 },
  { lon: 106.8, lat: -6.2, n: 4, sp: 1.5, eraMin: 1940 },
  { lon: 77.6,  lat: 28.4, n: 7, sp: 2.8, eraMin: 1880 },
  { lon: 73.0,  lat: 19.0, n: 5, sp: 2.0, eraMin: 1900 },
  { lon: 31.2,  lat: 30.0, n: 6, sp: 1.4, eraMin: 1820 },
  { lon: 35.0,  lat: 32.1, n: 4, sp: 1.2, eraMin: 1920 },
  { lon: 55.2,  lat: 25.2, n: 5, sp: 2.2, eraMin: 1950 },
  { lon: 29.0,  lat: 41.0, n: 5, sp: 1.8, eraMin: 1850 },
  { lon: -0.1,  lat: 51.5, n: 6, sp: 1.8, eraMin: 1760 },
  { lon: 2.4,   lat: 48.9, n: 6, sp: 2.0, eraMin: 1780 },
  { lon: 8.6,   lat: 50.1, n: 6, sp: 2.2, eraMin: 1820 },
  { lon: 12.2,  lat: 43.2, n: 5, sp: 1.8, eraMin: 1800 },
  { lon: 37.6,  lat: 55.7, n: 5, sp: 2.2, eraMin: 1880 },
  { lon: -74.2, lat: 40.6, n: 7, sp: 2.6, eraMin: 1830 },
  { lon: -87.6, lat: 41.8, n: 5, sp: 2.2, eraMin: 1890 },
  { lon: -118.2,lat: 34.1, n: 5, sp: 2.0, eraMin: 1920 },
  { lon: -46.6, lat: -23.5,n: 4, sp: 2.0, eraMin: 1940 },
  { lon: 151.2, lat: -33.8,n: 4, sp: 1.5, eraMin: 1920 },
];

let _seed = 1433;
function srand(): number {
  _seed = (_seed * 16807) % 2147483647;
  return (_seed - 1) / 2147483646;
}

const CITY_SPARKS: { lon: number; lat: number; r: number; core: boolean; eraMin: number; ph: number }[] = [];
CITY_HUBS.forEach((h) => {
  CITY_SPARKS.push({ lon: h.lon, lat: h.lat, r: 1.45, core: true, eraMin: h.eraMin - 60, ph: srand() * 6.28 });
  for (let i = 0; i < h.n; i++) {
    const ang = srand() * Math.PI * 2;
    const rad = Math.pow(srand(), 0.75) * h.sp;
    CITY_SPARKS.push({
      lon: h.lon + Math.cos(ang) * rad * 1.15,
      lat: h.lat + Math.sin(ang) * rad * 0.78,
      r: 0.55 + srand() * 0.7,
      core: false,
      eraMin: h.eraMin + srand() * 90,
      ph: srand() * 6.28,
    });
  }
});

const SATELLITES = [
  { tilt: 0.42,  rx: 1.33, ry: 0.36, speed: 0.85,  phase: 0.4, yearMin: 1962 },
  { tilt: -0.58, rx: 1.28, ry: 0.46, speed: -0.68, phase: 2.1, yearMin: 1978 },
  { tilt: 1.05,  rx: 1.24, ry: 0.30, speed: 1.05,  phase: 3.9, yearMin: 1995 },
  { tilt: -1.18, rx: 1.36, ry: 0.26, speed: 0.62,  phase: 5.1, yearMin: 2008 },
  { tilt: 0.14,  rx: 1.40, ry: 0.42, speed: -0.52, phase: 1.2, yearMin: 2018 },
];

const ANCIENT_HEARTHS: [number, number][] = [
  [44.4, 32.5], [31.2, 29.8], [35.2, 31.8], [23.7, 38.0], [68.1, 27.3], [114.3, 36.1],
];

const STARS = Array.from({ length: 120 }, () => ({
  x: srand(), y: srand(), r: 0.45 + srand() * 1.25, p: srand() * 6.28,
}));

// ---- Ultra-HD 4096×2048 Natural Earth 1:10m Asset Loader (Shared across cover remounts) ----
interface GlobeAssets {
  modern: HTMLImageElement;
  ancient: HTMLImageElement;
  mask: HTMLImageElement;
  ready: boolean;
}

let cachedAssetsPromise: Promise<GlobeAssets> | null = null;
let loadedAssets: GlobeAssets | null = null;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

function ensureGlobeAssets(): Promise<GlobeAssets> {
  if (loadedAssets?.ready) return Promise.resolve(loadedAssets);
  if (cachedAssetsPromise) return cachedAssetsPromise;
  cachedAssetsPromise = Promise.all([
    loadImage('./art/globe_modern.webp'),
    loadImage('./art/globe_ancient.webp'),
    loadImage('./art/globe_mask.webp'),
  ]).then(([modern, ancient, mask]) => {
    loadedAssets = { modern, ancient, mask, ready: true };
    return loadedAssets;
  });
  return cachedAssetsPromise;
}

// ---- WebGL Spherical Raycast Shader (4-tap RGSS anti-aliased, ZERO antimeridian mip seam) ----
const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 vUv;

uniform sampler2D uModern;
uniform sampler2D uAncient;
uniform sampler2D uMask;
uniform float uLonRad;
uniform float uLatRad;
uniform float uRewindP;
uniform float uCityFactor;
uniform float uCloudFactor;
uniform float uTime;
uniform float uIsDark;
uniform float uSize;

const float PI = 3.14159265359;
const float INV_2PI = 0.15915494309;
const float INV_PI = 0.31830988618;

vec3 sampleGlobe(vec2 uv2, float cosL0, float sinL0) {
  float r2 = dot(uv2, uv2);
  if (r2 > 1.0) r2 = 1.0;
  float nz = sqrt(max(0.0, 1.0 - r2));
  float sinLat = clamp(cosL0 * uv2.y + sinL0 * nz, -1.0, 1.0);
  float lat = asin(sinLat);
  float cz = -sinL0 * uv2.y + cosL0 * nz;
  float dLon = atan(uv2.x, cz);
  float u = (dLon + uLonRad + PI) * INV_2PI;
  float v = (0.5 * PI - lat) * INV_PI;
  vec2 texUv = vec2(u, v);

  vec3 modCol = texture2D(uModern, texUv).rgb;
  vec3 ancCol = texture2D(uAncient, texUv).rgb;
  vec3 msk = texture2D(uMask, texUv).rgb; // R=land, G=city, B=cloud

  // Drifting clouds in modern era
  vec2 cUv = vec2(u + uTime * 0.0042, v);
  float cloud = texture2D(uMask, cUv).b * uCloudFactor;

  float morph = smoothstep(0.18, 0.74, uRewindP);
  vec3 base = mix(modCol, ancCol, morph);

  // Subtle brightening for Warm Parchment light mode
  if (uIsDark < 0.5) {
    vec3 lightMod = mix(modCol, vec3(0.76, 0.85, 0.90), 0.30 * (1.0 - msk.r))
                  + vec3(0.10, 0.11, 0.08) * msk.r;
    vec3 lightAnc = ancCol * 1.24 + vec3(0.09, 0.07, 0.03);
    base = mix(lightMod, lightAnc, morph);
  }

  // Soft wisps of cloud cover
  vec3 cloudTint = mix(vec3(0.86, 0.94, 1.0), vec3(0.98, 0.97, 0.95), 1.0 - uIsDark);
  base = mix(base, cloudTint, cloud * 0.34 * (1.0 - morph));

  // Crisp directional sunlight + ambient hemisphere fill
  vec3 n = vec3(uv2.x, uv2.y, nz);
  vec3 lightDir = normalize(vec3(-0.38, 0.34, 0.86));
  float diff = max(0.0, dot(n, lightDir));
  float ambient = uIsDark > 0.5 ? 0.50 : 0.70;
  float shade = ambient + (1.0 - ambient + 0.16) * pow(diff, 0.82);

  // Ocean specular sun glint (modern era only)
  vec3 halfV = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(0.0, dot(n, halfV)), 28.0) * (1.0 - msk.r) * (1.0 - cloud * 0.7);
  float specAmt = (uIsDark > 0.5 ? 0.28 : 0.18) * (1.0 - morph);

  vec3 col = base * shade + vec3(0.68, 0.90, 1.0) * spec * specAmt;

  // 4K Black Marble "萬家燈火" city-light webs (fades gently in daylight/parchment)
  float cityBoost = mix(1.0, 0.62, 1.0 - diff) * uCityFactor * (uIsDark > 0.5 ? 1.05 : 0.45);
  float cityInt = msk.g * cityBoost;
  vec3 cityGlow = mix(vec3(1.0, 0.68, 0.22), vec3(1.0, 0.96, 0.78), smoothstep(0.25, 0.9, msk.g));
  col += cityGlow * cityInt * 0.92;

  return col;
}

void main() {
  float r = length(vUv);
  float aa = 2.6 / uSize;
  float alpha = 1.0 - smoothstep(1.0 - aa, 1.0, r);
  if (alpha <= 0.002) discard;

  float cosL0 = cos(uLatRad);
  float sinL0 = sin(uLatRad);

  // 4-tap Rotated-Grid Supersampling (RGSS) for razor-sharp coastlines during rotation
  vec2 d = vec2(0.75 / uSize, 0.25 / uSize);
  vec3 c = sampleGlobe(vUv + vec2( d.x,  d.y), cosL0, sinL0)
         + sampleGlobe(vUv + vec2(-d.x, -d.y), cosL0, sinL0)
         + sampleGlobe(vUv + vec2(-d.y,  d.x), cosL0, sinL0)
         + sampleGlobe(vUv + vec2( d.y, -d.x), cosL0, sinL0);
  c *= 0.25;

  // Fresnel Rayleigh atmospheric limb glow
  float nz = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
  float fresnel = pow(1.0 - nz, 3.0);
  float morph = smoothstep(0.18, 0.74, uRewindP);
  vec3 rimCol = mix(vec3(0.32, 0.88, 0.95), vec3(0.90, 0.72, 0.36), morph);
  c += rimCol * fresnel * (uIsDark > 0.5 ? 0.58 : 0.34);

  gl_FragColor = vec4(clamp(c, 0.0, 1.0), alpha);
}
`;

interface WebGLSphereRenderer {
  canvas: HTMLCanvasElement;
  render: (
    sizePx: number,
    lonRad: number,
    latRad: number,
    rewindP: number,
    cityFactor: number,
    cloudFactor: number,
    time: number,
    isDark: boolean,
  ) => void;
  uploadTextures: (assets: GlobeAssets) => void;
  dispose: () => void;
}

function createWebGLRenderer(): WebGLSphereRenderer | null {
  const glCanvas = document.createElement('canvas');
  const gl = glCanvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
  }) as WebGLRenderingContext | null;
  if (!gl) return null;

  const compile = (type: number, src: string): WebGLShader | null => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }

  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const posLoc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const makeTex = (unit: number): WebGLTexture | null => {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // 1x1 sapphire placeholder
    gl.texImage2D(
      gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE,
      new Uint8Array([10, 28, 56]),
    );
    return tex;
  };

  const tModern = makeTex(0);
  const tAncient = makeTex(1);
  const tMask = makeTex(2);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);

  const loc = {
    uModern: gl.getUniformLocation(prog, 'uModern'),
    uAncient: gl.getUniformLocation(prog, 'uAncient'),
    uMask: gl.getUniformLocation(prog, 'uMask'),
    uLonRad: gl.getUniformLocation(prog, 'uLonRad'),
    uLatRad: gl.getUniformLocation(prog, 'uLatRad'),
    uRewindP: gl.getUniformLocation(prog, 'uRewindP'),
    uCityFactor: gl.getUniformLocation(prog, 'uCityFactor'),
    uCloudFactor: gl.getUniformLocation(prog, 'uCloudFactor'),
    uTime: gl.getUniformLocation(prog, 'uTime'),
    uIsDark: gl.getUniformLocation(prog, 'uIsDark'),
    uSize: gl.getUniformLocation(prog, 'uSize'),
  };

  gl.uniform1i(loc.uModern, 0);
  gl.uniform1i(loc.uAncient, 1);
  gl.uniform1i(loc.uMask, 2);

  let curSize = 0;

  return {
    canvas: glCanvas,
    uploadTextures(assets: GlobeAssets) {
      const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
      const uploadOne = (unit: number, tex: WebGLTexture | null, img: HTMLImageElement) => {
        if (!tex) return;
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        if (img.width <= maxTex && img.height <= maxTex) {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        } else {
          // Graceful downscale on older mobile GPUs with 2048px texture limit
          const sc = Math.min(maxTex / img.width, maxTex / img.height);
          const tmp = document.createElement('canvas');
          tmp.width = Math.floor(img.width * sc);
          tmp.height = Math.floor(img.height * sc);
          tmp.getContext('2d')!.drawImage(img, 0, 0, tmp.width, tmp.height);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, tmp);
        }
      };
      uploadOne(0, tModern, assets.modern);
      uploadOne(1, tAncient, assets.ancient);
      uploadOne(2, tMask, assets.mask);
    },
    render(sizePx, lonRad, latRad, rewindP, cityFactor, cloudFactor, time, isDark) {
      const S = Math.max(256, Math.min(1080, sizePx));
      if (curSize !== S) {
        curSize = S;
        glCanvas.width = S;
        glCanvas.height = S;
        gl.viewport(0, 0, S, S);
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniform1f(loc.uLonRad, lonRad);
      gl.uniform1f(loc.uLatRad, latRad);
      gl.uniform1f(loc.uRewindP, rewindP);
      gl.uniform1f(loc.uCityFactor, cityFactor);
      gl.uniform1f(loc.uCloudFactor, cloudFactor);
      gl.uniform1f(loc.uTime, time);
      gl.uniform1f(loc.uIsDark, isDark ? 1.0 : 0.0);
      gl.uniform1f(loc.uSize, S);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    },
    dispose() {
      gl.deleteTexture(tModern);
      gl.deleteTexture(tAncient);
      gl.deleteTexture(tMask);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

// ---- HiDPI Bilinear Canvas2D Fallback (used only if WebGL is unavailable) ----
interface FallbackSphere {
  ready: boolean;
  setAssets: (assets: GlobeAssets) => void;
  drawTo: (
    ctx: CanvasRenderingContext2D,
    cx: number, cy: number, R: number, sizePx: number,
    lonRad: number, latRad: number, rewindP: number, cityFactor: number, isDark: boolean,
  ) => void;
}

function createCanvas2DFallback(): FallbackSphere {
  let tw = 0, th = 0;
  let modD: Uint8ClampedArray | null = null;
  let ancD: Uint8ClampedArray | null = null;
  let mskD: Uint8ClampedArray | null = null;
  let bufC: HTMLCanvasElement | null = null;
  let bufCtx: CanvasRenderingContext2D | null = null;
  let imgData: ImageData | null = null;
  let lutD = 0;
  let pIdx = new Int32Array(0);
  let latArr = new Float32Array(0);
  let dLonArr = new Float32Array(0);
  let shadeArr = new Float32Array(0);
  let alphaArr = new Uint8Array(0);
  let lutN = 0;

  function sampleBilin(data: Uint8ClampedArray, w: number, h: number, fx: number, fy: number, ch: number): number {
    const x0 = Math.floor(fx) % w;
    const x0w = x0 < 0 ? x0 + w : x0;
    const x1w = (x0w + 1) % w;
    const y0 = Math.max(0, Math.min(h - 1, Math.floor(fy)));
    const y1 = Math.min(h - 1, y0 + 1);
    const tx = fx - Math.floor(fx);
    const ty = fy - y0;
    const i00 = (y0 * w + x0w) * 4 + ch;
    const i10 = (y0 * w + x1w) * 4 + ch;
    const i01 = (y1 * w + x0w) * 4 + ch;
    const i11 = (y1 * w + x1w) * 4 + ch;
    const top = data[i00] + (data[i10] - data[i00]) * tx;
    const bot = data[i01] + (data[i11] - data[i01]) * tx;
    return top + (bot - top) * ty;
  }

  function buildLUT(D: number, latRad: number) {
    if (lutD === D) return;
    lutD = D;
    bufC = document.createElement('canvas');
    bufC.width = D;
    bufC.height = D;
    bufCtx = bufC.getContext('2d')!;
    imgData = bufCtx.createImageData(D, D);
    const rad = D * 0.5;
    const cosL0 = Math.cos(latRad);
    const sinL0 = Math.sin(latRad);
    const maxN = D * D;
    pIdx = new Int32Array(maxN);
    latArr = new Float32Array(maxN);
    dLonArr = new Float32Array(maxN);
    shadeArr = new Float32Array(maxN);
    alphaArr = new Uint8Array(maxN);
    let n = 0;
    for (let py = 0; py < D; py++) {
      const ny = -(py + 0.5 - rad) / rad;
      for (let px = 0; px < D; px++) {
        const nx = (px + 0.5 - rad) / rad;
        const r2 = nx * nx + ny * ny;
        if (r2 > 1.0) continue;
        const nz = Math.sqrt(Math.max(0, 1.0 - r2));
        const lat = Math.asin(Math.max(-1, Math.min(1, cosL0 * ny + sinL0 * nz)));
        const cz = -sinL0 * ny + cosL0 * nz;
        const dLon = Math.atan2(nx, cz);
        const diff = Math.max(0, nx * -0.38 + ny * 0.34 + nz * 0.86);
        const edge = (1.0 - Math.sqrt(r2)) * rad;
        pIdx[n] = (py * D + px) * 4;
        latArr[n] = (Math.PI * 0.5 - lat) / Math.PI;
        dLonArr[n] = dLon;
        shadeArr[n] = 0.50 + 0.66 * Math.pow(diff, 0.82);
        alphaArr[n] = edge >= 1.3 ? 255 : Math.max(0, Math.round((edge / 1.3) * 255));
        n++;
      }
    }
    lutN = n;
  }

  return {
    ready: false,
    setAssets(assets: GlobeAssets) {
      tw = 2048;
      th = 1024;
      const pull = (im: HTMLImageElement) => {
        const c = document.createElement('canvas');
        c.width = tw; c.height = th;
        const x = c.getContext('2d')!;
        x.drawImage(im, 0, 0, tw, th);
        return x.getImageData(0, 0, tw, th).data;
      };
      modD = pull(assets.modern);
      ancD = pull(assets.ancient);
      mskD = pull(assets.mask);
      this.ready = true;
    },
    drawTo(ctx, cx, cy, R, sizePx, lonRad, latRad, rewindP, cityFactor, isDark) {
      if (!modD || !ancD || !mskD) return;
      const D = Math.max(240, Math.min(640, Math.round(sizePx)));
      buildLUT(D, latRad);
      const dst = imgData!.data;
      const morph = Math.max(0, Math.min(1, (rewindP - 0.18) / 0.56));
      for (let i = 0; i < lutN; i++) {
        const u = ((dLonArr[i] + lonRad + Math.PI) / (Math.PI * 2)) * tw;
        const v = latArr[i] * (th - 1);
        const mr = sampleBilin(modD, tw, th, u, v, 0);
        const mg = sampleBilin(modD, tw, th, u, v, 1);
        const mb = sampleBilin(modD, tw, th, u, v, 2);
        const ar = sampleBilin(ancD, tw, th, u, v, 0);
        const ag = sampleBilin(ancD, tw, th, u, v, 1);
        const ab = sampleBilin(ancD, tw, th, u, v, 2);
        const ci = sampleBilin(mskD, tw, th, u, v, 1) * (1 / 255) * cityFactor * (isDark ? 1.0 : 0.45);
        const sh = shadeArr[i];
        const di = pIdx[i];
        const r = (mr + (ar - mr) * morph) * sh + ci * 245;
        const g = (mg + (ag - mg) * morph) * sh + ci * 195;
        const b = (mb + (ab - mb) * morph) * sh + ci * 105;
        dst[di]     = r > 255 ? 255 : r;
        dst[di + 1] = g > 255 ? 255 : g;
        dst[di + 2] = b > 255 ? 255 : b;
        dst[di + 3] = alphaArr[i];
      }
      bufCtx!.putImageData(imgData!, 0, 0);
      ctx.drawImage(bufC!, cx - R, cy - R, R * 2, R * 2);
    },
  };
}

function mix3(a: number[], b: number[], k: number): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

function mixRGBStr(a: number[], b: number[], k: number): string {
  const m = mix3(a, b, k);
  return `rgb(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])})`;
}

function projectOrtho(lonDeg: number, latDeg: number, lon0: number, lat0: number, cx: number, cy: number, R: number) {
  const lon = (lonDeg * Math.PI) / 180;
  const lat = (latDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  const dLon = lon - lon0;
  const x = cosLat * Math.sin(dLon);
  const y = Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * cosLat * Math.cos(dLon);
  const z = Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * cosLat * Math.cos(dLon);
  return { x: cx + x * R, y: cy - y * R, z, vis: z >= 0 };
}

export interface TimelineSnap {
  year: number;
  yearText: string;
  era: EraNum;
  tag: string;
  msg: string;
}

export function getTimelineSnapshot(p: number): TimelineSnap {
  const stops: { p: number; yr: number; era: EraNum; tag: string; msg: string }[] = [
    { p: 0.00, yr: 2026, era: 6, tag: 'MODERN EARTH · 太空站與萬家燈火', msg: '🛰️ 2026 現代地球：ISS 太空站、衛星群與萬家燈火 — 長按倒流時光' },
    { p: 0.16, yr: 1969, era: 6, tag: 'ERA 6 · 太空競賽與冷戰', msg: '🚀 衛星剛升空、燈火集中歐美與日港，全球冷戰對峙' },
    { p: 0.34, yr: 1840, era: 5, tag: 'ERA 5 · 工業蒸氣與大碰撞', msg: '⚙️ 太空重歸寂靜，只剩煤氣燈與蒸氣航道連結東西方' },
    { p: 0.54, yr: 1433, era: 4, tag: 'ERA 4 · 大航海古銅海圖', msg: '⛵ 萬家燈火消退，化作 32 方位古海圖與鄂圖曼／大明／西葡時代' },
    { p: 0.72, yr: 830,  era: 3, tag: 'ERA 3 · 絲路與巴格達金脈', msg: '🐪 巴格達智慧宮、拜占庭、耶路撒冷與盛唐長安東西輝映' },
    { p: 0.87, yr: -49,  era: 2, tag: 'ERA 2 · 古典帝國星圖', msg: '🏛️ 古羅馬、古希臘、猶大耶路撒冷、古波斯與秦漢並立' },
    { p: 1.00, yr: -3200,era: 1, tag: 'ERA 1 · 遠古文明篝火', msg: '🔥 大地重回漆黑，只餘兩河、埃及、古以色列、愛琴海與華夏篝火' },
  ];
  let idx = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    if (p >= stops[i].p) idx = i;
  }
  const a = stops[idx];
  const b = stops[Math.min(stops.length - 1, idx + 1)];
  const frac = a.p === b.p ? 0 : Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p)));
  const yr = Math.round(a.yr + (b.yr - a.yr) * frac);
  const yearText = yr > 0 ? `${yr} CE` : `前 ${Math.abs(yr)} 年`;
  const cur = frac > 0.55 ? b : a;
  return { year: yr, yearText, era: cur.era, tag: cur.tag, msg: cur.msg };
}

export interface CoverMountOpts {
  onEnterAtlas: (era: EraNum) => void;
  onResumeChapter: (chapterId: string) => void;
  onOpenSettings: () => void;
}

export function mountCoverView(root: HTMLElement, opts: CoverMountOpts): () => void {
  const lastCh = store.progress.lastChapterId;

  root.innerHTML = `
    <div class="cover-view folio-next">
      <canvas id="cover-canvas" class="cover-canvas"></canvas>

      <div class="cover-hud-top">
        <div style="min-width:0;flex:1;">
          <div id="cover-era-tag" class="truncate" style="font-size:11.5px;font-weight:700;letter-spacing:0.10em;text-transform:uppercase;color:var(--cyan);">
            MODERN EARTH · 太空站與萬家燈火
          </div>
          <div id="cover-year-big" class="font-mono" style="font-size:32px;font-weight:700;line-height:1.15;margin-top:2px;">
            2026 CE
          </div>
        </div>
        <div class="flex-row" style="gap:6px;flex-shrink:0;">
          <button id="btn-reset-2026" type="button" class="icon-btn gold-edge hidden">↺ 2026</button>
          <button id="btn-cover-settings" type="button" class="icon-btn" aria-label="設定">⚙️ 設定</button>
        </div>
      </div>

      <div class="cover-bottom-dock">
        <div class="cover-inner">
          <div id="cover-moment-badge" style="padding:7px 14px;border-radius:999px;border:1px solid var(--border);background:var(--bg-glass);backdrop-filter:blur(12px);font-size:12.5px;font-weight:600;text-align:center;">
            🛰️ 2026 現代地球：ISS 太空站、衛星群與萬家燈火 — 長按倒流時光
          </div>

          <div class="stack-sm" style="gap:4px;">
            <input id="cover-time-slider" type="range" min="0" max="1000" value="1000" class="codex-slider" aria-label="時間軸滑桿（左=前3200遠古，右=2026現代）" />
            <div class="flex-between font-mono" style="font-size:11.5px;color:var(--ink-muted);">
              <span>前3200 遠古</span>
              <span>830 絲路</span>
              <span>1433 大航海</span>
              <span>1840 工業</span>
              <span>2026 現代</span>
            </div>
          </div>

          <div style="text-align:center;margin-top:2px;">
            <div class="gilded-rule" style="width:110px;margin:0 auto 6px;"></div>
            <h1 class="serif-title gold-foil" style="margin:0;font-size:32px;font-weight:900;letter-spacing:0.16em;">互動世界史</h1>
            <p style="margin:4px 0 0;font-size:12.5px;letter-spacing:0.1em;color:var(--ink-muted);">
              古帝國 ↔ 現代列國動態演變 × 博物館水粉插畫 × 權威書目
            </p>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <button id="btn-hold-rewind" type="button" class="hold-btn">
              <span>⏳</span><span id="hold-btn-label">按住時光倒流</span>
            </button>
            <button id="btn-enter-era" type="button" class="enter-btn">
              進入世界輿圖 →
            </button>
          </div>

          ${lastCh ? `
            <button id="btn-resume-ch" type="button" class="icon-btn gold-edge" style="width:100%;padding:9px 12px;border-radius:12px;">
              📖 繼續上次閱讀進度 →
            </button>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  const canvas = root.querySelector('#cover-canvas') as HTMLCanvasElement;
  const slider = root.querySelector('#cover-time-slider') as HTMLInputElement;
  const holdBtn = root.querySelector('#btn-hold-rewind') as HTMLButtonElement;
  const enterBtn = root.querySelector('#btn-enter-era') as HTMLButtonElement;
  const resetBtn = root.querySelector('#btn-reset-2026') as HTMLButtonElement;
  const settingsBtn = root.querySelector('#btn-cover-settings') as HTMLButtonElement;
  const resumeBtn = root.querySelector('#btn-resume-ch') as HTMLButtonElement | null;

  const st = {
    rewindP: 0, // 0 = 2026 Modern (RIGHT), 1 = 3200 BCE Ancient (LEFT)
    holding: false,
    fastForward: false,
    globeLon: 72,
    dragging: false,
    lastX: 0,
    startY: 0,
    t: 0,
    texFade: 0,
    texturesReady: false,
  };

  let alive = true;
  const glRenderer = createWebGLRenderer();
  const fallback = glRenderer ? null : createCanvas2DFallback();

  ensureGlobeAssets()
    .then((assets) => {
      if (!alive) return;
      if (glRenderer) glRenderer.uploadTextures(assets);
      else fallback?.setAssets(assets);
      st.texturesReady = true;
    })
    .catch(() => {
      // Keep atmospheric placeholder gracefully if offline before first cache
    });

  function tok(name: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function updateHUD(): void {
    const snap = getTimelineSnapshot(st.rewindP);
    (root.querySelector('#cover-year-big') as HTMLElement).textContent = snap.yearText;
    const tagEl = root.querySelector('#cover-era-tag') as HTMLElement;
    tagEl.textContent = snap.tag;
    tagEl.style.color = st.rewindP < 0.22 ? tok('--cyan') : tok('--gold');
    (root.querySelector('#cover-moment-badge') as HTMLElement).textContent = snap.msg;
    slider.value = String(Math.round((1 - st.rewindP) * 1000));
    resetBtn.classList.toggle('hidden', st.rewindP < 0.04);
    enterBtn.textContent = st.rewindP < 0.05 ? '進入世界輿圖 →' : `進入 Era ${snap.era} 輿圖 →`;
    (root.querySelector('#hold-btn-label') as HTMLElement).textContent =
      st.holding ? '正在時光倒流⋯' : st.rewindP >= 0.99 ? '已抵遠古文明' : '按住時光倒流';
  }

  function drawISS(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, alpha: number): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;

    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 18);
    g.addColorStop(0, 'rgba(92,225,230,0.45)');
    g.addColorStop(1, 'rgba(92,225,230,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#E8F2FF'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-3.2, -2.6, 6.4, 5.2);

    ctx.fillStyle = '#EAB854';
    ctx.strokeStyle = '#8F5B16'; ctx.lineWidth = 0.6;
    [-11, -7.2, 7.2, 11].forEach((wx) => {
      ctx.fillRect(wx - 1.3, -9.5, 2.6, 7.6);
      ctx.fillRect(wx - 1.3, 1.9, 2.6, 7.6);
    });

    ctx.rotate(-angle);
    ctx.font = '700 11px monospace';
    const tw = ctx.measureText('ISS 太空站').width + 10;
    ctx.fillStyle = 'rgba(6, 14, 26, 0.80)';
    ctx.beginPath(); ctx.roundRect(14, -14, tw, 17, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(138, 243, 250, 0.55)'; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.fillStyle = '#9BF8FF';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('ISS 太空站', 19, -5);
    ctx.restore();
  }

  function drawSatLayer(ctx: CanvasRenderingContext2D, cx: number, cy: number, R: number, year: number, frontPass: boolean): void {
    SATELLITES.forEach((sat) => {
      if (year < sat.yearMin) return;
      const satAlpha = Math.min(1, (year - sat.yearMin) / 22);
      const a = st.t * sat.speed + sat.phase;
      const isFront = Math.sin(a) >= 0;
      const rx = R * sat.rx;
      const ry = R * sat.ry;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sat.tilt);
      ctx.strokeStyle = '#5CE1E6';
      ctx.globalAlpha = satAlpha * (frontPass ? 0.25 : 0.10);
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, frontPass ? 0 : Math.PI, frontPass ? Math.PI : Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (isFront === frontPass) {
        const lx = Math.cos(a) * rx;
        const ly = Math.sin(a) * ry;
        const gx = cx + lx * Math.cos(sat.tilt) - ly * Math.sin(sat.tilt);
        const gy = cy + lx * Math.sin(sat.tilt) + ly * Math.cos(sat.tilt);

        const aPrev = a - (sat.speed > 0 ? 0.30 : -0.30);
        const px = cx + Math.cos(aPrev) * rx * Math.cos(sat.tilt) - Math.sin(aPrev) * ry * Math.sin(sat.tilt);
        const py = cy + Math.cos(aPrev) * rx * Math.sin(sat.tilt) + Math.sin(aPrev) * ry * Math.cos(sat.tilt);

        const tg = ctx.createLinearGradient(gx, gy, px, py);
        tg.addColorStop(0, `rgba(140,248,255,${0.8 * satAlpha})`);
        tg.addColorStop(1, 'rgba(92,225,230,0)');
        ctx.strokeStyle = tg;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(px, py); ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = satAlpha;
        ctx.beginPath(); ctx.arc(gx, gy, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    });

    if (year >= 1998) {
      const issAlpha = Math.min(1, (year - 1998) / 14);
      const issA = st.t * 0.44 + 0.95;
      const isFront = Math.sin(issA) >= 0;
      const rx = R * 1.22;
      const ry = R * 0.34;
      const tilt = -0.32;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);
      ctx.strokeStyle = '#FFE39E';
      ctx.globalAlpha = issAlpha * (frontPass ? 0.44 : 0.16);
      ctx.lineWidth = 1.1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, frontPass ? 0 : Math.PI, frontPass ? Math.PI : Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      if (isFront === frontPass) {
        const lx = Math.cos(issA) * rx;
        const ly = Math.sin(issA) * ry;
        const gx = cx + lx * Math.cos(tilt) - ly * Math.sin(tilt);
        const gy = cy + lx * Math.sin(tilt) + ly * Math.cos(tilt);
        drawISS(ctx, gx, gy, tilt + 0.25, issAlpha);
      }
    }
  }

  let rafId = 0;
  function draw(): void {
    st.t += 0.016;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    const ctx = canvas.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = store.settings.theme === 'dark';
    const p = st.rewindP;
    const snap = getTimelineSnapshot(p);
    const curYear = snap.year;

    if (st.holding && st.rewindP < 1) {
      st.rewindP = Math.min(1, st.rewindP + 0.0046);
      st.globeLon -= 1.25;
      updateHUD();
    } else if (st.fastForward && st.rewindP > 0) {
      st.rewindP = Math.max(0, st.rewindP - 0.025);
      st.globeLon += 2.2;
      if (st.rewindP === 0) st.fastForward = false;
      updateHUD();
    } else if (!st.dragging) {
      st.globeLon += 0.14;
    }

    if (st.texturesReady && st.texFade < 1) {
      st.texFade = Math.min(1, st.texFade + 0.08);
    }

    ctx.fillStyle = tok('--bg');
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = Math.min(h * 0.37, Math.max(198, h * 0.36));
    const R = Math.min(w * 0.40, h * 0.23, 192);

    // Ambient cosmic halo
    const halo = ctx.createRadialGradient(cx, cy, R * 0.62, cx, cy, R * 1.95);
    if (p < 0.35) {
      const k = 1 - p / 0.35;
      halo.addColorStop(0, `rgba(92,225,230,${(isDark ? 0.28 : 0.14) * k})`);
      halo.addColorStop(0.55, `rgba(228,183,96,${(isDark ? 0.12 : 0.08) * (1 - k)})`);
    } else {
      halo.addColorStop(0, isDark ? 'rgba(228,183,96,0.26)' : 'rgba(169,119,38,0.18)');
      halo.addColorStop(0.65, isDark ? 'rgba(217,88,67,0.08)' : 'rgba(179,57,42,0.05)');
    }
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // Twinkling stars
    STARS.forEach((s) => {
      ctx.fillStyle = p < 0.3 ? '#D4F8FF' : '#FFEEC0';
      ctx.globalAlpha = (isDark ? 0.60 : 0.18) * (0.45 + 0.55 * Math.sin(st.t * 1.5 + s.p));
      ctx.beginPath(); ctx.arc(s.x * w, s.y * h * 0.72, s.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Portolan 32-ray compass lines in Era 3–5
    const rhumbAlpha = Math.max(0, Math.sin(Math.min(1, Math.max(0, (p - 0.22) / 0.72)) * Math.PI));
    if (rhumbAlpha > 0.02) {
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2 + p * 0.35;
        ctx.strokeStyle = i % 4 === 0 ? tok('--gold') : tok('--accent-2');
        ctx.globalAlpha = rhumbAlpha * (i % 4 === 0 ? 0.24 : 0.09);
        ctx.lineWidth = i % 4 === 0 ? 1.1 : 0.7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * Math.max(w, h), cy + Math.sin(a) * Math.max(w, h));
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    drawSatLayer(ctx, cx, cy, R, curYear, false);

    const lon0 = (st.globeLon * Math.PI) / 180;
    const lat0 = (21 * Math.PI) / 180;
    const cityFactor = Math.max(0, Math.min(1, (curYear - 1750) / 260));
    const cloudFactor = Math.max(0, Math.min(1, (1 - p / 0.42)));

    // Atmospheric sapphire placeholder base sphere (prevents flash during texture decode)
    const baseGrad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.1, cx, cy, R);
    if (p < 0.45) {
      baseGrad.addColorStop(0, isDark ? '#18446E' : '#B8D4E6');
      baseGrad.addColorStop(1, isDark ? '#07172D' : '#6A94B2');
    } else {
      baseGrad.addColorStop(0, isDark ? '#3B2C1B' : '#DFC798');
      baseGrad.addColorStop(1, isDark ? '#161009' : '#B59662');
    }
    ctx.fillStyle = baseGrad;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

    // Render Ultra-HD 4K 1:10m Earth Globe (WebGL RGSS shader or HiDPI bilinear Canvas2D fallback)
    const sizePx = Math.ceil(R * 2 * dpr) + 4;
    if (st.texFade > 0.01) {
      ctx.save();
      ctx.globalAlpha = st.texFade;
      if (glRenderer) {
        glRenderer.render(sizePx, lon0, lat0, p, cityFactor, cloudFactor, st.t, isDark);
        ctx.drawImage(glRenderer.canvas, cx - R, cy - R, R * 2, R * 2);
      } else if (fallback?.ready) {
        fallback.drawTo(ctx, cx, cy, R, sizePx, lon0, lat0, p, cityFactor, isDark);
      }
      ctx.restore();
    }

    // Clipped subtle animated overlay layers on the sphere surface
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

    // Crisp twinkling micro-beacons over major hubs (complements 4K Black Marble city-light webs)
    if (curYear > 1740) {
      CITY_SPARKS.forEach((sp) => {
        if (curYear < sp.eraMin) return;
        const pt = projectOrtho(sp.lon, sp.lat, lon0, lat0, cx, cy, R);
        if (!pt.vis || pt.z < 0.08) return;
        const fadeIn = Math.min(1, (curYear - sp.eraMin) / 70);
        const twinkle = 0.65 + 0.35 * Math.sin(st.t * 3.6 + sp.ph);
        const intensity = fadeIn * Math.min(1, pt.z * 2.0) * twinkle * (isDark ? 0.92 : 0.45);
        if (sp.core) {
          const cg = ctx.createRadialGradient(pt.x, pt.y, 0.2, pt.x, pt.y, 7);
          cg.addColorStop(0, `rgba(255,244,185,${0.55 * intensity})`);
          cg.addColorStop(1, 'rgba(255,170,60,0)');
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 7, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = sp.core ? '#FFFCE6' : '#FFE099';
        ctx.globalAlpha = (sp.core ? 0.88 : 0.56) * intensity;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, sp.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    // Modern flight / data network arcs
    if (curYear > 1955) {
      const netA = Math.min(1, (curYear - 1955) / 45);
      const flightArcs: [number, number][][] = [
        [[114.2, 22.3], [55.3, 25.2], [-0.1, 51.5]],
        [[139.7, 35.7], [114.2, 22.3], [103.8, 1.3]],
        [[55.3, 25.2], [31.2, 30.0], [2.3, 48.8]],
      ];
      ctx.strokeStyle = '#7AF3FA';
      ctx.globalAlpha = netA * (isDark ? 0.34 : 0.26);
      ctx.lineWidth = 0.95;
      flightArcs.forEach((line) => {
        ctx.beginPath();
        let started = false;
        line.forEach(([lo, la]) => {
          const pt = projectOrtho(lo, la, lon0, lat0, cx, cy, R);
          if (pt.vis) { if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y); }
        });
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }

    // Historical golden maritime & Silk Road arcs
    const routeAlpha = Math.max(0, Math.sin(Math.min(1, Math.max(0, (p - 0.30) / 0.62)) * Math.PI));
    if (routeAlpha > 0.04) {
      const arcs: [number, number][][] = [
        [[118.8, 32], [103.8, 1.3], [75.8, 11.2], [44, 12.8]],
        [[108.9, 34.3], [68, 38], [44.4, 33.3], [12.5, 41.9]],
      ];
      ctx.strokeStyle = tok('--gold-hi');
      ctx.globalAlpha = routeAlpha * 0.88;
      ctx.lineWidth = 1.75;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = st.t * 20;
      arcs.forEach((line) => {
        ctx.beginPath();
        let started = false;
        line.forEach(([lo, la]) => {
          const pt = projectOrtho(lo, la, lon0, lat0, cx, cy, R);
          if (pt.vis) { if (!started) { ctx.moveTo(pt.x, pt.y); started = true; } else ctx.lineTo(pt.x, pt.y); }
        });
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    // Ancient primordial hearth fires
    const ancientAlpha = Math.max(0, (p - 0.70) / 0.30);
    if (ancientAlpha > 0.02) {
      ANCIENT_HEARTHS.forEach(([lo, la], idx) => {
        const pt = projectOrtho(lo, la, lon0, lat0, cx, cy, R);
        if (pt.vis && pt.z > 0.1) {
          const flick = 0.85 + 0.25 * Math.sin(st.t * 6 + idx * 2);
          const fg = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, 17 * flick);
          fg.addColorStop(0, `rgba(255,155,65,${0.92 * ancientAlpha})`);
          fg.addColorStop(1, 'rgba(255,80,20,0)');
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 17 * flick, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFF0B8';
          ctx.globalAlpha = ancientAlpha;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 3.0, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
    }

    ctx.restore();

    // Subtle crisp atmospheric rim ring
    ctx.strokeStyle = p < 0.35 ? mixRGBStr([92, 225, 230], [228, 183, 96], p / 0.35) : tok('--gold');
    ctx.globalAlpha = isDark ? 0.72 : 0.60;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(cx, cy, R + 0.8, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;

    // Rewind progress ring
    if (p > 0.005) {
      ctx.strokeStyle = tok('--gold-hi');
      ctx.lineWidth = st.holding ? 3.2 : 2.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.12, -Math.PI / 2, -Math.PI / 2 - p * Math.PI * 2, true);
      ctx.stroke();
    }

    drawSatLayer(ctx, cx, cy, R, curYear, true);

    // Antique Armillary Ring
    const armAlpha = Math.min(1, p * 2.2);
    if (armAlpha > 0.04) {
      ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha = armAlpha * 0.65;
      ctx.strokeStyle = tok('--gold'); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(0, 0, R * 1.21, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2 - p * 2.4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * R * 1.17, Math.sin(a) * R * 1.17);
        ctx.lineTo(Math.cos(a) * R * (i % 4 === 0 ? 1.25 : 1.21), Math.sin(a) * R * (i % 4 === 0 ? 1.25 : 1.21));
        ctx.stroke();
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(draw);
  }

  // Interactive events
  let holdTimer: number | null = null;
  const startHold = (e: PointerEvent) => {
    e.preventDefault();
    st.fastForward = false;
    st.holding = true;
    holdBtn.classList.add('is-holding');
    store.haptic(14);
    updateHUD();
  };
  const stopHold = () => {
    if (holdTimer) { window.clearTimeout(holdTimer); holdTimer = null; }
    if (!st.holding) return;
    st.holding = false;
    holdBtn.classList.remove('is-holding');
    updateHUD();
  };
  const onWinUp = () => { stopHold(); st.dragging = false; };

  holdBtn.addEventListener('pointerdown', startHold);
  window.addEventListener('pointerup', onWinUp);
  window.addEventListener('pointercancel', onWinUp);

  canvas.addEventListener('pointerdown', (e) => {
    st.dragging = true;
    st.lastX = e.clientX;
    st.startY = e.clientY;
    st.fastForward = false;
    holdTimer = window.setTimeout(() => {
      st.holding = true;
      holdBtn.classList.add('is-holding');
      store.haptic(14);
      updateHUD();
    }, 180);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.startY;
    if (Math.abs(dy) > 10 && holdTimer) {
      window.clearTimeout(holdTimer);
      holdTimer = null;
    }
    if (Math.abs(dx) > 4) {
      if (holdTimer) { window.clearTimeout(holdTimer); holdTimer = null; }
      st.globeLon -= dx * 0.55;
      st.lastX = e.clientX;
    }
  });

  slider.addEventListener('input', () => {
    st.fastForward = false;
    st.rewindP = 1 - Number(slider.value) / 1000;
    updateHUD();
  });

  resetBtn.addEventListener('click', () => {
    st.fastForward = true;
    st.holding = false;
    store.haptic(10);
  });

  enterBtn.addEventListener('click', () => {
    store.haptic(14);
    const snap = getTimelineSnapshot(st.rewindP);
    opts.onEnterAtlas(st.rewindP < 0.04 ? 2 : snap.era);
  });

  settingsBtn.addEventListener('click', () => opts.onOpenSettings());
  resumeBtn?.addEventListener('click', () => { if (lastCh) opts.onResumeChapter(lastCh); });

  updateHUD();
  rafId = requestAnimationFrame(draw);

  return () => {
    alive = false;
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointerup', onWinUp);
    window.removeEventListener('pointercancel', onWinUp);
    glRenderer?.dispose();
  };
}
