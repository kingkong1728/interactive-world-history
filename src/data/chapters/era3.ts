import type { Chapter } from '../../types';

export const ERA3_CHAPTERS: Chapter[] = [
  {
    id: 'ch3-baghdad',
    era: 3,
    polityId: 'abbasid_e3',
    regionLabel: '🌙 阿拔斯巴格達帝國',
    yearLabel: '約 830 CE',
    title: '巴格達智慧宮：拯救古希臘科學嘅翻譯浪潮',
    subtitle: '中國造紙術＋印度數字＋希臘典籍，點樣喺巴格達擦出科學火花？',
    heroArt: './art/ch3_baghdad_830.jpg',
    artifactId: 'baghdad_astrolabe',
    threadId: 'baghdad_net',
    pages: [
      {
        kind: 'story',
        sublabel: 'ERA 3 · 830 CE · 圓形都城巴格達',
        art: './art/ch3_baghdad_830.jpg',
        artCaption: '阿拔斯都城巴格達智慧宮：各國學者聚首譯書、演算天文星圖',
        heading: '歐洲低谷之際，巴格達竟然重金請晒不同信仰學者譯書',
        paragraphs: [
          '九世紀嘅巴格達係歐亞知識十字路口：哈里發重金網羅穆斯林、基督徒、猶太人與波斯學者，將亞里士多德、歐幾里得與醫學經典大規模譯成阿拉伯文。'
        ],
        figureIds: ['alkhwarizmi']
      },
      {
        kind: 'story',
        sublabel: '技術助攻 · 撒馬爾罕造紙坊',
        art: './art/ch3_p2_samarkand_paper.jpg',
        artCaption: '來自盛唐嘅造紙技術令書本成本暴跌，推動全城抄書與書店林立',
        heading: '冇咗來自東方嘅平價紙張，根本撐唔起幾十萬卷翻譯潮',
        paragraphs: [
          '以前抄一本書要宰殺幾十隻羊製羊皮紙，貴過買屋！隨住中國造紙術經撒馬爾罕傳入巴格達，書價大跌，城中竟然出現過百間通宵營業嘅書店。'
        ],
        crossLinks: [
          { label: '🗺️ 睇 Era 3 巴格達・盛唐・拜占庭知識網 →', threadId: 'baghdad_net', polityId: 'abbasid_e3' }
        ]
      },
      {
        kind: 'story',
        sublabel: '科學突破 · 代數、演算法與光學',
        art: './art/ch3_p3_astrolabe_optics.jpg',
        artCaption: '黃銅星盤、針孔光學實驗與印度十進制數字喺巴格達綻放',
        heading: '今日電腦科學嘅 "Algorithm"，原來係花拉子密個名！',
        paragraphs: [
          '波斯數學家花拉子密引入印度「0 到 9」十進制，寫出《代數學（Al-Jabr）》；佢拉丁化嘅名字 Algorismi，更直接變成今日程式員每日講嘅「演算法」！'
        ],
        callout: {
          title: '⚖️ Dimitri Gutas《希臘思想與阿拉伯文化》',
          body: '巴格達翻譯運動絕非被動抄書，而係主動質疑、實驗與創新，幾百年後更經西班牙回流點燃歐洲文藝復興。'
        }
      },
      {
        kind: 'lab',
        sublabel: '互動實驗室 · 3D 文物修復',
        heading: '巴格達黃金黃銅星盤（第 2 批精雕中）'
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
        q: '巴格達物理學家伊本·海什木（Ibn al-Haytham）用「暗箱小孔」證明咗關於眼睛嘅乜嘢驚人真相？',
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
        q: '巴格達星盤（Astrolabe）被譽為「中世紀嘅智能手機」，古人最常用佢嚟做乜？',
        options: [
          '當飛碟掟出去玩',
          '靠量度星星高度即時推算時間、方向、日出日落同所在緯度',
          '用來切麵包同量度麵粉重量',
          '用來幫駱駝磅重'
        ],
        answer: 1,
        hint: '旅人同天文學家拎住呢塊黃銅圓盤望一望北極星就知幾點鐘！',
        explain: '星盤把三維天球投影喺二維黃銅盤上，一轉星網就能查時間、方位、禱告時刻與航海緯度。'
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
  }
];
