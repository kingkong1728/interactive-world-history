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
  }
];

export function getArtifact(id: string): ArtifactSpec | undefined {
  return ARTIFACT_MAP[id];
}
