import type { Chapter } from '../../types';
import { CH4_OTTOMAN } from './era4_ottoman';
import { CH4_ITALY } from './era4_italy';
import { CH4_IBERIA } from './era4_iberia';
import { CH4_SAFAVID } from './era4_safavid';
import { CH4_MUGHAL } from './era4_mughal';
import { CH4_AMERICAS } from './era4_americas';
import { CH4_HRE } from './era4_hre';
import { CH4_EDO } from './era4_edo';
import { CH4_JOSEON } from './era4_joseon';
export const ERA4_CHAPTERS: Chapter[] = [
  {
    id: 'ch4-zhenghe',
    era: 4,
    polityId: 'ming_e4',
    regionLabel: '🐉 大明帝國',
    yearLabel: '1405 – 1571 CE',
    title: '鄭和下西洋與封海',
    subtitle: '坐擁世界最強遠洋艦隊，點解七下西洋後戛然而止？',
    heroArt: './art/ch4_s1_longjiang_shipyard.jpg',
    artifactId: 'zhenghe_ship',
    threadId: 'maritime1453',
    pages: [
      {
        kind: 'story',
        sublabel: 'ERA 4 · 1405 前 · 南京龍江船廠',
        art: './art/ch4_s1_longjiang_shipyard.jpg',
        artCaption: '長江畔規模空前嘅龍江官營船廠，數千名工匠喺船塢趕製多層遠洋巨艦',
        heading: '比哥倫布早六十年，南京就起得出世界級海上巨城',
        paragraphs: [
          '永樂皇帝即位後，為咗宣揚大明威望同重整海上朝貢秩序，下令南京龍江船廠傾全國林木同鐵匠之力造船。呢批船唔單止大，仲採用咗當時最先進嘅「水密隔艙」同巨型升降尾舵。',
          '今日南京依然保留住幾座當年長達數百米嘅巨大船塢遺址，出土過超過十米長嘅巨型鐵力木舵桿。就算係後世歐洲船長見到呢批工程規模，都一樣要睇到目瞪口呆。'
        ],
        figureIds: ['zhenghe']
      },
      {
        kind: 'story',
        sublabel: '1405 – 1433 · 七下西洋印度洋',
        art: './art/ch4_s2_treasure_fleet_sea.jpg',
        artCaption: '滿載瓷器絲綢嘅大明特混艦隊乘季風橫渡印度洋，連運水糧船都一應俱全',
        heading: '二萬七千人橫渡印度洋，背後係精密到極嘅後勤科學',
        paragraphs: [
          '鄭和艦隊每次出海超過二百艘船、近二萬七千名水手、翻譯、醫師同工匠——規模媲美一座浮動城市，唔同船隻各司其職：有載貨主力、戰艦、運馬船同淡水供應船。',
          '水手靠羅盤針、「過洋牽星術」同季風規律遠航：冬天乘東北季風出發，夏天借西南季風返程，仲懂得喺木桶發綠豆芽補充維他命 C，大幅減低遠洋壞血病風險。'
        ]
      },
      {
        kind: 'story',
        sublabel: '1414 – 1419 · 東非海岸「麒麟」外交',
        art: './art/ch4_s3_east_africa_qilin.jpg',
        artCaption: '東非馬林迪港埠，斯瓦希里使節與明朝官員以長頸鹿、瓷器同絲綢互換厚禮',
        heading: '鄭和唔靠搶殖民地，而係用「厚往薄來」打開印度洋商圈',
        paragraphs: [
          '艦隊遠抵波斯灣、紅海麥加同今日肯亞馬林迪港。同後來西葡艦隊唔同，大明並冇強佔港口建立殖民總督府，而係奉行朝貢禮制：外邦獻上珍奇特產，明廷往往回贈更貴重嘅青花瓷同絲綢。',
          '1414 年當東非長頸鹿經孟加拉進貢到南京時，索馬里語稱佢做 Geri，音近中國神獸「麒麟」。滿朝文武歡喜若狂，連皇帝都親自出城迎接，仲叫畫師畫成名作《瑞應麒麟圖》。'
        ]
      },
      {
        kind: 'story',
        sublabel: '1433 後 · 北疆國防與財政轉向',
        art: './art/ch4_s4_ming_great_wall.jpg',
        artCaption: '朝廷面對北方蒙古騎兵壓力，將龐大軍費同人力全數轉投磚石長城防線',
        heading: '唔係唔識航海，係北疆防務燒乾咗成個大明國庫',
        paragraphs: [
          '遠航屬於皇室面子外交，回贈遠超進貢價值，每一次出海都令財政大出血。恰巧北方蒙古騎兵頻頻壓境，永樂與後繼皇帝遷都北京後，必須優先保衛北疆同重修京杭大運河。',
          '1433 年鄭和第七次返航途經印度古里海域病逝，文官集團順勢喊停遠洋。其後幾十年內，巨船被拆毀或自然腐朽，朝廷收緊海禁，將銀兩全投向今日見到嘅磚石明長城。'
        ],
        callout: {
          title: '⚖️ 史學共識（Edward Dreyer《Zheng He》）',
          body: '明朝終結遠航並唔係「愚昧閉關」，而係大陸型帝國典型嘅財政取捨：當陸上威脅迫在眉睫，朝廷自然削減唔賺錢嘅出海開支。'
        }
      },
      {
        kind: 'story',
        sublabel: '1453 · 歐亞另一端嘅骨牌倒下',
        art: './art/ch4_s5_constantinople_1453.jpg',
        artCaption: '廿一歲蘇丹穆罕默德二世以巨砲轟開君士坦丁堡，重塑歐亞陸海商路',
        heading: '大明剛收起船隊，廿年後君士坦丁堡陷落反而逼歐洲出海',
        paragraphs: [
          '歷史嘅巧合就係咁震撼：就喺大明收起世界最強艦隊後僅僅二十年，鄂圖曼蘇丹穆罕默德二世喺 1453 年用巨砲攻破千年名城君士坦丁堡，仲將戰艦拖過山坡繞開金角灣封鎖鐵鏈。',
          '呢一役令歐洲傳統嘅陸上香料貿易稅費急升。葡萄牙同西班牙被迫冒險向南繞過好望角、向西橫渡大西洋搵新航路，意外拉開人類全球大航海時代序幕。'
        ],
        figureIds: ['mehmed2'],
        callout: {
          title: '⚖️ Roger Crowley《1453》視角',
          body: '1453 年唔止終結咗千年拜占庭帝國，仲間接切斷咗東西方舊通道，成為歐洲人衝向大洋與美洲嘅關鍵催化劑。'
        },
        crossLinks: [
          { label: '🗺️ 睇 Era 4 大明・鄂圖曼・西葡海權骨牌輿圖 →', threadId: 'maritime1453', polityId: 'ming_e4' }
        ]
      },
      {
        kind: 'story',
        sublabel: '1571 後 · 馬尼拉大帆船與全球白銀網',
        art: './art/ch4_s6_manila_silver.jpg',
        artCaption: '馬尼拉港灣內西班牙大帆船與福建商船並列，美洲白銀換取絲綢青花瓷',
        heading: '大明明明封咗海，美洲白銀點解最後全流晒入中國？',
        paragraphs: [
          '更戲劇化嘅反轉發生喺一世紀之後：西班牙喺墨西哥同秘魯挖出海量白銀，點知歐洲市場根本買唔晒，反而中國當時因為稅制改革（一條鞭法）極度渴求白銀做貨幣。',
          '於是自 1571 年起，西班牙「馬尼拉大帆船」年年載住銀幣橫渡太平洋去菲律賓，向福建海商狂買江南生絲、瓷器同茶葉。東西兩端嘅命運，終於透過白銀真正連成全球經濟網！'
        ]
      },
      {
        kind: 'lab',
        sublabel: '互動實驗室 · 神秘文物修復',
        heading: '出土殘片修復與真身鑑定'
      },
      {
        kind: 'quiz',
        sublabel: '趣味測驗 · 歷史冷知識',
        heading: '鄭和與大明航海趣味小挑戰'
      }
    ],
    quiz: [
      {
        q: '東非進貢嘅長頸鹿一運到明朝南京，點解舉朝上下以為佢係傳說神獸「麒麟」？',
        options: [
          '因為長頸鹿識得喺皇宮裡面噴火',
          '因為索馬里語稱長頸鹿為 Geri，發音極似「麒麟」，加上有角又溫馴',
          '因為鄭和幫長頸鹿畫上金色龍鱗',
          '因為明朝從來冇見過鹿'
        ],
        answer: 1,
        hint: '讀出索馬里語 "Geri"，係咪同「麒麟」好似聲？',
        explain: '1414 年孟加拉轉貢東非長頸鹿，索馬里語 Geri 讀音近「麒麟」，文武百官大喜，仲畫咗《瑞應麒麟圖》！'
      },
      {
        q: '明代大型遠洋福船最出名嘅「水密隔艙」設計，其實係邊一種日常植物啟發古人？',
        options: [
          '竹筒裡面一節一節嘅隔膜',
          '西瓜裡面一粒一粒嘅籽',
          '荷葉表面嘅防水露珠',
          '香蕉剝皮嘅弧形結構'
        ],
        answer: 0,
        hint: '諗下邊種中空植物，打穿其中一格都唔會成支入水！',
        explain: '古人觀察竹筒天生分節，把船艙分成十幾個獨立防水隔間；撞穿一兩格船都唔會即時沉沒！'
      },
      {
        q: '明朝水手遠航幾個月冇新鮮菜食，點樣喺海上種出維他命防壞血病？',
        options: [
          '帶住大批木桶喺船上發綠豆芽同種生薑',
          '每日捉飛魚煲魚湯',
          '食大量海鹽代替蔬菜',
          '靠飲海水補充礦物質'
        ],
        answer: 0,
        hint: '唔使泥土、淋淡水幾日就發到芽嘅食材，至今香港茶樓點心都常見！',
        explain: '中國水手早於歐洲數百年懂得喺船艙用木桶發豆芽，富含維他命 C，大幅降低遠航壞血病風險！'
      },
      {
        q: '中式巨艦幅幅「竹骨硬帆」睇落似一把大扇，佢喺航海上有乜嘢隱藏絕技？',
        options: [
          '方便隨時拆落嚟當床褥瞓覺',
          '每條竹骨支撐帆面，就算爛咗幾個窿依然兜到風，仲識逆風「搶航」',
          '純粹為咗喺海上影相好睇',
          '可以當救生艇划水'
        ],
        answer: 1,
        hint: '普通軟布帆一撕裂就成幅報廢，加咗橫向竹骨撐實之後有咩好處？',
        explain: '竹骨硬帆既抗撕裂，又可以好似百葉簾咁單手快速升降調角度，遇到逆風都能夠 Z 字形搶航前進！'
      },
      {
        q: '大明朝廷喺 1433 年後收起鄭和艦隊，最主要係因為乜嘢現實原因？',
        options: [
          '船員全部喺印度洋迷路搵唔返返中國嘅路',
          '朝貢遠航開支極巨，加上北方蒙古邊防壓力迫切，朝廷把軍費全轉向長城與北京',
          '當時全中國已經冇晒樹木造船',
          '皇帝唔鐘意搭船暈浪'
        ],
        answer: 1,
        hint: '睇返大明國庫帳本：北邊騎兵壓境定係南邊印度洋緊急啲？',
        explain: '遷都北京與北疆長城防務消耗龐大財政，朝廷權衡之下果斷放棄耗資不菲嘅皇室遠洋船隊。'
      }
    ],
    trivia: {
      title: '🥚 歷史冷知識：大明明明封咗海，點解美洲白銀依然瘋狂湧入中國？',
      body: '西班牙人喺墨西哥同秘魯掘出海量白銀，但歐洲市場消化唔晒；結果佢哋用「馬尼拉大帆船」橫渡太平洋，將白銀全部運嚟換江南絲綢、瓷器同茶葉，明朝反而成為全球最大白銀終點站！'
    },
    bibliography: [
      'Edward L. Dreyer, Zheng He: China and the Oceans in the Early Ming Dynasty (2007)',
      'Roger Crowley, 1453: The Holy War for Constantinople (2005)'
    ]
  },
  CH4_OTTOMAN,
  CH4_ITALY,
  CH4_IBERIA,
  CH4_SAFAVID,
  CH4_MUGHAL,
  CH4_AMERICAS,
  CH4_HRE,
  CH4_EDO,
  CH4_JOSEON
];
