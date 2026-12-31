import type { Chapter } from '../../types';
import { CH3_TANGSONG } from './era3_tangsong';
import { CH3_BYZANTIUM } from './era3_byzantium';
import { CH3_MONGOL } from './era3_mongol';
import { CH3_MEDIEVAL_EU } from './era3_medieval_eu';
import { CH3_JERUSALEM } from './era3_jerusalem';
import { CH3_HEIAN } from './era3_heian';
export const ERA3_CHAPTERS: Chapter[] = [
  {
    id: 'ch3-baghdad',
    era: 3,
    polityId: 'abbasid_e3',
    regionLabel: '🌙 阿拔斯巴格達帝國',
    yearLabel: '約 762 – 1150 CE',
    title: '巴格達智慧宮',
    subtitle: '中國造紙術＋印度數字＋希臘典籍，點樣喺巴格達擦出科學火花？',
    heroArt: './art/ch3_s1_round_city.jpg',
    artifactId: 'baghdad_astrolabe',
    threadId: 'baghdad_net',
    pages: [
      {
        kind: 'story',
        sublabel: 'ERA 3 · 762 CE · 底格里斯河畔和平城',
        art: './art/ch3_s1_round_city.jpg',
        artCaption: '阿拔斯王朝興建嘅同心圓形都城巴格達，四道大門連通歐亞四大商路',
        heading: '喺歐洲低谷之際，中東冒出一座圓形規劃嘅超級都會',
        paragraphs: [
          '公元 762 年，阿拔斯哈里發曼蘇爾親手請天文學家同工程師設計全新都城——巴格達「和平城」。成座城好似用圓規畫出嚟嘅雙層圓環，中心係翡翠圓頂皇宮與大清真寺。',
          '佢背靠底格里斯河航道，四道城門分別通往敘利亞、波斯、中亞同阿拉伯半島。短短半世紀內，呢度成為人口近百萬嘅歐亞貿易心臟，絲綢、香料、寶石同知識全喺度匯聚。'
        ]
      },
      {
        kind: 'story',
        sublabel: '技術革命 · 由撒馬爾罕到巴格達造紙坊',
        art: './art/ch3_s2_paper_mill.jpg',
        artCaption: '運河旁水車驅動嘅造紙作坊日夜開工，令書本由王室奢侈品變做大眾讀物',
        heading: '冇咗來自盛唐嘅平價紙張，根本撐唔起幾十萬卷翻譯潮',
        paragraphs: [
          '以前抄一本《聖經》或亞里士多德著作，動輒要宰殺幾十隻羊先製夠羊皮紙，價錢貴過喺城市買屋！知識自然只能鎖死喺少數修道院入面。',
          '公元 751 年怛羅斯戰役後，中國造紙術經撒馬爾罕傳入巴格達。當地改良出用水力搗碎亞麻破布製紙，成本瞬間暴跌，巴格達一條書店街竟然開得出過百間書肆！'
        ],
        crossLinks: [
          { label: '🗺️ 睇 Era 3 巴格達・盛唐・拜占庭知識網 →', threadId: 'baghdad_net', polityId: 'abbasid_e3' }
        ]
      },
      {
        kind: 'story',
        sublabel: '830 CE · 智慧宮跨信仰翻譯運動',
        art: './art/ch3_s3_house_of_wisdom.jpg',
        artCaption: '穆斯林、基督徒、猶太人與波斯學者圍坐庭院，將各國典籍譯成共通嘅阿拉伯文',
        heading: '哈里發重金聘請不同信仰學者，掀起史上最強知識搶救戰',
        paragraphs: [
          '喺哈里發馬蒙支持下，「智慧宮（Bayt al-Hikma）」成為國家級學術樞紐：朝廷派專人走遍拜占庭同波斯搜購孤本，唔問宗教出身，只睇學識水平。',
          '基督徒醫師侯賽因、波斯數學家花拉子米、猶太天文學者齊齊坐低討論，將歐幾里得《幾何原本》、托勒密天文學同印度醫學典籍全部翻譯、批註兼校對，成為全歐亞學術共同語言。'
        ],
        figureIds: ['alkhwarizmi'],
        callout: {
          title: '⚖️ 史學共識（Dimitri Gutas《希臘思想與阿拉伯文化》）',
          body: '巴格達翻譯運動絕非閉門抄舊書，而係一場持續兩百年嘅跨文化國家工程，令波斯、印度同古希臘傳統首次深度融合。'
        }
      },
      {
        kind: 'story',
        sublabel: '科學創新 · 代數、演算法與實驗光學',
        art: './art/ch3_s4_optics_algebra.jpg',
        artCaption: '學者透過小窗光束與玻璃透鏡測試折射定律，奠定近代實驗科學精神',
        heading: '今日電腦講嘅 Algorithm，仲有相機原理，都源自呢段黃金期',
        paragraphs: [
          '花拉子米將印度「0 到 9」十進制同代數方程系統化，寫出名著《Al-Jabr（代數學）》。佢拉丁化嘅名字 Algorismi，更直接變成今日程式員每日掛口邊嘅「Algorithm（演算法）」。',
          '稍後嘅學者伊本・海什木更加用暗箱小孔實驗推翻古希臘人「眼睛射光」嘅舊說，證明係光線反射入眼，並堅持「理論必須經重複實驗驗證」——比歐洲科學革命早咗幾百年！'
        ],
        figureIds: ['ibnalhaytham'],
        callout: {
          title: '⚖️ Jim Al-Khalili《智慧宮》視角',
          body: '當代物理學家重溫呢段歷史時強調：現代科學方法並非憑空誕生於文藝復興歐洲，而係承接咗伊斯蘭黃金時代嘅數學同實驗火種。'
        }
      },
      {
        kind: 'story',
        sublabel: '12 世紀 · 托萊多大橋與知識回流歐洲',
        art: './art/ch3_s5_toledo_bridge.jpg',
        artCaption: '基督徒、穆斯林與猶太學者攜帶滿箱手稿跨過托萊多石橋，點燃歐洲大學時代',
        heading: '失落幾百年嘅古希臘典籍，竟繞大圈經西班牙送返歐洲',
        paragraphs: [
          '十二世紀起，基督教與伊斯蘭文明交界嘅西班牙托萊多城成為第二個翻譯中心。歐洲求知若渴嘅年輕修士翻山越嶺來到呢度，將巴格達保存同改良過嘅手稿重新譯返拉丁文。',
          '呢批裝滿阿拉伯數字、代數、光學同亞里士多德哲學嘅書箱，直接推動博洛尼亞、巴黎同牛津大學崛起，為幾百年後嘅歐洲文藝復興同大航海鋪定科學地基。'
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
        heading: '巴格達黃金時代趣味小挑戰'
      }
    ],
    quiz: [
      {
        q: '今日我哋用嘅 "Algebra（代數）" 同 "Algorithm（演算法）"，同巴格達邊位天才有關？',
        options: [
          '波斯數學家花拉子密（Al-Khwarizmi）嘅著作同佢嘅名字',
          '一位賣香料嘅巴格達船長',
          '古希臘嘅雅典市長',
          '中世紀意大利銀行家'
        ],
        answer: 0,
        hint: '讀一讀 Al-Khwarizmi 同 Algorithm，係咪越讀越似？',
        explain: '花拉子密書名中嘅 al-jabr 成為 Algebra，佢嘅拉丁化名字 Algorismi 則變成 Algorithm！'
      },
      {
        q: '點解九世紀巴格達可以突然開出過百間書店、抄出幾十萬卷科學典籍？',
        options: [
          '因為當地突然發明咗影印機',
          '因為來自中國嘅造紙術經中亞傳入，紙張遠比羊皮紙平同輕便',
          '因為羊皮突然跌價九成',
          '因為哈里發規定人人要買十本書'
        ],
        answer: 1,
        hint: '以前歐洲同中東要殺羊製羊皮紙抄書，有種東方發明徹底改變咗書本成本！',
        explain: '造紙術傳入撒馬爾罕與巴格達後，書籍變成中產學者都負擔得起嘅日用品，引爆知識大爆發！'
      },
      {
        q: '我哋成日叫「0、1、2、3…9」做阿拉伯數字，佢其實最早係邊個文明發明？',
        options: [
          '古埃及',
          '古印度，經由巴格達學者整理推廣再傳入歐洲',
          '古羅馬',
          '維京海盜'
        ],
        answer: 1,
        hint: '歐洲人係向阿拉伯商人學返嚟，但阿拉伯學者自己都稱佢做「印度計數法」！',
        explain: '十進制與零嘅概念源自古印度，經花拉子密等人寫成專書推廣至地中海，歐洲人因而俗稱為阿拉伯數字。'
      },
      {
        q: '物理學家伊本・海什木用「暗箱小孔」證明咗關於眼睛嘅乜嘢驚人真相？',
        options: [
          '眼睛會自己射出隱形雷射去掃描物件',
          '光線由物體反射進入眼睛，我哋先睇到嘢——奠定現代相機原理',
          '夜晚隻眼識得自己發光',
          '顏色其實全部由耳仔感應'
        ],
        answer: 1,
        hint: '古希臘人曾誤以為係眼睛射光出去，佢用實驗室暗箱（Camera Obscura）推翻咗！',
        explain: '佢用嚴謹實驗證明視覺係外界光線射入眼睛形成，亦係歷史上最早強調「先做實驗驗證」嘅科學家之一！'
      },
      {
        q: '中古黃金黃銅天文盤（Astrolabe）被譽為「中世紀智能手機」，古人最常用佢嚟做乜？',
        options: [
          '當飛碟掟出去玩',
          '靠量度星星高度即時推算時間、方向、日出日落同所在緯度',
          '用來切麵包同量度麵粉重量',
          '用來幫駱駝磅重'
        ],
        answer: 1,
        hint: '旅人同天文學家拎住呢塊黃銅圓盤望一望北極星就知幾點鐘！',
        explain: '天文盤把三維天球投影喺二維黃銅盤上，一轉星網就能查時間、方位、禱告時刻與航海緯度。'
      }
    ],
    trivia: {
      title: '🥚 歷史冷知識：阿拔斯哈里發曾經係「用書本重量換黃金」嘅書癡！',
      body: '相傳哈里發馬蒙極度愛書，曾為譯出頂尖古希臘與醫學珍本嘅學者送上等重黃金報酬，仲喺同拜占庭停戰協議入面要求對方用珍貴古希臘抄本作賠償！'
    },
    bibliography: [
      'Dimitri Gutas, Greek Thought, Arabic Culture (1998)',
      'Jim Al-Khalili, The House of Wisdom (2010)'
    ]
  },
  CH3_TANGSONG,
  CH3_BYZANTIUM,
  CH3_MONGOL,
  CH3_MEDIEVAL_EU,
  CH3_JERUSALEM,
  CH3_HEIAN
];
