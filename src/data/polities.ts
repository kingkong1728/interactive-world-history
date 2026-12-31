import type { CrossThread, EraMeta, EraNum, LandLine, Polity, TintKey } from '../types';

export const TINTS: Record<TintKey, { dark: string; light: string; edge: string }> = {
  crimson: { dark: 'rgba(208, 76, 62, 0.38)',  light: 'rgba(178, 52, 42, 0.28)',  edge: '#E36B5B' },
  gold:    { dark: 'rgba(224, 176, 78, 0.32)', light: 'rgba(176, 126, 36, 0.26)', edge: '#E6BD68' },
  teal:    { dark: 'rgba(56, 182, 188, 0.35)', light: 'rgba(24, 132, 138, 0.28)', edge: '#5AD4DA' },
  indigo:  { dark: 'rgba(98, 136, 224, 0.36)', light: 'rgba(46, 86, 176, 0.26)',  edge: '#7EA5FA' },
  emerald: { dark: 'rgba(66, 176, 124, 0.33)', light: 'rgba(34, 132, 86, 0.26)',  edge: '#65CE9B' },
  amber:   { dark: 'rgba(226, 138, 62, 0.33)', light: 'rgba(182, 98, 30, 0.26)',  edge: '#EEA058' },
  slate:   { dark: 'rgba(136, 154, 184, 0.32)',light: 'rgba(92, 108, 136, 0.24)', edge: '#A4B5D4' }
};

export const ERAS: Record<EraNum, EraMeta> = {
  1: { era: 1, name: '遠古文明',   span: '前3200 – 前500', cam: { lon: 64, lat: 31, zoom: 1.55 } },
  2: { era: 2, name: '古典帝國',   span: '前500 – 公元500', cam: { lon: 48, lat: 33, zoom: 1.48 } },
  3: { era: 3, name: '中古交匯',   span: '500 – 1400',     cam: { lon: 56, lat: 35, zoom: 1.42 } },
  4: { era: 4, name: '大航海變革', span: '1400 – 1750',    cam: { lon: 28, lat: 28, zoom: 1.12 } },
  5: { era: 5, name: '工業與革命', span: '1750 – 1914',    cam: { lon: 34, lat: 34, zoom: 1.14 } },
  6: { era: 6, name: '現代世界',   span: '1914 – 當代',    cam: { lon: 34, lat: 32, zoom: 1.14 } }
};

// 57 Era-Dynamic Historical Empires & Modern Nations across 6 Eras
export const ERA_POLITIES: Polity[] = [
  // -------------------- ERA 1: 遠古文明（前3200 – 前500） --------------------
  { id:'egypt_e1', era:1, landLine:'nile', icon:'🏺', name:'古埃及王國', short:'古埃及', reg:'北非／尼羅河', subtitle:'金字塔・法老神權・前1177青銅危機', blocks:['eg'], lon:30.5, lat:26.8, tint:'gold', live:true,
    stories:[
      { chapterId:'ch1-egypt-bronze', live:true, title:'古埃及與青銅危機', hook:'海上民族來襲、銅錫航線斷裂，古埃及點樣喺青銅時代系統崩塌中死守倖存？（附神秘 3D 出土文物修復）' },
      { live:false, title:'尼羅河泛濫與象形文字密碼', hook:'法老點樣靠每年一次河水漲退，建立延續三千年嘅神權國家？' }
    ]},
  { id:'sumer_e1', era:1, landLine:'mesopotamia', icon:'📜', name:'兩河蘇美與巴比倫', short:'蘇美巴比倫', reg:'西亞／兩河流域', subtitle:'楔形文字・漢摩拉比法典・伊什塔爾城門', blocks:['iq','sy'], lon:43.5, lat:33.5, tint:'amber', live:true,
    stories:[
      { chapterId:'ch1-sumer-babylon', live:true, title:'兩河蘇美與巴比倫', hook:'人類第一批文字唔係詩歌，竟然係大麥配給同啤酒記帳泥板？（附兩河出土文物修復）' }
    ]},
  { id:'indus_e1', era:1, landLine:'india', icon:'🧱', name:'印度河哈拉帕文明', short:'印度河文明', reg:'南亞', subtitle:'地下排水城邦・未解印章文字', blocks:['pk','in'], lon:71.5, lat:26.5, tint:'emerald', live:true,
    stories:[
      { chapterId:'ch1-indus-harappa', live:true, title:'印度河哈拉帕', hook:'四千年前冇王宮嘅城市，點解已經有棋盤街道、公共浴池同地下水道？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'shang_e1', era:1, landLine:'china', icon:'🐉', name:'商周華夏與百家', short:'商周華夏', reg:'東亞／黃河長江', subtitle:'甲骨卜辭・青銅重器・春秋戰國', blocks:['cn'], lon:111.5, lat:34.5, tint:'crimson', live:true,
    stories:[
      { chapterId:'ch1-shang-zhou', live:true, title:'商周華夏與百家', hook:'藥材「龍骨」竟然揭開最早漢字？從青銅大鼎到春秋戰國百家爭鳴！（附神秘出土文物修復）' }
    ]},
  { id:'greece_e1', era:1, landLine:'greece', icon:'🏛️', name:'愛琴海古希臘', short:'愛琴古希臘', reg:'東地中海', subtitle:'克里特宮殿・邁錫尼青銅・史詩城邦黎明', blocks:['gr'], lon:22.8, lat:38.5, tint:'indigo', focal:true, live:true,
    stories:[
      { chapterId:'ch1-aegean-mycenae', live:true, title:'愛琴海青銅迷霧', hook:'克里特壁畫宮殿、邁錫尼巨石城牆同特洛伊史詩點解一齊喺前十二世紀初化為灰燼？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'israel_e1', era:1, landLine:'levant', icon:'✡️', name:'古以色列與迦南', short:'古以色列', reg:'黎凡特／聖地', subtitle:'大衛所羅門・第一聖殿・一神經典傳統', blocks:['il','ps','jo'], lon:35.2, lat:31.8, tint:'teal', focal:true, live:true,
    stories:[
      { chapterId:'ch1-israel-canaan', live:true, title:'迦南山地與古以色列', hook:'夾喺埃及同亞述巴比倫兩大霸權中間嘅細小王國，點樣喺流亡危機中寫出影響全球數十億人嘅經典？（附神秘 3D 出土文物修復）' }
    ]},

  // -------------------- ERA 2: 古典帝國（前500 – 公元500） --------------------
  { id:'rome_e2', era:2, landLine:'italy', icon:'🦅', name:'古羅馬帝國', short:'古羅馬帝國', reg:'地中海全境', subtitle:'共和轉帝國・Mare Nostrum・羅馬法', blocks:['it','es','pt','fr','gb','tr','sy','eg','ly','tn','dz','ma'], lon:12.5, lat:42.5, tint:'crimson', isEmpire:true, live:true,
    stories:[
      { chapterId:'ch2-rubicon', live:true, title:'凱撒與盧比孔河', hook:'一句「骰子已擲下」，點樣改寫地中海全境命運？（Mary Beard《SPQR》核對）' },
      { live:false, title:'羅馬大道、引水道與「條條大路通羅馬」', hook:'橫跨歐亞非三洲嘅龐大帝國，點樣靠法律、公民權同軍團維持兩百年和平？' }
    ]},
  { id:'persia_e2', era:2, landLine:'persia', icon:'🦁', name:'古波斯帝國', short:'古波斯帝國', reg:'伊朗高原／西亞', subtitle:'阿契美尼德・帕提亞・薩珊王朝', blocks:['ir','iq'], lon:52.5, lat:32.5, tint:'gold', isEmpire:true, live:true,
    stories:[
      { chapterId:'ch2-persia-empire', live:true, title:'古波斯帝國', hook:'靠宗教寬容、皇家驛道同行省總督制度，成為連結歐亞嘅超級大國樞紐。（附神秘 3D 出土文物修復）' }
    ]},
  { id:'maurya_e2', era:2, landLine:'india', icon:'☸️', name:'孔雀王朝印度', short:'孔雀印度', reg:'南亞', subtitle:'孔雀統一・阿育王弘法・犍陀羅交匯', blocks:['in','pk'], lon:78.5, lat:22.5, tint:'emerald', live:true,
    stories:[
      { chapterId:'ch2-maurya-ashoka', live:true, title:'孔雀王朝與阿育王', hook:'打贏最血腥一仗後突然放低刀劍，佢點樣靠倫理法敕令佛教傳遍全亞洲？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'qinhan_e2', era:2, landLine:'china', icon:'🐉', name:'秦漢帝國', short:'秦漢帝國', reg:'東亞', subtitle:'書同文車同軌・張騫鑿空絲路', blocks:['cn'], lon:108.9, lat:34.3, tint:'amber', live:true,
    stories:[
      { chapterId:'ch2-qin-han', live:true, title:'秦漢帝國與絲路', hook:'被匈奴扣留十年嘅使節，點樣意外打通長安直達波斯同羅馬嘅絲綢之路？（附神秘出土文物修復）' }
    ]},
  { id:'greece_e2', era:2, landLine:'greece', icon:'🏺', name:'古希臘與希臘化', short:'古希臘', reg:'東地中海／希臘世界', subtitle:'雅典民主・亞歷山大東征・哲學科學', blocks:['gr'], lon:22.5, lat:38.8, tint:'indigo', focal:true, live:true,
    stories:[
      { chapterId:'ch2-greece-athens', live:true, title:'古希臘與希臘化', hook:'細小城邦點解打贏龐大波斯大軍，仲用哲學同科學反征服地中海？（附希臘出土文物修復）' }
    ]},
  { id:'judea_e2', era:2, landLine:'levant', icon:'✡️', name:'猶大與耶路撒冷', short:'猶大／古以色列', reg:'黎凡特／羅馬行省', subtitle:'第二聖殿・猶太大流散・早期基督教', blocks:['il','ps'], lon:35.2, lat:31.8, tint:'teal', focal:true, live:true,
    stories:[
      { chapterId:'ch2-judea-jerusalem', live:true, title:'第二聖殿、流散與新信仰', hook:'公元 70 年聖殿焚毀後，呢塊細小土地點樣同時孕育出流散兩千年嘅拉比傳統與席捲羅馬帝國嘅新信仰？（附神秘 3D 出土文物修復）' }
    ]},

  // -------------------- ERA 3: 中古交匯（500 – 1400） --------------------
  { id:'abbasid_e3', era:3, landLine:'mesopotamia', icon:'🌙', name:'阿拔斯巴格達帝國', short:'阿拔斯巴格達', reg:'中東／北非', subtitle:'巴格達智慧宮・伊斯蘭黃金時代', blocks:['iq','ir','sa','sy','eg','ly','tn','dz','ma'], lon:44.4, lat:33.3, tint:'emerald', isEmpire:true, live:true,
    stories:[
      { chapterId:'ch3-baghdad', live:true, title:'巴格達智慧宮', hook:'歐洲陷入中世紀低谷時，代數、光學、醫學同印度數字點解喺巴格達綻放？（Gutas / Al-Khalili 核對）' }
    ]},
  { id:'medieval_eu_e3', era:3, landLine:'europe', icon:'⚔️', name:'中世紀歐洲與威尼斯', short:'中世紀歐洲', reg:'西歐／地中海', subtitle:'封建莊園・大憲章・威尼斯商船', blocks:['it','fr','de','gb','es','pt'], lon:5.5, lat:47.5, tint:'slate', isEmpire:true, live:true,
    stories:[
      { chapterId:'ch3-medieval-europe', live:true, title:'莊園城堡、大憲章與威尼斯地中海商網', hook:'中世紀真係一片「黑暗」？大學制度、議會萌芽同商業銀行正悄悄誕生。（附神秘 3D 出土文物修復）' }
    ]},
  { id:'mongol_e3', era:3, landLine:'russia', icon:'🐎', name:'蒙古歐亞草原帝國', short:'蒙古歐亞帝國', reg:'歐亞草原', subtitle:'站赤驛站・橫跨歐亞和平商路', blocks:['ru'], lon:66.0, lat:56.0, tint:'amber', isEmpire:true, live:true,
    stories:[
      { chapterId:'ch3-mongol-empire', live:true, title:'蒙古歐亞帝國', hook:'草原騎兵橫掃歐亞，卻意外打通由莫斯科直達北京嘅驛站與貿易通道！（附神秘 3D 出土文物修復）' }
    ]},
  { id:'tangsong_e3', era:3, landLine:'china', icon:'🏮', name:'盛唐長安與宋代', short:'盛唐與宋代', reg:'東亞', subtitle:'百萬長安都會・紙幣交子・造紙術西傳', blocks:['cn'], lon:109.0, lat:34.0, tint:'crimson', live:true,
    stories:[
      { chapterId:'ch3-tang-song', live:true, title:'盛唐長安與宋代', hook:'全球首座百萬人口多宗教都會點運作？紙幣、羅盤與活字點樣遠傳歐亞？（附宋代出土文物修復）' }
    ]},
  { id:'byzantium_e3', era:3, landLine:'anatolia', icon:'🦅', name:'拜占庭（東羅馬）', short:'拜占庭帝國', reg:'東地中海／巴爾幹', subtitle:'君士坦丁堡・查士丁尼法典・希臘抄本', blocks:['tr','gr'], lon:29.0, lat:40.2, tint:'indigo', focal:true, live:true,
    stories:[
      { chapterId:'ch3-byzantium', live:true, title:'拜占庭千年帝國', hook:'西羅馬滅亡後，東羅馬點解仲可以喺歐亞咽喉撐多整整一千年？（附神秘出土文物修復）' }
    ]},
  { id:'jerusalem_e3', era:3, landLine:'levant', icon:'🏰', name:'耶路撒冷與十字軍', short:'耶路撒冷聖地', reg:'黎凡特', subtitle:'十字軍東征・薩拉丁・東西知識滲透', blocks:['il','ps','jo'], lon:35.2, lat:31.8, tint:'teal', focal:true, live:true,
    stories:[
      { chapterId:'ch3-jerusalem-crusades', live:true, title:'十字軍、薩拉丁與意外嘅文化逆流', hook:'兩百年兵戎相見，卻令歐洲騎士將阿拉伯醫學、糖、香料同造紙術帶返歐洲。（附神秘 3D 出土文物修復）' }
    ]},
  { id:'heian_e3', era:3, landLine:'japan', icon:'⛩️', name:'平安與鎌倉日本', short:'平安鎌倉日本', reg:'東亞島嶼', subtitle:'遣唐使停派・假名文學・武士幕府興起', blocks:['jp'], lon:136.5, lat:35.2, tint:'gold', focal:true, live:true,
    stories:[
      { chapterId:'ch3-heian-kamakura', live:true, title:'遣唐使之後：假名文學與武士時代開啟', hook:'吸收長安制度後，日本點樣孕育出《源氏物語》同幕府武家政治？（附神秘 3D 出土文物修復）' }
    ]},

  // -------------------- ERA 4: 大航海與變革（1400 – 1750） --------------------
  { id:'ottoman_e4', era:4, landLine:'anatolia', icon:'🌙', name:'鄂圖曼帝國', short:'鄂圖曼帝國', reg:'歐亞非交界', subtitle:'1453君士坦丁堡・橫跨三洲六百年', blocks:['tr','gr','sy','iq','il','ps','jo','eg','ly','tn','dz'], lon:32.0, lat:38.5, tint:'crimson', isEmpire:true, live:true,
    stories:[
      { chapterId:'ch4-ottoman-1453', live:true, title:'鄂圖曼帝國與 1453', hook:'鄂圖曼點樣用陸上拖船攻克千年名城，並塑造咖啡館與歐亞商路？（附地中海出土文物修復）' }
    ]},
  { id:'safavid_e4', era:4, landLine:'persia', icon:'🦁', name:'薩非波斯帝國', short:'薩非波斯', reg:'伊朗高原', subtitle:'伊斯法罕「半個天下」・火藥改革・波斯生絲商網', blocks:['ir'], lon:53.5, lat:32.5, tint:'teal', live:true,
    stories:[
      { chapterId:'ch4-safavid-persia', live:true, title:'薩非波斯與半個天下', hook:'波斯點樣喺鄂圖曼同莫臥兒之間重新崛起，靠火器改革同生絲商網塑造現代伊朗根基？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'mughal_e4', era:4, landLine:'india', icon:'🕌', name:'莫臥兒印度帝國', short:'莫臥兒印度', reg:'南亞', subtitle:'印度洋紡織心臟・萬教和平・泰姬瑪哈陵', blocks:['in','pk'], lon:78.0, lat:24.0, tint:'emerald', live:true,
    stories:[
      { chapterId:'ch4-mughal-india', live:true, title:'莫臥兒盛世與印度洋樞紐', hook:'全球最富庶嘅紡織帝國，點解吸引晒葡萄牙、荷蘭同英國東印度公司帶住白銀爭相前來？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'ming_e4', era:4, landLine:'china', icon:'🐉', name:'大明與清初中國', short:'大明帝國', reg:'東亞', subtitle:'鄭和下西洋・海禁轉折・全球白銀流向', blocks:['cn'], lon:113.5, lat:33.5, tint:'amber', live:true,
    stories:[
      { chapterId:'ch4-zhenghe', live:true, title:'鄭和下西洋與封海', hook:'坐擁世界最強遠洋艦隊，點解 1433 年後戛然而止？（附神秘 3D 出土文物修復）' },
      { live:false, title:'美洲白銀點樣流晒入明朝？', hook:'一條馬尼拉大帆船航線，點樣將墨西哥銀礦同江南絲綢茶葉綁埋一齊？' }
    ]},
  { id:'aztec_inca_e4', era:4, landLine:'americas', icon:'☀️', name:'阿茲特克與印加', short:'阿茲特克印加', reg:'美洲', subtitle:'特諾奇蒂特蘭・波托西銀礦・哥倫布大交換', blocks:['mx','pe'], lon:-98.0, lat:19.0, tint:'teal', live:true,
    stories:[
      { chapterId:'ch4-aztec-inca', live:true, title:'湖上大城、雲端帝國與全球白銀', hook:'冇馬匹同鐵器嘅美洲兩大帝國，點樣撐起廿萬人水都與四千米山道，再透過白銀同作物改寫全世界？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'iberia_e4', era:4, landLine:'iberia', icon:'⛵', name:'西班牙與葡萄牙', short:'西葡大航海', reg:'西歐／伊比利亞', subtitle:'達伽馬・哥倫布・麥哲倫環球航行', blocks:['es','pt'], lon:-4.5, lat:40.0, tint:'gold', focal:true, live:true,
    stories:[
      { chapterId:'ch4-iberia-voyage', live:true, title:'西葡大航海', hook:'伊比利亞小國點樣憑卡拉維爾帆船同海圖，率先打通全球航路？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'ren_italy_e4', era:4, landLine:'italy', icon:'🎨', name:'文藝復興意大利', short:'文藝復興意國', reg:'南歐', subtitle:'佛羅倫斯美第奇・威尼斯・科學革命', blocks:['it'], lon:12.5, lat:43.0, tint:'indigo', focal:true, live:true,
    stories:[
      { chapterId:'ch4-renaissance-italy', live:true, title:'文藝復興意大利', hook:'拜占庭學者帶嚟嘅古希臘抄本同商業銀行，點樣喺佛羅倫斯引爆文藝與科學革命？（附神秘出土文物修復）' }
    ]},
  { id:'hre_e4', era:4, landLine:'germany', icon:'📖', name:'德意志神聖羅馬', short:'德意志神羅', reg:'中歐', subtitle:'三百邦國拼圖・小冊子風暴・宗教改革', blocks:['de'], lon:10.5, lat:51.0, tint:'slate', focal:true, live:true,
    stories:[
      { chapterId:'ch4-hre-gutenberg', live:true, title:'碎片帝國與資訊風暴', hook:'書價暴跌八成、一場神學辯論竟然兩星期傳遍全歐——中歐碎片邦國點樣引爆近代首次媒體革命？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'edo_e4', era:4, landLine:'japan', icon:'🏯', name:'江戶幕府日本', short:'江戶日本', reg:'東亞島嶼', subtitle:'鎖國和平二百年・長崎出島蘭學', blocks:['jp'], lon:138.0, lat:36.0, tint:'gold', focal:true, live:true,
    stories:[
      { chapterId:'ch4-edo-rangaku', live:true, title:'鎖國江戶與長崎出島「蘭學」窗口', hook:'封關二百年點解偏偏留一條縫俾荷蘭商船？呢條縫點樣為後來明治維新種下伏線？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'joseon_e4', era:4, landLine:'korea', icon:'📜', name:'朝鮮王朝', short:'朝鮮王朝', reg:'東亞／朝鮮半島', subtitle:'世宗大王訓民正音・活字金屬印刷・抗倭水師', blocks:['kr'], lon:127.8, lat:36.5, tint:'indigo', focal:true, live:true,
    stories:[
      { chapterId:'ch4-joseon-hangul', live:true, title:'世宗創制諺文與東亞金屬活字高峰', hook:'點解朝鮮王朝要發明一套連平民幾日就學識嘅拼音文字，並領先歐洲普及金屬活字？（附神秘 3D 出土文物修復）' }
    ]},

  // -------------------- ERA 5: 工業與革命（1750 – 1914） --------------------
  { id:'britain_e5', era:5, landLine:'britain', icon:'⚙️', name:'大英帝國', short:'大英帝國', reg:'西歐／全球殖民網', subtitle:'蒸氣機工業革命・蘇彝士運河・日不落', blocks:['gb','in','pk','eg'], lon:-1.8, lat:53.5, tint:'crimson', isEmpire:true, live:true,
    stories:[
      { chapterId:'ch5-britain-industrial', live:true, title:'英國工業革命', hook:'歐洲邊緣島國點樣憑煤鐵、紡織機與鐵路反超亞洲古帝國？（Pomeranz《大分流》）' }
    ]},
  { id:'russia_e5', era:5, landLine:'russia', icon:'🐻', name:'俄羅斯帝國', short:'俄羅斯帝國', reg:'歐亞北部', subtitle:'彼得西化・西伯利亞鐵路・歐亞大博弈', blocks:['ru'], lon:62.0, lat:58.5, tint:'emerald', isEmpire:true, live:true,
    stories:[
      { chapterId:'ch5-russia-empire', live:true, title:'彼得大帝到西伯利亞鐵路', hook:'由內陸莫斯科擴張到太平洋岸，雙頭鷹帝國點樣硬推西化並同大英帝國在中亞展開「大博弈」？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'france_e5', era:5, landLine:'france', icon:'🗽', name:'法蘭西革命與帝國', short:'法蘭西', reg:'西歐／北非', subtitle:'啟蒙運動・大革命・拿破崙法典', blocks:['fr','dz','tn'], lon:2.5, lat:46.8, tint:'indigo', live:true,
    stories:[
      { chapterId:'ch5-france-revolution', live:true, title:'法國大革命與拿破崙', hook:'追求自由平等博愛嘅革命，點樣催生十進制公制同現代民法典？（附神秘出土文物修復）' }
    ]},
  { id:'ottoman_e5', era:5, landLine:'anatolia', icon:'🌙', name:'鄂圖曼帝國晚期', short:'晚期鄂圖曼', reg:'中東／安納托利亞', subtitle:'坦志麥特改革・1876憲法・漢志鐵路', blocks:['tr','sy','iq','il','ps','jo'], lon:36.0, lat:38.0, tint:'amber', live:true,
    stories:[
      { chapterId:'ch5-ottoman-tanzimat', live:true, title:'「歐洲病夫」定係艱難自救？', hook:'面對列強夾擊同巴爾幹獨立浪潮，六百年帝國點樣靠鐵路、立憲與制度重整撐到一戰前夕？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'qing_e5', era:5, landLine:'china', icon:'🐉', name:'晚清中國百年變局', short:'晚清中國', reg:'東亞', subtitle:'鴉片戰爭・洋務自強・戊戌報刊與百年變局', blocks:['cn'], lon:109.0, lat:34.0, tint:'gold', live:true,
    stories:[
      { chapterId:'ch5-late-qing', live:true, title:'洋務自強與晚清百年變局', hook:'面對三千年未有之大變局，從福州船廠學堂到《時務報》維新，晚清點樣喺掙扎中種下現代中國嘅種子？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'usa_e5', era:5, landLine:'usa', icon:'🇺🇸', name:'美國崛起', short:'美國崛起', reg:'北美洲', subtitle:'獨立宣言・南北戰爭・第二次工業革命', blocks:['us'], lon:-98.0, lat:39.0, tint:'indigo', live:true,
    stories:[
      { chapterId:'ch5-usa-rise', live:true, title:'美國獨立與崛起', hook:'憲法實驗、廢奴內戰與橫貫鐵路，點樣令美國百年內反超歐洲老牌列強？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'germany_e5', era:5, landLine:'germany', icon:'🦅', name:'德意志帝國', short:'德意志帝國', reg:'中歐', subtitle:'鐵血統一・化工與電氣工業崛起', blocks:['de'], lon:10.5, lat:51.1, tint:'slate', focal:true, live:true,
    stories:[
      { chapterId:'ch5-germany-empire', live:true, title:'俾斯麥統一德國與歐陸勢力失衡', hook:'遲來嘅中歐工業巨人，點樣喺四十年內打破百年歐洲均勢？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'greece_e5', era:5, landLine:'greece', icon:'🇬🇷', name:'希臘獨立王國', short:'希臘獨立', reg:'東地中海', subtitle:'1821獨立戰爭・納瓦里諾海戰・憲政立國', blocks:['gr'], lon:22.5, lat:38.8, tint:'teal', focal:true, live:true,
    stories:[
      { chapterId:'ch5-greece-1821', live:true, title:'1821 希臘獨立：擺脫四百年鄂圖曼統治', hook:'連詩人拜倫都親赴前線助陣，希臘獨立點樣點燃成個 19 世紀民族主義火花？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'meiji_e5', era:5, landLine:'japan', icon:'🌅', name:'明治維新日本', short:'明治日本', reg:'東亞島嶼', subtitle:'1853黑船來航・脫亞入歐現代化', blocks:['jp'], lon:138.0, lat:36.0, tint:'crimson', focal:true, live:true,
    stories:[
      { chapterId:'ch5-meiji', live:true, title:'黑船與明治維新', hook:'同樣被西方艦砲敲門，日本點解可以極速完成現代化轉型？（Marius Jansen 核對）' }
    ]},

  // -------------------- ERA 6: 現代世界（1914 – 當代，19 個現代國家！） --------------------
  { id:'ru_e6', era:6, landLine:'russia', icon:'🇷🇺', name:'俄羅斯／蘇聯', short:'俄羅斯', reg:'歐亞', subtitle:'蘇聯興亡・冷戰兩極・航天飛躍與1991解體', blocks:['ru'], lon:64.0, lat:60.0, tint:'slate', live:true,
    stories:[{ chapterId:'ch6-russia-ussr', live:true, title:'紅色超級大國嘅崛起與解體', hook:'點解曾經搶先送人類衝出大氣層、與美國對峙四十年嘅超級大國，會喺 1991 年一夜改寫版圖？（附神秘 3D 出土文物修復）' }]},
  { id:'us_e6', era:6, landLine:'usa', icon:'🇺🇸', name:'美國', short:'美國', reg:'北美洲', subtitle:'二戰秩序・阿波羅登月・互聯網誕生', blocks:['us'], lon:-98.0, lat:39.0, tint:'indigo', live:true,
    stories:[{ chapterId:'ch6-usa-space', live:true, title:'太空競賽與互聯網', hook:'核戰陰影下嘅軍方 ARPANET 實驗，點樣意外催生今日全球互聯網？（Odd Arne Westad 核對）' }]},
  { id:'mx_e6', era:6, landLine:'americas', icon:'🇲🇽', name:'墨西哥／拉美', short:'墨西哥拉美', reg:'拉丁美洲', subtitle:'社會革命・文化復興・北美與全球製造', blocks:['mx','pe'], lon:-102.0, lat:23.0, tint:'emerald', live:true,
    stories:[{ chapterId:'ch6-mexico-latam', live:true, title:'20 世紀拉美現代化與多元文化浪潮', hook:'由 1910 革命憲法、文化文藝復興同石油主權抗爭到現代供應鏈，墨西哥點樣走出拉美道路？（附神秘 3D 出土文物修復）' }]},
  { id:'cn_e6', era:6, landLine:'china', icon:'🇨🇳', name:'中國', short:'中國', reg:'東亞', subtitle:'現代建國・改革開放・全球製造與基礎科研', blocks:['cn'], lon:108.0, lat:34.0, tint:'crimson', live:true,
    stories:[{ chapterId:'ch6-china-reform', live:true, title:'改革開放與東亞製造崛起', hook:'短短幾十年間點樣由農業大國躍升為全球製造、高鐵與基礎科研重心？（附神秘 3D 出土文物修復）' }]},
  { id:'in_e6', era:6, landLine:'india', icon:'🇮🇳', name:'印度', short:'印度', reg:'南亞', subtitle:'非暴力獨立・印巴分治・數碼新興大國', blocks:['in'], lon:79.0, lat:22.0, tint:'teal', live:true,
    stories:[{ chapterId:'ch6-india-independence', live:true, title:'現代印度與獨立之路', hook:'唔靠武裝起義令大英帝國退場，又點樣走過分治創傷邁向數碼與太空強國？（Guha 核對）' }]},
  { id:'sa_e6', era:6, landLine:'mesopotamia', icon:'🇸🇦', name:'沙特阿拉伯', short:'沙特', reg:'中東／海灣', subtitle:'沙漠建國・黑金紀元・能源轉型', blocks:['sa'], lon:44.5, lat:24.0, tint:'gold', live:true,
    stories:[{ chapterId:'ch6-saudi-oil', live:true, title:'沙漠黑金：石油點樣改寫全球經濟命脈？', hook:'從阿拉伯東部沙漠噴湧而出到 1973 年能源震撼，沙特點樣以地下資源重塑二十世紀世界秩序？（附神秘 3D 出土文物修復）' }]},
  { id:'ir_e6', era:6, landLine:'persia', icon:'🇮🇷', name:'伊朗', short:'伊朗', reg:'中東', subtitle:'石油國有化・1979變局・中東棋局', blocks:['ir'], lon:53.5, lat:32.5, tint:'emerald', live:true,
    stories:[{ chapterId:'ch6-iran-modern', live:true, title:'地下石油與 20 世紀波斯現代轉折', hook:'大國石油博弈與 1979 年變局，點樣徹底改寫現代中東地緣格局？（附神秘 3D 出土文物修復）' }]},
  { id:'iq_e6', era:6, landLine:'mesopotamia', icon:'🇮🇶', name:'伊拉克', short:'伊拉克', reg:'中東', subtitle:'一戰直線邊界・海灣衝突', blocks:['iq'], lon:44.0, lat:33.0, tint:'amber', live:true,
    stories:[{ chapterId:'ch6-iraq-modern', live:true, title:'間尺畫出嚟嘅邊界：賽克斯－皮科協定百年遺緒', hook:'一戰後英法喺地圖上隨手畫嘅直線，點樣牽動中東政治衝突整整一世紀？（附神秘 3D 出土文物修復）' }]},
  { id:'eg_e6', era:6, landLine:'nile', icon:'🇪🇬', name:'埃及', short:'埃及', reg:'北非／中東', subtitle:'1956蘇彝士危機・阿斯旺巨壩・現代阿拉伯核心', blocks:['eg'], lon:30.5, lat:27.0, tint:'gold', live:true,
    stories:[{ chapterId:'ch6-egypt-suez', live:true, title:'1956 蘇彝士運河與高壩世紀工程：埃及現代轉折', hook:'納賽爾奪回運河一役點樣令英法認清霸權已經轉手？一座橫截尼羅河嘅世紀大壩點樣電亮全埃及，又點解要搬遷三千年前阿布辛貝神廟？（附神秘 3D 出土文物修復）' }]},
  { id:'tr_e6', era:6, landLine:'anatolia', icon:'🇹🇷', name:'土耳其', short:'土耳其', reg:'歐亞交界', subtitle:'凱末爾世俗共和・1928文字革命・歐亞戰略咽喉', blocks:['tr'], lon:35.0, lat:39.0, tint:'crimson', focal:true, live:true,
    stories:[{ chapterId:'ch6-turkey-republic', live:true, title:'凱末爾與現代土耳其轉型', hook:'廢除蘇丹、改用拉丁字母同男女平等選舉，短短十幾年點樣把古老帝國改造成現代共和國？（附神秘 3D 出土文物修復）' }]},
  { id:'es_e6', era:6, landLine:'iberia', icon:'🇪🇸', name:'西班牙／葡萄牙', short:'西班牙', reg:'南歐', subtitle:'內戰創傷・和平民主轉型・融入歐盟', blocks:['es','pt'], lon:-4.5, lat:40.0, tint:'amber', focal:true, live:true,
    stories:[{ chapterId:'ch6-iberia-democracy', live:true, title:'告別獨裁：伊比利亞點樣完成和平民主轉型？', hook:'七十年代由里斯本不流血變革到馬德里立憲大選，西班牙同葡萄牙走出自己嘅現代化之路。（附神秘 3D 出土文物修復）' }]},
  { id:'gb_e6', era:6, landLine:'britain', icon:'🇬🇧', name:'英國', short:'英國', reg:'西歐', subtitle:'不列顛戰役・去殖民化・現代金融與萬維網', blocks:['gb'], lon:-2.0, lat:53.5, tint:'crimson', focal:true, live:true,
    stories:[{ chapterId:'ch6-britain-modern', live:true, title:'退場日不落：英國戰後重生與萬維網', hook:'二戰打贏卻國庫見底、帝國和平退場，現代英國點樣建立免費醫療、金融樞紐再把萬維網送給全人類？（附神秘 3D 出土文物修復）' }]},
  { id:'fr_e6', era:6, landLine:'france', icon:'🇫🇷', name:'法國', short:'法國', reg:'西歐', subtitle:'戴高樂・法德和解・歐盟誕生', blocks:['fr'], lon:2.5, lat:46.8, tint:'indigo', focal:true, live:true,
    stories:[{ chapterId:'ch6-france-eu', live:true, title:'由百年宿敵到攜手：法德點樣促成歐盟誕生？', hook:'打足三次慘烈大戰後，點解決定把煤鋼資源綁埋一齊令戰爭變得不可能？（附神秘 3D 出土文物修復）' }]},
  { id:'de_e6', era:6, landLine:'germany', icon:'🇩🇪', name:'德國', short:'德國', reg:'中歐', subtitle:'兩次大戰教訓・柏林圍牆倒塌・歐洲引擎', blocks:['de'], lon:10.5, lat:51.1, tint:'slate', focal:true, live:true,
    stories:[{ chapterId:'ch6-germany-wall', live:true, title:'德國：圍牆與歐洲重生', hook:'一座將親友一分為二嘅圍牆點解和平倒塌？法德和解又點樣締造歐盟？（附神秘出土文物修復）' }]},
  { id:'it_e6', era:6, landLine:'italy', icon:'🇮🇹', name:'意大利', short:'意大利', reg:'南歐', subtitle:'羅馬條約・戰後經濟奇蹟・現代設計', blocks:['it'], lon:12.5, lat:42.5, tint:'emerald', focal:true, live:true,
    stories:[{ chapterId:'ch6-italy-modern', live:true, title:'1957 羅馬條約與意大利戰後復興', hook:'歐洲一體化嘅基石點解選擇喺古羅馬故地簽署？（附神秘 3D 出土文物修復）' }]},
  { id:'gr_e6', era:6, landLine:'greece', icon:'🇬🇷', name:'希臘', short:'希臘', reg:'東地中海', subtitle:'冷戰前線・民主化入歐・歐債試煉與海運重生', blocks:['gr'], lon:22.5, lat:38.8, tint:'indigo', focal:true, live:true,
    stories:[{ chapterId:'ch6-greece-modern', live:true, title:'由冷戰前線到現代歐盟', hook:'從二戰抵抗、軍政府倒台入歐到歐債危機重生，愛琴海海洋國家點樣走入 21 世紀？（附神秘 3D 出土文物修復）' }]},
  { id:'il_e6', era:6, landLine:'levant', icon:'🇮🇱', name:'以色列', short:'以色列', reg:'中東／黎凡特', subtitle:'1948建國・以巴世紀難題・沙漠農業與科技新創', blocks:['il','ps'], lon:35.0, lat:31.8, tint:'teal', focal:true, live:true,
    stories:[
      { chapterId:'ch6-israel-levant', live:true, title:'戰火與沙漠綠洲：建國、和談僵局與科技新創崛起', hook:'1948 年建國後經歷多次中東戰爭與奧斯陸未竟和約；資源極度匱乏、大半國土係荒漠，點解反而逼出精準省水農業同世界頂尖晶片研發實力？（附神秘 3D 出土文物修復）' }
    ]},
  { id:'kr_e6', era:6, landLine:'korea', icon:'🇰🇷', name:'韓國', short:'韓國', reg:'東亞', subtitle:'朝鮮戰爭・漢江奇蹟・數碼與韓流崛起', blocks:['kr'], lon:127.8, lat:36.5, tint:'indigo', focal:true, live:true,
    stories:[{ chapterId:'ch6-korea-miracle', live:true, title:'廢墟崛起：漢江奇蹟與數碼韓流', hook:'戰後比非洲部分國家更窮嘅半島，點樣靠教育、逆周期科研豪賭與民主轉型躋身全球晶片與文化前線？（附神秘 3D 出土文物修復）' }]},
  { id:'jp_e6', era:6, landLine:'japan', icon:'🇯🇵', name:'日本', short:'日本', reg:'東亞', subtitle:'和平憲法・戰後奇蹟・科技動漫文化', blocks:['jp'], lon:138.0, lat:36.0, tint:'gold', focal:true, live:true,
    stories:[{ chapterId:'ch6-japan-modern', live:true, title:'現代日本與新幹線', hook:'從敗戰廢墟躍升為全球第二大經濟體，再以精密工藝與動漫影響世界。（附神秘 3D 出土文物修復）' }]}
];

export const POLITY_MAP: Record<string, Polity> = Object.fromEntries(ERA_POLITIES.map((p) => [p.id, p]));

export const LAND_LINES: Record<string, LandLine> = {
  levant:      { id:'levant',      label:'黎凡特／聖地（以色列與耶路撒冷）', chain:['israel_e1','judea_e2','jerusalem_e3','ottoman_e4','ottoman_e5','il_e6'] },
  greece:      { id:'greece',      label:'愛琴海／希臘世界',                 chain:['greece_e1','greece_e2','byzantium_e3','ottoman_e4','greece_e5','gr_e6'] },
  italy:       { id:'italy',       label:'亞平寧半島（古羅馬 → 意大利）',     chain:['rome_e2','medieval_eu_e3','ren_italy_e4','it_e6'] },
  anatolia:    { id:'anatolia',    label:'安納托利亞（拜占庭 → 鄂圖曼 → 土耳其）', chain:['rome_e2','byzantium_e3','ottoman_e4','ottoman_e5','tr_e6'] },
  nile:        { id:'nile',        label:'尼羅河流域（古埃及 → 現代埃及）',   chain:['egypt_e1','rome_e2','abbasid_e3','ottoman_e4','britain_e5','eg_e6'] },
  mesopotamia: { id:'mesopotamia', label:'兩河流域（蘇美巴比倫 → 巴格達 → 伊拉克）', chain:['sumer_e1','persia_e2','abbasid_e3','ottoman_e4','iq_e6'] },
  persia:      { id:'persia',      label:'波斯高原（古波斯 → 薩非 → 伊朗）',  chain:['persia_e2','abbasid_e3','safavid_e4','ir_e6'] },
  china:       { id:'china',       label:'華夏中原（商周 → 秦漢 → 唐宋 → 大明 → 現代中國）', chain:['shang_e1','qinhan_e2','tangsong_e3','ming_e4','qing_e5','cn_e6'] },
  india:       { id:'india',       label:'南亞次大陸（印度河 → 孔雀 → 莫臥兒 → 現代印度）', chain:['indus_e1','maurya_e2','mughal_e4','britain_e5','in_e6'] },
  japan:       { id:'japan',       label:'日本列島（平安鎌倉 → 江戶 → 明治 → 現代日本）',   chain:['heian_e3','edo_e4','meiji_e5','jp_e6'] },
  korea:       { id:'korea',       label:'朝鮮半島（朝鮮王朝 → 現代韓國）',   chain:['joseon_e4','kr_e6'] },
  iberia:      { id:'iberia',      label:'伊比利亞（羅馬行省 → 大航海西葡 → 現代西班牙）',  chain:['rome_e2','medieval_eu_e3','iberia_e4','es_e6'] },
  britain:     { id:'britain',     label:'不列顛群島（羅馬行省 → 大英帝國 → 現代英國）',    chain:['rome_e2','medieval_eu_e3','britain_e5','gb_e6'] },
  france:      { id:'france',      label:'高盧與法蘭西（羅馬高盧 → 法國大革命 → 現代法國）', chain:['rome_e2','medieval_eu_e3','france_e5','fr_e6'] },
  germany:     { id:'germany',     label:'中歐德意志（神聖羅馬 → 德意志帝國 → 現代德國）',  chain:['medieval_eu_e3','hre_e4','germany_e5','de_e6'] },
  europe:      { id:'europe',      label:'西歐文明圈（羅馬 → 中世紀 → 現代歐洲）', hiddenInIndex:true, chain:['rome_e2','medieval_eu_e3','france_e5','de_e6'] },
  russia:      { id:'russia',      label:'歐亞草原與北部（蒙古帝國 → 俄國 → 蘇聯俄羅斯）',  chain:['mongol_e3','russia_e5','ru_e6'] },
  usa:         { id:'usa',         label:'北美大陸（工業崛起 → 現代美國）',   chain:['usa_e5','us_e6'] },
  americas:    { id:'americas',    label:'拉丁美洲（阿茲特克印加 → 現代拉美）', chain:['aztec_inca_e4','mx_e6'] }
};

export const THREADS: Record<string, CrossThread> = {
  bronze_web: {
    id: 'bronze_web', era: 1, name: '🏺 遠古青銅貿易與大河文明',
    summary: '古埃及、兩河蘇美、愛琴海邁錫尼、古以色列與印度河、商周華夏同期綻放，銅錫航線串起最早跨國文明網！',
    nodes: ['egypt_e1', 'sumer_e1', 'greece_e1', 'israel_e1', 'indus_e1', 'shang_e1'],
    arcs: [['egypt_e1','israel_e1'],['israel_e1','sumer_e1'],['egypt_e1','greece_e1'],['sumer_e1','indus_e1'],['indus_e1','shang_e1']]
  },
  classical_silk: {
    id: 'classical_silk', era: 2, name: '🏛️ 古典絲路與希臘化',
    summary: '張騫絲路與亞歷山大東征打通歐亞：古羅馬、古希臘、猶大耶路撒冷、古波斯、孔雀印度與秦漢遙相交匯！',
    nodes: ['qinhan_e2', 'maurya_e2', 'persia_e2', 'judea_e2', 'greece_e2', 'rome_e2'],
    arcs: [['qinhan_e2','persia_e2'],['qinhan_e2','maurya_e2'],['maurya_e2','persia_e2'],['persia_e2','judea_e2'],['judea_e2','greece_e2'],['greece_e2','rome_e2']]
  },
  baghdad_net: {
    id: 'baghdad_net', era: 3, name: '🐪 巴格達與歐亞知識交匯',
    summary: '盛唐長安造紙術、蒙古驛道、阿拔斯巴格達智慧宮、耶路撒冷與拜占庭串起中古科學與哲學翻譯網。',
    nodes: ['tangsong_e3', 'mongol_e3', 'abbasid_e3', 'jerusalem_e3', 'byzantium_e3', 'medieval_eu_e3', 'heian_e3'],
    arcs: [['heian_e3','tangsong_e3'],['tangsong_e3','mongol_e3'],['tangsong_e3','abbasid_e3'],['abbasid_e3','jerusalem_e3'],['abbasid_e3','byzantium_e3'],['byzantium_e3','medieval_eu_e3']]
  },
  maritime1453: {
    id: 'maritime1453', era: 4, name: '⛵ 1453 全球海權與白銀骨牌',
    summary: '大明停航封海 → 鄂圖曼攻陷君士坦丁堡阻斷舊商路 → 西葡轉向大洋 → 美洲白銀竟大量流入明朝！',
    nodes: ['ming_e4', 'edo_e4', 'joseon_e4', 'mughal_e4', 'safavid_e4', 'ottoman_e4', 'ren_italy_e4', 'hre_e4', 'iberia_e4', 'aztec_inca_e4'],
    arcs: [['ming_e4','mughal_e4'],['mughal_e4','safavid_e4'],['safavid_e4','ottoman_e4'],['ottoman_e4','ren_italy_e4'],['ren_italy_e4','hre_e4'],['ren_italy_e4','iberia_e4'],['iberia_e4','aztec_inca_e4'],['aztec_inca_e4','ming_e4'],['ming_e4','edo_e4'],['ming_e4','joseon_e4']]
  },
  clash19c: {
    id: 'clash19c', era: 5, name: '⚙️ 19 世紀蒸氣艦砲碰撞',
    summary: '大英帝國工業革命與法國革命浪潮席捲全球：俄國擴張、希臘獨立、鄂圖曼自救，艦砲同時敲開晚清與明治日本！',
    nodes: ['britain_e5', 'france_e5', 'germany_e5', 'russia_e5', 'greece_e5', 'ottoman_e5', 'qing_e5', 'meiji_e5', 'usa_e5'],
    arcs: [['britain_e5','france_e5'],['france_e5','germany_e5'],['france_e5','greece_e5'],['britain_e5','russia_e5'],['russia_e5','ottoman_e5'],['britain_e5','ottoman_e5'],['britain_e5','qing_e5'],['usa_e5','meiji_e5'],['qing_e5','meiji_e5']]
  },
  modern_world: {
    id: 'modern_world', era: 6, name: '🚀 兩戰秩序、冷戰與中東格局',
    summary: '歐陸戰火催生歐盟、中東邊界與南亞獨立牽動全球地緣，美蘇太空與東亞印度科技浪潮塑造今日世界。',
    nodes: ['us_e6', 'mx_e6', 'gb_e6', 'fr_e6', 'es_e6', 'it_e6', 'de_e6', 'gr_e6', 'tr_e6', 'ru_e6', 'il_e6', 'eg_e6', 'iq_e6', 'ir_e6', 'sa_e6', 'in_e6', 'cn_e6', 'kr_e6', 'jp_e6'],
    arcs: [['us_e6','mx_e6'],['es_e6','mx_e6'],['us_e6','gb_e6'],['gb_e6','fr_e6'],['fr_e6','es_e6'],['it_e6','fr_e6'],['fr_e6','de_e6'],['us_e6','de_e6'],['de_e6','ru_e6'],['it_e6','gr_e6'],['gr_e6','tr_e6'],['tr_e6','iq_e6'],['iq_e6','sa_e6'],['eg_e6','sa_e6'],['sa_e6','us_e6'],['il_e6','eg_e6'],['il_e6','ir_e6'],['iq_e6','ir_e6'],['eg_e6','in_e6'],['in_e6','cn_e6'],['us_e6','jp_e6'],['cn_e6','kr_e6'],['kr_e6','jp_e6']]
  }
};

export function getEraPolities(era: EraNum): Polity[] {
  return ERA_POLITIES.filter((p) => p.era === era);
}
