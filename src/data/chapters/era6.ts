import type { Chapter } from '../../types';

export const ERA6_CHAPTERS: Chapter[] = [
  {
    id: 'ch6-usa-space',
    era: 6,
    polityId: 'us_e6',
    regionLabel: '🇺🇸 美國 · 冷戰與太空',
    yearLabel: '1957 – 1991 CE',
    title: '阿波羅登月、柏林圍牆與互聯網誕生',
    subtitle: '冷戰核威懾陰影下，點樣意外催生登月奇蹟同今日全球互聯網？',
    heroArt: './art/ch6_space_1969.jpg',
    artifactId: 'apollo_lm',
    threadId: 'modern_world',
    pages: [
      {
        kind: 'story',
        sublabel: 'ERA 6 · 1969 · 寧靜海阿波羅十一號',
        art: './art/ch6_space_1969.jpg',
        artCaption: '登月艙降落月球寧靜海，遙望漆黑太空中懸浮嘅藍色地球',
        heading: '美蘇太空競賽，逼出人類史上第一次踏足外星世界',
        paragraphs: [
          '1957 年蘇聯史普尼克衛星搶先升空，震撼全球。美國舉國投入阿波羅登月計劃，短短十二年內將人類送上月球——成為冷戰最戲劇化嘅科技奇蹟。'
        ],
        figureIds: ['armstrong']
      },
      {
        kind: 'story',
        sublabel: '1969 同年 · 防核打擊軍用網 ARPANET',
        art: './art/ch6_p3_arpanet_satellites.jpg',
        artCaption: '美國大學實驗室之間嘅 ARPANET 分組交換網絡，悄悄連起現代互聯網雛形',
        heading: '你而家用緊嘅互聯網，最初係為咗「核戰炸唔斷通訊」而起',
        paragraphs: [
          '就喺登月同年，美國國防部資助大學建成去中心化嘅 ARPANET——即使部分節點被毀，數據包都能自動繞路送達。冇人估到佢會演變成今日全球萬維網。'
        ],
        crossLinks: [
          { label: '🗺️ 睇 Era 6 現代世界與冷戰格局輿圖 →', threadId: 'modern_world', polityId: 'us_e6' }
        ]
      },
      {
        kind: 'story',
        sublabel: '1989 · 柏林圍牆倒塌與數碼全球化',
        art: './art/ch6_p2_berlin_wall_1989.jpg',
        artCaption: '1989 年秋夜群眾湧上柏林圍牆，長達四十年嘅兩極鐵幕和平瓦解',
        heading: '冷戰鐵幕一夜退場，全球正式邁入數碼互聯世紀',
        paragraphs: [
          '1989 年柏林圍牆倒塌、1991 年蘇聯解體；幾乎同一時間，歐洲核子研究中心誕生萬維網（WWW），冷戰軍事衛星與網絡全面民用化，徹底改寫現代生活。'
        ],
        callout: {
          title: '⚖️ Odd Arne Westad《The Cold War: A World History》',
          body: '冷戰唔只係美蘇意識形態對抗，佢嘅軍備與太空投入更深遠重塑咗衛星導航、晶片同互聯網基建。'
        }
      },
      {
        kind: 'lab',
        sublabel: '互動實驗室 · 3D 文物修復',
        heading: '阿波羅十一號鷹號登月艙（第 2 批精雕中）'
      },
      {
        kind: 'quiz',
        sublabel: '趣味測驗 · 歷史冷知識',
        heading: '太空競賽與互聯網誕生趣味小挑戰'
      }
    ],
    quiz: [
      {
        q: '1969 年人類第一條 ARPANET 互聯網訊息原本想傳送 "LOGIN"，結果只傳到邊兩個字母就當機？',
        options: [
          'HI',
          'LO（因為系統傳到第三個字 G 就崩潰咗！）',
          'OK',
          'GO'
        ],
        answer: 1,
        hint: '係 "LOGIN" 頭兩個字母，聽落仲好似英文古詩 "Lo and behold!"',
        explain: '1969 年 10 月 UCLA 向史丹福發出 "L"、"O" 之後系統即刻當機，所以人類互聯網第一句說話就係 "LO"！'
      },
      {
        q: '阿波羅十一號登月艙降落月球時，船上電腦嘅運算能力大約等於今日邊件日常用品？',
        options: [
          '十部最新遊戲電腦加埋',
          '仲弱過你手上一個普通 USB-C 快速充電器晶片',
          '同大型數據中心差唔多',
          '完全冇電腦，靠算盤計數'
        ],
        answer: 1,
        hint: '1969 年阿波羅導引電腦只有約 72KB 記憶體！',
        explain: '阿波羅導引電腦靠極精簡嘅神級軟件（由 Margaret Hamilton 團隊編寫）喺 72KB 記憶體入面成功引導登月！'
      },
      {
        q: '點解阿波羅登月艙表面包到好似金色朱古力錫紙咁，唔用靚靚流線型外殼？',
        options: [
          '因為用剩咗大量金色裝飾紙',
          '月球冇空氣唔使流線型，金色 Kapton 多層隔熱箔最輕兼最抵擋太陽極端溫差',
          '為咗喺地球用望遠鏡睇到佢反光',
          '因為月球塵只會黏銀色金屬'
        ],
        answer: 1,
        hint: '太空真空冇風阻，設計登月艙最重要係「極輕」同「隔熱」！',
        explain: '月球表面溫差超過攝氏二百五十度又無大氣阻力，超薄金色 Kapton 隔熱箔既慳燃料重量又防高溫輻射！'
      },
      {
        q: '我哋日日用嘅手機 GPS 衛星導航，最早其實源自冷戰邊一樣科技？',
        options: [
          '幫蘇聯太空犬搵返屋企',
          '美國軍方監測衛星與潛艇精準定位系統，後來免費開放俾全球民用',
          '用來追蹤大西洋郵輪',
          '係汽車公司為咗搵停車場發明'
        ],
        answer: 1,
        hint: '同互聯網一樣，最初都係冷戰國防基建，後來全面民用化！',
        explain: '美軍 GPS 系統原本為軍艦與導彈提供全天候精準定位，1980 年代起逐步開放民用，改變晒全球交通！'
      },
      {
        q: '阿波羅太空人喺月球插低支美國國旗，點解冇風都會「飄起」企到直一直？',
        options: [
          '因為月球有好強嘅地下風',
          '因為工程師特登喺旗頂橫加咗一支鋁製支撐桿撐住塊布',
          '因為旗布用超硬鋼板造',
          '因為有隱形魚絲吊住'
        ],
        answer: 1,
        hint: '真空環境冇風，如果唔加支橫桿，面旗就會垂落嚟貼住旗桿！',
        explain: 'NASA 喺旗頂加咗 L 形伸縮橫桿，太空人扭實旗桿時嘅震動令旗面有皺褶，睇落就好似迎風飄揚！'
      }
    ],
    trivia: {
      title: '🥚 歷史冷知識：阿波羅十一號太空人返到地球，竟然要填「美國海關申報表」！',
      body: '岩士唐、艾德靈同哥連斯 1969 年返抵夏威夷後，真係正式簽咗一份海關申報表：出發地寫「月球（Moon）」，申報攜帶物品寫「月球岩石及月球塵樣本」！'
    },
    bibliography: [
      'Odd Arne Westad, The Cold War: A World History (2017)',
      'Craig Nelson, Rocket Men: The Epic Story of the First Men on the Moon (2009)'
    ]
  }
];
