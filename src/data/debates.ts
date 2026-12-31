import type { HistoricalDebate } from '../types';

export const DEBATES: HistoricalDebate[] = [
  {
    id: 'deb-zhenghe',
    era: 4,
    title: '明朝 1433 年停航封海：係務實保國，定係錯失全球霸權？',
    context: '鄭和七下西洋花費巨額國庫，同時北方蒙古瓦剌威脅北京。當時文官力主停航，今日回看卻恰好錯過歐洲大航海前夜。',
    sides: [
      {
        id: 'A',
        label: '🧱 務實理性派',
        thesis: '當時陸防優先係唯一理性選擇',
        evidence: '朝貢艦隊唔係殖民賺錢公司而係純虧本面子工程；北方騎兵一旦攻破北京會直接亡國，明廷守住陸地令帝國再延續二百年。'
      },
      {
        id: 'B',
        label: '⛵ 錯失海權派',
        thesis: '錯在「一刀切海禁」而非改革為商稅水師',
        evidence: '明朝本可容許民間海商自由航行並抽取關稅，既解決國庫赤字又保持造船領先——結果一禁海反令東南沿海淪為走私與倭寇溫床，拱手讓出印度洋。'
      }
    ],
    historianNote: '明史學者 Edward Dreyer 指出，明朝統治者從未把「海上商業利潤」當作國家核心稅基，因此以當時儒家農業帝國視角看停航非常合理，但長期代價直到 19 世紀才徹底顯現。',
    source: 'Edward L. Dreyer, Zheng He (2007)；Kenneth Pomeranz《大分流》',
    relatedChapterId: 'ch4-zhenghe'
  },
  {
    id: 'deb-caesar',
    era: 2,
    title: '刺殺凱撒係拯救羅馬自由，定係親手加速帝制來臨？',
    context: '前 44 年布魯圖斯等六十名元老高呼「自由」刺殺終身獨裁官凱撒，但羅馬並未恢復共和。',
    sides: [
      {
        id: 'A',
        label: '🏛️ 捍衛共和派',
        thesis: '凱撒已成事實國王，刺殺係最後抗爭',
        evidence: '羅馬立國五百年以反對個人獨裁為核心價值，凱撒把執政權永久化並將頭像印上錢幣，已徹底踐踏憲政紅線。'
      },
      {
        id: 'B',
        label: '🦅 現實結構派',
        thesis: '共和早名存實亡，刺殺只係引發更血腥內戰',
        evidence: '平民根本唔懷念腐敗貴族壟斷嘅元老院！刺殺不但冇恢復自由，反而令十幾萬羅馬人再死於內戰，最終換來更徹底嘅奧古斯都帝制。'
      }
    ],
    historianNote: 'Mary Beard 喺《SPQR》中提醒讀者：共和制度嘅崩潰唔係一晚之間由一個人造成，而係「城邦憲法」無法再承受「橫跨地中海大帝國」嘅結構性錯配。',
    source: 'Mary Beard, SPQR: A History of Ancient Rome (2015)',
    relatedChapterId: 'ch2-rubicon'
  },
  {
    id: 'deb-divergence',
    era: 5,
    title: '「大分流」點解係英國而非江南率先爆發工業革命？',
    context: '1750 年前，中國江南地區嘅生活水平、市場繁榮度同人口壽命其實同西歐旗鼓相當，但 1800 年後西歐極速甩開亞洲。',
    sides: [
      {
        id: 'A',
        label: '⛏️ 地理煤礦＋美洲論',
        thesis: '煤炭近在咫尺 ＋ 美洲新大陸紓緩土地瓶頸',
        evidence: '英國煤礦恰好喺工業區旁邊且易開採，加上美洲提供棉花、木材與糖，打破了農業社會嘅生態資源上限（Pomeranz 觀點）。'
      },
      {
        id: 'B',
        label: '⚖️ 制度與科學革命論',
        thesis: '專利法、高工資壓力與科學實驗文化',
        evidence: '英國光榮革命後產權穩固、金融利率低，加上高人工逼使工廠主瘋狂投資省人力嘅蒸氣機，配合牛頓以來嘅應用科學網絡。'
      }
    ],
    historianNote: '當代經濟史學界多採綜合觀點：制度、科學文化、煤礦地理與海外貿易四者互相催化，而非單一「歐洲天生優越」。',
    source: 'Kenneth Pomeranz《大分流》；Robert C. Allen《全球視角下的英國工業革命》',
    relatedChapterId: 'ch5-britain-industrial'
  },
  {
    id: 'deb-bronze',
    era: 1,
    title: '前 1177 青銅大崩潰：外敵入侵定係內部全球化反噬？',
    context: '東地中海四大強權喺半個世紀內幾乎同時崩塌，學界爭論逾百年。',
    sides: [
      {
        id: 'A',
        label: '⚔️ 外來衝擊派',
        thesis: '海上民族與新興步兵戰術摧毀戰車貴族',
        evidence: '埃及石碑與烏加里特求救信清清楚楚記載海上艦隊登陸焚城，外來武裝遷徙係最直接嘅致命一擊。'
      },
      {
        id: 'B',
        label: '🌐 系統崩潰派',
        thesis: '特大旱災＋貿易斷鏈令宮殿經濟自我瓦解',
        evidence: '氣候數據顯示當時出現長達百年旱災，各國又極度依賴跨國銅錫供應鏈，外敵只係壓垮脆弱多米諾骨牌嘅最後一根稻草。'
      }
    ],
    historianNote: 'Eric H. Cline 認為呢場三千年前嘅危機同現代全球供應鏈風險驚人地相似：越高度互聯，越要防範多重連鎖衝擊。',
    source: 'Eric H. Cline《古地中海文明陷落的關鍵：公元前1177年》',
    relatedChapterId: 'ch1-egypt-bronze'
  },
  {
    id: 'deb-coldwar',
    era: 6,
    title: '冷戰為何沒有演變成毀滅人類嘅第三次世界大戰？',
    context: '美蘇累積了足以摧毀地球數十次的核武庫，1962 古巴導彈危機甚至離發射核彈只差一步。',
    sides: [
      {
        id: 'A',
        label: '☢️ 核威懾平衡派',
        thesis: '「保證相互毀滅」（MAD）令雙方理性克制',
        evidence: '正因為開戰即同歸於盡，美蘇領袖再敵對都唔敢越過直接開火紅線，並設立莫斯科－華府熱線防誤判。'
      },
      {
        id: 'B',
        label: '🍀 險象環生運氣派',
        thesis: '唔係系統安全，而係幾次全靠個人良知救命',
        evidence: '1962 蘇聯潛艇副艦長阿爾希波夫拒絕發射核魚雷、1983 軍官彼得羅夫判斷衛星核警報係誤報——核威懾其實險些失控！'
      }
    ],
    historianNote: '歷史提醒我哋：科技與制度之外，關鍵時刻普通人嘅冷靜判斷同樣決定咗全人類嘅命運。',
    source: 'Odd Arne Westad《冷戰》(2017)',
    relatedChapterId: 'ch6-usa-space'
  },
  {
    id: 'deb-athens',
    era: 2,
    title: '古雅典民主：劃時代自由奇蹟，定係排他嘅男性貴族俱樂部？',
    context: '公元前五世紀雅典首次讓普通男公民直接投票決定法律與宣戰，卻同時排除婦女、外邦人並依賴奴隸制。',
    sides: [
      {
        id: 'A',
        label: '🏛️ 破冰起點派',
        thesis: '佢打破了神權同世襲壟斷，係人類自治偉大躍進',
        evidence: '以當時普遍係君主專制嘅古代世界比較，雅典容許窮人劃槳公民享有投票、抽籤做官同公開辯論權，已經極度革命性。'
      },
      {
        id: 'B',
        label: '⚖️ 制度批判派',
        thesis: '自由係建築喺大多數人被排除同奴隸勞動之上',
        evidence: '婦女冇投票權、外邦商人冇公民籍，公民有時間去廣場傾政治正正靠奴隸做農務同礦工——唔可以過度美化。'
      }
    ],
    historianNote: 'Paul Cartledge 提醒讀者：同時睇見雅典嘅開創性同歷史局限，先係理解民主演變最誠實嘅態度。',
    source: 'Paul Cartledge, Democracy: A Life (2016)',
    relatedChapterId: 'ch2-greece-athens'
  },
  {
    id: 'deb-partition',
    era: 6,
    title: '1947 年印巴分治：無可避免嘅出路，定係可以避免嘅世紀悲劇？',
    context: '英國倉促撤出南亞之際決定將英屬印度一分為二，觸發超過一千萬人大遷徙同嚴重族群流血衝突。',
    sides: [
      {
        id: 'A',
        label: '🧭 現實止損派',
        thesis: '當時教派衝突激化，強行統一只會引發全面內戰',
        evidence: '1946 年後加爾各答等城市暴力驟增，政黨談判陷入死結，各方擔心冇分治方案會陷入長期無政府內戰。'
      },
      {
        id: 'B',
        label: '📜 倉促失誤派',
        thesis: '英國匆忙劃線撤退，令原本共存嘅社區一夜撕裂',
        evidence: '旁遮普同孟加拉村民幾百年嚟一直混居，分界律師五星期內草率畫線兼保密到獨立前夕，導致保安真空同空前人道災難。'
      }
    ],
    historianNote: 'Ramachandra Guha 同 Yasmin Khan 均指出，殖民退場時機、政治領袖分歧與行政倉促三者疊加，造就了南亞最沉重嘅現代歷史創傷。',
    source: 'Yasmin Khan, The Great Partition (2007)；Ramachandra Guha《甘地之後的印度》',
    relatedChapterId: 'ch6-india-independence'
  },
  {
    id: 'deb-renaissance',
    era: 4,
    title: '文藝復興真係全靠歐洲「自己覺醒」，定係歐亞知識匯流嘅結果？',
    context: '傳統西洋史教科書常將 15 世紀意大利描繪成歐洲獨自走出「黑暗時代」嘅奇蹟，但近年全球史提出全新證據。',
    sides: [
      {
        id: 'A',
        label: '🎨 城邦創新派',
        thesis: '意大利商業競爭、銀行業與市民自由係獨特催化劑',
        evidence: '佛羅倫斯、威尼斯獨立自治且商貿極富，銀行家族競相資助藝術與建築創新，令希臘經典能被轉化為現代實證文化。'
      },
      {
        id: 'B',
        label: '🌐 歐亞匯流派',
        thesis: '冇拜占庭希臘原典同伊斯蘭、亞洲技術，根本起唔到飛',
        evidence: '造紙與印刷技術由東亞西傳、代數與光學經巴格達智慧宮保存發展，加上拜占庭學者帶嚟希臘原稿——意大利正係呢張歐亞網嘅受益交匯點！'
      }
    ],
    historianNote: 'Jerry Brotton 等當代全球史學者指出，兩者缺一不可：歐亞知識提供燃料，而意大利商業城邦嘅開放競爭提供咗點燃嘅火花。',
    source: 'Jerry Brotton, The Renaissance (2006)；Peter Frankopan《絲綢之路》',
    relatedChapterId: 'ch4-renaissance-italy'
  },
  {
    id: 'deb-napoleon',
    era: 5,
    title: '拿破崙係「法國大革命成果守護者」，定係「親手葬送共和嘅獨裁者」？',
    context: '佢一面鎮壓新聞自由、重新稱帝引發連年大戰，一面又在全歐推行廢除封建特權嘅《拿破崙法典》與公制。',
    sides: [
      {
        id: 'A',
        label: '⚖️ 制度輸出派',
        thesis: '佢用務實方法救咗並散播大革命核心成果',
        evidence: '沒有拿破崙穩定局勢，《人權宣言》可能被歐洲王室徹底剿滅；《民法典》、現代教育與按才能晉升制正係靠佢先落地全歐。'
      },
      {
        id: 'B',
        label: '⚔️ 專制背叛派',
        thesis: '佢奪走自由並犧牲數百萬歐陸性命滿足野心',
        evidence: '佢解散議會民主、建立秘密警察審查報章，仲發動長達十餘年戰爭拖垮法西德俄無數家庭，並一度恢復海外殖民地奴隸制。'
      }
    ],
    historianNote: '歷史人物往往唔係純白或純黑：Eric Hobsbawm 形容拿破崙係「馬背上嘅資產階級革命」，既擴散現代化亦伴隨極高戰爭代價。',
    source: 'Andrew Roberts, Napoleon (2014)；Eric Hobsbawm《革命的年代》',
    relatedChapterId: 'ch5-france-revolution'
  },
  {
    id: 'deb-eu',
    era: 6,
    title: '戰後歐盟一體化：係史上最成功和平工程，定係過度捆綁主權嘅難題？',
    context: '法德從百年宿敵攜手締造煤鋼共同體、共同市場與歐元，但也面臨歐債危機、脫歐與各國財政主權分歧。',
    sides: [
      {
        id: 'A',
        label: '🕊️ 和平奇蹟派',
        thesis: '讓曾打三次大戰嘅鄰國和平繁榮七十餘年已係空前成就',
        evidence: '統一市場、自由通行與跨國協作將法德經濟深度綁定，加上真誠歷史反思，令歐洲大陸告別了持續千年的王朝與邊境混戰。'
      },
      {
        id: 'B',
        label: '🏛️ 主權平衡派',
        thesis: '冇統一財政卻共用貨幣，危機時令各國進退兩難',
        evidence: '南北歐經濟結構差太遠，統一貨幣令成員國喺衰退時失去獨立調整匯率工具，需要持續改革先能兼顧民主問責與團結。'
      }
    ],
    historianNote: 'Tony Judt 提醒：唔好把戰後歐洲嘅和平當作理所當然；佢正係靠不斷談判、妥協同吸取戰爭教訓先維持落去。',
    source: 'Tony Judt, Postwar (2005)；Mark Gilbert, European Integration (2020)',
    relatedChapterId: 'ch6-germany-wall'
  },
  {
    id: 'deb-mongol',
    era: 3,
    title: '蒙古帝國：係摧毀文明嘅征服者，定係促成歐亞交流嘅推手？',
    context: '十三世紀蒙古軍隊橫掃歐亞，多座城市遭受嚴重破壞；同時，驛站、商路同跨區域交流亦喺蒙古統治期間大幅擴展。',
    sides: [
      {
        id: 'A',
        label: '🔥 破壞代價派',
        thesis: '征服戰爭帶來大量傷亡同城市毀滅，不能被「和平商路」敘事沖淡',
        evidence: '巴格達、中亞綠洲城市同多處農業灌溉系統曾遭重創，史料亦記錄大規模屠殺、遷徙同掠奪，對當地人口同經濟造成長期影響。'
      },
      {
        id: 'B',
        label: '🛤️ 交流整合派',
        thesis: '蒙古統治令歐亞大陸聯繫前所未有咁緊密',
        evidence: '驛站、通行憑證同相對統一嘅商路治安，令商人、使節、技術同知識更容易跨區域流動，馬可·波羅等旅行者嘅記載亦反映呢種新格局。'
      }
    ],
    historianNote: '史家一般不會將蒙古帝國簡化為「純破壞」或「純和平」：征服暴力同跨區域整合係同一段歷史嘅兩面，亦要小心審視不同語言史料嘅立場。',
    source: 'Thomas T. Allsen, Culture and Conquest in Mongol Eurasia (2001)；Peter Jackson, The Mongols and the West (2005)',
    relatedChapterId: 'ch3-mongol-empire'
  },
  {
    id: 'deb-columbian',
    era: 4,
    title: '哥倫布大交換：全球聯繫嘅開端，定係殖民災難嘅起點？',
    context: '1492 年後，作物、牲畜、疾病同人口跨大西洋流動，全面重塑美洲、歐洲、非洲同亞洲嘅經濟與社會。',
    sides: [
      {
        id: 'A',
        label: '🌽 全球連結派',
        thesis: '大交換令人類農業、飲食同貿易網絡首次真正全球化',
        evidence: '馬鈴薯、玉米、番薯等美洲作物改變舊大陸飲食，而小麥、牲畜同金屬貨幣亦重塑新大陸經濟；白銀貿易亦把多個地區連成同一個市場。'
      },
      {
        id: 'B',
        label: '⚰️ 殖民災難派',
        thesis: '大交換同時帶來人口崩潰、奴役同掠奪，代價極為沉重',
        evidence: '天花等疾病令美洲原住民人口急劇下降，加上強制勞役、種植園經濟同跨大西洋奴隸貿易，長期影響數個大陸嘅社會結構。'
      }
    ],
    historianNote: '「大交換」一詞由 Alfred Crosby 提出；當代研究多強調：同一場交流可以同時帶來新機會同巨大苦難，關鍵在於誰承擔代價、誰獲得利益。',
    source: 'Alfred W. Crosby, The Columbian Exchange (1972)；Charles C. Mann, 1493 (2011)',
    relatedChapterId: 'ch4-iberia-voyage'
  },
  {
    id: 'deb-japan-miracle',
    era: 6,
    title: '日本戰後經濟奇蹟：制度勝利，定係特殊國際環境下嘅產物？',
    context: '日本由戰後廢墟快速重建，1960 至 1980 年代成為全球主要經濟體，但 1990 年代初泡沫破裂後亦陷入長期調整。',
    sides: [
      {
        id: 'A',
        label: '🏭 制度與企業派',
        thesis: '高儲蓄、教育、產業政策同企業創新係成功關鍵',
        evidence: '通產省產業引導、企業長期投資、品質管理同高水平勞動力，推動汽車、電子同鐵路等行業迅速升級，新幹線亦成為技術自信嘅象徵。'
      },
      {
        id: 'B',
        label: '🌏 國際環境派',
        thesis: '冷戰安全傘、美國市場同外部條件提供咗關鍵機會',
        evidence: '戰後日本受惠於美國軍事保護、技術引進、開放市場同韓戰特需；後期匯率調整同金融泡沫亦顯示模式存在制度與外部環境限制。'
      }
    ],
    historianNote: '多數研究者認為兩種因素並非互相排斥：國內制度、人力資本同冷戰時期嘅國際格局共同形成日本高速增長，亦令後來嘅調整更複雜。',
    source: 'Ezra F. Vogel, Japan as Number One (1979)；Chalmers Johnson, MITI and the Japanese Miracle (1982)；Andrew Gordon, A Modern History of Japan (2003)',
    relatedChapterId: 'ch6-japan-modern'
  }
];
