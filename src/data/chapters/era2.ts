import type { Chapter } from '../../types';
import { CH2_GREECE } from './era2_greece';
import { CH2_QINHAN } from './era2_qinhan';
import { CH2_PERSIA } from './era2_persia';
import { CH2_MAURYA } from './era2_maurya';
import { CH2_JUDEA } from './era2_judea';
export const ERA2_CHAPTERS: Chapter[] = [
  {
    id: 'ch2-rubicon',
    era: 2,
    polityId: 'rome_e2',
    regionLabel: '🦅 古羅馬帝國',
    yearLabel: '前 49 – 前 27 年',
    title: '凱撒與盧比孔河',
    subtitle: '一句「骰子已擲下」，點樣終結五百年元老院共和？',
    heroArt: './art/ch2_s1_roman_forum.jpg',
    artifactId: 'roman_aquila',
    threadId: 'classical_silk',
    pages: [
      {
        kind: 'story',
        sublabel: 'ERA 2 · 羅馬廣場 · 五百年共和危機',
        art: './art/ch2_s1_roman_forum.jpg',
        artCaption: '大理石神廟環繞嘅羅馬廣場，昔日為細小城邦設計嘅體制開始撐唔起龐大版圖',
        heading: '城邦體制打低成個地中海之後，反而俾自己嘅成功撐爆',
        paragraphs: [
          '羅馬原本只係台伯河畔一個細小城邦，靠元老院、兩位任期一年嘅執政官同公民大會互相制衡。偏偏呢套制度好成功，短短兩百年內就征服晒迦太基、希臘同西班牙。',
          '問題隨之爆發：昔日農夫兼職打仗，打完仗返鄉收割；如今戰線拉到幾千公里外，士兵長期離家破產，軍隊開始變成為將軍效力搵退休田地嘅職業兵。'
        ]
      },
      {
        kind: 'story',
        sublabel: '前 58 – 前 50 · 高盧戰功與軍團忠誠',
        art: './art/ch2_s2_gaul_camp.jpg',
        artCaption: '凱撒喺高盧前線紮營八年，唔單止鍛鍊出鐵軍，仲寫《高盧戰記》寄返羅馬吸粉',
        heading: '打仗打足八年，凱撒仲係羅馬最頂尖嘅公關文宣大師',
        paragraphs: [
          '凱撒帶住第十三等精銳軍團遠征高盧（今日法國一帶），同士兵一齊餐風露宿，贏得軍團死心塌地嘅效忠。呢批老兵知得好清楚：冇咗凱撒，退休份地分分鐘化為烏有。',
          '佢更識得用簡潔利落嘅拉丁文寫成《高盧戰記》，全程用第三人稱「凱撒做了什麼」寄返羅馬廣場公開朗讀，令羅馬平民視佢做戰無不勝嘅超級偶像。'
        ],
        figureIds: ['caesar']
      },
      {
        kind: 'story',
        sublabel: '前 49 年 1 月 · 盧比孔河冬夜',
        art: './art/ch2_s3_rubicon_crossing.jpg',
        artCaption: '凱撒喺寒霧中率軍踏過淺淺嘅盧比孔溪，跨出冇得回頭嘅決定性一步',
        heading: '一條細到幾乎可以跳過嘅小溪，點解係共和生死紅線？',
        paragraphs: [
          '前 49 年元老院聯手龐培向凱撒下最後通牒：必須即刻交出兵權返羅馬受審。喺北意大利一條極淺小溪——盧比孔河邊，凱撒面臨生死抉擇：交兵就政治死亡，渡河就係叛國。',
          '相傳佢望住對岸講咗句「骰子已擲下（Alea iacta est）」，策馬踩過冰涼溪水。羅馬即刻捲入內戰，凱撒一直追擊龐培去到埃及，仲邂逅咗聰明絕頂嘅托勒密女王克麗奧佩脫拉。'
        ],
        figureIds: ['cleopatra']
      },
      {
        kind: 'story',
        sublabel: '前 44 年 · 元老院風暴與制度失靈',
        art: './art/ch2_s4_senate_crisis.jpg',
        artCaption: '元老院大廳內激烈爭辯，就算刺殺強人依然逆轉唔到共和崩壊大勢',
        heading: '刺死咗凱撒，點解五百年共和都係救唔返？',
        paragraphs: [
          '成為終身獨裁官嘅凱撒推行行省改革、重訂儒略曆，但佢手握絕對權力令傳統貴族恐懼「國王重臨」。前 44 年三月十五日，布魯圖斯等元老喺會議廳圍攻刺殺凱撒。',
          '刺客們以為除掉凱撒就會重回自由共和，點知平民憤怒暴動，羅馬隨即爆發更慘烈嘅新一輪內戰——證明崩壞嘅唔止係一個人嘅野心，而係成套舊制度早已失效。'
        ],
        callout: {
          title: '⚖️ 史學共識（Mary Beard《SPQR》）',
          body: '共和時代最後一個世紀充滿政治暴力同制度死結，就算冇凱撒，遲早都會出現另一位手握軍團嘅強人改寫羅馬政體。'
        },
        crossLinks: [
          { label: '🗺️ 睇 Era 2 古羅馬・古希臘・秦漢絲路輿圖 →', threadId: 'classical_silk', polityId: 'rome_e2' }
        ]
      },
      {
        kind: 'story',
        sublabel: '前 27 年起 · 兩百年羅馬和平',
        art: './art/ch2_s5_pax_aqueduct.jpg',
        artCaption: '層疊石造引水道與筆直大道串聯帝國行省，開啟地中海繁榮黃金期',
        heading: '養子屋大維死都唔肯稱王，反而開啟兩百年「羅馬和平」',
        paragraphs: [
          '凱撒養子屋大維吸取咗血腥教訓：戰勝安東尼與埃及後，佢隆重「交還」權力俾元老院，堅持只自稱「第一公民（元首）」，避免觸犯羅馬人痛恨國王嘅禁忌。',
          '憑住統一貨幣、成文法、高架引水道同八萬公里鋪石大道，羅馬把整個地中海變做「我們的海（Mare Nostrum）」。東岸絲路商品經安條克直達羅馬市集，奠定現代歐洲語言同法律根基。'
        ],
        figureIds: ['augustus'],
        callout: {
          title: '⚖️ Tom Holland《Rubicon》視角',
          body: '屋大維用溫和嘅共和包裝包住軍權核心，既平息內戰疲勞，又將個人統治無縫過渡成延續數百年嘅羅馬帝國。'
        }
      },
      {
        kind: 'lab',
        sublabel: '互動實驗室 · 神秘文物修復',
        heading: '出土殘片修復與真身鑑定'
      },
      {
        kind: 'quiz',
        sublabel: '趣味測驗 · 歷史冷知識',
        heading: '古羅馬趣味小挑戰'
      }
    ],
    quiz: [
      {
        q: '凱撒帶兵跨過「盧比孔河」其實有幾寬？點解咁多人成日掛喺口邊？',
        options: [
          '寬過長江三倍，游水都要半日',
          '其實只係一條淺淺嘅小溪，但法律規定帶兵跨過即係向共和宣戰',
          '係一條人工起嚟防海盜嘅護城河',
          '係凱撒自己掘出嚟嘅運河'
        ],
        answer: 1,
        hint: '佢最出名唔係地理難度，而係「一過就冇回頭路」嘅法律意義！',
        explain: '盧比孔河本身好淺，但跨河代表公然違抗元老院命令，所以英文至今用 "cross the Rubicon" 形容破釜沉舟！'
      },
      {
        q: '點解今日英文「七月 July」同「八月 August」會同古羅馬兩位強人有關？',
        options: [
          '因為佢哋兩個喺呢兩個月發明咗太陽鐘',
          '七月紀念凱撒（Julius），八月紀念佢養子奧古斯都（Augustus）',
          '因為羅馬軍團只會喺七八月打仗',
          '純屬現代人翻譯巧合'
        ],
        answer: 1,
        hint: '讀一讀 Julius 同 Augustus 嘅開頭發音！',
        explain: '凱撒改革儒略曆後，元老院把七月改名為 July；之後屋大維（Augustus）再把八月命名為 August！'
      },
      {
        q: '羅馬士兵點解寧願搵命搏都要守住支軍團「金鷹旗號（Aquila）」？',
        options: [
          '因為旗桿入面收埋咗全軍嘅糧餉銀幣',
          '失去鷹旗被視為全軍團奇恥大辱，甚至會成個番號被解散',
          '因為鷹旗係唯一嘅指南針',
          '因為唔見咗會罰掃元老院地板'
        ],
        answer: 1,
        hint: '鷹旗係成支軍團嘅靈魂與榮譽象徵！',
        explain: '金鷹旗代表羅馬神明與軍團榮譽，就算戰敗，羅馬帝國甚至會花幾十年外交或戰爭去追返失落嘅鷹旗！'
      },
      {
        q: '凱撒打高盧打足八年，點解喺羅馬平民心目中人氣不跌反升？',
        options: [
          '因為佢寫咗文筆極簡潔嘅《高盧戰記》寄返羅馬公開朗讀，仲用第三人稱讚自己',
          '因為佢每日派黃金俾全城人',
          '因為佢喺羅馬開咗免費角鬥士學校',
          '因為佢將高盧改名為新羅馬'
        ],
        answer: 0,
        hint: '凱撒唔止識打仗，仲係古代公關文宣大師！',
        explain: '凱撒寫《高盧戰記》全程用「凱撒做了什麼」嘅第三人稱客觀語氣，喺羅馬廣場朗讀時極具說服力！'
      },
      {
        q: '凱撒養子屋大維最終奪得最高權力，點解聰明到死都唔肯稱「王（Rex）」？',
        options: [
          '因為佢唔鐘意戴王冠太重',
          '因為羅馬人極度痛恨國王稱號，佢改稱「第一公民（元首）」反而坐得更穩',
          '因為當時羅馬已經有另一位國王',
          '因為元老院唔識寫「王」呢個拉丁字'
        ],
        answer: 1,
        hint: '諗下凱撒就係俾人懷疑想稱王先遇刺！',
        explain: '屋大維保留元老院外觀，自稱「元首（Princeps）」，既避開刺殺忌諱，又穩穩開啟羅馬帝國時代。'
      }
    ],
    trivia: {
      title: '🥚 歷史冷知識：凱撒細個竟然俾海盜綁架過，仲嫌贖金太少！',
      body: '年輕凱撒出海時被海盜捉走，對方開口要 20 塔蘭特銀幣贖金，凱撒竟然大笑話自己身價起碼值 50 塔蘭特，叫海盜加價——獲釋後佢即刻組船隊回頭將班海盜一網打盡！'
    },
    bibliography: [
      'Mary Beard, SPQR: A History of Ancient Rome (2015)',
      'Tom Holland, Rubicon: The Last Years of the Roman Republic (2003)'
    ]
  },
  CH2_GREECE,
  CH2_QINHAN,
  CH2_PERSIA,
  CH2_MAURYA,
  CH2_JUDEA
];
