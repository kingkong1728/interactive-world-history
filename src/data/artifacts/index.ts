import type { ArtifactSpec, EraNum } from '../../types';
import { PHARAOH_MASK_ARTIFACT } from './pharaohMask';
import { ZHENGHE_SHIP_ARTIFACT } from './zhengheShip';

/**
 * Playable bespoke WebGL 3D artifacts — add new batches here without touching UI/engine code!
 */
export const PLAYABLE_ARTIFACTS: ArtifactSpec[] = [
  PHARAOH_MASK_ARTIFACT,
  ZHENGHE_SHIP_ARTIFACT
];

export const ARTIFACT_MAP: Record<string, ArtifactSpec> = Object.fromEntries(
  PLAYABLE_ARTIFACTS.map((a) => [a.id, a])
);

export interface UpcomingArtifactMeta {
  id: string;
  polityId: string;
  chapterId?: string;
  era: EraNum;
  icon: string;
  name: string;
  eraLabel: string;
  batchLabel: string;
  teaser: string;
}

/**
 * Roadmap of bespoke 3D artifacts crafted batch-by-batch so every civilization gets its own museum piece.
 */
export const UPCOMING_ARTIFACTS: UpcomingArtifactMeta[] = [
  {
    id: 'roman_aquila',
    polityId: 'rome_e2',
    chapterId: 'ch2-rubicon',
    era: 2,
    icon: '🦅',
    name: '第十三軍團鎏金鷹旗',
    eraLabel: 'Era 2 · 古羅馬',
    batchLabel: '第 2 批精雕中',
    teaser: '展翅金鷹、SPQR 銘牌與緋紅軍旗——羅馬軍團寧死護衛嘅軍魂象徵。'
  },
  {
    id: 'baghdad_astrolabe',
    polityId: 'abbasid_e3',
    chapterId: 'ch3-baghdad',
    era: 3,
    icon: '🧭',
    name: '巴格達黃金黃銅星盤',
    eraLabel: 'Era 3 · 阿拔斯',
    batchLabel: '第 2 批精雕中',
    teaser: '刻滿阿拉伯星圖座標與鏤空星針嘅中古天文「掌上電腦」。'
  },
  {
    id: 'meiji_loco',
    polityId: 'meiji_e5',
    chapterId: 'ch5-meiji',
    era: 5,
    icon: '🚂',
    name: '明治新橋一號蒸氣火車頭',
    eraLabel: 'Era 5 · 明治日本',
    batchLabel: '第 2 批精雕中',
    teaser: '1872 年東京新橋至橫濱首班鐵路蒸氣機車，見證日本極速工業化。'
  },
  {
    id: 'apollo_lm',
    polityId: 'us_e6',
    chapterId: 'ch6-usa-space',
    era: 6,
    icon: '🚀',
    name: '阿波羅十一號鷹號登月艙',
    eraLabel: 'Era 6 · 現代太空',
    batchLabel: '第 2 批精雕中',
    teaser: '包覆金色隔熱箔嘅八角下降級與三角窗登月艙，人類首次踏足外星世界。'
  },
  {
    id: 'ur_lyre',
    polityId: 'sumer_e1',
    chapterId: 'ch1-sumer-babylon',
    era: 1,
    icon: '📜',
    name: '烏爾金牛首里拉琴',
    eraLabel: 'Era 1 · 兩河蘇美',
    batchLabel: '第 3 批排期中',
    teaser: '鑲嵌青金石鬍鬚與黃金牛首嘅王室樂器，見證最早嘅兩河宮廷樂舞。'
  },
  {
    id: 'antikythera_mech',
    polityId: 'greece_e2',
    chapterId: 'ch2-greece-athens',
    era: 2,
    icon: '⚙️',
    name: '安提基特拉青銅齒輪儀',
    eraLabel: 'Era 2 · 古希臘',
    batchLabel: '第 3 批排期中',
    teaser: '沉睡海底兩千年嘅精密青銅齒輪，被譽為古代世界第一部「類比電腦」。'
  },
  {
    id: 'song_armillary',
    polityId: 'tangsong_e3',
    chapterId: 'ch3-tang-song',
    era: 3,
    icon: '🔭',
    name: '北宋水運儀象台銅渾天儀',
    eraLabel: 'Era 3 · 盛唐與宋代',
    batchLabel: '第 3 批排期中',
    teaser: '結合擒縱器與水力齒輪嘅精密天文鐘，領先歐洲數百年。'
  },
  {
    id: 'ottoman_tughra_compass',
    polityId: 'ottoman_e4',
    chapterId: 'ch4-ottoman-1453',
    era: 4,
    icon: '🌙',
    name: '鄂圖曼皮里雷斯古航海羅盤',
    eraLabel: 'Era 4 · 鄂圖曼帝國',
    batchLabel: '第 3 批排期中',
    teaser: '配以精湛銅雕花押嘅地中海航海儀器，見證三洲海權黃金期。'
  },
  {
    id: 'chronometer_h4',
    polityId: 'britain_e5',
    chapterId: 'ch5-britain-industrial',
    era: 5,
    icon: '⏱️',
    name: 'H4 航海經度精密計時器',
    eraLabel: 'Era 5 · 大英帝國',
    batchLabel: '第 3 批排期中',
    teaser: '破解百年「海上經度難題」嘅精密鐘錶工藝，改寫全球遠洋航運。'
  },
  {
    id: 'charkha_wheel',
    polityId: 'in_e6',
    chapterId: 'ch6-india-independence',
    era: 6,
    icon: '🛞',
    name: '卡迪手工木製手搖紡車',
    eraLabel: 'Era 6 · 現代印度',
    batchLabel: '第 3 批排期中',
    teaser: '推動自力更生同非暴力抗爭嘅象徵器物，連起跨階層獨立記憶。'
  }
];

export function getArtifact(id: string): ArtifactSpec | undefined {
  return ARTIFACT_MAP[id];
}
