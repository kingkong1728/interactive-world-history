import type { Chapter } from '../../types';
import { CH6_INDIA } from './era6_india';
import { CH6_GERMANY } from './era6_germany';
import { CH6_JAPAN } from './era6_japan';
import { CH6_RUSSIA } from './era6_russia';
import { CH6_CHINA } from './era6_china';
import { CH6_KOREA } from './era6_korea';
import { CH6_BRITAIN } from './era6_britain';
import { CH6_FRANCE } from './era6_france';
import { CH6_ITALY } from './era6_italy';
import { CH6_IBERIA } from './era6_iberia';
import { CH6_GREECE } from './era6_greece';
import { CH6_TURKEY } from './era6_turkey';
import { CH6_ISRAEL } from './era6_israel';
import { CH6_EGYPT } from './era6_egypt';
import { CH6_IRAN } from './era6_iran';
import { CH6_IRAQ } from './era6_iraq';
import { CH6_SAUDI } from './era6_saudi';
import { CH6_MEXICO } from './era6_mexico';
export const ERA6_CHAPTERS: Chapter[] = [
  {
    id: 'ch6-usa-space',
    era: 6,
    polityId: 'us_e6',
    regionLabel: '🇺🇸 美國 · 冷戰與太空',
    yearLabel: '1957 – 當代',
    title: '太空競賽與互聯網',
    subtitle: '冷戰核威懾陰影下，點樣意外催生登月奇蹟同今日全球互聯網？',
    heroArt: './art/ch6_s1_saturn_launch.jpg',
    artifactId: 'apollo_lm',
    threadId: 'modern_world',
    pages: [
      {
        kind: 'story',
        sublabel: 'ERA 6 · 1957 – 1969 · 甘迺迪角農神五號',
        art: './art/ch6_s1_saturn_launch.jpg',
        artCaption: '1969 年 7 月佛羅里達發射台，超過一百米高嘅巨型火箭噴射烈焰直衝雲霄',
        heading: '一粒蘇聯人造衛星，逼出人類史上最瘋狂嘅十年太空競賽',
        paragraphs: [
          '1957 年蘇聯率先發射史普尼克一號衛星，令美國上下瞬間陷入恐慌——既然蘇聯火箭射得到衛星上軌道，就意味住一樣射得到核彈飛越北極圈。',
          '甘迺迪總統於 1961 年立下豪言要喺十年內將人類送上月球。全美超過四十萬工程師、科學家同計算員日以繼夜合作，終於造出人類史上最強推力嘅農神五號火箭！'
        ]
      },
      {
        kind: 'story',
        sublabel: '1969 年 7 月 20 日 · 寧靜海第一步',
        art: './art/ch6_s2_apollo_moon.jpg',
        artCaption: '孤寂月球表面遠望懸浮漆黑太空嘅藍色地球，令全球六億觀眾震撼失語',
        heading: '電腦只有 72KB 記憶體，岩士唐靠冷靜手動避開隕石坑著陸',
        paragraphs: [
          '當降落程序進入最後階段，機載電腦突然響起過載警報，預設著陸點更佈滿巨石。指令長岩士唐果斷切去手動駕駛，喺燃料只剩不足三十秒時平穩觸地寧靜海。',
          '成個阿波羅計劃留低嘅最深遠遺產，唔止係插上旗幟同帶返月岩，仲有太空望返地球嗰張「蔚藍彈珠」照片：人類第一次親眼睇見地球冇國界線，係一粒極脆弱嘅共同家園。'
        ],
        figureIds: ['armstrong']
      },
      {
        kind: 'story',
        sublabel: '1969 同年 · 防核打擊網絡 ARPANET',
        art: './art/ch6_s3_arpanet_lab.jpg',
        artCaption: '加州大學實驗室入面嘅大型磁帶主機與終端機，悄悄連起現代互聯網雛形',
        heading: '你而家用緊嘅互聯網，最初竟然係為咗「核戰炸唔斷通訊」',
        paragraphs: [
          '就喺登月後僅三個月，加州大學實驗室向史丹福送出人類第一條 ARPANET 訊息：佢哋原本想打 "LOGIN"，結果只傳到 "L"、"O" 兩個字系統就當機崩潰！',
          '呢個受冷戰國防資助嘅實驗網背後思想好聰明：廢除中央總機，把訊息拆散成「數據包」自動繞過被毀節點。加上英國圖靈奠定嘅電腦科學理論，冷戰科技悄悄鋪好數碼世代基石。'
        ],
        figureIds: ['turing'],
        callout: {
          title: '⚖️ 史學共識（Odd Arne Westad《冷戰全球史》）',
          body: '冷戰唔只係美蘇意識形態對抗，佢逼出嘅軍事研發更意外催生出 GPS 導航、現代晶片、通訊衛星同全球互聯網。'
        },
        crossLinks: [
          { label: '🗺️ 睇 Era 6 現代世界與冷戰格局輿圖 →', threadId: 'modern_world', polityId: 'us_e6' }
        ]
      },
      {
        kind: 'story',
        sublabel: '1989 年 11 月 · 柏林圍牆倒塌',
        art: './art/ch6_s4_berlin_wall.jpg',
        artCaption: '1989 年秋夜東西柏林市民湧上圍牆相擁慶祝，長達四十年嘅鐵幕和平瓦解',
        heading: '拒絕派坦克鎮壓嘅一夜，令四十年兩極鐵幕奇蹟和平落幕',
        paragraphs: [
          '1980 年代後期蘇聯經濟深陷泥沼，領袖戈巴契夫推動改革並表明唔再動用軍隊干預東歐內政。1989 年 11 月 9 日，一場記者會口誤令東西柏林邊檢口一夜開放。',
          '幾萬名市民爬上隔開親友廿八年嘅混凝土牆相擁高呼，戈巴契夫選擇唔派坦克。兩年後蘇聯和平解體，幾乎同一時間，歐洲核子研究組織公開咗免費使用嘅「萬維網（WWW）」。'
        ],
        figureIds: ['gorbachev'],
        callout: {
          title: '⚖️ Craig Nelson《Rocket Men》與後冷戰視角',
          body: '由競爭走向開放係冷戰晚期最大反轉：曾經專為監測導彈而起嘅太空衛星同網絡，九十年代後轉眼變成全人類共享嘅民用基建。'
        }
      },
      {
        kind: 'story',
        sublabel: '21 世紀 · 互相連繫嘅藍色地球',
        art: './art/ch6_s5_modern_connected.jpg',
        artCaption: '維港般燈火通明嘅國際都會與遠洋貨輪，成為全球供應鏈與資訊時代縮影',
        heading: '由青銅銅錫航線到今日光纖雲端，人類從來都身處同一張網',
        paragraphs: [
          '回望五千年世界史：三千年前埃及法老與赫梯靠帆船運銅錫互相依賴；唐代紙張令巴格達知識大爆發；明朝絲瓷連起美洲白銀；今日衛星、貨輪同光纖令整個地球變成真正嘅即時村莊。',
          '而歷史最寶貴嘅提醒亦始終冇變：越高度互聯嘅文明享受到越多奇蹟，同時越需要智慧、同理心同合作，去守護眼前呢片萬家燈火。'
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
        q: '阿波羅十一號降落月球時，船上導引電腦嘅運算能力大約等於今日邊件日常用品？',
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
        q: '點解月球降落器表面包到好似金色朱古力錫紙咁，唔用靚靚流線型外殼？',
        options: [
          '因為用剩咗大量金色裝飾紙',
          '月球冇空氣唔使流線型，金色 Kapton 多層隔熱箔最輕兼最抵擋太陽極端溫差',
          '為咗喺地球用望遠鏡睇到佢反光',
          '因為月球塵只會黏銀色金屬'
        ],
        answer: 1,
        hint: '太空真空冇風阻，設計月球載具最重要係「極輕」同「隔熱」！',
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
  },
  CH6_INDIA,
  CH6_GERMANY,
  CH6_JAPAN,
  CH6_RUSSIA,
  CH6_CHINA,
  CH6_KOREA,
  CH6_BRITAIN,
  CH6_FRANCE,
  CH6_ITALY,
  CH6_IBERIA,
  CH6_GREECE,
  CH6_TURKEY,
  CH6_ISRAEL,
  CH6_EGYPT,
  CH6_IRAN,
  CH6_IRAQ,
  CH6_SAUDI,
  CH6_MEXICO
];
