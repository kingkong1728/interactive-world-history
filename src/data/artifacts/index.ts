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
  },
  {
    id: 'shang_ding',
    polityId: 'shang_e1',
    chapterId: 'ch1-shang-zhou',
    era: 1,
    icon: '🏺',
    name: '殷商饕餮紋青銅方鼎',
    eraLabel: 'Era 1 · 商周華夏',
    batchLabel: '第 4 批排期中',
    teaser: '以精密陶塊範法一次澆鑄而成嘅王權禮器，銘刻早於千年的華夏金文。'
  },
  {
    id: 'han_seismoscope',
    polityId: 'qinhan_e2',
    chapterId: 'ch2-qin-han',
    era: 2,
    icon: '🐉',
    name: '東漢張衡候風地動儀模型',
    eraLabel: 'Era 2 · 秦漢帝國',
    batchLabel: '第 4 批排期中',
    teaser: '傳說八龍吐珠感知遠方震波嘅古代地球科學儀器，象徵漢代工程想像。'
  },
  {
    id: 'byz_mosaic_medallion',
    polityId: 'byzantium_e3',
    chapterId: 'ch3-byzantium',
    era: 3,
    icon: '✨',
    name: '拜占庭金箔馬賽克帝國徽章',
    eraLabel: 'Era 3 · 拜占庭帝國',
    batchLabel: '第 4 批排期中',
    teaser: '以玻璃夾金箔嵌成嘅聖堂光藝，見證千年東羅馬皇室工藝與法典輝煌。'
  },
  {
    id: 'galileo_telescope',
    polityId: 'ren_italy_e4',
    chapterId: 'ch4-renaissance-italy',
    era: 4,
    icon: '🔭',
    name: '伽利略雙鏡黃銅折射望遠鏡',
    eraLabel: 'Era 4 · 文藝復興意大利',
    batchLabel: '第 4 批排期中',
    teaser: '首次令肉眼睇清月球坑洞同木星衛星嘅關鍵工具，掀翻千年天球舊說。'
  },
  {
    id: 'metric_platinum_bar',
    polityId: 'france_e5',
    chapterId: 'ch5-france-revolution',
    era: 5,
    icon: '📏',
    name: '法國大革命鉑銥原器「檔案米」',
    eraLabel: 'Era 5 · 法蘭西革命',
    batchLabel: '第 4 批排期中',
    teaser: '以地球子午線定義出來嘅十進制「一米」基準尺，統一全球科學量度。'
  },
  {
    id: 'berlin_wall_relic',
    polityId: 'de_e6',
    chapterId: 'ch6-germany-wall',
    era: 6,
    icon: '🧱',
    name: '1989 柏林圍牆彩繪歷史碑石',
    eraLabel: 'Era 6 · 現代德國',
    batchLabel: '第 4 批排期中',
    teaser: '記錄分裂創傷與和平重逢嘅彩繪混凝土殘片，見證鐵幕消融與歐洲和解。'
  },
  {
    id: 'indus_seal',
    polityId: 'indus_e1',
    chapterId: 'ch1-indus-harappa',
    era: 1,
    icon: '🦄',
    name: '印度河滑石印章',
    eraLabel: 'Era 1 · 印度河文明',
    batchLabel: '第 5 批排期中',
    teaser: '刻有動物圖案同未解文字嘅小型印章，見證哈拉帕城市商貿與管理網絡。'
  },
  {
    id: 'cyrus_cylinder',
    polityId: 'persia_e2',
    chapterId: 'ch2-persia-empire',
    era: 2,
    icon: '📜',
    name: '居魯士圓柱泥文書',
    eraLabel: 'Era 2 · 古波斯帝國',
    batchLabel: '第 5 批排期中',
    teaser: '以楔形文字記錄新巴比倫歸入波斯統治嘅泥製圓柱，反映帝國治理宣傳。'
  },
  {
    id: 'mongol_paiza',
    polityId: 'mongol_e3',
    chapterId: 'ch3-mongol-empire',
    era: 3,
    icon: '🐎',
    name: '蒙古驛站金屬通行牌',
    eraLabel: 'Era 3 · 蒙古歐亞帝國',
    batchLabel: '第 5 批排期中',
    teaser: '持牌使者可憑證使用驛站馬匹同補給，代表蒙古帝國跨洲通訊與權威。'
  },
  {
    id: 'caravel_quadrant',
    polityId: 'iberia_e4',
    chapterId: 'ch4-iberia-voyage',
    era: 4,
    icon: '⛵',
    name: '卡拉維爾帆船與航海象限儀',
    eraLabel: 'Era 4 · 西葡大航海',
    batchLabel: '第 5 批排期中',
    teaser: '輕巧三桅帆船配合天文測緯工具，讓遠洋航海者更準確判斷位置。'
  },
  {
    id: 'edison_bulb',
    polityId: 'usa_e5',
    chapterId: 'ch5-usa-rise',
    era: 5,
    icon: '💡',
    name: '愛迪生碳絲電燈泡',
    eraLabel: 'Era 5 · 美國崛起',
    batchLabel: '第 5 批排期中',
    teaser: '代表第二次工業革命電力商業化嘅發明，展示美國發明與工業化嘅結合。'
  },
  {
    id: 'shinkansen_0',
    polityId: 'jp_e6',
    chapterId: 'ch6-japan-modern',
    era: 6,
    icon: '🚄',
    name: '0 系新幹線子彈列車',
    eraLabel: 'Era 6 · 現代日本',
    batchLabel: '第 5 批排期中',
    teaser: '1964 年東海道新幹線首代列車，象徵戰後日本高速鐵路同工業自信。'
  }
];

export function getArtifact(id: string): ArtifactSpec | undefined {
  return ARTIFACT_MAP[id];
}
