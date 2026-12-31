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
  },
  {
    id: 'deb-sumer',
    era: 1,
    title: '兩河文字與漢摩拉比法典：保障社會秩序，定係鞏固階級與王權？',
    context: '兩河蘇美泥板起源於倉庫記帳，其後巴比倫王漢摩拉比立石柱頒布法典，按社會身分訂明唔同罰則。',
    sides: [
      {
        id: 'A',
        label: '⚖️ 秩序保障派',
        thesis: '成文規則令貿易、婚姻同賠償有據可依，減少私刑',
        evidence: '把合約同刑罰公開刻喺石柱，令商人同平民可以預期後果，亦為大型城市社會建立統一法律基準。'
      },
      {
        id: 'B',
        label: '👑 階級王權派',
        thesis: '法典將貴族、平民與奴隸嘅不平等寫成「神授秩序」',
        evidence: '傷害貴族與傷害奴隸嘅罰則相差極遠；石柱亦同時係強化漢摩拉比統治合法性嘅政治宣言。'
      }
    ],
    historianNote: 'Marc Van De Mieroop 同 Paul Kriwaczek 均指出，漢摩拉比石柱既反映兩河城邦追求成文秩序嘅努力，亦未必係現代意義上人人平等嘅法院法典，反而兼有王權宣示同司法判例集嘅作用。',
    source: 'Marc Van De Mieroop, A History of the Ancient Near East (2016)；Paul Kriwaczek, Babylon (2010)；Irving Finkel & Jonathan Taylor, Cuneiform (2015)',
    relatedChapterId: 'ch1-sumer-babylon'
  },
  {
    id: 'deb-indus',
    era: 1,
    title: '印度河哈拉帕冇王宮少武器：係平等和平城邦，定係另一種集中管理權力？',
    context: '哈拉帕與摩亨佐-達羅擁有統一磚尺、棋盤街道同地下排水網，但至今未掘出宏偉王宮、帝王陵墓或大量戰爭武器。',
    sides: [
      {
        id: 'A',
        label: '🧱 協作共治派',
        thesis: '靠商會、祭司或市民議事協調，比其他大河文明更平等',
        evidence: '住宅規模差距較埃及同兩河細得多，公共浴池同排水渠令多數市民受惠，亦缺乏歌頌征服殺戮嘅王權石碑。'
      },
      {
        id: 'B',
        label: '🏛️ 隱形集權派',
        thesis: '跨千公里統一磚尺與城市規劃，本身需要極強制度約束力',
        evidence: '冇巨型王宮唔代表冇階層；權威可能以印章貿易網絡、儀式規範同家族長老制度運作，只係冇留低容易辨識嘅王室陵墓。'
      }
    ],
    historianNote: '由於印度河印章文字至今未能完全解讀，Jonathan Mark Kenoyer 與 Gregory Possehl 都提醒讀者保持審慎：考古證據未見王宮，並不等同絕對烏托邦，但確實證明人類文明有唔只一種組織方式。',
    source: 'Jonathan Mark Kenoyer, Ancient Cities of the Indus Valley Civilization (1998)；Gregory L. Possehl, The Indus Civilization (2002)；Jane McIntosh, The Ancient Indus Valley (2008)',
    relatedChapterId: 'ch1-indus-harappa'
  },
  {
    id: 'deb-shangzhou',
    era: 1,
    title: '西周「天命」與分封制：係維繫華夏共識嘅智慧，定係埋下春秋戰國分裂禍根？',
    context: '周人滅商後提出「天命靡常、惟德是輔」，並以宗法血緣分封諸侯鎮守四方。',
    sides: [
      {
        id: 'A',
        label: '🐉 共識基石派',
        thesis: '用道德同禮制連結廣大疆土，奠定中華政治文化共同體',
        evidence: '喺缺乏快速交通與通訊嘅青銅時代，宗法分封係唯一實際嘅跨區域治理方案，亦促成後來「天下同源」嘅文化認同。'
      },
      {
        id: 'B',
        label: '⚔️ 分裂伏線派',
        thesis: '血緣經過幾代必然疏離，諸侯坐大終致數百年兼併混戰',
        evidence: '周王室直轄領地日漸萎縮，各地諸侯擁有獨立軍隊同稅收，一旦王權衰落便無法約束地方勢力。'
      }
    ],
    historianNote: '許倬雲與李峰指出，評價西周分封不能脫離當時技術條件：它喺前十一至前九世紀成功維持了穩定秩序，但其結構內生嘅權力稀釋亦最終逼使東周諸國走向官僚郡縣改革。',
    source: 'David N. Keightley, Sources of Shang History (1978)；許倬雲《西周史》(2001)；李峰《早期中國：社會與文化史》(2013)',
    relatedChapterId: 'ch1-shang-zhou'
  },
  {
    id: 'deb-persia',
    era: 2,
    title: '古波斯寬容治理與居魯士圓柱：係跨文化包容典範，定係精明嘅帝國宣傳與維穩策略？',
    context: '居魯士攻下新巴比倫後，未有強制改信波斯宗教，更喺泥製圓柱宣稱尊崇當地神祇與放還被擄族群。',
    sides: [
      {
        id: 'A',
        label: '🕊️ 多元包容派',
        thesis: '尊重各地宗教與法俗，令波斯建立早期少見嘅多民族和平帝國',
        evidence: '相比亞述王室經常強遷人口與殘酷屠城，阿契美尼德帝國靠行省自治、皇家驛道與寬容政策維持近兩百年繁榮。'
      },
      {
        id: 'B',
        label: '📜 務實宣傳派',
        thesis: '寬容係低成本統治工具，圓柱本質係面向新臣民嘅政治文宣',
        evidence: '用當地神祇嘅名義宣告自己「合法繼位」，可以迅速瓦解反抗、節省駐軍開支；一旦邊省叛亂，波斯同樣會出兵鎮壓。'
      }
    ],
    historianNote: 'Pierre Briant 與 Amélie Kuhrt 強調，將居魯士圓柱直接稱為「世界首份人權宣言」屬於現代過度投射；但亦無可否認，波斯確實將包容與地方自治發展成一套極具效率嘅帝國治理術。',
    source: 'Pierre Briant, From Cyrus to Alexander (2002)；Amélie Kuhrt, The Persian Empire (2007)',
    relatedChapterId: 'ch2-persia-empire'
  },
  {
    id: 'deb-qinhan',
    era: 2,
    title: '秦漢大一統制度：係促進絲路交流與長期繁榮，定係削弱列國多元競爭活力？',
    context: '秦始皇「書同文、車同軌」統一文字度量衡，漢武帝再派張騫鑿空西域，開創橫跨亞歐嘅長程絲路商網。',
    sides: [
      {
        id: 'A',
        label: '🛤️ 統一繁榮派',
        thesis: '終結數百年戰火，建立龐大內需市場與遠征西域嘅國家能力',
        evidence: '統一貨幣、驛道與郡縣行政令物資與人口大流動，亦只有大一統帝國才有財力派軍保護河西走廊同絲綢之路商隊。'
      },
      {
        id: 'B',
        label: '🏛️ 多元流失派',
        thesis: '思想與地方制度高度收緊，令先秦百家爭鳴嘅實驗空間大幅收窄',
        evidence: '戰國時期學者可自由遊說各國競爭創新，大一統官僚化後，社會流動與政治選擇變得更依賴單一朝廷標準。'
      }
    ],
    historianNote: 'Mark Edward Lewis 與 Valerie Hansen 指出，秦漢嘅統一塑造咗東亞兩千年嘅制度骨架，同時絲路繁榮亦離唔開西域綠洲城邦與粟特商人嘅跨文化中介作用。',
    source: 'Mark Edward Lewis, The Early Chinese Empires: Qin and Han (2007)；Valerie Hansen, The Silk Road: A New History (2012)',
    relatedChapterId: 'ch2-qin-han'
  },
  {
    id: 'deb-baghdad',
    era: 3,
    title: '巴格達智慧宮翻譯運動：只係「搬運保存」希臘典籍，定係真正開創近代實證科學？',
    context: '八至十世紀阿拔斯帝國斥重金收集希臘、波斯與印度手稿，翻譯成阿拉伯文並進行大量觀測與運算驗證。',
    sides: [
      {
        id: 'A',
        label: '📚 保存橋樑派',
        thesis: '最大功勞係喺西歐低谷期替人類保存咗瀕臨失傳嘅古典文獻',
        evidence: '如果冇阿拉伯語譯本再回傳西班牙同意大利，歐洲文藝復興可能冇咁快接觸到亞里士多德、托勒密同蓋倫嘅核心著作。'
      },
      {
        id: 'B',
        label: '🔭 原創突破派',
        thesis: '唔止抄書，更融合印度數字開創代數學、光學實驗與天文修正',
        evidence: '花拉子密建立系統代數（Algebra）、伊本·海賽姆用針孔實驗推翻古希臘舊視覺論，並重測地球圓周與恆星位置。'
      }
    ],
    historianNote: 'Dimitri Gutas 同 Jim Al-Khalili 明確反駁「純粹搬運工」嘅舊講法：巴格達智慧宮嘅翻譯運動係一場由國家、多元宗教社群與學者共同推動嘅原創知識重組革命。',
    source: 'Dimitri Gutas, Greek Thought, Arabic Culture (1998)；Jim Al-Khalili, The House of Wisdom (2010)',
    relatedChapterId: 'ch3-baghdad'
  },
  {
    id: 'deb-tangsong',
    era: 3,
    title: '宋代商業與科技領先世界，點解冇早歐洲五百年爆發工業革命？',
    context: '北宋已出現最早紙幣交子、水運天文鐘、活字印刷、指南針與龐大煉鐵煤炭產量，市鎮經濟極度繁榮。',
    sides: [
      {
        id: 'A',
        label: '⚔️ 外患中斷派',
        thesis: '金兵南下同蒙古征服重創北方礦冶與城市工業積累',
        evidence: '北宋開封周邊嘅煤鐵產業喺戰火中流失，南宋被迫將財政集中於水軍與邊防，中斷咗連續技術升級嘅脈絡。'
      },
      {
        id: 'B',
        label: '📖 制度誘因派',
        thesis: '科舉吸走最頂尖人才，加上低人工令企業缺乏取代人力嘅迫切誘因',
        evidence: '社會最高榮譽在於入仕為官而非申請機械專利；農村勞動力充裕便宜，亦減弱咗商人長期投入高風險機器研發嘅動力。'
      }
    ],
    historianNote: 'Dieter Kuhn 指出，宋代嘅科技同商業高度發達本身已打破「古代只有歐洲進步」嘅單線敘事；而將科學轉化為持續能源與工業爆發，仲需要特定資源地理同資本制度條件疊加。',
    source: 'Dieter Kuhn, The Age of Confucian Rule (2009)；Mark Edward Lewis, China’s Cosmopolitan Empire (2009)',
    relatedChapterId: 'ch3-tang-song'
  },
  {
    id: 'deb-byzantium',
    era: 3,
    title: '拜占庭帝國屹立千年：靠嘅係君士坦丁堡天險與希臘火，定係法典官僚與靈活外交？',
    context: '西羅馬於 476 年瓦解後，東羅馬（拜占庭）喺歐亞非交界強敵環伺下仍延續近一千年至 1453 年。',
    sides: [
      {
        id: 'A',
        label: '🏰 軍事天險派',
        thesis: '三重狄奧多西城牆、金角灣鐵鏈與秘密武器「希臘火」守住命脈',
        evidence: '波斯、阿拉伯大軍同多個草原部族曾多次圍城均無功而返，只要首都唔陷落，帝國就有機會反攻復甦。'
      },
      {
        id: 'B',
        label: '⚖️ 制度外交派',
        thesis: '《查士丁尼法典》、穩定金幣索利都斯同「軟硬兼施」外交先係續命關鍵',
        evidence: '穩定稅制與職業官僚喺多次危機中維持財政信用，加上熟練運用聯姻、離間、文化吸引與重金結盟化解多線開戰。'
      }
    ],
    historianNote: 'Judith Herrin 同 Peter Sarris 指出，過去常將「拜占庭」誤作繁瑣腐敗嘅貶義詞，其實它正是靠軍防、法律、財政同外交四者長期平衡，成為中世紀歐洲最堅韌嘅國家機器。',
    source: 'Judith Herrin, Byzantium (2007)；Peter Sarris, Byzantium: A Very Short Introduction (2015)',
    relatedChapterId: 'ch3-byzantium'
  },
  {
    id: 'deb-ottoman',
    era: 4,
    title: '1453 年君士坦丁堡陷落：係基督教歐洲嘅重創，定係意外催生大航海與文藝復興嘅轉捩點？',
    context: '二十一歲嘅穆罕默德二世攻克君士坦丁堡，正式終結千年拜占庭，並令鄂圖曼帝國掌控東地中海咽喉。',
    sides: [
      {
        id: 'A',
        label: '🔥 戰略衝擊派',
        thesis: '歐亞要衝易手，徹底打破基督教世界原有嘅政治與安全格局',
        evidence: '歐洲各國震驚於巨型大砲與陸上運船嘅新戰法，東歐巴爾幹長期受鄂圖曼主導，地中海海權重心大幅轉移。'
      },
      {
        id: 'B',
        label: '⛵ 全球催化派',
        thesis: '並冇「徹底封死商路」，但促使西歐尋求新航線並加速希臘學者西流',
        evidence: '鄂圖曼依然同威尼斯保持貿易，不過較高關稅同風險確實刺激西葡冒險繞航大洋；而西遷嘅拜占庭學者亦豐富了意大利嘅古典研究。'
      }
    ],
    historianNote: 'Caroline Finkel 與 Marc David Baer 提醒讀者：1453 年後並非「東西方斷交」，穆罕默德二世甚至自稱「羅馬凱撒」，積極延攬意大利畫家同各地工匠，把伊斯坦堡塑造成歐亞交匯樞紐。',
    source: 'Caroline Finkel, Osman’s Dream (2005)；Roger Crowley, 1453 (2005)；Marc David Baer, The Ottomans (2021)',
    relatedChapterId: 'ch4-ottoman-1453'
  },
  {
    id: 'deb-meiji',
    era: 5,
    title: '明治維新極速現代化：係亞洲自強嘅典範，定係同時埋下對外軍國擴張嘅伏線？',
    context: '黑船叩關後短短數十年，日本廢藩置縣、興建鐵路工廠、普及義務教育，迅速成為亞洲首個工業化強國。',
    sides: [
      {
        id: 'A',
        label: '🚂 轉型典範派',
        thesis: '務實借鑑歐美制度與科技，成功避免淪為殖民地並實現民族獨立',
        evidence: '從財政統一、教育普及到新橋鐵路與近代憲政，明治日本喺十九世紀帝國主義壓力下展現極高學習與動員能力。'
      },
      {
        id: 'B',
        label: '⚔️ 軍國伏線派',
        thesis: '「富國強兵」同時結合對外擴張思維，憲法亦令軍隊漸脫文官制衡',
        evidence: '明治維新不久即出現對周邊地區嘅武力衝突與殖民野心，天皇統帥權獨立等設計更為二十世紀軍國主義埋下深遠隱患。'
      }
    ],
    historianNote: 'Marius B. Jansen 認為，理解明治日本必須同時睇到佢嘅兩面：一方面係驚人嘅現代化救亡工程，另一方面則喺弱肉強食嘅十九世紀國際環境中走上高風險嘅帝國擴張之路。',
    source: 'Marius B. Jansen, The Making of Modern Japan (2000)；史景遷《追尋現代中國》',
    relatedChapterId: 'ch5-meiji'
  },
  {
    id: 'deb-usa-rise',
    era: 5,
    title: '十九世紀美國極速崛起：係憲法與創新精神勝利，定係建基於西進擴張與弱勢勞工代價？',
    context: '美國由十三個獨立州份起步，歷經內戰廢奴與橫貫鐵路竣工，百年內躍升為全球最大工業經濟體。',
    sides: [
      {
        id: 'A',
        label: '💡 制度創新派',
        thesis: '開放移民、產權專利與聯邦大市場，釋放咗空前嘅創業同工業能量',
        evidence: '從愛迪生研究實驗室到跨大陸鐵路電報網，巨大統一市場配合吸引全球人才，推動美國喺第二次工業革命領跑全球。'
      },
      {
        id: 'B',
        label: '🛤️ 歷史代價派',
        thesis: '繁榮背後伴隨奴隸制、原住民驅離同移工極端剝削',
        evidence: '早期棉花經濟建基於數百萬黑人奴隸勞動；西進擴張令原住民喪失家園，而築成橫貫鐵路嘅華工更曾面對歧視與《排華法案》。'
      }
    ],
    historianNote: 'Jill Lepore、Eric Foner 同 Gordon H. Chang 指出，美國史最值得深思嘅張力，正係「人人平等」嘅崇高理想同現實權力、種族不公之間長達數百年嘅拉鋸與自我修正。',
    source: 'Jill Lepore, These Truths (2018)；Eric Foner, The Fiery Trial (2010)；Gordon H. Chang, Ghosts of Gold Mountain (2019)',
    relatedChapterId: 'ch5-usa-rise'
  },
  {
    id: 'deb-aegean-e1',
    era: 1,
    title: '愛琴海青銅崩潰與特洛伊記憶：外敵戰火摧毀，定係宮殿體系自我瓦解？',
    context: '前十二世紀初，克里特、邁錫尼與特洛伊等多座愛琴海宮殿接連陷入火海，線性文字 B 亦隨之失傳數百年。',
    sides: [
      {
        id: 'A',
        label: '⚔️ 外敵衝擊派',
        thesis: '軍事衝突與海上遷徙武力直接摧毀脆弱嘅青銅宮殿',
        evidence: '皮洛斯最後一批泥板緊急調動海岸哨兵，同期赫梯與埃及亦遭海上民族襲擊，顯示確曾爆發跨海武裝動盪與城邦內戰。'
      },
      {
        id: 'B',
        label: '🌾 體系瓦解派',
        thesis: '長期旱災、地震同宮殿過度集權先至係崩潰根源',
        evidence: '古氣候花粉研究顯示前十二世紀東地中海出現持續乾旱，高度依賴銅錫跨海貿易嘅宮殿官僚體系一旦缺糧斷鏈便迅速崩盤。'
      }
    ],
    historianNote: 'Eric H. Cline 與 M. I. Finley 均提醒讀者：荷馬史詩保存咗青銅時代嘅集體文化記憶，但考古實證顯示邁錫尼崩潰並無單一兇手，而係乾旱、地震、貿易斷裂與戰爭疊加嘅「系統性骨牌效應」。',
    source: 'Eric H. Cline, 1177 B.C.: The Year Civilization Collapsed (2014)；M. I. Finley, The World of Odysseus (1954)',
    relatedChapterId: 'ch1-aegean-mycenae'
  },
  {
    id: 'deb-israel-e1',
    era: 1,
    title: '大衛與所羅門時代嘅規模：係強盛統一王國，定係後期追憶擴寫嘅山地領袖？',
    context: '《希伯來聖經》描繪前十世紀大衛與所羅門統治橫跨黎凡特嘅強盛王國，但田野考古界對當時耶路撒冷城市規模爭論激烈。',
    sides: [
      {
        id: 'A',
        label: '🏛️ 溫和歷史派',
        thesis: '前十世紀已存在具備區域實力嘅王室與早期國家架構',
        evidence: '1993 年出土嘅泰勒丹石碑明文寫有「大衛之家」，加上大衛城階梯石構與基色、夏瑣等地鐵器時代城門遺跡，反映確有組織化王權。'
      },
      {
        id: 'B',
        label: '🪨 考古低年表派',
        thesis: '大衛確有其人，但當時只係規模較細嘅猶大山地首領據點',
        evidence: '以 Israel Finkelstein 為首嘅學者指出，前十世紀耶路撒冷人口同書寫遺存有限，大型公共建築多屬於較晚嘅前九世紀北方以色列暗利王朝。'
      }
    ],
    historianNote: 'Amihai Mazar 同 William G. Dever 建議採取中間平衡立場：既唔應毫無保留把千年後定稿嘅文學敘事照單全收，亦唔應否定泰勒丹石碑證明「大衛王朝」作為真實歷史家族嘅核心地位。',
    source: 'Israel Finkelstein & Neil Asher Silberman, The Bible Unearthed (2001)；Amihai Mazar, Archaeology of the Land of the Bible (1990)',
    relatedChapterId: 'ch1-israel-canaan'
  },
  {
    id: 'deb-maurya-e2',
    era: 2,
    title: '阿育王推行「達摩（Dhamma）」治國：係戰後真誠嘅道德覺醒，定係維繫龐大帝國嘅軟實力工具？',
    context: '前 261 年征服羯陵伽造成十萬死傷後，阿育王公開悔罪並改用跨宗教倫理詔令與非暴力外交治理幾乎整個印度次大陸。',
    sides: [
      {
        id: 'A',
        label: '☸️ 道德覺醒派',
        thesis: '公開向臣民承認殘酷戰爭錯誤，喺古代帝王之中絕無僅有',
        evidence: '君主通常只會刻字吹噓殺敵戰功，阿育王卻喺第十三號法敕直白寫下深切懊悔，並身體力行禁止獵殺野生動物、興建人畜醫院同派使團宣揚仁愛。'
      },
      {
        id: 'B',
        label: '⚖️ 帝國治理派',
        thesis: '「達摩」係低成本整合南亞多元族群與教派嘅政治意識形態',
        evidence: '月護王留低嘅軍事擴張已逼近極限，面對語言、種姓同宗教極度分歧嘅邊省，高壓駐軍成本過高；提出人人都同意嘅「孝親、寬容、少紛爭」反而最能穩定稅收與絲路商道。'
      }
    ],
    historianNote: 'Romila Thapar 與 Patrick Olivelle 指出，兩者其實並無衝突：羯陵伽慘劇確實觸發了阿育王個人深刻嘅倫理轉向，而佢亦聰明地將呢份仁愛信念制度化為跨宗教嘅帝國公共政策。',
    source: 'Romila Thapar, Asoka and the Decline of the Mauryas (2012)；Patrick Olivelle, Ashoka: Portrait of a Philosopher King (2023)',
    relatedChapterId: 'ch2-maurya-ashoka'
  },
  {
    id: 'deb-judea-e2',
    era: 2,
    title: '公元 66 年猶太反抗羅馬起義：守衛信仰與尊嚴嘅必然抉擇，定係導致聖殿毀滅與千年大流散嘅戰略誤判？',
    context: '面對羅馬行省重稅與駐軍羞辱，起義軍奮戰四年直至公元 70 年耶路撒冷第二聖殿焚毀，徹底改變猶太人與早期基督徒嘅歷史軌跡。',
    sides: [
      {
        id: 'A',
        label: '✡️ 尊嚴抗爭派',
        thesis: '當宗教底線與生活尊嚴被帝國踐踏，溫和妥協早已失效',
        evidence: '羅馬總督屢次掠奪聖殿金庫並處決抗議平民，猶太社群過去面對塞琉古高壓亦曾憑馬加比起義成功奪回聖殿——當時人並無「事後先知」知道帝國會傾全國軍團鎮壓。'
      },
      {
        id: 'B',
        label: '📜 務實存續派',
        thesis: '同橫跨地中海嘅羅馬硬碰係以卵擊石，拉比學院先至真正救返民族',
        evidence: '約瑟夫斯同約哈南等溫和派早警告起義軍內訌會招致滅頂之災；事實證明聖殿一旦燒毀，靠雅夫內會堂與經典教育先能喺大流散中延續兩千年。'
      }
    ],
    historianNote: 'Martin Goodman 提醒讀者：當時羅馬亦正值內戰動盪，起義領袖未必毫無勝算考量；而呢場悲劇最終迫使猶太教與早期基督教各自完成跨出地域限制嘅深遠轉型。',
    source: 'Martin Goodman, Rome and Jerusalem (2007)；Diarmaid MacCulloch, A History of Christianity (2009)',
    relatedChapterId: 'ch2-judea-jerusalem'
  },
  {
    id: 'deb-medieval-eu-e3',
    era: 3,
    title: '1215 年《大憲章》：貴族自保嘅權宜契約，定係現代法治與限制王權嘅真正起點？',
    context: '1215 年英王約翰喺男爵武裝逼宮下簽署《大憲章》，但僅十週後便獲教皇宣佈無效；然而後世卻將佢奉為全球憲政自由基石。',
    sides: [
      {
        id: 'A',
        label: '🏰 封建自保派',
        thesis: '原文主要保護貴族與教會特權，並未即時解放平民',
        evidence: '憲章多數條文圍繞封建繼承稅、林業法與男爵監護權，且「自由人」喺十三世紀只佔英格蘭人口一小部分，大部分農奴依然受莊園領主束縛。'
      },
      {
        id: 'B',
        label: '⚖️ 憲政種子派',
        thesis: '首次白紙黑字確立「王在法下」，為議會同人權鋪平演進之路',
        evidence: '第 39 條「未經合法審判不得拘禁或剝奪財產」將法律置於君主意志之上，並喺亨利三世時期反覆重頒並納入成文法，成為日後人身保護令與英國議會制嘅核心依據。'
      }
    ],
    historianNote: '英國憲政史學家 David Carpenter 與 J.C. Holt 指出，1215 年當刻確實係危機停火協議，但正正因為佢透過成文條款界定王權邊界並被後世不斷重新詮釋，先至成為世界法治史最持久嘅制度起點。',
    source: 'David Carpenter, Magna Carta (2015)；J.C. Holt, Magna Carta (3rd ed., 2015)',
    relatedChapterId: 'ch3-medieval-europe'
  },
  {
    id: 'deb-jerusalem-e3',
    era: 3,
    title: '十字軍東征嘅長遠遺產：宗教聖戰撕裂歐亞，定係意外催化歐洲知識與商業起飛？',
    context: '1095 至 1291 年間，西歐騎士與黎凡特穆斯林政權反覆爆發戰爭與短期停火，最終十字軍失去所有本土據點。',
    sides: [
      {
        id: 'A',
        label: '🔥 宗教創傷派',
        thesis: '暴力征戰深化教派對立，亦同時衝擊拜占庭與猶太社群',
        evidence: '1099 年耶路撒冷屠殺、第四次十字軍甚至轉攻同為基督教城市嘅君士坦丁堡，加上沿途排猶暴行，令歐亞與中東留下跨越數百年嘅宗教創傷與不信任。'
      },
      {
        id: 'B',
        label: '⛵ 文化逆流派',
        thesis: '黎凡特港口與長期共處把阿拉伯醫學、蔗糖與商貿制度帶返西歐',
        evidence: '和平休戰期間阿卡、泰爾成為地中海貿易樞紐，意大利商船隊壯大，歐洲亦藉此大規模接觸阿拉伯藥典、蒸餾技術、甘蔗種植同尖拱建築工藝。'
      }
    ],
    historianNote: '當代十字軍史家 Thomas Asbridge 與 Amin Maalouf 提醒：戰爭帶嚟嘅殘酷破壞無可否認，但跨文明接觸從來唔只一條線——軍事失敗反而加速咗歐洲對東方知識與物質文明嘅吸收。',
    source: 'Thomas Asbridge, The Crusades (2010)；Amin Maalouf, The Crusades Through Arab Eyes (1984)',
    relatedChapterId: 'ch3-jerusalem-crusades'
  },
  {
    id: 'deb-heian-e3',
    era: 3,
    title: '平安貴族點解會被武士取代：係「宮廷腐化墮落」，定係地方莊園同邊防演變嘅結構結果？',
    context: '平安後期藤原攝關公卿沉迷和歌賞花，地方治安與徵稅逐漸轉由武士團掌管，最終由源賴朝於 1192 年創立鎌倉幕府。',
    sides: [
      {
        id: 'A',
        label: '🏯 貴族失職派',
        thesis: '京都公卿脫離實務與莊園失控，親手讓出實權',
        evidence: '皇室與大寺社大量豁免莊園稅賦，朝廷又將緝盜平叛外判俾地方武士，自己留喺京都爭奪名位同享樂，令實權無可挽回地流向武家。'
      },
      {
        id: 'B',
        label: '⚔️ 結構演變派',
        thesis: '並非單純懶惰腐敗，而係地方拓殖同雙重治理下嘅制度演進',
        evidence: '東國邊疆需要長期騎射武力防禦與開墾，莊園制本身亦孕育出在地武士聯盟；源賴朝依然保留京都天皇與公卿禮制，建立官僚同武家並存嘅雙重政府。'
      }
    ],
    historianNote: 'Jeffrey P. Mass 同 Karl F. Friday 等中世史學者提醒，早期日本並非突然由「文弱」一夜跳去「專制武斷」，鎌倉幕府長期與京都朝廷分享司法同禮儀正統，係漸進式嘅權力重組。',
    source: 'Jeffrey P. Mass, Warrior Government in Early Medieval Japan (1974)；Karl F. Friday, Samurai, Warfare and the State in Early Medieval Japan (2004)',
    relatedChapterId: 'ch3-heian-kamakura'
  },
  {
    id: 'deb-safavid-e4',
    era: 4,
    title: '薩非王朝強制推行十二伊瑪目派：塑造現代伊朗凝聚力，定係深化西亞長期教派對立？',
    context: '1501 年伊斯邁爾一世登基即宣布以什葉派十二伊瑪目派為國教，令原本多元信仰嘅伊朗高原徹底轉向。',
    sides: [
      {
        id: 'A',
        label: '🦁 國家凝聚派',
        thesis: '建立清晰意識形態邊界，令伊朗擺脫周邊強權吞併危機',
        evidence: '面對西方人口更龐大嘅遜尼派鄂圖曼與東方烏茲別克夾擊，獨特國教與波斯文化整合成功凝結出延續至今嘅現代伊朗主體性。'
      },
      {
        id: 'B',
        label: '⚖️ 教派張力派',
        thesis: '強制改宗帶來早期清洗，亦令中東地緣競爭長期教派化',
        evidence: '薩非早期曾壓制遜尼派學者與蘇菲派分支，並與鄂圖曼爆發逾百年拉鋸戰，間接將政治領土衝突固化為延續至當代嘅教派鴻溝。'
      }
    ],
    historianNote: 'Andrew J. Newman 同 Rudi Matthee 均指出，薩非宗教轉型唔係一夜之間靠刀劍完成，而係結合波斯行政傳統、學者網絡與城市商業重組嘅百年過程，同時塑造咗現代伊朗嘅強韌身份與區域張力。',
    source: 'Andrew J. Newman, Safavid Iran (2006)；Rudi Matthee, The Politics of Trade in Safavid Iran (1999)',
    relatedChapterId: 'ch4-safavid-persia'
  },
  {
    id: 'deb-mughal-e4',
    era: 4,
    title: '莫臥兒盛世衰落：係奧朗則布放棄宗教寬容嘅個人失誤，定係「過度擴張」嘅結構極限？',
    context: '阿克巴與沙賈汗時期莫臥兒佔全球經濟近四分之一，但 1707 年奧朗則布逝世後幾十年間帝國迅速分崩。',
    sides: [
      {
        id: 'A',
        label: '🕌 政策轉向派',
        thesis: '恢復人頭稅與對拉傑普特、馬拉塔、錫克群體嘅高壓政策拆毀帝國共識',
        evidence: '阿克巴苦心經營嘅跨宗教聯盟係帝國穩定柱石；奧朗則布改變寬容方針後，各地地方力量陸續倒戈離心。'
      },
      {
        id: 'B',
        label: '⚖️ 結構財政派',
        thesis: '帝國版圖伸得太長、德干長期耗戰加上官僚賞賜通膨先係真正病因',
        evidence: '曼薩卜達爾官階不斷膨脹令優質稅地（Jagir）嚴重不足，加上白銀流入改變地方商紳勢力，就算唔改宗教政策都難以單靠陸上騎兵維持大一統。'
      }
    ],
    historianNote: 'John F. Richards 與 Audrey Truschke 均反對將奧朗則布簡化為單一反派：財政土地危機、南征泥淖與文化政治轉變互相放大，最終令英國東印度公司得以逐一拉攏地方政權。',
    source: 'John F. Richards, The Mughal Empire (1993)；Abraham Eraly, The Mughal Throne (2003)',
    relatedChapterId: 'ch4-mughal-india'
  },
  {
    id: 'deb-aztec-inca-e4',
    era: 4,
    title: '西班牙幾百人點解能迅速推翻阿茲特克與印加？係鋼鐵槍砲優勢，定係原住民盟友與瘟疫決定戰局？',
    context: '1519 至 1535 年間，幾百名西班牙遠征者進入擁有千萬人口與宏偉都城嘅美洲兩大帝國，短短十幾年內令舊政治體系崩解。',
    sides: [
      {
        id: 'A',
        label: '⚔️ 軍事技術派',
        thesis: '鋼劍盔甲、騎兵衝擊與海戰補給令西班牙喺關鍵會戰擁有不對稱戰力',
        evidence: '西班牙人擁有經歷數百年歐亞戰爭磨練嘅方陣配合騎兵、火繩槍與遠洋補給能力，能喺奧圖巴等狹窄戰場以少勝多突破防線。'
      },
      {
        id: 'B',
        label: '🦠 盟軍與瘟疫派',
        thesis: '真正摧毀帝國嘅係數萬原住民反抗軍協助，加上歐洲帶入嘅致命傳染病',
        evidence: '科爾特斯圍攻特諾奇蒂特蘭時身邊有成十萬特拉斯卡拉等原住民盟友；加上天花令美洲帝王、將領同糧食生產線崩潰，西班牙只係收割了內部瓦解嘅戰果。'
      }
    ],
    historianNote: 'Camilla Townsend 與 Matthew Restall 指出，早期征服者出於誇耀往往刻意放大自己「以少勝多」嘅神話；實際上冇當地盟友、翻譯者與瘟疫夾擊，幾百名西班牙人絕無可能征服墨西哥同秘魯。',
    source: 'Camilla Townsend, Fifth Sun (2019)；Matthew Restall, Seven Myths of the Spanish Conquest (2003)',
    relatedChapterId: 'ch4-aztec-inca'
  },
  {
    id: 'deb-hre-e4',
    era: 4,
    title: '十六世紀中歐小冊子風暴與宗教改革：係思想解放同識字普及嘅勝利，定係引爆百年宗教戰禍嘅開端？',
    context: '廉價小冊子令馬丁路德嘅改革主張兩星期傳遍中歐，卻同時撕裂了神聖羅馬帝國嘅宗教統一，最終釀成死傷慘重嘅三十年戰爭。',
    sides: [
      {
        id: 'A',
        label: '📖 資訊解放派',
        thesis: '打破教廷同修道院對知識與經典嘅壟斷，奠定現代公共討論基礎',
        evidence: '德語小冊子令普通工匠、市民同女性都可以閱讀並獨立判斷是非，學校教育普及同標準國語形成亦大大加速科學交流。'
      },
      {
        id: 'B',
        label: '🔥 撕裂代價派',
        thesis: '資訊暴增反而放大咗教派仇恨宣傳，將中歐拖入百年血腥內戰',
        evidence: '印刷坊同時印製大量極端攻擊對手嘅木刻漫畫同謠言，加劇農民戰爭與諸侯教派對立；三十年戰爭令德意志三分之一人口喪生。'
      }
    ],
    historianNote: 'Andrew Pettegree 與 Peter H. Wilson 提醒讀者：新媒體革命從來都係雙面刃——廉價複印技術既催生科學共同體，亦喺當時加速了極化宣傳；直到 1648 年《西伐利亞和約》才學識用主權共存為衝突降溫。',
    source: 'Andrew Pettegree, Brand Luther (2015)；Peter H. Wilson, Heart of Europe (2016)',
    relatedChapterId: 'ch4-hre-gutenberg'
  },
  {
    id: 'deb-edo-e4',
    era: 4,
    title: '江戶「鎖國」二百年：封閉阻礙日本發展，定係反而醞釀出極速現代化嘅內在基礎？',
    context: '1639 年德川幕府限制對外通商與禁止出海，直到 1853 年黑船來航方才開國，但日本隨後卻喺短短幾十年內追上歐美工業強國。',
    sides: [
      {
        id: 'A',
        label: '🚪 閉關失機派',
        thesis: '海禁令日本錯失大航海海洋貿易與早期工業競爭',
        evidence: '禁止建造遠洋船與海外移民令日本退出東亞海域霸權角逐；一旦西方蒸氣戰艦叩關，舊式軍備根本無力抗衡，被迫簽署不平等條約。'
      },
      {
        id: 'B',
        label: '🏯 內生蓄力派',
        thesis: '和平環境、全國市場、高識字率與「蘭學」悄悄儲備咗轉型資本',
        evidence: '二百年無戰火令教育普及、商業金融成熟、職人精工登峰造極，同時透過長崎出島保留蘭學科學網，令明治維新得以「一點即燃」。'
      }
    ],
    historianNote: '日本史學者 Marius B. Jansen 與 Toby Ronald 指出，江戶其實並非「完全鎖國」而係「國家可控外貿體制」；正正係國內長期穩定與有限度海外知識窗口並存，造就日本與其他亞洲鄰國截然不同嘅轉型節奏。',
    source: 'Marius B. Jansen, The Making of Modern Japan (2000)；Ronald P. Toby, State and Diplomacy in Early Modern Japan (1984)',
    relatedChapterId: 'ch4-edo-rangaku'
  },
  {
    id: 'deb-joseon-e4',
    era: 4,
    title: '朝鮮「兩班」儒家文官體制：係締造五百年穩定與科技成就嘅基石，定係窒礙社會流動與國防危機嘅主因？',
    context: '朝鮮王朝奉行朱子理學與嚴格文官科舉，一方面孕育《訓民正音》、金屬活字與官制觀測網，另一方面亦形成世襲兩班特權，壬辰倭亂初年陸軍節節敗退。',
    sides: [
      {
        id: 'A',
        label: '📜 文治安定派',
        thesis: '儒家文官體制避免武人政變，維持東亞罕見嘅五百年王朝延續與文化繁榮',
        evidence: '相比高麗武臣政權混戰同日本戰國紛爭，朝鮮靠科舉與地方鄉約維持長久和平；世宗設集賢殿更推動音韻、天文曆算與農業科技系統化。'
      },
      {
        id: 'B',
        label: '⚔️ 階層僵化派',
        thesis: '兩班門第壟斷科舉與賤民制度，削弱軍備與工商業活力',
        evidence: '後期兩班官職只限少數世家競逐，黨爭消耗國力，亦輕視武將與商工；1592 年戰端一開正規軍幾乎崩潰，最終須靠李舜臣水師、民間義兵與明軍力挽狂瀾。'
      }
    ],
    historianNote: 'Martina Deuchler 與 Ki-baik Lee 指出，儒家化改革一方面賦予朝鮮極高行政凝聚力與文化認同，另一方面卻將血統身份壁壘推到高峰，構成朝鮮中後期實學派改革者反覆批判嘅核心課題。',
    source: 'Ki-baik Lee, A New History of Korea (1984)；Martina Deuchler, The Confucian Transformation of Korea (1992)',
    relatedChapterId: 'ch4-joseon-hangul'
  },
  {
    id: 'deb-russia-e5',
    era: 5,
    title: '沙皇「自上而下西化」：係把俄國推上歐陸強權之路，定係割裂社會埋下革命火種？',
    context: '從彼得大帝建聖彼得堡、葉卡捷琳娜引入啟蒙藝術到威特修西伯利亞鐵路，俄國一直靠國家強制動員追趕西歐。',
    sides: [
      {
        id: 'A',
        label: '⚓ 強國崛起派',
        thesis: '冇沙皇鐵腕西化，俄國根本無法擺脫內陸落後並擊敗瑞典與拿破崙',
        evidence: '建立波羅的海海軍、科學院、鋼鐵軍工同九千公里橫貫鐵路，令俄國喺兩百年內躍升為橫跨歐亞嘅超級強權。'
      },
      {
        id: 'B',
        label: '⚖️ 結構割裂派',
        thesis: '只學西方技術同宮廷禮儀卻死守專制與農奴剝削，令帝國徹底撕裂',
        evidence: '講法文嘅聖彼得堡貴族同負債累累嘅農民及無權工人之間鴻溝越拉越大，最終喺 1905 同 1917 年引發劇烈爆炸。'
      }
    ],
    historianNote: 'Orlando Figes 同 Dominic Lieven 指出，俄羅斯帝國最大悲劇並唔係「西化失敗」，而係國家工業軍事跑得太快，政治制度卻拒絕開放市民同農民參與。',
    source: 'Orlando Figes, Natasha’s Dance (2002)；Dominic Lieven, Empire (2000)',
    relatedChapterId: 'ch5-russia-empire'
  },
  {
    id: 'deb-ottoman-e5',
    era: 5,
    title: '晚期鄂圖曼帝國：係腐朽停滯嘅「歐洲病夫」，定係被戰火與外債打斷嘅堅韌現代化者？',
    context: '19 世紀歐洲輿論常將鄂圖曼描繪成坐以待斃嘅「病夫」，但同期伊斯坦堡卻接連推行坦志麥特、憲法、大學與長途鐵路。',
    sides: [
      {
        id: 'A',
        label: '📉 結構危機派',
        thesis: '多民族自治體系加上財政破產，確實令中央無力掌控邊疆分離浪潮',
        evidence: '奧斯曼公債局接管部分稅收，巴爾幹與阿拉伯民族主義抬頭，加上宮廷專制反覆凍結議會，顯示帝國已接近體制極限。'
      },
      {
        id: 'B',
        label: '🚂 堅韌自救派',
        thesis: '改革派官僚與軍官展現驚人應變力，唔少失敗源自列強蓄意瓜分與戰火干預',
        evidence: '從馬哈茂德二世重整新軍、1876 年中東首部憲法到不靠外資築成漢志鐵路，證明鄂圖曼積極自我更新，只係每次剛站穩即遭俄國與歐洲列強開戰重擊。'
      }
    ],
    historianNote: 'Eugene Rogan 與 M. Şükrü Hanioğlu 強調：「歐洲病夫」主要係十九世紀歐洲帝國主義瓜分中東前嘅政治話術；實際上晚期鄂圖曼留低咗今日中東多國嘅現代軍政、法制同鐵路骨幹。',
    source: 'Eugene Rogan, The Fall of the Ottomans (2015)；M. Şükrü Hanioğlu, A Brief History of the Late Ottoman Empire (2008)',
    relatedChapterId: 'ch5-ottoman-tanzimat'
  },
  {
    id: 'deb-qing-e5',
    era: 5,
    title: '晚清洋務運動失敗收場：係「中體西用」制度未改嘅必然結果，定係受制於外患頻仍與財政匱乏？',
    context: '1861 至 1894 年間，晚清創辦福州船政局、江南製造局、電報與北洋海軍，規模一度居東亞前列，卻喺甲午戰爭一敗塗地。',
    sides: [
      {
        id: 'A',
        label: '🏛️ 制度瓶頸派',
        thesis: '只學槍砲船艦而唔改革財政、選官與中央統籌，工業化一定半途而廢',
        evidence: '同明治日本廢藩置縣統一稅制相比，晚清軍費被各省督撫分散把持、皇室亦挪用海軍款項修園林；只要科舉同舊官僚利益結構唔變，新企業好快變做官場肥肉。'
      },
      {
        id: 'B',
        label: '⚖️ 客觀時局派',
        thesis: '喺列強勒索巨額賠款同頻繁內亂之下，洋務派已經喺有限空間做出實質突破',
        evidence: '清廷當時同時面對太平天國善後、新疆海防塞防雙重壓力，加上條約關稅受外人限制、缺乏長期工業信貸；福州船政同輪船招商局依然為中國培養出首批近代工程與科學人才。'
      }
    ],
    historianNote: '史景遷與茅海建均指出，兩者並非對立：晚清面臨極端嚴峻嘅外部軍事與財政壓力，而既有政治體制亦令呢場自強運動無法進一步將器物改良升級為制度現代化。',
    source: '史景遷（Jonathan D. Spence）《追尋現代中國》；茅海建《天朝的崩潰》',
    relatedChapterId: 'ch5-late-qing'
  },
  {
    id: 'deb-germany-e5',
    era: 5,
    title: '德意志帝國急劇崛起：係科學教育與高效管治嘅勝利，定係軍國擴張失衡嘅伏線？',
    context: '1871 年統一後，德國短短四十年內成為歐洲最大工業與科研強國，並首創國家社會保險，但最終卻捲入 1914 年第一次世界大戰。',
    sides: [
      {
        id: 'A',
        label: '⚡ 科教實業派',
        thesis: '關稅同盟、產學實驗室同社會保障展現現代國家高效動員力',
        evidence: '德國打破英國工匠經驗模式，將研究型大學博士、化工電氣實驗室與國家福利保險結合，令人民教育、鋼鐵與電氣工業領跑全歐。'
      },
      {
        id: 'B',
        label: '🦅 權力失衡派',
        thesis: '普魯士軍官團脫離議會制衡，加上「世界政策」艦隊競賽引爆大戰',
        evidence: '帝國憲法將軍權直接歸於皇帝而非議會；威廉二世撤換俾斯麥並挑戰英國海權，令強大工業力最終服務於極高風險嘅軍備競賽。'
      }
    ],
    historianNote: '歷史學家 Christopher Clark 與 David Blackbourn 指出，十九世紀德國並非「註定走向戰爭」，佢嘅悲劇在於極度先進嘅工業科學社會同缺乏民主制衡嘅半威權皇室軍事架構之間出現嚴重落差。',
    source: 'Christopher Clark, Iron Kingdom (2006)；David Blackbourn, History of Germany, 1780–1918 (2002)',
    relatedChapterId: 'ch5-germany-empire'
  },
  {
    id: 'deb-greece-e5',
    era: 5,
    title: '1821 希臘獨立成功：主要歸功於本地山地戰士與島嶼水手，定係英法俄三強軍事介入與外債支撐？',
    context: '希臘起義者苦戰六年並在納瓦里諾海戰後獲列強承認獨立，但隨即面臨英法俄指派外來君主同沉重倫敦外債負担。',
    sides: [
      {
        id: 'A',
        label: '⚔️ 本土抗爭派',
        thesis: '若無希臘戰士同島嶼船隊死守六年，歐洲大國根本唔會出手干預',
        evidence: '科洛科特羅尼斯游擊軍、布布利納與卡納里斯火船艦隊喺 1821 至 1825 年間重創奧斯曼海陸主力，撐出令歐洲外交官無法忽視嘅既成事實。'
      },
      {
        id: 'B',
        label: '⚓ 列強博弈派',
        thesis: '1826 年埃及近代化艦隊幾乎撲滅起義，真正定局靠納瓦里諾干預與「保護國」架構',
        evidence: '希臘內戰削弱實力後，全靠英法俄喺 1827 年摧毀奧斯曼－埃及艦隊方才扭轉戰局；隨後倫敦會議更直接決定希臘邊界、國王人選與外債條款。'
      }
    ],
    historianNote: 'Mark Mazower 與 David Brewer 均指出，希臘革命正係十九世紀「本地民族自決」同「大國均勢干預」交織嘅典型樣本：既贏得主權，亦同時進入受歐陸金融與外交掣肘嘅現代國家秩序。',
    source: 'Mark Mazower, The Greek Revolution (2021)；David Brewer, The Greek War of Independence (2001)',
    relatedChapterId: 'ch5-greece-1821'
  },
  {
    id: 'deb-ru-e6',
    era: 6,
    title: '蘇聯計劃經濟工業化：係戰時頂住納粹同航天飛躍嘅關鍵，定係拖垮整個體制嘅結構死結？',
    context: '1928 年後蘇聯以高度集權計劃動員建立重工業並打贏衛國戰爭、開啟太空時代，卻於 1991 年因長期失衡而解體。',
    sides: [
      {
        id: 'A',
        label: '🏭 戰略動員派',
        thesis: '冇高度集中工業與教育動員，蘇聯難以喺 1941 年頂住德國閃擊並趕上美國科研',
        evidence: '五年計劃迅速築起烏拉爾鋼鐵、機械與航太體系，普及數理教育，令蘇聯喺極短時間內成為唯一可抗衡美國嘅科技超級大國。'
      },
      {
        id: 'B',
        label: '📉 失衡代價派',
        thesis: '人道代價極巨且缺乏市場反饋，軍工膨脹最終掏空民生同創新活力',
        evidence: '強制集體農莊釀成大饑荒，七十年代後消費品匱乏、勞動效率低迷加上阿富汗戰爭與軍備開支，令經濟失去自我修復能力。'
      }
    ],
    historianNote: 'Vladislav Zubok 與 Serhii Plokhy 指出，計劃體制特別擅長「集中力量攻克單一大型工程（例如水壩同火箭）」，但當進入需要彈性消費、資訊流通同多元創新嘅現代經濟階段時便會顯露致命僵化。',
    source: 'Vladislav Zubok, A Failed Empire (2007)；Serhii Plokhy, The Last Empire (2014)',
    relatedChapterId: 'ch6-russia-ussr'
  },
  {
    id: 'deb-cn-e6',
    era: 6,
    title: '中國改革開放四十年奇蹟：主要靠市場鬆綁與全球化紅利，定係「有效地方試點＋基建動員」結合？',
    context: '1978 年後中國 GDP 連續幾十年高速增長，數億人擺脫極端貧困，各派經濟史家對背後核心動力爭論不休。',
    sides: [
      {
        id: 'A',
        label: '🌐 市場開放派',
        thesis: '聯產承包、民營企業鬆綁同加入 WTO 接入全球供應鏈先係真正引擎',
        evidence: '一旦容許農民保留餘糧、容許民企自主聘人與吸引港台及跨國投資，民間企業家精神即時爆發，創造大部分出口與就業。'
      },
      {
        id: 'B',
        label: '🚄 基建試點派',
        thesis: '先普及基礎教育健康，再用經濟特區試點同超大規模港口高鐵基建壓低交易成本',
        evidence: '1949–1976 年已打下基礎識字與水利底子；其後政府跨區規劃電力、港口與四萬公里高鐵，令民營製造集群能夠規模化起飛。'
      }
    ],
    historianNote: 'Barry Naughton 同傅高義均強調兩者缺一不可：市場誘因提供靈魂同效率，而基層教育與大規模基建投資則提供乘數效應——而今日轉向高增值原創科研亦考驗兩者點樣再平衡。',
    source: 'Ezra F. Vogel, Deng Xiaoping and the Transformation of China (2011)；Barry Naughton, The Chinese Economy (2018)',
    relatedChapterId: 'ch6-china-reform'
  },
  {
    id: 'deb-kr-e6',
    era: 6,
    title: '「漢江奇蹟」點樣鍊成：係威權時代國家集中扶植財閥，定係 1987 民主化同全民寬頻創科解放？',
    context: '韓國由 1953 年戰後赤貧躍升為高收入數碼文化大國，背後經歷強勢發展型政府主導工業化，以及九十年代後嘅民主與金融透明轉型。',
    sides: [
      {
        id: 'A',
        label: '🏭 國家發展型政策派',
        thesis: '六十至八十年代出口導向信貸與基建規劃奠定鋼鐵、造船與電子基礎',
        evidence: '喺缺乏民間資本嘅初期，政府將有限外匯集中投向高速公路、浦項鋼鐵同初期半導體科研，縮短咗原始資本積累時間。'
      },
      {
        id: 'B',
        label: '🌐 民主化與創新解放派',
        thesis: '1987 民主轉型與 1998 財閥改革、光纖普及先至令奇蹟可持續並催生韓流',
        evidence: '威權體制喺 1997 金融風暴暴露過度負債危機；正是解除審查、開放外資同高教育公民社會，先令韓國文化同高科技擺脫低端代工。'
      }
    ],
    historianNote: 'Bruce Cumings 與 Michael J. Seth 指出，韓國現代史最引人深思嘅張力，正係早期強人經濟規劃同後來公民抗爭、民主轉型兩股力量交織出今日既具工業實力又充滿文化活力嘅韓國。',
    source: 'Bruce Cumings, Korea’s Place in the Sun (2005)；Michael J. Seth, A Concise History of Modern Korea (2020)',
    relatedChapterId: 'ch6-korea-miracle'
  },
  {
    id: 'deb-gb-e6',
    era: 6,
    title: '戰後英國「日不落帝國退場」：係國力衰退下嘅無奈妥協，定係及時止損轉型現代福利與軟實力強國？',
    context: '1945 年後英國負債纍纍、逐步撤出印度與非洲殖民地，同時喺國內建立全民免費醫療（NHS）並於金融同互聯網創新另闢新路。',
    sides: [
      {
        id: 'A',
        label: '📉 國力退潮現實派',
        thesis: '二戰耗盡國庫加上蘇彝士危機受挫，英國實際已無力維持全球霸權',
        evidence: '戰後配給延續九年、七十年代一度向 IMF 求助，倉促撤離殖民地亦喺南亞、中東與非洲留下嚴重邊界衝突。'
      },
      {
        id: 'B',
        label: '🌐 務實轉型創新派',
        thesis: '主動透過英聯邦和平交接避開長期殖民戰火，成功把重心轉向醫療福利與科研金融',
        evidence: '相比部分歐洲列強陷入血腥殖民戰爭，英國較快完成體制調整，並喺倫敦金融、音樂文化與 Tim Berners-Lee 萬維網創新領跑全球。'
      }
    ],
    historianNote: 'Andrew Marr 與 David Kynaston 強調，戰後英國並非單線衰落，而係喺放棄全球帝國包袱之後，透過全民福利、開放科研同金融文化重新搵到自己嘅現代位置。',
    source: 'Andrew Marr, A History of Modern Britain (2007)；David Kynaston, Austerity Britain (2007)',
    relatedChapterId: 'ch6-britain-modern'
  },
  {
    id: 'deb-fr-e6',
    era: 6,
    title: '戴高樂「主權獨立」與莫內「歐洲超國家整合」：兩條路線點樣塑造今日法國與歐盟？',
    context: '戰後法國一方面透過《舒曼宣言》與《愛麗舍條約》推動歐洲統合，另一方面戴高樂又極力捍衛法國核威懾與外交自主，甚至兩度否決英國入歐。',
    sides: [
      {
        id: 'A',
        label: '🇪🇺 超國家整合派',
        thesis: '唯有讓渡部分主權建立共同市場與共同制度，歐洲先至可以告別戰禍',
        evidence: '莫內與舒曼建立嘅煤鋼共同體同歐洲法院，將法德宿敵鎖入制度互賴網，帶來歐洲史上最長七十年和平與單一市場繁榮。'
      },
      {
        id: 'B',
        label: '🇫🇷 民族國家自主派',
        thesis: '歐盟不能取代有民主民意根基嘅民族國家，歐洲必須保持獨立自主而非依附美蘇',
        evidence: '戴高樂指出市民效忠嘅終究係具體國家而非布魯塞爾官僚；正因佢堅持獨立核電、航太與外交聲音，歐洲先至有唔少自主工業火種。'
      }
    ],
    historianNote: '史學家 Julian Jackson 與 Tony Judt 指出，今日法蘭西第五共和與歐盟其實正是莫內「超國家制度」同戴高樂「主權自主意識」長期拉鋸與妥協嘅共同產物。',
    source: 'Julian Jackson, A Certain Idea of France (2018)；Tony Judt, Postwar (2005)',
    relatedChapterId: 'ch6-france-eu'
  },
  {
    id: 'deb-it-e6',
    era: 6,
    title: '戰後意大利「經濟奇蹟」：係歐盟市場與中小企創新嘅勝利，定係掩蓋咗結構分裂？',
    context: '1950 年代至 1960 年代意大利從貧困農業國躍升為歐洲製造與設計大國，但至今仍面對南北差距與高公債難題。',
    sides: [
      {
        id: 'A',
        label: '🎨 靈活設計奇蹟派',
        thesis: '《羅馬條約》打開出口加上中小企設計工藝，令意大利極速脫貧現代化',
        evidence: '德加斯佩里推動歐洲共同市場帶動製造業出口爆發，米蘭與都靈將科技結合美學，令意大利中小企聚落至今維持歐洲第二大製造業實力。'
      },
      {
        id: 'B',
        label: '⚖️ 結構失衡反思派',
        thesis: '高速增長集中於北方工業三角，未能根治南方發展落差與行政僵化',
        evidence: '百萬南方勞工背井離鄉北上做工，地方基建同公共財政效率落後於經濟增速，加上貨幣與財政限制，令當代意大利長期面對債務與人口老化考驗。'
      }
    ],
    historianNote: '英國意大利史學者 Paul Ginsborg 與 John Foot 強調，理解現代意大利必須並存兩種視角：一方面係驚艷世界嘅設計、科研與家族工坊韌性，另一方面係仍待深化改革嘅南北平衡與公共治理。',
    source: 'Paul Ginsborg, A History of Contemporary Italy (1990)；John Foot, Modern Italy (2014)',
    relatedChapterId: 'ch6-italy-modern'
  },
  {
    id: 'deb-es-e6',
    era: 6,
    title: '西班牙「協商式轉型」與遺忘協定：係避免再次內戰嘅務實奇蹟，定係延遲歷史正義嘅妥協代價？',
    context: '1975 年佛朗哥逝世後，蘇亞雷斯同各派政黨達成「遺忘協定」和平修憲重開選舉，暫時擱置內戰與獨裁時期罪責追究。',
    sides: [
      {
        id: 'A',
        label: '🕊️ 務實和解派',
        thesis: '當時軍方仍掌握實權，只有放下清算先換到和平民主與憲法共識',
        evidence: '西班牙曾歷經半百萬人喪生嘅內戰創傷，1977 年大赦令左右兩派同時釋放政治犯並共同起草憲法，短短三年內完成自由選舉並加入歐共體。'
      },
      {
        id: 'B',
        label: '⚖️ 記憶正義派',
        thesis: '長期迴避追責與真相調查，令無數內戰受害家屬幾十年無法討回公道',
        evidence: '直到 2007 與 2022 年西班牙國會先後通過《歷史記憶法》同《民主記憶法》，始系統性發掘萬人坑遺骸並撤銷獨裁紀念碑，反映當年妥協仍有未完課業。'
      }
    ],
    historianNote: 'Paul Preston 與 Omar Encarnación 指出，1970 年代伊比利亞民主轉型成為拉美同東歐借鏡嘅和平典範；同時近年記憶法案亦顯示，任何民主社會最終都須面對完整歷史真相。',
    source: 'Paul Preston, Juan Carlos (2004)；Raymond Carr, Spain 1808–2008 (2008)',
    relatedChapterId: 'ch6-iberia-democracy'
  },
  {
    id: 'deb-gr-e6',
    era: 6,
    title: '2010 年代希臘歐債危機：係國內長年過度舉債自食其果，定係歐元區結構缺陷放大衝擊？',
    context: '加入歐元區僅十年，希臘爆發主權債務危機並接受多輪嚴苛緊縮紓困，引發歐洲南北經濟體長期爭論。',
    sides: [
      {
        id: 'A',
        label: '📊 財政問責派',
        thesis: '低效稅收、龐大公共部門與過早入歐粉飾赤字先係問題起點',
        evidence: '2001 年加入歐元前希臘實際赤字高過標準，入歐後政客繼續用廉價借貸維持福利同工程開支，缺乏結構改革。'
      },
      {
        id: 'B',
        label: '⚖️ 歐元結構派',
        thesis: '冇共同財政卻共用貨幣，嚴厲緊縮反而令經濟陷入「越慳越縮」螺旋',
        evidence: '歐元令希臘失去貨幣貶值調節工具，銀行危機卻要由平民承受連年減薪裁員；債權機構救銀行大過救當地經濟增長。'
      }
    ],
    historianNote: 'Stathis N. Kalyvas 與 Richard Clogg 均提醒讀者，希臘危機係國內治理局限同歐元區設計漏洞同時共振嘅結果——亦令歐盟後來意識到疫後需要設立共同復甦基金。',
    source: 'Stathis N. Kalyvas, Modern Greece (2015)；Richard Clogg, A Concise History of Greece (2013)',
    relatedChapterId: 'ch6-greece-modern'
  },
  {
    id: 'deb-tr-e6',
    era: 6,
    title: '凱末爾強硬世俗現代化：係挽救獨立與平權嘅必要手術，定係壓抑民間宗教多元嘅政治伏線？',
    context: '1923 年後凱末爾以國家法令迅速廢除哈里發、推行拉丁字母、男女平權與世俗服飾，重塑整個安納托利亞社會。',
    sides: [
      {
        id: 'A',
        label: '🏛️ 共和自強派',
        thesis: '唔徹底切斷帝國神權舊制，新共和國好難喺列強環伺下建立現代公民社會',
        evidence: '1928 年文字革命令識字率飛升，1934 年女性選舉權領先西歐多國，建立起區內罕見嘅世俗法治與現代教育骨幹。'
      },
      {
        id: 'B',
        label: '⚖️ 民間多元派',
        thesis: '自上而下高壓禁用傳統服飾與宗教團體，令城鄉與保守世俗之間長期撕裂',
        evidence: '安納托利亞內陸鄉村長年覺得被伊斯坦堡精英邊緣化，後來反覆出現軍方政變干政同當代宗教保守派反撲，正源於當年缺乏民主協商。'
      }
    ],
    historianNote: 'Erik J. Zürcher 與 Andrew Mango 均認為凱末爾成功保住國家主權並開啟現代化，但點樣喺「保障世俗自由」同時尊重民間信仰權利，始終係土耳其百年政治核心命題。',
    source: 'Andrew Mango, Atatürk (1999)；Erik J. Zürcher, Turkey: A Modern History (2017)',
    relatedChapterId: 'ch6-turkey-republic'
  },
  {
    id: 'deb-il-e6',
    era: 6,
    title: '以色列與巴勒斯坦百年僵局：安全優先與領土主權點解咁難搵到平衡？',
    context: '由 1947 年聯合國分治決議、1967 年六日戰爭到 1993 年《奧斯陸協議》，雙方一直喺生存安全保障同獨立建國訴求之間拉鋸。',
    sides: [
      {
        id: 'A',
        label: '🛡️ 安全與歷史歸屬優先派',
        thesis: '缺乏戰略縱深與安全保障就無法簽署持久和平',
        evidence: '以色列建國伊始即面對多次周邊戰爭威脅，國境最窄處僅十數公里；若未先瓦解武裝襲擊與確保邊界防禦，任何單方面撤軍都可能危及平民安全。'
      },
      {
        id: 'B',
        label: '🕊️ 主權立國與平等對話派',
        thesis: '只有結束軍事佔領並落實兩國方案先能根治衝突',
        evidence: '長期軍事管制、定居點擴張同隔離牆只會令巴勒斯坦年輕一代失去建國希望；唯有承認雙方對呢片土地嘅平等政治權利，先可以真正止戰。'
      }
    ],
    historianNote: '中東史學者 Benny Morris 與 Avi Shlaim 雖喺責任歸屬上各執一詞，但皆指出「雙方對同一片土地都有深厚歷史敘事與安全焦慮」，任何忽略另一方生存底線嘅方案都難以長期運作。',
    source: 'Benny Morris, Righteous Victims (1999)；Avi Shlaim, The Iron Wall (2000)',
    relatedChapterId: 'ch6-israel-levant'
  },
  {
    id: 'deb-eg-e6',
    era: 6,
    title: '納賽爾 1956 國有化運河與興建阿斯旺高壩：主權獨立嘅代價係咪值得？',
    context: '納賽爾收回蘇彝士運河並興建阿斯旺高壩，擺脫英法控制並確保尼羅河免於旱澇，但同時亦帶嚟經濟國有化僵化、冷戰依賴與古蹟生態衝擊。',
    sides: [
      {
        id: 'A',
        label: '🚢 民族主權與基建派',
        thesis: '奪回運河同控制尼羅河先係真正脫離殖民獨立',
        evidence: '運河由埃及勞工挖成，利潤卻長期流向倫敦同巴黎；高壩亦終結千年週期性水災同饑荒風險，令全國農村首次接入穩定電力，奠定現代國家基礎。'
      },
      {
        id: 'B',
        label: '⚖️ 制度代價與生態反思派',
        thesis: '威權國有化與巨大水壩留低長期經濟同環境負擔',
        evidence: '納賽爾年代高度集中嘅國營經濟令民間缺乏活力，外債高企；而高壩截斷上游肥沃淤泥，導致三角洲土壤退化、海岸侵蝕，亦迫使十萬努比亞人遷離家園。'
      }
    ],
    historianNote: '近代埃及史學者 Khaled Fahmy 與 Joel Gordon 指出，評價納賽爾與阿斯旺高壩需要分開兩層：喺 1950 年代反殖民歷史脈絡下，佢為阿拉伯世界奪回巨大尊嚴；但喺長期制度與生態層面，威權計劃體制確實留低沉重轉型包袱。',
    source: 'Joel Gordon, Nasser’s Blessed Movement (1992)；Eugene Rogan, The Arabs (2009)',
    relatedChapterId: 'ch6-egypt-suez'
  },
  {
    id: 'deb-ir-e6',
    era: 6,
    title: '1953 年政變同 1979 年伊朗革命：外國石油干預定係內部現代化撕裂造成呢場劇變？',
    context: '伊朗坐擁中東最早商業油井，經歷摩薩台石油國有化、1953 年英美政變、「白色革命」西化與 1979 年伊斯蘭革命。',
    sides: [
      {
        id: 'A',
        label: '🛢️ 反干預地緣派',
        thesis: '1953 年推翻民選摩薩台政府種下幾十年反西方深層怨恨',
        evidence: '當伊朗嘗試透過合法議會奪回國家石油主權卻遭外國秘密行動推翻，憲政中間派被徹底瓦解，令反帝國主義成為後來革命最強動員語言。'
      },
      {
        id: 'B',
        label: '🏛️ 內部結構撕裂派',
        thesis: '巴列維高壓威權與失衡西化同時激怒傳統商人、教士與自由派',
        evidence: '「白色革命」雖帶來高樓同大學，卻伴隨秘密警察 SAVAK 鎮壓、貧富懸殊同文化疏離，令社會缺乏民主緩衝閥門而爆發跨階層革命。'
      }
    ],
    historianNote: '伊朗史學者 Ervand Abrahamian 與 Abbas Amanat 指出，1953 年外部干預同 1970 年代巴列維內部專制失衡正正係因果相扣：失去議會安全閥後，宗教網絡成為民間唯一無法被完全查封嘅組織空間。',
    source: 'Ervand Abrahamian, A History of Modern Iran (2008)；Abbas Amanat, Iran: A Modern History (2017)',
    relatedChapterId: 'ch6-iran-modern'
  },
  {
    id: 'deb-iq-e6',
    era: 6,
    title: '現代伊拉克百年動盪：係一戰殖民「直線邊界」原罪，定係石油威權政治嘅惡果？',
    context: '一戰後英國將摩蘇爾、巴格達與巴士拉三省拼合建國，其後伊拉克又歷經王室被推翻、石油國有化、兩伊戰爭與 2003 年戰火。',
    sides: [
      {
        id: 'A',
        label: '📐 殖民劃界派',
        thesis: '《賽克斯－皮科協定》無視當地庫爾德、遜尼與什葉分布，天生埋下認同裂痕',
        evidence: '三個歷史經濟圈迥異嘅省份被外國外交官強行劃進同一個國家，令各族群長期擔心被其中一派壟斷國家機器。'
      },
      {
        id: 'B',
        label: '⚖️ 制度選擇派',
        thesis: '歷史上多數國家邊界皆為人造，關鍵係後期石油威權同連年戰爭摧毀社會信任',
        evidence: '1950–60 年代巴格達曾湧現高水準教育、藝術與水利建設；真正把分歧撕裂成血腥衝突嘅，係七〇年代後一黨特務極權、兩伊消耗戰與 2003 年倉促軍事干預。'
      }
    ],
    historianNote: '伊拉克現代史學者 Charles Tripp 提醒：唔好將伊拉克簡化為「自古仇殺嘅人工國家」——其實幾百年來當地社群一直共存通商，係資源獨佔同缺乏制度分權先至令身分政治不斷激化。',
    source: 'Charles Tripp, A History of Iraq (2007)；Phoebe Marr, The Modern History of Iraq (2017)',
    relatedChapterId: 'ch6-iraq-modern'
  },
  {
    id: 'deb-sa-e6',
    era: 6,
    title: '石油資源主權與「資源詛咒」：產油國掌握能源定價權，係徹底擺脫依附嘅解放武器，定係容易窒礙多元經濟嘅雙面刃？',
    context: '1960 年 OPEC 成立同 1973 年石油危機徹底改變中東財富同全球外交格局，但沙特同多個產油國亦長期面對單一石油收入依賴與青年就業轉型挑戰。',
    sides: [
      {
        id: 'A',
        label: '🛢️ 能源自主派',
        thesis: '收回定價權先令阿拉伯與發展中國家首度喺全球經濟枱面擁有對等話語權',
        evidence: '過去跨國「七姊妹」石油財團單方面壓低標價掠奪利潤；OPEC 成立與阿美石油國有化後，產油國方能把龐大財政投入免費醫療、大學教育、港口基建同主權基金。'
      },
      {
        id: 'B',
        label: '🧭 轉型警覺派',
        thesis: '長期依賴易得嘅石油租金容易削弱民間製造業競爭力，亦令財政受制油價周期',
        evidence: '每逢國際油價暴跌或全球加速減碳，單一石油出口國都會出現預算赤字同青年高失業率；沙特近年推動 2030 願景開發太陽能同非油產業，正正反映「後石油時代」轉型壓力。'
      }
    ],
    historianNote: 'Daniel Yergin 與 Toby Craig Jones 指出，二十世紀石油史既係中東主權崛起史，亦係各國如何平衡短期石油紅利與長期制度多元轉型嘅世界實驗。',
    source: 'Daniel Yergin, The Prize (1991)；Madawi Al-Rasheed, A History of Saudi Arabia (2010)',
    relatedChapterId: 'ch6-saudi-oil'
  },
  {
    id: 'deb-mx-e6',
    era: 6,
    title: '墨西哥資源國有化 vs 北美自由貿易整合：拉美發展應優先保護民族產業與農村，定係積極嵌入全球供應鏈？',
    context: '從 1938 年卡德納斯將石油收歸國有建立 Pemex，到 1994 年加入 NAFTA 成為北美製造出口重鎮，墨西哥展現出拉丁美洲百年發展路線嘅兩難抉擇。',
    sides: [
      {
        id: 'A',
        label: '🏛️ 主權保護派',
        thesis: '戰略資源與小農生計必須由國家守住，否則自由貿易只會令外資與補貼農產品衝擊本土社會',
        evidence: '1938 年石油國有化令墨西哥贏得資源主權與民族尊嚴；反觀 1994 年 NAFTA 開放免稅進口美國補貼玉米，短期內衝擊大批南部傳統小農生計，加劇貧富與地域裂痕。'
      },
      {
        id: 'B',
        label: '🏭 開放製造派',
        thesis: '單靠關稅保護容易滋生國企低效與巨額外債，融入跨國製造網絡先創造現代就業同技術升級',
        evidence: '七十年代末進口替代模式觸礁並引發 1982 年債務危機；轉向開放貿易後，墨西哥北部同中部躍升為全球汽車、航空零件與電子近岸製造基地，出口結構遠比昔日多元。'
      }
    ],
    historianNote: 'Alan Knight 與 Enrique Krauze 指出，墨西哥現代史正正揭示拉美各國喺「國家資源主權」同「全球市場開放」之間反覆尋求平衡嘅深層張力。',
    source: 'Alan Knight, The Mexican Revolution (1986)；Enrique Krauze, Mexico: Biography of Power (1997)',
    relatedChapterId: 'ch6-mexico-latam'
  }
];

export const DEBATE_MAP: Record<string, HistoricalDebate> = Object.fromEntries(
  DEBATES.map((d) => [d.id, d])
);

export const DEBATE_BY_CHAPTER: Record<string, HistoricalDebate> = Object.fromEntries(
  DEBATES
    .filter((d): d is HistoricalDebate & { relatedChapterId: string } => Boolean(d.relatedChapterId))
    .map((d) => [d.relatedChapterId, d])
);
