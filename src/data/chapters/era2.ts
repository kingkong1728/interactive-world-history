import type { Chapter } from '../../types';

export const ERA2_CHAPTERS: Chapter[] = [
  {
    id: 'ch2-rubicon',
    era: 2,
    polityId: 'rome_e2',
    regionLabel: '🦅 古羅馬帝國',
    yearLabel: '前 49 年 1 月',
    title: '凱撒跨過盧比孔河：共和點解變帝國？',
    subtitle: '一句「骰子已擲下」，點樣終結五百年元老院共和？',
    heroArt: './art/ch2_rubicon_49bc.jpg',
    artifactId: 'roman_aquila',
    threadId: 'classical_silk',
    pages: [
      {
        kind: 'story',
        sublabel: 'ERA 2 · 前 49 年冬夜 · 盧比孔河',
        art: './art/ch2_rubicon_49bc.jpg',
        artCaption: '凱撒率第十三軍團踏過淺淺嘅盧比孔溪，踏出改寫羅馬嘅一步',
        heading: '一條細到幾乎可以跳過嘅小溪，點解係共和生死線？',
        paragraphs: [
          '盧比孔河唔係天險，而係法律紅線：任何總督未經元老院批准帶兵跨過此河進入意大利本土，即視同叛國。凱撒一踏過河，五百年共和從此返唔到轉頭。'
        ],
        figureIds: ['caesar']
      },
      {
        kind: 'story',
        sublabel: '制度失靈 · 軍團效忠將軍多過國家',
        art: './art/ch2_p3_senate_warroom.jpg',
        artCaption: '元老院燈火通明徹夜爭辯，卻早已約束唔住手握重兵嘅外省將領',
        heading: '當士兵退休田地靠將軍爭取，元老院自然管唔住軍隊',
        paragraphs: [
          '羅馬由城邦膨脹成橫跨地中海嘅超級帝國，舊元老院依然用城邦小格局爭權。加上募兵制令士兵效忠統帥多過共和國，強人政治早已箭在弦上。'
        ],
        callout: {
          title: '⚖️ Mary Beard《SPQR》視角',
          body: '凱撒遇刺都救唔返共和，因為問題唔止係一個人嘅野心，而係共和制度已經撐唔起龐大帝國。'
        },
        crossLinks: [
          { label: '🗺️ 睇 Era 2 古羅馬・古希臘・秦漢絲路輿圖 →', threadId: 'classical_silk', polityId: 'rome_e2' }
        ]
      },
      {
        kind: 'story',
        sublabel: '前 27 年起 · 羅馬和平兩百年',
        art: './art/ch2_p4_pax_romana_forum.jpg',
        artCaption: '大道、引水道與統一羅馬法，將地中海變成「我們的海」',
        heading: '屋大維換個名號稱「第一公民」，開啟兩百年羅馬和平',
        paragraphs: [
          '凱撒養子屋大維吸取教訓，絕唔自稱國王，而係保留元老院外觀、自稱「元首」。憑藉道路、引水道與公民權，地中海迎來長達兩百年繁榮。'
        ]
      },
      {
        kind: 'lab',
        sublabel: '互動實驗室 · 3D 文物修復',
        heading: '第十三軍團鎏金鷹旗（第 2 批精雕中）'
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
        q: '羅馬士兵點解寧願搵命搏都要守住支「金鷹軍旗（Aquila）」？',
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
  }
];
