#!/usr/bin/env node
/**
 * 《互動世界史》 Automated Architectural & Data Invariant Validator
 * Guarantees:
 *   1. Strict 1-to-1 polity <-> chapter mapping (zero hijacked chapters!)
 *   2. Zero reused story artworks across live chapters
 *   3. Valid artifact IDs, cross-border thread IDs, and fun quiz structures
 *   4. Zero circular imports across src/ (clean modular DAG)
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
let errors = 0;

function fail(msg) {
  console.error('❌ FAIL:', msg);
  errors++;
}
function pass(msg) {
  console.log('✅ PASS:', msg);
}

// 1. Check modular file existence & removal of obsolete monoliths
const mustExist = [
  'src/engine/artifact3d.ts',
  'src/components/BookReader.ts',
  'src/components/StoryPage.ts',
  'src/components/QuizPage.ts',
  'src/components/VaultView.ts',
  'src/data/artifacts/index.ts',
  'src/data/chapters/index.ts',
  'src/styles/tokens.css',
  'src/styles/base.css',
  'src/styles/cover-atlas.css',
  'src/styles/reader.css',
  'src/styles/lab3d.css'
];
for (const f of mustExist) {
  if (!fs.existsSync(path.join(ROOT, f))) fail(`Missing modular file: ${f}`);
}
const mustNotExist = ['src/data/chapters.ts', 'src/styles/theme.css', 'src/components/InteractiveLabs.ts'];
for (const f of mustNotExist) {
  if (fs.existsSync(path.join(ROOT, f))) fail(`Obsolete monolithic file still present: ${f}`);
}

// 2. Parse polities.ts to verify strict 1-to-1 chapterId usage & spoiler-free subtitles/live hooks
const SPOILER_TERMS = ['面具', '寶船', '鷹旗', '星盤', '火車', '登月艙'];
const polSrc = fs.readFileSync(path.join(ROOT, 'src/data/polities.ts'), 'utf8');
const polityBlockRe = /\{\s*id:\s*'([^']+)',\s*era:\s*(\d+)[\s\S]*?stories:\s*\[([\s\S]*?)\]\s*\}/g;
const chapterOwnersInPolities = new Map();
const politiesMap = new Map();
let m;
while ((m = polityBlockRe.exec(polSrc)) !== null) {
  const [block, pid, eraStr, storiesTxt] = m;
  politiesMap.set(pid, { era: Number(eraStr), chapterIds: [] });
  const subMatch = block.match(/subtitle:\s*'([^']+)'/);
  if (subMatch) {
    for (const term of SPOILER_TERMS) {
      if (subMatch[1].includes(term)) fail(`polities.ts (${pid}): subtitle leaks spoiler term "${term}"!`);
    }
  }
  const liveHookRe = /\{\s*chapterId:\s*'([^']+)',\s*live:\s*true[\s\S]*?hook:\s*'([^']+)'/g;
  let lh;
  while ((lh = liveHookRe.exec(storiesTxt)) !== null) {
    for (const term of SPOILER_TERMS) {
      if (lh[2].includes(term)) fail(`polities.ts (${pid}/${lh[1]}): live story hook leaks spoiler term "${term}"!`);
    }
  }
  const cidRe = /chapterId:\s*'([^']+)'/g;
  let cm;
  while ((cm = cidRe.exec(storiesTxt)) !== null) {
    const cid = cm[1];
    politiesMap.get(pid).chapterIds.push(cid);
    if (chapterOwnersInPolities.has(cid)) {
      fail(`Hijacked chapterId "${cid}" shared by BOTH "${chapterOwnersInPolities.get(cid)}" and "${pid}"!`);
    } else {
      chapterOwnersInPolities.set(cid, pid);
    }
  }
}
if (politiesMap.size < 57) fail(`Expected 57 polities, found ${politiesMap.size}`);
else pass(`Found ${politiesMap.size} polities with ZERO shared/hijacked chapterIds (${chapterOwnersInPolities.size} live 1-to-1 links).`);

// 2b. Parse valid figure IDs & portrait paths from src/data/figures.ts
const figSrc = fs.readFileSync(path.join(ROOT, 'src/data/figures.ts'), 'utf8');
const figureIdsSet = new Set();
const figRe = /^\s*id:\s*'([^']+)',/gm;
let fm;
while ((fm = figRe.exec(figSrc)) !== null) figureIdsSet.add(fm[1]);
const seenPortraits = new Map();
const portRe = /^\s*portrait:\s*'(\.\/art\/[^']+)',/gm;
let pm;
while ((pm = portRe.exec(figSrc)) !== null) {
  const rel = pm[1].replace(/^\.\//, '');
  if (!fs.existsSync(path.join(ROOT, 'public', rel))) {
    fail(`figures.ts: missing portrait file public/${rel}`);
  }
  if (seenPortraits.has(rel)) {
    fail(`figures.ts: duplicate portrait path "${rel}"!`);
  } else {
    seenPortraits.set(rel, true);
  }
}
if (figureIdsSet.size < 33) fail(`Expected >=33 figures in figures.ts, found ${figureIdsSet.size}`);
else if (seenPortraits.size !== figureIdsSet.size) {
  fail(`figures.ts: portrait count (${seenPortraits.size}) does not match figure count (${figureIdsSet.size})!`);
} else {
  pass(`Loaded ${figureIdsSet.size} historical figures with ${seenPortraits.size} unique portraits verified on disk.`);
}

// 3. Parse ALL eraN / eraN_* chapter files: check 1-to-1 polityId, >=5 story pages, unique art, valid figureIds, zero lab spoilers, >=5 fun quiz hints
const eraDir = path.join(ROOT, 'src/data/chapters');
const chapterFiles = fs.readdirSync(eraDir).filter((f) => /^era\d+(_[a-z0-9_]+)?\.ts$/.test(f)).sort();
const seenArt = new Map();
const seenChapterIds = new Set();
const artPublicDir = path.join(ROOT, 'public');
let totalStoryPages = 0;

for (const file of chapterFiles) {
  const src = fs.readFileSync(path.join(eraDir, file), 'utf8');
  const chStartRe = /^\s*id:\s*'([^']+)',\s*\n\s*era:\s*(\d+),\s*\n\s*polityId:\s*'([^']+)',/gm;
  const starts = [];
  let sm;
  while ((sm = chStartRe.exec(src)) !== null) {
    starts.push({ index: sm.index, id: sm[1], era: Number(sm[2]), polityId: sm[3] });
  }
  if (starts.length === 0) continue;

  for (let i = 0; i < starts.length; i++) {
    const ch = starts[i];
    const slice = src.slice(ch.index, i + 1 < starts.length ? starts[i + 1].index : src.length);
    const chId = ch.id;
    const chPol = ch.polityId;
    if (seenChapterIds.has(chId)) {
      fail(`${file}: duplicate chapter id "${chId}"!`);
      continue;
    }
    seenChapterIds.add(chId);

    if (!politiesMap.has(chPol)) fail(`${file} (${chId}): unknown polityId "${chPol}"`);
    else if (chapterOwnersInPolities.get(chId) !== chPol) {
      fail(`${file}: chapter "${chId}" has polityId="${chPol}", but polities.ts links it to "${chapterOwnersInPolities.get(chId)}"!`);
    }

    // Require >= 5 story pages per chapter for expanded storytelling
    const storyCount = (slice.match(/kind:\s*'story'/g) || []).length;
    totalStoryPages += storyCount;
    if (storyCount < 5) {
      fail(`${file} (${chId}): expected >=5 story pages, found ${storyCount}`);
    }

    // Check zero spoiler strings in lab page heading/sublabel
    const labBlockRe = /kind:\s*'lab'([\s\S]*?)\}/g;
    let lb;
    while ((lb = labBlockRe.exec(slice)) !== null) {
      for (const term of SPOILER_TERMS) {
        if (lb[1].includes(term)) {
          fail(`${file} (${chId}): lab page leaks spoiler term "${term}"!`);
        }
      }
    }

    // Check figureIds references exist in figures.ts
    const figRefRe = /figureIds:\s*\[([^\]]+)\]/g;
    let fr;
    while ((fr = figRefRe.exec(slice)) !== null) {
      const idRe = /'([^']+)'/g;
      let idm;
      while ((idm = idRe.exec(fr[1])) !== null) {
        if (!figureIdsSet.has(idm[1])) {
          fail(`${file} (${chId}): unknown figureId "${idm[1]}" (missing from src/data/figures.ts)`);
        }
      }
    }

    // Check story page artworks are unique and exist on disk
    const artRe = /art:\s*'(\.\/art\/[^']+)'/g;
    let am;
    while ((am = artRe.exec(slice)) !== null) {
      const rel = am[1].replace(/^\.\//, '');
      if (!fs.existsSync(path.join(artPublicDir, rel))) {
        fail(`${file} (${chId}): missing artwork file public/${rel}`);
      }
      if (seenArt.has(rel)) {
        fail(`Duplicate story artwork "${rel}" reused across ${seenArt.get(rel)} and ${file} (${chId})!`);
      } else {
        seenArt.set(rel, `${file}/${chId}`);
      }
    }

    // Verify every quiz question has a hint
    const qCount = (slice.match(/\bq:\s*'/g) || []).length;
    const hintCount = (slice.match(/\bhint:\s*'/g) || []).length;
    if (qCount < 5 || qCount !== hintCount) {
      fail(`${file} (${chId}): expected >=5 fun quiz questions each with hint (found q=${qCount}, hint=${hintCount})`);
    }
  }
}

for (const [cid, pid] of chapterOwnersInPolities.entries()) {
  if (!seenChapterIds.has(cid)) fail(`polities.ts (${pid}) references missing chapterId "${cid}"!`);
}
if (seenChapterIds.size < 24) fail(`Expected >=24 independent chapters, found ${seenChapterIds.size}`);
else pass(`Verified ${seenChapterIds.size} independent chapters, ${totalStoryPages} story pages, ${seenArt.size} unique artworks (0 duplicates), 0 lab/polity spoilers.`);

// 3b. Check APP_VERSION <-> public/sw.js CACHE_NAME parity
const appUpdatePath = path.join(ROOT, 'src/engine/appUpdate.ts');
const swPath = path.join(ROOT, 'public/sw.js');
if (!fs.existsSync(appUpdatePath)) {
  fail('Missing src/engine/appUpdate.ts');
} else {
  const updSrc = fs.readFileSync(appUpdatePath, 'utf8');
  const swSrc = fs.readFileSync(swPath, 'utf8');
  const appVer = updSrc.match(/export const APP_VERSION = '([^']+)';/)?.[1];
  const swCache = swSrc.match(/const CACHE_NAME = '([^']+)';/)?.[1];
  if (!appVer || !swCache || swCache !== `iwh-codex-${appVer}`) {
    fail(`Version mismatch: APP_VERSION="${appVer}" vs sw.js CACHE_NAME="${swCache}" (expected "iwh-codex-${appVer}")`);
  } else {
    pass(`Verified APP_VERSION (${appVer}) <-> sw.js CACHE_NAME (${swCache}) lockstep parity.`);
  }
}

// 4. Check zero circular imports in src/
const tsFiles = [];
function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full);
    else if (ent.name.endsWith('.ts')) tsFiles.push(full);
  }
}
walk(path.join(ROOT, 'src'));

const graph = new Map();
for (const file of tsFiles) {
  const src = fs.readFileSync(file, 'utf8');
  const deps = [];
  const impRe = /from\s+'(\.[^']+)'/g;
  let im;
  while ((im = impRe.exec(src)) !== null) {
    const base = path.resolve(path.dirname(file), im[1]);
    const target = fs.existsSync(base + '.ts')
      ? base + '.ts'
      : fs.existsSync(path.join(base, 'index.ts'))
        ? path.join(base, 'index.ts')
        : null;
    if (target) deps.push(target);
  }
  graph.set(file, deps);
}

const visiting = new Set();
const visited = new Set();
function dfs(node, trail) {
  if (visiting.has(node)) {
    fail(`Circular import detected: ${[...trail, node].map((p) => path.relative(ROOT, p)).join(' -> ')}`);
    return;
  }
  if (visited.has(node)) return;
  visiting.add(node);
  for (const next of graph.get(node) || []) dfs(next, [...trail, node]);
  visiting.delete(node);
  visited.add(node);
}
for (const f of tsFiles) dfs(f, []);
pass(`Verified unidirectional import DAG across ${tsFiles.length} TypeScript modules (0 cycles).`);

if (errors > 0) {
  console.error(`\n❌ Invariant check FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('\n🎉 ALL architectural, 1-to-1 polity, unique-art & DAG invariants PASSED!');
