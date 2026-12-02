// 台灣進香地圖 — 源流連結資料(Lineage)
// 資料模型:docs/CONCEPT.md「三、資料模型草案」
//
// 已策展系統:媽祖(10 筆)、觀音(安海龍山寺系 3 筆)、關聖帝君(5 筆,2026-08-31 首批:
//   開基武廟/祀典武廟/行天宮/礁溪協天廟/高雄文武聖殿)。
// 玉皇(3 筆,2026-08-31 首批:沙鹿玉皇殿/開基玉皇宮/彰化元清觀;新竹天公壇僅收廟宇節點,
//   香火源流待查)、地藏(1 筆,2026-08-31 首批:九華山地藏庵;新莊地藏庵厲祀起家無唐山
//   分香記載、鹿港地藏王廟「四川天竺尊巖」說法未獲文資普查採納,皆僅收廟宇節點)。
// 阿彌陀佛(2026-08-31 首批,宗派法脈,模型見 REQUIREMENTS D10):台中佛教蓮社(印光→
//   李炳南)、妙通寺(廣欽→傳聞)、台北善導寺(日治知恩院派);台南彌陀寺為明鄭古剎,
//   源流無文獻,僅收廟宇節點。
// 齋教(2026-08-31,deity 欄位作網絡標籤,見 REQUIREMENTS D11):先天派報恩堂→擇賢堂、
//   金幢派西華堂/慎德堂、龍華派德化堂/化善堂,源頭以福建區域節點呈現。
// 文武大眾爺(2026-08-31):蘆洲文武大眾爺廟 1912 年分靈自新莊地藏庵(跨系統邊,
//   註冊表已新增文武大眾爺系統);埔里靈巖山寺承印光宗風(待查)。
// 王爺系統(2026-08-31 v3.0 首批):富美宮王船→麻豆代天府、王船漂流→南鯤鯓代天府、
//   南鯤鯓→茄萣萬福宮(1795,區公所明載)、南鯤鯓→哈瑪星代天宮(1949,移民分靈);
//   東港東隆宮(溫府千歲)僅收廟宇節點(源流為先民攜香火,無祖廟記載)。
// 鸞堂系統(2026-08-31 v3.0):九份明聖宮、新店明聖宮分靈自礁溪協天廟(待查);
//   志心堂/德顯堂/明聖堂/聖天堂未立案、無可定位資訊,暫不收錄。
// v4.0(2026-09-01,D13):王爺深挖——大湖碧湖宮(1786 南鯤鯓最早分靈廠,官網載)+
//   「大湖香宿蕭壢」謁祖+麻豆迎香祭(海埔池王府);清水祖師首批——安溪清水巖祖庭
//   →艋舺/三峽/淡水/四鯤鯓/友蚋,艋舺↔淡水輪祀(新增 relation「輪祀」);
//   玄天上帝首批——武當山→松柏嶺受天宮(1657)→受鎮宮/魚寮鎮南宮;台南北極殿、
//   下營上帝廟為明鄭官祀脈絡節點(源流無單一邊可畫)。
// v4.1(2026-09-01,D13 續充):單府王爺——北斗富美舘(蕭府王爺,源自泉郡富美宮,
//   內政部明載,確定)、水裡港福順宮(朱李池三府開基祖廟,漳浦京仔社渡台說);
//   南鯤鯓網絡深挖經查證暫無新的具名權威出處,已收 4 組關係維持。
// v4.2(2026-09-01,D13 續充):富美系——麥寮光大寮聚寶宮(王船傳說,鄉公所記載)、
//   梧棲富美宮、花壇富美宮;吳府——鹿港護安宮(獨立吳府系,1712 泉州恭迎);
//   E1 待查項收錄——楠梓清福寺(咸豐石碑)、土城永福岩(1885)、魚池受福宮
//   (受天宮系,登記歧異註明);范府獨立系統查無可考鏈,誠實不收;
//   鹿港富美宮無可驗證網頁出處,俟有再收。
// v5.0(2026-11-30,D14 後 E1 續批):保生大帝首批——白礁慈濟宮(祖廟)→學甲慈濟宮
//   (開基二大帝,上白礁謁祖 2022 國家重要民俗)與大龍峒保安宮(1742 乞靈分火,
//   官網沿革逐字);開漳聖王系統納入註冊表(moi 重產)——大溪仁和宮→桃園景福宮
//   (1813 分靈,內政部宗教文化地圖明載)、漳州府→內湖碧山巖(康熙末香火傳說,
//   待查;石室年代歧異註明);仁和宮→安坑太平宮(1807 分香)俟下一輪收錄。
// v5.1(2026-12-01,E1 續):三山國王系統納入註冊表(moi 重產)——霖田祖廟→
//   台南三山國王廟(1729,區公所明載三王自霖田隨奉渡台;創建年代 1729/1742
//   兩說註明);鹿港三山國王廟(乾隆2年潮州會館,「海東霖田」匾僅名號非分香
//   記載)、九甲圍義山宮(1668/1874 年代歧異)皆僅收節點不畫邊;
//   開漳聖王續充——大溪仁和宮→新店太平宮(1807,官方頁/維基三出處互證);
//   彰化溪湖荷婆崙霖肇宮(台灣分靈大宗)俟具名出處續收。
// v5.2(2026-12-01,E1 續):三官大帝系統納入註冊表(moi 重產)——擴散型網絡
//   (三界公爐/神明會,無祖廟分香結構),開基三官廟(1778 縣志)、八德三元宮
//   (廟方 1737/廳志 1803 兩說)僅收節點;呂洞賓首條源流——山西芮城永樂宮→
//   台北指南宮(1882 王彬林迎香火,內政部宗教百景逐字,確定);
//   台南三官大帝廟(南區三界壇)座標沿革待補,左鎮分靈說俟官方出處。
// v5.3(2026-12-01,E1 續):神農大帝系統納入註冊表(moi 重產)——福建泉州→
//   三重先嗇宮(1745,區公所載泉州李姓開闢/維基載恭請神像,恭請事僅維基標
//   待查)、公館五穀宮(1810 伯公壇起家,2000 拆舊廟爭議留紀,僅收節點);
//   「田都元帥」(戲曲神雷海青)明確排除、「藥王大帝」歸屬待查;
//   玉里春日五穀宮(自西部客家奉請,1945/1955)俟具名出處與座標。
// v5.4(2026-12-01,E1 續):瑤池金母系統納入註冊表(moi 重產)——台灣本土
//   起源型網絡:花蓮吉安田浦顯靈聖地(民國37年戊子降鸞,花蓮縣文化局登錄;
//   維基載1949,年份兩說)承繼→勝安宮(王母娘娘系,聖跡碑存園區)與
//   慈惠堂總堂(瑤池金母系,2003 年分支約 900 間);母娘信仰承齋教/鸞堂
//   無生老母傳統;「瑤池慈佛」歸屬待查;松山慈惠堂等西部系分堂俟具名出處。
// v5.5(2026-12-01,E1 續):中壇元帥系統納入註冊表(moi 重產)——福建原鄉→
//   新營太子宮(鄭氏時期五信士奉請三太子渡台草寮奉祀、1688 建廟,內政部
//   宗教文化地圖逐字,確定;渡台精確年無載 year 留空);「金吒太子」「木吒
//   二太子」「金龍太子」「玉天三太子」歸屬待查未併入;「玉皇太子」為另神。
// v5.6(2026-12-01,E1 續):廣澤尊王系統納入註冊表(moi 重產)——福建泉州
//   晉江(郭姓六房祖佛)→南勢街西羅殿(1718,官網沿革逐字,確定;台灣廣澤
//   尊王祖廟與進香中心);「聖王公」登記名歸開漳聖王系之漳泉歧異註記於
//   兩系註冊表。
// v5.7(2026-12-01,E1 續充/複查輪):三山國王續充——霖田祖廟→潮州忠主宮
//   (區公所逐字「身帶霖田三山國王香火」,確定)、霖田祖廟→溪湖霖肇宮
//   (自稱開台祖廟,1586 傳說與學界質疑並存,待查);神農大帝境內分香——
//   五鶴山五穀宮→玉里春日五穀宮(1954,廟方沿革逐字,確定;五鶴山為1815
//   顯靈起家,節點);中壢三官大帝廟/興元宮←平鎮元和宮線俟座標複查。
// v6.0(2026-12-01,D15 後 E4 歷史遺構試作):新增 landingType「歷史遺構」
//   (信仰地景的歷史層),三點試作——桃園忠烈祠(桃園神社 1938,全台保存最
//   完整神社)/吉安慶修院(真言宗吉野布教所 1917,花東唯一日式佛寺古蹟)/
//   臨濟護國禪寺(妙心寺派根本道場 1900);依 D15 遺構僅收節點不畫源流邊,
//   試作期隨精選層顯示,獨立歷史層圖層俟節點 ≥10 筆。
// v6.2(2026-12-01,E2 擴充+複查):originGroup 擴充至 29 節點(清水祖師系
//   安溪 4/王爺富美系 6/玉皇沙鹿元清觀/鹿港地藏/開基武廟/受天宮漳浦等,
//   皆沿用已驗證沿革);修復 v0.x 重複條目(保安宮/學甲慈濟宮合併至策展版,
//   還原 D5 香客大樓資料);新增興元宮(1902 元和宮聖火,座標已知)/左鎮
//   三官大帝廟(乾隆間乞香火自台南三官大帝廟)節點——兩條源流邊俟對端
//   (元和宮/台南三官大帝廟南區)座標補齊後再畫。
// v6.3(2026-12-01,D16 後 UI+李府千歲):依原鄉族群篩選上線(側欄 checkbox,
//   節點屬性僅作用精選層,底層勾選時全隱同 D5 先例;源流線不受原鄉篩選
//   影響);李府千歲系統納入註冊表(moi 重產)——柳營查畝營→蘇厝第一代
//   天府真護宮(王船留祀起家,沿革引《南瀛文獻》,確定;「蘇厝又接往西港」
//   為西港慶安宮香線候選);李府三元帥/李府三尊王歸屬待查。
// v6.4(2026-12-01,E2E 回歸+慶安宮+釋教組合神):origin filter E2E 18 斷言
//   全過(Selenium headless,腳本 data/raw/origin-filter-e2e.py gitignored);
//   西港慶安宮收節點(1712 謝大存倡建,主祀媽祖,臺灣第一香源於八份姑媽宮
//   香科道光3年接辦——**不畫邊**:真護宮沿革「蘇厝又接往西港」於慶安宮
//   自身出處未獲印證,兩說並存);三寶佛/西方三聖納入註冊表(組合神名自
//   成一組不拆併,源流屬法脈型待考,首批俟查;三聖佛/華嚴三聖歧義未併)。
// v6.5(2026-12-01,慈惠堂法脈+三崇宮+鸞堂型神系):松山慈惠堂收節點+
//   法脈邊 id 82(花蓮慈惠堂總堂→松山慈惠堂 1970,官網逐字「前往花蓮
//   慈惠總堂,請回印令,承傳母命」);平鎮三崇宮收節點(漳州三界爐 1765,
//   爐主輪祀制實例,originGroup 漳州——第 30 個標籤節點);九天玄女/
//   濟公活佛入註冊表(鸞堂法教型,源流待考 registry-first);元和宮座標
//   複查仍無(興元宮邊維持緩畫)。
// v6.6(2026-12-01,釋迦牟尼佛首輪):釋迦牟尼佛系統納入註冊表(moi 重產,
//   全量最大宗 976+變體)——北園別館(明鄭園亭)承繼→台南開元寺(1690
//   王化行/王效宗改建海會寺,台灣最早官建佛寺,內政部逐字,確定;
//   1859 定名開元寺)。「如來佛祖」歸屬待查;佛寺源流多屬宗派法脈型,
//   後續沿 D10 模式逐寺策展。
// v6.7(2026-12-01,延平郡王+彌勒佛):延平郡王(鄭成功)系統納入註冊表
//   (開台聖王/開山聖王/國姓爺同指,與開漳聖王互斥樣式不干擾)——
//   台南鄭氏家廟(1663 鄭經建,又稱鄭成功祖廟;清改家廟/1758 贖回,
//   內政部逐字)節點,與延平郡王祠分屬宗祠/官祀兩系;彌勒佛系統納入
//   (registry-first,一貫道系依 D14 暫不收,佛寺登記照收)。
// v6.8(2026-12-01,E4 歷史遺構擴充):遺構 3→6——通霄神社(1937,
//   戰後改忠烈祠並奉祀鄭成功,mainDeity 記現況延平郡王)/嘉義神社
//   (1915/1943,現射日塔,mainDeity 記原祀天照大神)/台北西本願寺
//   (1901 淨土真宗臺灣別院,鐘樓/樹心會館古蹟,mainDeity 記本尊
//   阿彌陀佛);高雄神社(1929 壽山)座標未公開俟補;獨立歷史層
//   圖層俟遺構 ≥10(現 6)。
// v6.12(2026-12-01,日治佛教法脈):基隆靈泉禪寺(月眉山派本山,
//   日治四大法脈之一)收錄+兩條法脈邊——福州湧泉寺→靈泉(1903,
//   善智/妙密渡台宣教、性進法師取名,閩刹法脈渡台)、靈泉→台南
//   法華寺(1914,善慧上人兼任住持,法脈南傳跨島鏈);四大法脈其餘
//   (觀音山凌雲禪寺/苗栗法雲寺/大岡山超峰寺)俟座標查證續收。
// v6.19(2026-12-01,五顯大帝):五顯大帝系統納入註冊表(歸類 N 筆,
//   第 43 系統)——宋代婺源五顯廟起源,火神華光馬天君;台灣紀錄歧異
//   (與五福大帝/五瘟使者名稱互涉),registry-only 不畫邊。
// v6.18(2026-12-01,道教神系):三清道祖系統納入註冊表(歸類 32 筆,
//   第 41 系統)——宜蘭道教總廟三清宮(1971 陳進東發起,道教會指定
//   總廟;現代機構型,不畫邊);張天師系統納入(歸類 28 筆,第 42 系統;
//   1949 年 63 代天師張恩溥攜劍印來台——宗教權威實體轉移之獨特模式,
//   節點俟座標查證)。
// v6.17(2026-12-01,蘇府千歲):蘇府千歲系統納入註冊表(歸類 59 筆,第 40
//   系統)——鹿港奉天宮(1684 神柴漂流,蘇府大二三王爺開基祖廟)+艋舺
//   金門館(1786 福康安水師護軍,金門伍德宮分香,確定邊);源流二說並存
//   (①神柴漂流 ②金門伍德宮),兩廟各據一說,如實記錄。
// v6.16(2026-12-01,慚愧祖師+文昌帝君):慚愧祖師系統納入註冊表(歸類
//   29 筆,第 38 系統)——廣東梅縣陰那山靈光寺→溪頭龍山廟(康熙年間
//   陳春攜神像渡台,廣東客家源流——圖上首條客家分香邊;originGroup
//   客家);文昌帝君系統納入(歸類 27 筆,第 39 系統)——台中文昌公廟
//   (1797 歲貢曾玉音倡建,官祀文教型,不畫邊);「祖師公」別名歸清水
//   祖師系,慚愧祖師樣式不含「清水」字樣互不干擾。
// v6.15(2026-12-01,王爺續批):五福大帝系統納入註冊表(歸類 29 筆)——
//   福州白龍庵→臺南元和宮白龍庵(福州官兵思鄉迎奉,維基逐字,確定;
//   官兵官建起源之罕例,日治拆毀併元和宮;什家將台灣起源廟,陣法流傳
//   東港/嘉義);五年千歲系統納入(歸類 26 筆)——泉州府城→馬鳴山鎮安宮
//   (1625 陳姓結村,香火過程無載標待查;2019 大科國家重要民俗);
//   延平郡王樣式補「鄭成功」(歸類 75→98)。originGroup 新增「福州」
//   首例(福州官兵,區別於泉漳客移民)。
// v6.14(2026-12-01,城隍系統):城隍爺納入註冊表(歸類 101 筆)——
//   臺灣府城隍廟(1669 承天府城隍廟,臺灣最早官建,國定古蹟)/新竹都城隍廟
//   (1748,1891 晉封威靈公都城隍,全臺位階最高)/台北霞海城隍廟(1821 同安
//   人攜神尊渡台→1853 頂下郊拚遷大稻埕→1856 建廟,originGroup 泉州);
//   邊 id 87 同安→霞海分香(1821,內政部逐字);府城隍/都城隍屬官祀
//   官建體系,無廟際香火鏈不畫邊。
// v6.13(2026-12-01,四大法脈補齊):凌雲禪寺(1909,觀音山派/臨濟宗
//   妙心寺派,千手千眼觀音)/大湖法雲禪寺(1913,法雲寺派,覺力/
//   妙果)/超峰寺(1731 草庵起家,1905 義敏/永定開大崗山派)全數
//   上圖——日治四大法脈完成;福州湧泉寺→法雲禪寺(1913)第三條
//   湧泉法脈渡台邊;凌雲/超峰沿革未載鼓山或開元寺淵源,誠實不畫邊。
// 二輪補查(2026-08-31):礁溪協天廟→頭城關帝廟(分香+謁祖,蘭博出處);行天宮源流
//   二說(覺修宮/協天廟)以兩邊並存標存爭議;新竹天公壇承清末金闕殿系統(1909 合祀,
//   總督府檔案);鹿港地藏王廟改採泉州對渡移民敘事(張志相2015 考證,四川天竺尊巖
//   說時序不合)。
//
// 欄位說明:
//   deity:            神明系統(與 temples.mainDeity 對應,外部源頭亦標註系統名)
//   fromTempleId:     起點廟宇(本資料集內的 temple id)——與 fromExternalName 恰好擇一
//   fromExternalName: 起點為外部節點(中國祖廟、已消失古廟、歷史事件主體等)
//   toTempleId:       終點廟宇(必須存在於 temples)
//   relation:         "分香" | "謁祖進香" | "割火" | "遶境" | "承繼" | "法脈" | "輪祀"
//   year:             事實年份(數字)或不詳(null)
//   status:           "確定" | "存爭議" | "待查"
//   source:           出處(策展原則:每筆源流都應可查證;「待補」者表示待填具體文獻)
//   evidenceUrl:      可查證連結(廟方官網/政府文化資產網;可缺)
//
// 驗證:node tools/validate-data.js

const lineages = [
  {
    id: 1,
    deity: "媽祖",
    fromExternalName: "湄洲媽祖祖廟(中國福建莆田)",
    toTempleId: 25,
    relation: "分香",
    year: null,
    status: "待查",
    note: "明萬曆年間澎湖已有天妃宮(俗稱媽祖宮);萬曆32年(1604)沈有容諭退荷軍碑為最早可靠史料,經考據為全台第一座媽祖廟",
    source: "內政部臺灣宗教文化地圖(澎湖天后宮,國定古蹟);澎湖縣政府文化局《2010澎湖縣文化資產手冊》",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=22"
  },
  {
    id: 2,
    deity: "媽祖",
    fromExternalName: "湄洲媽祖祖廟(中國福建莆田)",
    toTempleId: 3,
    relation: "分香",
    year: 1694,
    status: "確定",
    note: "康熙33年樹璧和尚自湄洲朝天閣恭請媽祖神像至笨港建廟",
    source: "北港朝天宮沿革",
    evidenceUrl: "https://www.matsu.org.tw"
  },
  {
    id: 3,
    deity: "媽祖",
    fromExternalName: "湄洲媽祖祖廟(中國福建莆田)",
    toTempleId: 9,
    relation: "分香",
    year: 1684,
    status: "存爭議",
    note: "1684年官建為確定史實;媽祖神像源流採施琅自湄洲奉迎說(依廟方沿革),學界另有考證",
    source: "台南大天后宮官網沿革(康熙年間);官網另刊蔣維錟〈臺南大天后宮淵源新考〉修正施琅改建說",
    evidenceUrl: "https://www.gtainanmazu.org.tw/?act=menuinfo&ml_id=20211026006"
  },
  {
    id: 4,
    deity: "媽祖",
    fromExternalName: "鄭成功艦隊隨軍媽祖(相傳自湄洲分香)",
    toTempleId: 10,
    relation: "分香",
    year: 1661,
    status: "存爭議",
    note: "相傳1661年鄭成功艦隊媽祖於鹿耳門登陸;鹿耳門天后宮與土城正統聖母廟均主張承繼此源流",
    source: "鹿耳門天后宮沿革",
    evidenceUrl: "http://www.luerhmen.org.tw"
  },
  {
    id: 5,
    deity: "媽祖",
    fromExternalName: "笨港天后宮(清康熙年間建,今已不存)",
    toTempleId: 4,
    relation: "承繼",
    year: 1811,
    status: "存爭議",
    note: "嘉慶年間笨港天后宮因水患遷建;奉天宮沿革稱嘉慶16年(1811)王得祿倡建落成,文化資產登錄資料採嘉慶23年(1818)現址再建說。北港朝天宮與新港奉天宮各自主張承繼笨港香火",
    source: "新港奉天宮官網歷史沿革;文化部文化資產網(新港奉天宮,縣定古蹟)",
    evidenceUrl: "https://www.hsinkangmazu.org.tw/?act=menuinfo&ml_id=20231221002"
  },
  {
    id: 6,
    deity: "媽祖",
    fromTempleId: 3,
    toTempleId: 1,
    relation: "分香",
    year: null,
    status: "存爭議",
    note: "鎮瀾宮源流有「北港分香說」與1987年湄洲直航謁祖後的「湄洲直分香說」之爭",
    source: "大甲鎮瀾宮沿革與歷年媒體報導(1987 湄洲直航謁祖)",
    evidenceUrl: "http://www.dajiamazu.org.tw"
  },
  {
    id: 7,
    deity: "媽祖",
    fromTempleId: 2,
    toTempleId: 3,
    relation: "謁祖進香",
    year: null,
    status: "確定",
    note: "白沙屯媽祖徒步進香每年往返北港朝天宮,路線與日程由媽祖旨意決定",
    source: "白沙屯拱天宮沿革;文化部文化資產「白沙屯媽祖進香」(國家重要民俗,2010 登錄)",
    evidenceUrl: "https://nchdb.boch.gov.tw/assets/overview/folklore/20100618000007"
  },
  {
    id: 8,
    deity: "媽祖",
    fromTempleId: 1,
    toTempleId: 3,
    relation: "謁祖進香",
    year: null,
    status: "確定",
    note: "1988年以前大甲媽祖進香目的地為北港朝天宮(「媽祖回娘家」);1988年起改往新港奉天宮",
    source: "大甲鎮瀾宮沿革(1988 年前進香北港)",
    evidenceUrl: "http://www.dajiamazu.org.tw"
  },
  {
    id: 9,
    deity: "媽祖",
    fromTempleId: 1,
    toTempleId: 4,
    relation: "遶境",
    year: 1988,
    status: "確定",
    note: "大甲媽祖遶境進香(九天八夜)自1988年起以新港奉天宮為目的地",
    source: "大甲鎮瀾宮沿革;文化部文化資產「大甲媽祖遶境進香」(國家重要民俗,2008 登錄)",
    evidenceUrl: "https://nchdb.boch.gov.tw/assets/overview/folklore/20080704000002"
  },
  {
    id: 10,
    deity: "媽祖",
    fromExternalName: "湄洲媽祖祖廟(中國福建莆田)",
    toTempleId: 5,
    relation: "分香",
    year: null,
    status: "待查",
    note: "鹿港天后宮(舊祖宮)沿革稱創建於明末,康熙22年(1683)施琅征台所奉湄洲開基媽祖留鎮鹿港,自稱台灣唯一奉祀湄洲祖廟開基媽祖神尊的廟宇;源流說法多種,待考",
    source: "鹿港天后宮官網歷史沿革",
    evidenceUrl: "https://www.lugangmazu.org/history/"
  },
  {
    id: 11,
    deity: "觀音菩薩",
    fromExternalName: "安海龍山寺(中國福建晉江)",
    toTempleId: 21,
    relation: "分香",
    year: 1738,
    status: "確定",
    note: "泉州晉江移民自安海龍山寺迎請觀音佛祖來艋舺建寺(廟史沿革記載)",
    source: "艋舺龍山寺沿革",
    evidenceUrl: "http://www.lungshan.org.tw"
  },
  {
    id: 12,
    deity: "觀音菩薩",
    fromExternalName: "安海龍山寺(中國福建晉江)",
    toTempleId: 29,
    relation: "分香",
    year: null,
    status: "確定",
    note: "台灣諸龍山寺多溯源自安海龍山寺;鹿港龍山寺前身一說1653年肇善禪師創建於鹿仔港舊河道邊,乾隆51年(1786)泉州人陳邦光倡議遷建現址",
    source: "內政部臺灣宗教文化地圖(鹿港龍山寺,國定古蹟);文化部文化資產網",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=10"
  },
  {
    id: 13,
    deity: "觀音菩薩",
    fromExternalName: "安海龍山寺(中國福建晉江)",
    toTempleId: 30,
    relation: "分香",
    year: null,
    status: "待查",
    note: "相傳泉州移民攜安海龍山寺觀音香火渡台,掛於古井石榴樹顯靈而建寺;官網自述創建年代缺乏正式考證(康熙末年/乾隆初年二說,寺方自認康熙年間)",
    source: "鳳山龍山寺官網歷史沿革;文化部文化資產網(國定古蹟)",
    evidenceUrl: "https://www.longshansi.org.tw/?act=menuinfo&ml_id=20211207002"
  },
  {
    id: 14,
    deity: "關聖帝君",
    fromExternalName: "泉州塗門關帝廟(今通淮關岳廟,中國福建)",
    toTempleId: 26,
    relation: "分香",
    year: null,
    status: "待查",
    note: "相傳明鄭時期鄭成功部將自泉州塗門關帝廟奉請二關聖帝君神像來台,明永曆23年(1669)於承天府西定坊建廟,廟前港口因而得名關帝港",
    source: "內政部臺灣宗教文化地圖(開基武廟)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=241"
  },
  {
    id: 15,
    deity: "關聖帝君",
    fromExternalName: "荊州關羽祠(中國湖北)",
    toTempleId: 16,
    relation: "分香",
    year: null,
    status: "存爭議",
    note: "祀典武廟前身為明永曆19年(1665)寧靖王府一元子園關帝廳;廟方稱鎮殿『開基二關帝』為寧靖王自荊州關羽祠奉請渡台,另有源於福建東山關帝廟之說",
    source: "祀典武廟官網武廟歷史/祭祀神祇頁(荊州說);中國《福建日報》等文獻採東山分靈說",
    evidenceUrl: "https://www.twsdwumiao.org.tw/?act=menuinfo&ml_id=20210514003"
  },
  {
    id: 16,
    deity: "關聖帝君",
    fromExternalName: "東山關帝廟(中國福建漳州)",
    toTempleId: 32,
    relation: "分香",
    year: 1781,
    status: "確定",
    note: "開基『老二帝』相傳清乾隆46年(1781)林應獅等自福建銅山(東山)關帝廟分靈,經廈門渡海於滬尾登岸,越草嶺古道入噶瑪蘭;嘉慶9年(1804)建廟。1991年起組團赴東山祖廟謁祖",
    source: "礁溪協天廟官網緣起沿革;國家文化記憶庫(宜蘭縣政府文化局)",
    evidenceUrl: "https://www.sttemple.org/index/index-04-1.htm"
  },
  {
    id: 17,
    deity: "關聖帝君",
    fromExternalName: "澎湖紅毛城武聖廟(紅木埕武聖廟)",
    toTempleId: 33,
    relation: "分香",
    year: 1921,
    status: "確定",
    note: "民國10年(1921)關聖帝君聖誕,高雄信眾決議奉請澎湖紅毛城武聖廟神尊來台值年輪祀,後立武聖殿,1956年文武合祀成今貌;紅毛城武聖廟本身相傳為明鄭銅山水寨官兵自銅山(東山)分靈",
    source: "高雄文武聖殿官網;高雄市立歷史博物館「高雄小故事」",
    evidenceUrl: "https://www.kwwt.org.tw/"
  },
  {
    id: 18,
    deity: "關聖帝君",
    fromExternalName: "覺修宮(台北市)",
    toTempleId: 15,
    relation: "分香",
    year: 1943,
    status: "待查",
    note: "1943年空真子師父等於台北永樂町設「行天堂」,敬奉相傳由覺修宮分靈而來的五恩主(以關聖帝君為首),為行天宮淵源之始;行天宮官網沿革頁未明載覺修宮分靈一事",
    source: "維基百科行天宮條目(引行天宮出版品《行天之道》);行天宮官網沿革頁",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E8%A1%8C%E5%A4%A9%E5%AE%AE"
  },
  {
    id: 19,
    deity: "玉皇大帝",
    fromExternalName: "同安縣祖廟(廟名未載,中國福建泉州)",
    toTempleId: 34,
    relation: "分香",
    year: 1803,
    status: "確定",
    note: "嘉慶8年(1803)先民何聲良自泉州府同安縣祖廟恭請玉皇上帝香火來台,嘉慶10年(1805)大肚中堡五十三庄共建玉皇殿",
    source: "沙鹿玉皇殿官網沿革;臺中市沙鹿區公所寺廟沿革",
    evidenceUrl: "https://www.yuhuang.tw/about/history.html"
  },
  {
    id: 20,
    deity: "玉皇大帝",
    fromExternalName: "泉州府城(漳泉渡台香火源,中國福建)",
    toTempleId: 28,
    relation: "分香",
    year: null,
    status: "待查",
    note: "官網沿革(引《臺灣地名辭書》卷廿一)稱明末漳泉人士恭請玉皇上帝香火與玉皇四太子神像渡台,肇於荷據、建於明鄭,安奉尖山頂;建廟年代另有一說1670年",
    source: "開基玉皇宮官網沿革(引《臺灣地名辭書》)",
    evidenceUrl: "https://jadeemperor.armsdatasolution.com/history"
  },
  {
    id: 21,
    deity: "玉皇大帝",
    fromExternalName: "泉州府城(漳泉渡台香火源,中國福建)",
    toTempleId: 35,
    relation: "分香",
    year: 1763,
    status: "待查",
    note: "乾隆28年(1763)溫陵(泉州晉江)移民集資共建元清觀,前身為神明會;建廟史實依國定古蹟登錄沿革,香火渡台細節未載",
    source: "文化部國家文化資產網(彰化元清觀沿革)",
    evidenceUrl: "https://nchdb.boch.gov.tw/assets/overview/monument/19850819000063"
  },
  {
    id: 22,
    deity: "地藏菩薩",
    fromExternalName: "九華山(地藏菩薩道場,中國安徽)",
    toTempleId: 37,
    relation: "分香",
    year: null,
    status: "待查",
    note: "康熙55年(1716)北路營守備游崇功募建邑厲壇(《諸羅縣志》);金身相傳明末自安徽九華山輾轉隨鄭成功護持來台(嘉義市記憶庫載,據傳性質);1946年起「過爐」民俗",
    source: "九華山地藏庵官網沿革(引《諸羅縣志》);嘉義市記憶庫",
    evidenceUrl: "https://cydza1717.org.tw/about"
  },
  {
    id: 23,
    deity: "阿彌陀佛",
    fromExternalName: "蘇州靈巖山寺(印光大師道場,中國江蘇)",
    toTempleId: 39,
    relation: "法脈",
    year: 1950,
    status: "確定",
    note: "雪公李炳南1930年代通信皈依淨土宗十三祖印光大師(賜法名德明),1933年於蘇州報國寺面謁;1950年與諸居士創台中市佛教蓮社,社歌「接統靈巖十三葉,蓮花一瓣分臺中」。印光晚年駐錫靈巖山寺,靈巖為此法系象徵",
    source: "闞正宗《1949年之後台灣佛教的區域性格》(2002,台灣佛教數位博物館);《佛教圖書館館刊》48期;台中市佛教蓮社官網",
    evidenceUrl: "http://buddhistinformatics.dila.edu.tw/taiwanbuddhism/formosa/people/4-li-bingnan.html"
  },
  {
    id: 24,
    deity: "阿彌陀佛",
    fromExternalName: "承天禪寺(新北土城,廣欽老和尚道場)",
    toTempleId: 40,
    relation: "法脈",
    year: 1981,
    status: "確定",
    note: "廣欽老和尚(1892-1986)1927年於泉州承天寺披剃,1947年渡台,1955年起闢建土城承天禪寺並命名「清源山承天禪寺」遙念祖庭;1980年底囑弟子傳聞法師南下尋地,1981年於六龜興建妙通寺,1984年移錫於此並圓寂",
    source: "妙通寺官網《廣欽老和尚生平》;承天禪寺官網",
    evidenceUrl: "https://www.twmtt.org/article_detail/54"
  },
  {
    id: 25,
    deity: "阿彌陀佛",
    fromExternalName: "知恩院(日本淨土宗大本山,京都)",
    toTempleId: 42,
    relation: "法脈",
    year: 1929,
    status: "確定",
    note: "1929年日本淨土宗知恩院派僧人世良義成、田村智學創「淨土宗台北開教院」(善導寺前身),為日治時期淨土宗在台布教中心;1948年交李子寬居士,1954年核定今名",
    source: "台北善導寺官網沿革;維基百科善導寺條目",
    evidenceUrl: "https://www.shandaotemple.org.tw/sd2.htm"
  },
  {
    id: 26,
    deity: "齋教",
    fromExternalName: "福建(齋教諸派渡台源,中國)",
    toTempleId: 43,
    relation: "法脈",
    year: 1861,
    status: "確定",
    note: "先天派(萬全堂系)咸豐年間傳台:林金祖指派黃昌成自福建來台,1861年建報恩堂,為先天派在台祖堂",
    source: "內政部臺灣宗教文化地圖(臺南報恩堂);維基百科齋教條",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=98"
  },
  {
    id: 27,
    deity: "齋教",
    fromTempleId: 43,
    toTempleId: 44,
    relation: "分香",
    year: 1879,
    status: "確定",
    note: "光緒5年(1879)先天派齋友黃昌泰、葉昌貞、古昌端等創建擇賢堂,為報恩堂分堂;捐款者多為美濃六堆客家人",
    source: "內政部臺灣宗教文化地圖(臺南擇賢堂)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=97"
  },
  {
    id: 28,
    deity: "齋教",
    fromExternalName: "福建(齋教諸派渡台源,中國)",
    toTempleId: 45,
    relation: "法脈",
    year: 1750,
    status: "確定",
    note: "金幢派翁永峰系;乾隆15年(1750)鍾、翁、吳、劉四位齋友自福建來台傳教,籌資二千銀元共建西華堂,全台唯一金幢派翁公支派齋堂",
    source: "內政部臺灣宗教文化地圖(臺南西華堂)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=96"
  },
  {
    id: 29,
    deity: "齋教",
    fromExternalName: "福建(齋教諸派渡台源,中國)",
    toTempleId: 46,
    relation: "法脈",
    year: 1837,
    status: "確定",
    note: "龍華派漢陽堂系;道光17年(1837)謝普爵等五人發起創建德化堂,謝普爵與其師盧普濤同闡齋教",
    source: "文化部國家文化資產網(臺南德化堂沿革)",
    evidenceUrl: "https://nchdb.boch.gov.tw/assets/overview/monument/19851127000051"
  },
  {
    id: 30,
    deity: "齋教",
    fromExternalName: "福建(齋教諸派渡台源,中國)",
    toTempleId: 47,
    relation: "法脈",
    year: null,
    status: "待查",
    note: "一說乾隆30年(1765)龍華派齋友建於安平,為漢陽堂在台最早據點;僅見維基齋教條(引張崑振《台灣的老齋堂》)",
    source: "維基百科齋教條(引張崑振《台灣的老齋堂》,2003)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E9%BD%8B%E6%95%99"
  },
  {
    id: 31,
    deity: "齋教",
    fromExternalName: "福建(齋教諸派渡台源,中國)",
    toTempleId: 48,
    relation: "法脈",
    year: null,
    status: "待查",
    note: "一說乾隆年間金幢派樹德堂弟子來台南佈教所建慎德堂,有全台最早齋堂之稱;僅見維基齋教條,年代無確證",
    source: "維基百科齋教條(引張崑振《台灣的老齋堂》,2003)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E9%BD%8B%E6%95%99"
  },
  {
    id: 32,
    deity: "文武大眾爺",
    fromTempleId: 31,
    toTempleId: 49,
    relation: "分香",
    year: 1912,
    status: "確定",
    note: "民國元年(1912)自新莊地藏庵分靈文武大眾爺至蘆洲;維基另載1934年擴建時自新莊地藏庵、八里大眾廟迎香火(兩說並陳)。新莊地藏庵兼祀地藏與文武大眾爺,此邊屬大眾爺系統",
    source: "蘆洲區公所名勝古蹟頁;維基百科",
    evidenceUrl: "https://www.luzhou.ntpc.gov.tw/home.jsp?id=8b767bd17dc29316"
  },
  {
    id: 33,
    deity: "阿彌陀佛",
    fromExternalName: "蘇州靈巖山寺(印光大師道場,中國江蘇)",
    toTempleId: 50,
    relation: "法脈",
    year: 1984,
    status: "待查",
    note: "妙蓮法師1941年受戒後於蘇州靈巖山寺參學,1949年赴香港閉關,1984年於埔里創台灣靈巖山寺,「頗有大陸靈巖山寺印祖之遺風」;屬宗風承繼,非剃度或皈依之直接師承",
    source: "台灣佛教數位博物館《妙蓮法師》(資料源:靈巖山寺全球資訊網)",
    evidenceUrl: "https://dlbs.liberal.ntu.edu.tw/museum/formosa/people/1-miao-lian.html"
  },
  {
    id: 34,
    deity: "關聖帝君",
    fromTempleId: 32,
    toTempleId: 51,
    relation: "分香",
    year: null,
    status: "確定",
    note: "頭城關帝廟開基二帝君由礁溪協天廟分靈;老二帝及關平太子、周倉將軍三尊以蘇澳山區樟木雕製;大正6年(1917)設廟(分靈確切年代未載)",
    source: "蘭陽博物館電子報138期〈頭城寺廟分論-關帝廟〉(節錄自陳進傳等《人與神共構:頭城的寺廟信仰》)",
    evidenceUrl: "https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/Page1760000891313/"
  },
  {
    id: 35,
    deity: "關聖帝君",
    fromTempleId: 51,
    toTempleId: 32,
    relation: "謁祖進香",
    year: null,
    status: "確定",
    note: "頭城關帝廟每年正月11日回礁溪協天廟祖廟謁祖過火",
    source: "蘭陽博物館電子報138期〈頭城寺廟分論-關帝廟〉(節錄自陳進傳等《人與神共構:頭城的寺廟信仰》)",
    evidenceUrl: "https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/Page1760000891313/"
  },
  {
    id: 36,
    deity: "關聖帝君",
    fromTempleId: 32,
    toTempleId: 15,
    relation: "分香",
    year: 1943,
    status: "存爭議",
    note: "行天宮源流二說並存:行天宮系統自述1943年覺修宮分靈五恩主(見另一邊);媒體與協天廟側記載稱行天宮承協天廟香火(維基協天廟條「或說」,PeoPo報導)。行天宮官網沿革頁未載協天廟",
    source: "維基百科礁溪協天廟條;PeoPo公民新聞(2020)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E7%A4%81%E6%BA%AA%E5%8D%94%E5%A4%A9%E5%BB%9F"
  },
  {
    id: 37,
    deity: "玉皇大帝",
    fromExternalName: "清末東門天公壇(新竹,1909年拆除)",
    toTempleId: 36,
    relation: "承繼",
    year: 1909,
    status: "確定",
    note: "明治42年(1909)新竹市區改正,東門天公壇奉令拆除,神體合祀於客雅庄金闕殿(今新竹天公壇前身);清末新竹原有兩座天公廟,今廟承金闕殿系統",
    source: "《臺灣總督府公文類纂》V01572/A018(溫國良編譯,臺灣文獻館2008),轉引自維基百科新竹天公壇條",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E6%96%B0%E7%AB%B9%E5%A4%A9%E5%85%AC%E5%A3%87"
  },
  {
    id: 38,
    deity: "地藏菩薩",
    fromExternalName: "泉州府城(漳泉渡台香火源,中國福建)",
    toTempleId: 38,
    relation: "分香",
    year: null,
    status: "待查",
    note: "乾隆49年(1784)鹿港與泉州蚶江對渡後,漢人入居請來地藏王菩薩(文資調查沿革);廟存咸豐甲寅石爐為泉州石獅鋪錦黃姓移民所贈;惟「分香自泉州某地藏道場」查無文獻,「四川天竺尊巖」說時序與學界考證不合",
    source: "文化部國家文化資產網(鹿港地藏王廟沿革,2022調查);張志相〈從地藏信仰源流看鹿港地藏王廟創建沿革與祀神〉(2015)",
    evidenceUrl: "https://nchdb.boch.gov.tw/assets/overview/monument/19851127000023"
  },
  {
    id: 39,
    deity: "關聖帝君",
    fromTempleId: 32,
    toTempleId: 52,
    relation: "分香",
    year: null,
    status: "待查",
    note: "九份明聖宮主祀協天大帝(關聖帝君),金尊分靈自礁溪協天廟,廟史逾七十六年;九份礦業山城的信仰中心",
    source: "維基百科九份明聖宮條;寺廟巡禮(老大的部落格)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E4%B9%9D%E4%BB%BD%E6%98%8E%E8%81%96%E5%AE%AE"
  },
  {
    id: 40,
    deity: "關聖帝君",
    fromTempleId: 32,
    toTempleId: 53,
    relation: "分香",
    year: null,
    status: "待查",
    note: "戰後協天廟鸞生系統北傳之一:柯金生至台北青潭創建明聖宮(前身誘義堂,一說1946年);今主祀謝映登仙翁、併祀關聖帝君",
    source: "維基百科礁溪協天廟條;udn部落格(前身誘義堂1946之說)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E7%A4%81%E6%BA%AA%E5%8D%94%E5%A4%A9%E5%BB%9F"
  },
  {
    id: 41,
    deity: "五府千歲",
    fromExternalName: "泉郡富美宮(中國福建泉州)",
    toTempleId: 12,
    relation: "分香",
    year: null,
    status: "待查",
    note: "廟方沿革稱明崇禎年間泉邑啟建王醮,晉江縣富美宮李、池、吳三尊千歲隨王船東巡,航靠蔴荳港,先民立地築茅奉祀;永曆16年(1662)改建磚造神殿(王船渡台為相傳性質)",
    source: "麻豆代天府官網沿革",
    evidenceUrl: "https://www.5god.com.tw/11.html"
  },
  {
    id: 42,
    deity: "五府千歲",
    fromExternalName: "五府千歲王船(相傳漂至南鯤鯓沙汕)",
    toTempleId: 11,
    relation: "分香",
    year: null,
    status: "待查",
    note: "相傳明末王船漂至南鯤鯓海邊沙汕,船上供奉李、池、吳、朱、范五府千歲;康熙初年建廟,嘉慶22年(1817)遷建槺榔山現址",
    source: "內政部臺灣宗教文化地圖;文化部國家文化資產網(國定古蹟沿革)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/landscape/1_0011.aspx?i=73"
  },
  {
    id: 43,
    deity: "五府千歲",
    fromTempleId: 11,
    toTempleId: 55,
    relation: "分香",
    year: 1949,
    status: "待查",
    note: "民國38年(1949)旅居哈瑪星的北門郡移民募款建廟,奉祀自家鄉南鯤鯓代天府分靈之五府千歲(並祀蚵寮保安宮池府千歲等);現為高雄市市定古蹟",
    source: "維基百科哈瑪星代天宮條",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E5%93%88%E7%91%AA%E6%98%9F%E4%BB%A3%E5%A4%A9%E5%AE%AE"
  },
  {
    id: 44,
    deity: "五府千歲",
    fromTempleId: 11,
    toTempleId: 56,
    relation: "分香",
    year: 1795,
    status: "確定",
    note: "白砂崙萬福宮創建於乾隆60年(1795),區公所沿革明載「奉祀主神為五府千歲,源自南鯤鯓代天府」,並具列五王名諱",
    source: "高雄市茄萣區公所寺廟介紹(萬福宮)",
    evidenceUrl: "https://cieding.kcg.gov.tw/cp.aspx?n=D8098ECCC18BED49"
  },
  {
    id: 45,
    deity: "池府千歲",
    fromTempleId: 11,
    toTempleId: 58,
    relation: "分香",
    year: 1786,
    status: "確定",
    note: "南鯤鯓代天府諸分靈廟中最早者:乾隆51年(1786)分香池府千歲,嘉慶5年(1800)興築碧湖宮並增祀成五府;由此再分靈遍及高雄地區",
    source: "南鯤鯓代天府官網「出巡與分靈_大湖香宿蕭壢」",
    evidenceUrl: "https://nkstemple.org.tw/2012_web/2012_web_B2_5.htm"
  },
  {
    id: 46,
    deity: "池府千歲",
    fromTempleId: 58,
    toTempleId: 11,
    relation: "謁祖進香",
    year: null,
    status: "確定",
    note: "碧湖宮每年三月十五集合轄域分靈廟組逾萬人進香團回南鯤鯓謁祖,翌日步行北上夜宿蕭壢(今佳里),有「大湖香宿蕭壢」之諺;日治時期斷香,1987年恢復",
    source: "南鯤鯓代天府官網「出巡與分靈_大湖香宿蕭壢」",
    evidenceUrl: "https://nkstemple.org.tw/2012_web/2012_web_B2_5.htm"
  },
  {
    id: 47,
    deity: "五府千歲",
    fromTempleId: 57,
    toTempleId: 11,
    relation: "謁祖進香",
    year: null,
    status: "確定",
    note: "麻豆迎香祭:清初麻豆遭瘟,庄民至南鯤鯓迎李池吳三王遊境除瘟,從此每歲三月末日迎王,先駐駕海埔(「王爺埔」)一夜;1956年前後中斷,1987年海埔池王府建廟時恢復",
    source: "南鯤鯓代天府官網「出巡與分靈_麻豆迎香祭」;維基百科海埔池王府條",
    evidenceUrl: "https://nkstemple.org.tw/2012_web/2012_web_B2_2.htm"
  },
  {
    id: 48,
    deity: "清水祖師",
    fromExternalName: "安溪清水巖(清水祖師祖庭,中國福建泉州)",
    toTempleId: 59,
    relation: "分香",
    year: 1787,
    status: "確定",
    note: "乾隆52年(1787)安溪移民建艋舺清水巖(1790落成),清水祖師自福建原籍的清水本巖分靈而來;直轄市定古蹟、「臺北三大廟門」之一",
    source: "內政部臺灣宗教文化地圖(艋舺清水巖);文化部國家文化資產網",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=12"
  },
  {
    id: 49,
    deity: "清水祖師",
    fromExternalName: "安溪清水巖(清水祖師祖庭,中國福建泉州)",
    toTempleId: 61,
    relation: "分香",
    year: 1769,
    status: "確定",
    note: "安溪移民興建三峽長福巖(1767動工、1769落成),祖師自安溪清水巖迎來;1947年起李梅樹主持重建;直轄市定古蹟",
    source: "內政部臺灣宗教文化地圖(三峽長福巖);維基百科",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/landscape/1_0011.aspx?i=17"
  },
  {
    id: 50,
    deity: "清水祖師",
    fromExternalName: "安溪清水巖(清水祖師祖庭,中國福建泉州)",
    toTempleId: 60,
    relation: "分香",
    year: null,
    status: "存爭議",
    note: "淡水清水巖「蓬萊老祖」相傳清道光年間來台(新北古蹟博物館),維基另作咸豐年間僧人攜來,官網記神尊出自安溪清水巖鬼湖洞——渡台年代與途徑各源不一;中法戰爭退法軍獲頌「功資拯濟」",
    source: "新北市立淡水古蹟博物館;文化部國家文化資產網(新北市民俗登錄);維基百科",
    evidenceUrl: "https://nchdb.boch.gov.tw/assets/overview/folklore/20130130000002"
  },
  {
    id: 51,
    deity: "清水祖師",
    fromTempleId: 59,
    toTempleId: 60,
    relation: "輪祀",
    year: null,
    status: "確定",
    note: "艋舺與淡水輪祀同一尊蓬萊老祖:農曆單月駐艋舺、雙月駐淡水;同治6年(1867)史料已有「祖師公艋淡一體」之載,1884年中法戰爭後立約之說;落鼻顯兆傳說由艋舺開始;登錄新北市民俗",
    source: "內政部臺灣宗教文化地圖;文化部國家文化資產網(新北市民俗登錄理由)",
    evidenceUrl: "https://nchdb.boch.gov.tw/assets/overview/folklore/20130130000002"
  },
  {
    id: 52,
    deity: "清水祖師",
    fromExternalName: "安溪清水巖(清水祖師祖庭,中國福建泉州)",
    toTempleId: 62,
    relation: "分香",
    year: null,
    status: "存爭議",
    note: "四鯤鯓龍山寺明鄭時期創建,相傳全台最早主奉清水祖師之廟;祖師隨鄭軍泉州安溪軍民自安溪清水巖迎來;確切年份各源不一(1661/1662/1665)",
    source: "四鯤鯓龍山寺官網;福建日報;維基百科",
    evidenceUrl: "https://www.062620592.com.tw/1.html"
  },
  {
    id: 53,
    deity: "清水祖師",
    fromExternalName: "安溪清水巖(清水祖師祖庭,中國福建泉州)",
    toTempleId: 63,
    relation: "分香",
    year: null,
    status: "待查",
    note: "友蚋礦業聚落安溪移民後裔集資建廟(1957興建、1962成廟、1987重建),主祀清水祖師(烏面/落鼻祖師);分靈途徑未載",
    source: "國家文化記憶庫(友蚋清水岩祖師廟)",
    evidenceUrl: "https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Place&id=259171"
  },
  {
    id: 54,
    deity: "玄天上帝",
    fromExternalName: "武當山天柱峰金殿(玄天上帝道場,中國湖北)",
    toTempleId: 64,
    relation: "分香",
    year: 1657,
    status: "待查",
    note: "受天宮官網聖蹟源流稱明永曆11年(1657)福建漳浦移民攜玄天上帝香火(神符)渡臺(引1934年日方出版品);道光26年(1846)赴武當山祖廟割香,內殿設「武當英靈」石爐(廟方傳說+日治文獻性質)",
    source: "受天宮官網聖蹟源流頁",
    evidenceUrl: "https://www.shoutian.org.tw/?act=menuinfo&ml_id=20211129020"
  },
  {
    id: 55,
    deity: "玄天上帝",
    fromTempleId: 64,
    toTempleId: 66,
    relation: "分香",
    year: null,
    status: "待查",
    note: "日治時期阿里山林業工人自松柏嶺受天宮迎香火奉祀;1945年建廟、1948年落成(初名受森宮),1955年改名受鎮宮",
    source: "維基百科阿里山受鎮宮條(引廟方沿革)",
    evidenceUrl: "https://zh.wikipedia.org/zh-hant/%E9%98%BF%E9%87%8C%E5%B1%B1%E5%8F%97%E9%8E%AE%E5%AE%AE"
  },
  {
    id: 56,
    deity: "玄天上帝",
    fromTempleId: 64,
    toTempleId: 68,
    relation: "分香",
    year: null,
    status: "待查",
    note: "魚寮鎮南宮約1993-94年建廟,香火溯自松柏嶺受天宮,信徒組團回祖廟謁祖",
    source: "雲林縣政府旅遊網(魚寮鎮南宮);雲林新聞網",
    evidenceUrl: "https://tour.yunlin.gov.tw/main/modules/MySpace/index.php?xmlid=1037434"
  },
  {
    id: 57,
    deity: "蕭府王爺",
    fromExternalName: "泉郡富美宮(中國福建泉州)",
    toTempleId: 69,
    relation: "分香",
    year: 1877,
    status: "確定",
    note: "北斗富美舘蕭府王爺信仰源自泉州富美宮;蕭府王爺為西漢太子太傅蕭望之(非瘟神),人稱阿爺公,與富美宮當地信徒稱呼相同;台灣此系廟宇多冠「富美」之名以明淵源;光緒3年(1877)建廟,縣歷史建築",
    source: "內政部臺灣宗教文化地圖(北斗富美舘);文化部國家文化資產網(歷史建築)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=315"
  },
  {
    id: 58,
    deity: "朱府千歲",
    fromExternalName: "漳州府漳浦縣京仔社(中國福建)",
    toTempleId: 70,
    relation: "分香",
    year: null,
    status: "待查",
    note: "相傳明鄭天啟年間呂姓商人偕張、陳兩姓自漳浦縣京仔社恭請朱、李、池三府王爺渡台,於龍井麗水登陸(另說康熙40年漳州拓墾移民自唐山本廟恭請隨船);乾隆元年(1736)建廟,為全台朱李池三府開基祖廟(相傳性質)",
    source: "維基百科水裡港福順宮條(引廟方沿革)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E6%B0%B4%E8%A3%A1%E6%B8%AF%E7%A6%8F%E9%A0%86%E5%AE%AE"
  },
  {
    id: 59,
    deity: "蕭府王爺",
    fromExternalName: "泉郡富美宮(中國福建泉州)",
    toTempleId: 71,
    relation: "分香",
    year: null,
    status: "待查",
    note: "麥寮鄉公所觀光導覽載其王船傳說:清領初年大帆船懸「奉玉旨敕令代天巡狩泉郡富美宮蕭府代巡」大旗靠岸,蕭太傅自泉州富美宮奉旨鎮守公代寮,原祀保生大帝讓位(傳說性質,官方頁記載)",
    source: "麥寮鄉公所觀光導覽(光大寮聚寶宮);廟方沿革",
    evidenceUrl: "https://www.mlvillage.gov.tw/form/Details.aspx?Parser=2,9,54,,,,48"
  },
  {
    id: 60,
    deity: "蕭府王爺",
    fromExternalName: "泉郡富美宮(中國福建泉州)",
    toTempleId: 72,
    relation: "分香",
    year: null,
    status: "待查",
    note: "梧棲富美宮先民自泉州富美宮恭請蕭府王爺香火渡台;1982年建廟、1988年入火安座(渡台年代不詳)",
    source: "寺廟巡禮(引該宮印行《蕭府千歲簡介》)",
    evidenceUrl: "https://o927603252.pixnet.net/blog/posts/16099496015"
  },
  {
    id: 61,
    deity: "蕭府王爺",
    fromExternalName: "泉郡富美宮(中國福建泉州)",
    toTempleId: 73,
    relation: "分香",
    year: null,
    status: "待查",
    note: "白沙坑富美宮乾隆年間先民自福建祖宮富美宮祈求分靈,迎神像隨船渡台;現廟建於1987年,保有北巡參香儀式",
    source: "臺灣宗教與民俗文化平臺(白沙坑富美宮)",
    evidenceUrl: "https://trfc.tw/temple/TWN008068"
  },
  {
    id: 62,
    deity: "吳府千歲",
    fromExternalName: "泉州府城(漳泉渡台香火源,中國福建)",
    toTempleId: 74,
    relation: "分香",
    year: null,
    status: "待查",
    note: "鹿港護安宮神像相傳康熙51年(1712)泉州移民恭迎至鹿港溪畔,乾隆52年(1787)草創;此為獨立吳府系統(五部鬚、專精醫科),非南鯤鯓三王吳孝寬系,廟方自稱吳府千歲爺開基祖廟",
    source: "維基百科鹿港護安宮條",
    evidenceUrl: "https://zh.wikipedia.org/zh-hant/%E9%B9%BF%E6%B8%AF%E8%AD%B7%E5%AE%89%E5%AE%AE"
  },
  {
    id: 63,
    deity: "清水祖師",
    fromExternalName: "安溪清水巖(清水祖師祖庭,中國福建泉州)",
    toTempleId: 75,
    relation: "分香",
    year: null,
    status: "待查",
    note: "楠梓土庫清福寺存咸豐元年(1851)「塗庫庄祖師公」石碑,證清水祖師奉祀;分靈途徑未載",
    source: "高雄市楠梓區公所(土庫清福寺)",
    evidenceUrl: "https://nanzih.kcg.gov.tw/News_Content.aspx?n=5AEC225AD7EB28C6&sms=739B835C2E541437&s=9D7A53683A3AB5F4"
  },
  {
    id: 64,
    deity: "清水祖師",
    fromExternalName: "安溪清水巖(清水祖師祖庭,中國福建泉州)",
    toTempleId: 76,
    relation: "分香",
    year: 1885,
    status: "待查",
    note: "土城永福岩光緒11年(1885)廖玉山等七人發起建岩;香火相傳自福建安溪清水巖迎請(安溪移民守護神)",
    source: "維基百科土城永福岩條;台灣清水祖師文化交流協會",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E5%9C%9F%E5%9F%8E%E6%B0%B8%E7%A6%8F%E5%B2%A9"
  },
  {
    id: 65,
    deity: "玄天上帝",
    fromTempleId: 64,
    toTempleId: 77,
    relation: "分香",
    year: null,
    status: "待查",
    note: "魚池受福宮建廟逾百年,香火屬松柏嶺受天宮系統,信徒組團徒步回祖廟謁祖;登記主祀慚愧祖師與實祀玄天上帝歧異(待查)",
    source: "中時新聞(受福宮徒步謁祖)",
    evidenceUrl: "https://www.chinatimes.com/realtimenews/20201211004558-260421"
  },
  {
    id: 66,
    deity: "保生大帝",
    fromExternalName: "白礁慈濟宮(保生大帝祖廟,中國福建漳州)",
    toTempleId: 78,
    relation: "分香",
    year: null,
    status: "確定",
    note: "明鄭時期白礁鄉積善里百姓李勝攜「開基保生二大帝」神像隨鄭成功部將陳一桂渡台,於學甲將軍溪頭前寮上岸(神像出自白礁為廟方傳統);康熙40年(1701)建廟;每年農曆3月11日上白礁謁祖遙祭白礁祖廟,2008 年登錄民俗、2022 年文化部登錄國家重要民俗「學甲上白礁暨刈香」",
    source: "學甲慈濟宮官網(上白礁,2022 年國家重要民俗);文化部國家文化資產網(學甲上白礁暨刈香);維基百科學甲慈濟宮條(神像來源)",
    evidenceUrl: "https://www.tcgs.org.tw/?act=menuinfo&ml_id=20231121017"
  },
  {
    id: 67,
    deity: "保生大帝",
    fromExternalName: "白礁慈濟宮(保生大帝祖廟,中國福建漳州)",
    toTempleId: 79,
    relation: "分香",
    year: 1742,
    status: "確定",
    note: "乾隆7年(1742)同安移民至大浪泵拓墾,返回故里泉州同安白礁鄉慈濟宮乞靈分火至大龍峒(相傳乾隆21年1756再恭迎神像來台);廟名寓「保佑同安人」之意;嘉慶10年(1805)重建、道光10年(1830)完工,國定古蹟",
    source: "大龍峒保安宮官網沿革(乞靈分火/恭迎神像逐字);維基百科大龍峒保安宮條",
    evidenceUrl: "https://www.baoan.org.tw/history.php?lang=tw"
  },
  {
    id: 68,
    deity: "開漳聖王",
    fromTempleId: 82,
    toTempleId: 80,
    relation: "分香",
    year: 1813,
    status: "確定",
    note: "景福宮(桃園大廟)嘉慶18年(1813)竣工後,自大溪仁和宮分靈開漳聖王金身、自南崁五福宮分靈玄壇元帥金身供奉;往後景福宮繞境前往仁和宮與五福宮謁祖成傳統",
    source: "內政部臺灣宗教文化地圖(桃園景福宮);桃園區公所(法定文化資產)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=156"
  },
  {
    id: 69,
    deity: "開漳聖王",
    fromExternalName: "漳州府(開漳聖王信仰原鄉,中國福建)",
    toTempleId: 81,
    relation: "分香",
    year: null,
    status: "待查",
    note: "傳康熙末年漳州府黃姓移民攜開漳聖王香火袋渡台墾荒,懸於碧山尖頂石洞膜拜,乾隆16年(1751)巨石裂為三後立石室奉祀(廟方沿革傳統);石室年代文獻歧異(區公所載嘉慶19年1814、沿革載嘉慶6年1801 建本殿);原鄉具體廟宇無載,僅標漳州府層級",
    source: "維基百科碧山巖開漳聖王廟條(引廟方沿革);內湖區公所(石室/神石)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E7%A2%A7%E5%B1%B1%E5%B7%96%E9%96%8B%E6%BC%B3%E8%81%96%E7%8E%8B%E5%BB%9F"
  },
  {
    id: 70,
    deity: "三山國王",
    fromExternalName: "霖田祖廟(三山國王祖廟,中國廣東揭西)",
    toTempleId: 83,
    relation: "分香",
    year: 1729,
    status: "確定",
    note: "雍正7年(1729)知縣楊允璽、左營遊擊林夢熊率粵東諸商民建(《重修臺灣縣志》1752 記載);區公所明載主神三王「由中國霖田祖廟隨奉渡台,三王原為祖廟鎮殿神尊,至今逾八百聖齡」;創建年代另有前嶋信次(1938)乾隆7年(1742)說(文資登錄採之),戴文鋒(2005)重新肯定雍正說——年代爭議與源流方向分屬兩事,後者無爭議",
    source: "臺南市北區區公所(三山國王廟沿革);內政部全國宗教資訊網(三山國王);維基百科臺南三山國王廟條(縣志/學說引文)",
    evidenceUrl: "https://www.tnnorth.gov.tw/News_Content.aspx?n=7942&s=1321449"
  },
  {
    id: 71,
    deity: "開漳聖王",
    fromTempleId: 82,
    toTempleId: 86,
    relation: "分香",
    year: 1807,
    status: "確定",
    note: "新店太平宮嘉慶12年(1807)建廟;開漳聖王金身「迎自同是漳洲勢力的大嵙崁埔仔頂栗仔園」(新北客家局頁逐字),維基太平宮條明載「分靈自大溪仁和宮」,維基仁和宮條亦載嘉慶12年分香建立安坑太平宮——三出處互證(官方頁記地名、維基記廟名,指認一致)",
    source: "新北市政府客家事務局(信仰建廟歷史-新店太平宮);維基百科太平宮條/大溪仁和宮條",
    evidenceUrl: "https://www.hakka-portal.ntpc.gov.tw/article/%E4%BF%A1%E4%BB%B0%EF%BC%88%E5%BB%BA%E5%BB%9F%EF%BC%89%E6%AD%B7%E5%8F%B203114901"
  },
  {
    id: 72,
    deity: "呂洞賓",
    fromExternalName: "山西芮城永樂宮(呂仙公祖庭,中國山西)",
    toTempleId: 87,
    relation: "分香",
    year: 1882,
    status: "確定",
    note: "清光緒8年(1882)淡水知縣王彬林來台履任時,「迎山西芮城永樂宮呂仙公神像香火奉於艋舺(今萬華)玉清齋」(內政部宗教百景逐字);光緒16年(1890)地方民眾為感念神恩於木柵現址建廟(台北市民政局頁載「由淡水知縣王彬林自山西永樂宮分靈來臺」、創建光緒16年);指南宮為台灣呂洞賓信仰中心",
    source: "內政部臺灣宗教百景(臺北指南宮);台北市政府民政局(指南宮)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/landscape/1_0011.aspx?i=16"
  },
  {
    id: 73,
    deity: "神農大帝",
    fromExternalName: "福建泉州(神農大帝香火原鄉,中國)",
    toTempleId: 90,
    relation: "分香",
    year: 1745,
    status: "待查",
    note: "三重區公所載乾隆10年(1745)泉州李姓先民開闢二重埔(移民來自泉州,官方明載);維基載「李姓先民來二重埔開墾,民眾從福建恭請神農大帝神像奉祀」——恭請一事僅維基載,內政部宗教文化地圖頁未載;祖廟未具名,標福建泉州層級,俟文獻補強",
    source: "維基百科先嗇宮條(恭請神像);新北市三重區公所(泉州李姓開闢/建廟沿革);內政部臺灣宗教文化地圖(建廟/遷建)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E5%85%88%E5%97%87%E5%AE%AE"
  },
  {
    id: 74,
    deity: "瑤池金母",
    fromExternalName: "花蓮吉安田浦金母顯靈聖地(民國37年降鸞起家)",
    toTempleId: 92,
    relation: "承繼",
    year: 1948,
    status: "確定",
    note: "花蓮縣文化局登錄資料載「歲次戊子年(民國37年)農曆六月初三日」瑤池金母「聖駕下凡,發祥於花蓮市郊田浦荒野丘地的一間小茅屋中,廣收50位契子女」;本址即顯靈聖地(勝安宮園區存下降聖跡紀念碑);維基等載1949年,年份兩說並陳;內政部知識網載勝安宮與慈惠堂「兩廟實為本來同一廟宇的信徒分出」",
    source: "花蓮縣文化局(聖地慈惠堂總堂開堂紀念日,民俗登錄);內政部全國宗教資訊網(瑤池金母);花蓮旅遊網(勝安宮)",
    evidenceUrl: "https://www.hccc.gov.tw/zh-tw/CulturalHeritage/Detail/146"
  },
  {
    id: 75,
    deity: "瑤池金母",
    fromExternalName: "花蓮吉安田浦金母顯靈聖地(民國37年降鸞起家)",
    toTempleId: 93,
    relation: "承繼",
    year: 1948,
    status: "確定",
    note: "同 id 74 顯靈起源;花蓮縣文化局登錄理由載「慈惠堂瑤池金母信仰以花蓮為發祥地,再傳布至其他縣市,乃是從臺灣東部傳往西部的宗教特例」;民國39年(1950)建廟,主祀瑤池金母(金母娘娘);2003 年統計慈惠堂系全台分支約 900 間",
    source: "花蓮縣文化局(聖地慈惠堂總堂開堂紀念日,民俗登錄);內政部全國宗教資訊網(瑤池金母);花蓮旅遊網(慈惠堂)",
    evidenceUrl: "https://www.hccc.gov.tw/zh-tw/CulturalHeritage/Detail/146"
  },
  {
    id: 76,
    deity: "中壇元帥",
    fromExternalName: "福建(中壇元帥香火原鄉,中國)",
    toTempleId: 94,
    relation: "分香",
    year: null,
    status: "確定",
    note: "內政部宗教文化地圖逐字:「由漢人先民奉請中國原鄉中壇元帥來臺」;鄭氏時期許培元、洪濟舟、何世平、周以德、林中成等信士經太子爺指點自原鄉渡海來臺,於倒風內海汊港登陸草寮奉祀,康熙27年(1688)倡議建廟;渡台精確年份無載(鄭氏時期),故 year 留空",
    source: "內政部臺灣宗教文化地圖(新營太子宮,逐字);國家文化資產網(直轄市定古蹟)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=307"
  },
  {
    id: 77,
    deity: "廣澤尊王",
    fromExternalName: "福建泉州府晉江縣(郭姓六房祖佛郭聖王原鄉,中國)",
    toTempleId: 95,
    relation: "分香",
    year: 1718,
    status: "確定",
    note: "西羅殿官網沿革逐字:「最初由中國福建省泉州府晉江縣石獅市前坑村的郭姓六房宗族,奉祀他們的祖佛郭聖王自福建省泉州遷渡來臺」,於南河港畔南勢街落腳;康熙57年(1718)創始,昔稱鳳山寺(沿用泉州南安詩山鳳山寺祖廟之名)/聖王公館,大正5年(1916)改名西羅殿;官網載「為廣澤尊王分靈最多的廟宇,為台灣廣澤尊王的祖廟與進香中心」",
    source: "南勢街西羅殿官網(歷史沿革,逐字);台南市文化資產管理處(廟宇介紹);維基百科西羅殿條",
    evidenceUrl: "https://xiluo.org.tw/?act=menuinfo&ml_id=20230723001&cmd=list"
  },
  {
    id: 78,
    deity: "神農大帝",
    fromTempleId: 96,
    toTempleId: 97,
    relation: "分香",
    year: 1954,
    status: "確定",
    note: "玉里春日五穀宮廟方沿革逐字:「本宮奉祀主神神農大帝,係由建廟發起人黃阿香先生,親赴苗栗公館五鶴山分靈香火至本宮供奉」;民國43年(1954)興工、11月22日安香登龕,翌年完工——苗栗至花蓮的境內分靈實例",
    source: "民俗資料網(folk.tw,玉里春日五穀宮,引廟方沿革)",
    evidenceUrl: "https://folk.tw/temples/moi_3835_%E8%B2%A1%E5%9C%98%E6%B3%95%E4%BA%BA%E8%8A%B1%E8%93%AE%E7%B8%A3%E7%8E%89"
  },
  {
    id: 79,
    deity: "三山國王",
    fromExternalName: "霖田祖廟(三山國王祖廟,中國廣東揭西)",
    toTempleId: 98,
    relation: "分香",
    year: null,
    status: "確定",
    note: "潮州鎮公所逐字:「相傳明末清初先民隨鄭成功來台,身帶廣東潮州霖田三山國王香火」;清乾隆年間建立,為潮州庄(廣東客家先民)信仰中心;渡台與建廟精確年份無載,故 year 留空;日治皇民化時期金身由邱祥先生藏匿,民國39年返現址安奉",
    source: "屏東縣潮州鎮公所(老街三山國王廟/忠主宮,逐字);維基百科潮州三山國王廟條(座標)",
    evidenceUrl: "https://www.pthg.gov.tw/chaujou/cp.aspx?n=1904B3D5083EE0A6"
  },
  {
    id: 80,
    deity: "三山國王",
    fromExternalName: "霖田祖廟(三山國王祖廟,中國廣東揭西)",
    toTempleId: 99,
    relation: "分香",
    year: null,
    status: "待查",
    note: "廟方沿革誌傳說萬曆14年(1586)馬義雄、周榆森自潮州府揭陽縣河婆墟霖田祖廟攜香火來荷婆崙建廟,自稱「三山國王開台祖廟」;惟維基載「早期史料記載遺闕」,且「學術界從粵籍客家人進入的時間,研判萬曆年間當無建廟之可能」——依誠實策展原則標待查,俟清代文獻(如鳳山縣采訪冊層級)補強",
    source: "維基百科溪湖霖肇宮條(傳說與學界質疑並存);台灣宗教文化地圖(trfc.tw,沿革誌節錄);彰化縣政府溪湖鎮旅遊網",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E6%BA%AA%E6%B9%96%E9%9C%96%E8%82%87%E5%AE%AE"
  },
  {
    id: 81,
    deity: "李府千歲",
    fromExternalName: "柳營查畝營(代天巡狩李府千歲王船放流起點,台南)",
    toTempleId: 105,
    relation: "分香",
    year: null,
    status: "確定",
    note: "廟方沿革逐字:「開基主神代天巡狩李府千歲的發源祖家為柳營(舊稱查畝營)」,並引《南瀛文獻》第九卷(民國53年):「在本縣奉祀玉敕代天巡狩者(各姓王爺之神號總稱),最早其本據為柳營(俗稱遊王),其次傳往安定之蘇厝,蘇厝又接往西港」;清朝年間查畝營放流王船停靠曾文溪畔林厝庄舊址留祀,後蘇林二庄共建代天府,民國49年(1960)易廟號真護宮;放流年份無載,故 year 留空;「蘇厝又接往西港」一節為西港慶安宮千歲香線候選,俟查",
    source: "民俗資料網(蘇厝第一代天府真護宮,引廟方沿革);《南瀛文獻》第九卷(民國53年,頁面轉引)",
    evidenceUrl: "https://folk.tw/temples/moi_2764_%E8%98%87%E5%8E%9D%E7%AC%AC%E4%B8%80%E4%BB%A3%E5%A4%A9%E5%BA%9C%E7%9C%9F"
  },
  {
    id: 82,
    deity: "瑤池金母",
    fromTempleId: 93,
    toTempleId: 107,
    relation: "法脈",
    year: 1970,
    status: "確定",
    note: "松山慈惠堂官網沿革逐字:「並前往花蓮慈惠總堂,請回印令,承傳母命,香火日盛一日」(民國59年遷興安街之際)——非分靈金身,屬印令承傳之法脈鏈(D10 語意);內政部頁載臺灣瑤池金母信仰體系「源自民國38年(1949)在花蓮興起」,松山慈惠堂為北部代表大堂",
    source: "松山慈惠堂官網沿革(逐字);內政部臺灣宗教百景(松山慈惠堂)",
    evidenceUrl: "https://old.sstht.org.tw/about/origin"
  },
  {
    id: 83,
    deity: "釋迦牟尼佛",
    fromExternalName: "北園別館(明鄭鄭經園亭,開元寺前身,台南)",
    toTempleId: 109,
    relation: "承繼",
    year: 1690,
    status: "確定",
    note: "內政部宗教文化地圖逐字:「清康熙29年(1690年),總鎮王化行、臺廈道王效宗有鑑於臺灣未有佛寺,因而就北園別館故址改建為寺宇」稱海會寺,「此即為開元寺建寺的開端」——明鄭離宮改建為佛寺的承繼關係(同清末東門天公壇已消失歷史實體先例),屬建物身分轉換而非香火分香",
    source: "內政部臺灣宗教文化地圖(開元寺,逐字);國家文化資產網(國定古蹟);臺南市北區區公所",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/cultural/3_0011.aspx?i=30"
  },
  {
    id: 84,
    deity: "釋迦牟尼佛",
    fromExternalName: "福州湧泉寺(曹洞宗閩剎,中國福建)",
    toTempleId: 119,
    relation: "法脈",
    year: 1903,
    status: "確定",
    note: "維基逐字:「1900年,福州湧泉寺善智與妙密法師渡海來基隆奠濟宮宣教」,1903年善慧法師開山建寺,「由湧泉寺性進法師取名『靈泉寺』」——閩刹法脈渡台之鏈(D10);靈泉寺後得日本政府贊助與日本曹洞宗合作,成為日治四大法脈之月眉山派本山",
    source: "維基百科靈泉禪寺條(沿革逐字);基隆市文化局(歷史建築/古物登錄)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E9%9D%88%E6%B3%89%E7%A6%AA%E5%AF%BA"
  },
  {
    id: 85,
    deity: "釋迦牟尼佛",
    fromTempleId: 119,
    toTempleId: 118,
    relation: "法脈",
    year: 1914,
    status: "確定",
    note: "台南法華寺沿革逐字:「大正三年(1914年),應地方士紳之請,基隆月眉山靈泉禪寺開山祖善慧上人前來擔任該寺住持」——月眉山派法脈南傳之鏈,靈泉→法華跨島法脈邊(D10)",
    source: "維基百科台南法華寺條(沿革逐字)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E5%8F%B0%E5%8D%97%E6%B3%95%E8%8F%AF%E5%AF%BA"
  },
  {
    id: 86,
    deity: "釋迦牟尼佛",
    fromExternalName: "福州湧泉寺(曹洞宗閩剎,中國福建)",
    toTempleId: 121,
    relation: "法脈",
    year: 1913,
    status: "確定",
    note: "維基逐字:「由參學僧妙果禪師在1913年邀請湧泉寺監院、曹洞宗第四十八代法子覺力法師來臺灣」,同年申請於大湖觀音山建寺——福州湧泉寺法脈第二條渡台鏈(與 1900-03 靈泉線並列);覺力任開山住持形成法雲寺派",
    source: "維基百科大湖法雲禪寺條(沿革逐字)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E5%A4%A7%E6%B9%96%E6%B3%95%E9%9B%B2%E7%A6%AA%E5%AF%BA"
  },
  {
    id: 87,
    deity: "城隍爺",
    fromExternalName: "福建泉州府同安縣(霞海城隍香火原鄉,中國)",
    toTempleId: 125,
    relation: "分香",
    year: 1821,
    status: "確定",
    note: "內政部宗教百景逐字:「清道光元年(1821年)百餘名泉州同安人搭船到艋舺」,商人陳金絅於艋舺八甲庄自宅供奉「自家鄉帶來的霞海城隍神尊」;1853 年頂下郊拚後同安人遷大稻埕,1856 年建廟——移民護神渡台之鏈(同安=泉州府,originGroup 泉州);五月十三迎城隍(1879 起)「北港迎媽祖、臺北迎城隍」",
    source: "內政部臺灣宗教百景(台北霞海城隍廟五月十三迎城隍,逐字);國家文化資產網(民俗登錄)",
    evidenceUrl: "https://taiwangods.moi.gov.tw/html/landscape/1_0011.aspx?i=13"
  },
{
    id: 88,
    deity: "五福大帝",
    fromExternalName: "福州白龍庵(五福大帝祖廟,中國福建福州)",
    toTempleId: 126,
    relation: "分香",
    year: null,
    status: "確定",
    note: "維基逐字:「總鎮標署的福州籍官兵因思鄉與水土不符等原因,而迎奉福州白龍庵五福王爺軟身神像來臺,於總鎮標署衙門內建白龍庵」——福州官兵思鄉迎奉之鏈,罕見的官兵官建起源(非民間移民);1898 年原庵拆毀,神像併元和宮;迎奉年份無載(year 留空,樹谷文獻稱同治1862一說)",
    source: "維基百科臺南元和宮白龍庵條(沿革逐字);樹谷文化基金會(建庵年代一說)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E8%87%BA%E5%8D%97%E5%85%83%E5%92%8C%E5%AE%AE%E7%99%BD%E9%BE%8D%E5%BA%B5"
  },
  {
    id: 89,
    deity: "五年千歲",
    fromExternalName: "福建泉州府城(陳姓鄉族渡台原鄉,中國)",
    toTempleId: 127,
    relation: "分香",
    year: 1625,
    status: "待查",
    note: "廟方沿革逐字:明代天啟6年(1625)陳姓始祖「帝老」率鄉族數戶「自大陸閩省泉州府城渡台謀生擇居結成村落」——村民渡台結村為建廟前提;香火渡台確切過程無載,標待查;2019 年五年千歲大科登錄國家重要民俗",
    source: "民俗資料網(馬鳴山鎮安宮,引廟方沿革逐字);文化部(2019 國家重要民俗)",
    evidenceUrl: "https://folk.tw/temples/moi_2991_%E9%A6%AC%E9%B3%B4%E5%B1%B1%E9%8E%AE%E5%AE%89%E5%AE%AE"
  },
  {
    id: 90,
    deity: "慚愧祖師",
    fromExternalName: "廣東梅縣陰那山靈光寺(慚愧祖師祖庭,中國廣東)",
    toTempleId: 128,
    relation: "分香",
    year: null,
    status: "待查",
    note: "沿革載清朝康熙年間先民陳春渡海來台攜帶慚愧祖師神像(廣東客家源流,與泉漳移民不同脈絡);潘了拳為唐代高僧,福建汀州人得道於廣東陰那山靈光寺;渡台確切年份無載(year 留空);「陰那山」又作陰林山/蔭林山(口傳變音)",
    source: "溪頭龍山廟沿革(引 Facebook 粉專記載);內政部全國宗教資訊網(慚愧祖師);南投縣慚愧祖師信仰的形成(學術文獻)",
    evidenceUrl: "https://religion.moi.gov.tw/Knowledge/Content?ci=2&cid=269"
  },
  {
    id: 91,
    deity: "蘇府千歲",
    fromExternalName: "金門新頭伍德宮(蘇府王爺祖廟,中國福建金門)",
    toTempleId: 131,
    relation: "分香",
    year: 1786,
    status: "確定",
    note: "維基逐字:「清乾隆51年(1786年)臺灣爆發林爽文事件,清廷派福康安率軍平亂,水師官兵由金門『伍德宮』迎奉蘇王爺神像護軍渡海,遂於臺灣建廟立祀」——水師班兵護軍渡台(與白龍庵官兵迎奉同屬軍事攜神模式);另載班兵王士仁自金門觀德堂迎奉",
    source: "維基百科艋舺金門館條(沿革逐字);金門日報(kmdn.gov.tw)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E8%89%8B%E8%88%BA%E9%87%91%E9%96%80%E9%A4%A8"
  },
  {
    id: 92,
    deity: "媽祖",
    fromExternalName: "笨港天后宮(清康熙年間建,今已不存)",
    toTempleId: 133,
    relation: "分香",
    year: 1738,
    status: "確定",
    note: "維基逐字:「相傳約在1723年(清雍正元年),窯工楊謙自諸羅縣笨港南街來此應募工事,隨身攜帶媽祖香火袋庇身」;乾隆3年(1738)瓦磘莊民陳氏捐地建祠,同年吳佳聲等募資建廟定名南瑤宮;「分靈自古笨港天后宮」;建廟年份沿革碑刻1749年與1738年之說並存——笨港→彰化的境內移民分香(非唐山渡台)",
    source: "維基百科彰化南瑤宮條(沿革逐字);內政部臺灣宗教文化地圖",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E5%BD%B0%E5%8C%96%E5%8D%97%E7%91%A4%E5%AE%AE"
  },
  {
    id: 93,
    deity: "觀音菩薩",
    fromExternalName: "安海龍山寺(中國福建晉江)",
    toTempleId: 30,
    relation: "分香",
    year: null,
    status: "確定",
    note: "高雄市立歷史博物館載:「來自福建的移民隨身攜帶泉州府晉江縣安海鄉龍山寺觀世音菩薩的香火」,路過古井汲水時將香火掛於井邊,香火顯靈鄉民建寺奉祀;創建年代康熙末年至乾隆初年之說(year 留空);國定古蹟——安海系觀音分香鏈繼艋舺/鹿港/淡水之後第四座",
    source: "高雄市立歷史博物館(高雄小故事);維基百科鳳山龍山寺條;國家文化資產網",
    evidenceUrl: "https://crh.khm.gov.tw/khstory/storyDetail.aspx?ID=1041"
  },
  {
    id: 94,
    deity: "呂洞賓",
    fromTempleId: 87,
    toTempleId: 134,
    relation: "分香",
    year: 1901,
    status: "確定",
    note: "維基逐字:「明治卅四年(1901年),水返腳北港地區徐介卿、廖新田、蘇四川等居民,由木柵仙公廟(指南宮)分香孚佑帝君神像,建造北港鸞堂」;1906 年神諭於三秀山建殿,因「相對於指南宮」得名拱北殿——指南宮→拱北殿為呂洞賓網絡首條境內分香邊(圖上第二條邊,繼永樂宮→指南宮渡台邊之後)",
    source: "維基百科汐止拱北殿條(沿革逐字);拱北殿官網;指南宮研究會 Facebook",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E6%B1%90%E6%AD%A2%E6%8B%B1%E5%8C%97%E6%AE%BF"
  },
  {
    id: 95,
    deity: "關聖帝君",
    fromExternalName: "澎湖紅木埕武聖廟(關聖帝君)",
    toTempleId: 135,
    relation: "分香",
    year: 1921,
    status: "確定",
    note: "維基逐字:「大正10年(1921年),農曆6月24日,信眾奉請澎湖紅木埕武聖廟文衡聖帝神像來台灣島輪祀」——澎湖移民攜神渡海至高雄,1927 年建殿;澎湖→高雄的移民分香實例;聖諭宣講登錄民俗文化資產",
    source: "維基百科高雄市文武聖殿條(沿革逐字);文武聖殿官網;國家文化資產網(聖諭宣講)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E9%AB%98%E9%9B%84%E5%B8%82%E6%96%87%E6%AD%A6%E8%81%96%E6%AE%BF"
  },
  {
    id: 96,
    deity: "中壇元帥",
    fromExternalName: "鼓山龍水港化龍宮(高雄)",
    toTempleId: 139,
    relation: "分香",
    year: 1673,
    status: "確定",
    note: "維基逐字:三鳳宮主神「分靈於鼓山龍水港化龍宮」——明鄭時期(1673)高雄境內分香,鼓山化龍宮為源頭;中壇元帥網絡第二條邊(繼福建→新營太子宮渡台邊之後);每年聖誕分靈廟宇齊聚謁祖",
    source: "維基百科三鳳宮條(沿革逐字);三鳳宮官網",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E4%B8%89%E9%B3%B3%E5%AE%AE"
  },
  {
    id: 97,
    deity: "媽祖",
    fromExternalName: "湄洲媽祖祖廟(中國福建莆田)",
    toTempleId: 140,
    relation: "分香",
    year: 1661,
    status: "確定",
    note: "安平開台天后宮沿革:1661年隨鄭成功率舟師護佑復台自湄洲迎奉媽祖神像(軟身),1668年建廟稱天妃宮;供奉大/二/三媽三尊軟身;正殿供奉全台第一尊鄭成功神像;開台天上聖母之稱——與澎湖天后宮(1604)同屬最早渡台媽祖之一,登陸地為安平(熱蘭遮城)",
    source: "安平開台天后宮官網沿革;維基百科;百度百科",
    evidenceUrl: "https://anping-matsu.org.tw/t-history"
  },
  {
    id: 98,
    deity: "廣澤尊王",
    fromExternalName: "福建泉州(廣澤尊王金身原鄉,中國)",
    toTempleId: 141,
    relation: "分香",
    year: 1662,
    status: "確定",
    note: "維基逐字:「據說為明鄭智將東寧總制陳永華將軍於明鄭永曆十六年(1662年)所建,以奉祀由泉州奉來之廣澤尊王金身」;台南旅遊網(官方)同載 1662 建、泉州迎來、原稱鳳山寺 1750 改名永華宮;陳永華恭迎=官員攜神渡台模式(與安平開台天后宮鄭成功迎湄洲媽祖同屬明鄭官方迎奉);供奉全台最早軟身金身「鎮殿老太王」;原稱鳳山寺沿用南安詩山鳳山寺祖廟名(祖廟層級維基未具名,僅標泉州);較西羅殿(1718 郭姓六房)早 56 年——廣澤尊王網絡第二條邊",
    source: "台南旅遊網景點頁(官方:1662 建/泉州迎來/原稱鳳山寺);維基百科開基永華宮條(沿革逐字);Wikidata(座標)",
    evidenceUrl: "https://www.twtainan.net/zh-tw/attractions/detail/1326"
  },
  {
    id: 99,
    deity: "五福大帝",
    fromExternalName: "福州閩侯縣南嶼鎮南旗村西來庵(中國福建福州)",
    toTempleId: 142,
    relation: "分香",
    year: null,
    status: "待查",
    note: "維基逐字:「分靈源頭有數種說法」「西來庵認福州市閩侯縣南嶼鎮南旗村西來庵為祖廟」——僅具名祖廟認定,分香確切過程無載;建庵年代道光年間/1911 兩說並存(year 留空);與元和宮白龍庵(福州官兵迎奉系)同屬福州五福大帝渡台脈絡,惟兩庵分香關係未見於維基,不畫;1915 年噍吧哖事件以此廟為據點,事件後原廟遭日方拆毀——五福大帝網絡第二條邊",
    source: "維基百科臺南西來庵條(沿革/分靈源頭/座標逐字)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E8%87%BA%E5%8D%97%E8%A5%BF%E4%BE%86%E5%BA%B5"
  },
  {
    id: 100,
    deity: "三官大帝",
    fromTempleId: 143,
    toTempleId: 104,
    relation: "分香",
    year: null,
    status: "確定",
    note: "左鎮廟方沿革逐字(folk.tw 載):「本廟於清朝乾隆間由鄉民林段興蔡館提議至台南三官大帝廟乞香火回來參拜」;乾隆乞香火時源頭為明末清初三界壇前身(《臺南州祠廟名鑑》載嘉慶3年1798,前身更早),今台南三官大帝廟承其脈;乞香火確切年份無載(year 留空);源頭廟座標依 MOI 登記(南區新興路234號;havefunday 另載 1967 遷安南區城北路,兩址並陳)——三官大帝網絡首條邊(境內源頭廟→乞香火;三官大帝為擴散型信仰無唐山祖廟結構);v5.2 擱置之座標問題由 MOI 登記解決",
    source: "folk.tw 三官大帝廟(台南左鎮)頁(沿革逐字);《臺南州祠廟名鑑》(嘉慶3年);內政部 8203 登記(座標);havefunday 廟宇介紹(沿革/兩址並陳)",
    evidenceUrl: "https://folk.tw/temples/moi_11339_%E4%B8%89%E5%AE%98%E5%A4%A7%E5%B8%9D%E5%BB%9F"
  },
  {
    id: 101,
    deity: "蘇府千歲",
    fromExternalName: "蘇府王爺神柴(康熙23年漂至鹿港外海)",
    toTempleId: 130,
    relation: "分香",
    year: 1684,
    status: "待查",
    note: "奉天宮沿革逐字:「清康熙23年(1684)大王爺率領二名神弟,以神柴化身,在海中漂流」;維基載漁夫鄭和尚撈獲神柴屢拋屢獲,國家文化記憶庫同載 1684 起源、現鎮殿蘇府大王 1968 年由開基神柴雕製——漂流神物模式(神柴猶王船之簡式);源流另有金門伍德宮分香說(註冊表二說並存,艋舺金門館 1786 邊各據一說,如實並陳);漂流顯聖屬神蹟敘事故標待查,惟康熙23年年份沿革明載(較南鯤鯓王船邊更具體);蘇府千歲網絡第二條邊",
    source: "奉天宮沿革誌(逐字,v6.17 研究記錄);維基百科鹿港奉天宮條(鄭和尚/屢拋屢獲);國家文化記憶庫(1684 起源/1968 神柴雕製鎮殿)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E9%B9%BF%E6%B8%AF%E5%A5%89%E5%A4%A9%E5%AE%AE"
  },
  {
    id: 102,
    deity: "慚愧祖師",
    fromTempleId: 144,
    toTempleId: 145,
    relation: "分香",
    year: 1946,
    status: "確定",
    note: "龍鳳山寺沿革(內政部登記資料,folk.tw 鏡射)逐字:信士蘇水金「原籍南投鹿谷人,家中奉祀祖師黑令旗」,民國35年(1946)供奉祖師黑令旗、36年(1947)6月10日開光入火安座;廟方沿革誌另載係由鹿谷鳳凰山寺分靈建廟——黑令旗/香火靈符之分香本義;移民分香模式(鹿谷→彰化);人名各源作蘇水金/蘇水全,依登記沿革逐字作蘇水金;慚愧祖師網絡第二條邊(繼廣東陰那山→溪頭龍山廟之後),慚愧祖師信仰首條境內分香邊",
    source: "內政部登記沿革(folk.tw moi_5370 鏡射,逐字);社頭龍鳳山寺沿革誌(慚愧祖師信仰聯誼會轉載);中評社(鹿谷十廟/吳光亮);人間福報(鳳凰山寺沿革)",
    evidenceUrl: "https://folk.tw/temples/moi_5370_%E9%BE%8D%E9%B3%B3%E5%B1%B1%E5%AF%BA"
  },
  {
    id: 103,
    deity: "文武大眾爺",
    fromTempleId: 146,
    toTempleId: 49,
    relation: "分香",
    year: 1934,
    status: "待查",
    note: "新莊地藏庵維基條(引聯合報林昭彰 2005-11-25)逐字:「蘆洲文武大眾爺廟在1934年擴建時,就從新莊地藏庵、八里大眾廟迎回神明香火」——蘆洲起源第二說之具名源頭(第一說為區公所載 1912 自新莊地藏庵分靈,兩說並陳,已記於新莊→蘆洲邊註記);八里線為 1934 擴建迎香火說;文武大眾爺網絡第二條邊,與新莊線構成蘆洲雙源",
    source: "維基百科新莊地藏庵條(逐字,引聯合報);蘆洲區公所名勝古蹟頁(1912 說);八里大眾廟維基條(沿革)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E6%96%B0%E8%8E%8A%E5%9C%B0%E8%97%8F%E5%BA%B5"
  },
  {
    id: 104,
    deity: "五年千歲",
    fromTempleId: 127,
    toTempleId: 147,
    relation: "分香",
    year: 1958,
    status: "確定",
    note: "鎮南宮官網逐字:「本宮祖廟:雲林縣褒忠鄉馬鳴山鎮安宮」;大事記:「先賢許丕典等三十六人,至雲林馬鳴山鎮安宮分香,恭迎盧千歲回樹林市場供奉」(民國47年1958);維基同載為鎮安宮分香廟——戰後雲嘉移民北傳五年千歲之代表例;1945 許丕典冤獄夢聖者之緣起屬神蹟敘事,分香大事記本身為史實紀錄;五年千歲網絡第二條邊(首條境內分香邊,繼泉州府城→馬鳴山渡台邊之後)",
    source: "樹林鎮南宮官網關於本宮(祖廟宣告+大事記逐字);維基百科樹林鎮南宮條;內政部登記(座標)",
    evidenceUrl: "https://www.jhennan.org.tw/about.php?class_id=2"
  },
  {
    id: 105,
    deity: "朱府千歲",
    fromTempleId: 70,
    toTempleId: 148,
    relation: "分香",
    year: null,
    status: "存爭議",
    note: "三說並陳:①中研院民族學研究所民國48年(1959)宗教調查紀錄:該宮三府王爺「為龍井水裡港福興宮(福順宮之異寫)分靈而來」②新龍宮沿革神蹟石碑:三百多年前林氏家族自大陸奉請三府王爺至番仔園③trfc.tw 寺廟資料庫:據傳百餘年前由塗葛堀福順宮分香(塗葛堀為水裡港鄰港,同屬龍井海線)——學術調查與廟碑兩說並存,標存爭議;建廟同治9年(1870,相傳),分香年份無載(year 留空);朱府千歲網絡第二條邊(水裡港系境內分香,海線王爺傳播例)",
    source: "中研院民族所 1959 宗教調查紀錄(轉引);新龍宮沿革神蹟石碑(轉引);trfc.tw 寺廟資料庫(塗葛堀福順宮說);寺廟巡禮(pixnet,1959 調查與石碑兩說並陳);內政部登記(座標)",
    evidenceUrl: "https://o927603252.pixnet.net/blog/posts/16103409449"
  },
  {
    id: 106,
    deity: "三寶佛",
    fromTempleId: 150,
    toTempleId: 151,
    relation: "法脈",
    year: 2008,
    status: "確定",
    note: "千佛山官網道場專區(曼殊佛寺頁)載:曼殊佛寺於「千佛山創立四十週年(2008)之際啟建」,為千佛山跨越西部向東部發展的重要據點——總本山千佛山菩提寺(1973 白雲老禪師接掌開法派)向分院之道場擴展;本山 MOI 登記主神釋迦牟尼佛、分院登記三寶佛,法脈邊依 D10 模型歸三寶佛系(同新莊地藏庵文武大眾爺跨神主祀先例);白雲老禪師為臨濟宗第四十代/天岳山第九代傳人;三寶佛網絡首條邊",
    source: "千佛山官網道場專區(曼殊佛寺沿革);千佛山菩提寺官網(開基沿革);內政部登記(座標/主神)",
    evidenceUrl: "https://www.chiefsun.org.tw/zh-tw/3_family/about-detail.php?Md=35&Id=66"
  },
  {
    id: 107,
    deity: "三寶佛",
    fromTempleId: 150,
    toTempleId: 152,
    relation: "法脈",
    year: 1996,
    status: "確定",
    note: "千佛山官網道場專區(華德禪寺頁)載其隸屬千佛山體系,1996 年創建,白雲老禪師弟子如孟法師自 1996 年起住持——總本山向北台灣之道場擴展;一樓大殿奉三寶如來(MOI 登記三寶佛);千佛山體系道場擴展邊(繼曼殊佛寺 2008 之前 12 年);三寶佛網絡第二條邊",
    source: "千佛山官網道場專區(華德禪寺);百度百科千佛山華德禪寺條(1996/如孟法師);內政部登記(座標/主神)",
    evidenceUrl: "https://www.chiefsun.org.tw/zh-tw/3_family/about-detail.php?Md=21&Id=37"
  },
  {
    id: 108,
    deity: "西方三聖",
    fromTempleId: 153,
    toTempleId: 154,
    relation: "法脈",
    year: 1975,
    status: "確定",
    note: "維基(法鼓山條)逐字:「農禪寺…是由中華佛教文化館的開山長者東初老人於北投購地一甲所初建,做為文化館的下院」——上院建下院之法脈擴展;東初老人 1955 年建文化館(東初老人條逐字:「作為推展佛教文化…教育等弘法利生之基地」);文化館 MOI 登記主神釋迦佛祖、農禪寺登記西方三聖,法脈邊依 D10 歸西方三聖系(跨主祀先例);西方三聖網絡首條邊",
    source: "維基百科法鼓山條(農禪寺段逐字);維基百科東初老人條(1955 建館/太虛門徒/曹洞臨濟);內政部登記(座標/主神)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E8%BE%B2%E7%A6%AA%E5%AF%BA"
  },
  {
    id: 109,
    deity: "西方三聖",
    fromTempleId: 154,
    toTempleId: 19,
    relation: "法脈",
    year: 1989,
    status: "確定",
    note: "維基逐字:「1977年東初老人圓寂後,由聖嚴法師接掌管理,常住眾僅有四人」「由於信眾與學生與日俱增,於1989年購入新北市金山區土地闢建道場,該道場被命名為法鼓山」;東初老人條:「其身後由弟子聖嚴承繼道場並以此發展為法鼓山」——東初→聖嚴師承之法脈鏈(中華佛教文化館 1955→農禪寺 1975→法鼓山 1989)完整上圖;農禪寺今仍為法鼓山活動核心;西方三聖網絡第二條邊",
    source: "維基百科法鼓山條(聖嚴接掌/1989 創法鼓山逐字);維基百科東初老人條(聖嚴承繼逐字);內政部登記(農禪寺座標/主神)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E6%B3%95%E9%BC%93%E5%B1%B1"
  },
  {
    id: 110,
    deity: "彌勒佛",
    fromExternalName: "南京毘盧寺僧伽訓練班(太虛大師創辦,中國江蘇)",
    toTempleId: 155,
    relation: "法脈",
    year: 1950,
    status: "確定",
    note: "維基釋慈航條逐字:慈航「1929年至南京毘盧寺太虛大師創辦的僧伽訓練班就讀」「1930年隨太虛大師至香港弘法,一心追隨太虛大師」;1948 應中壢圓光寺妙果老和尚邀請來台主持台灣佛學院(先後於圓光寺/基隆月眉山靈泉寺靈泉佛學院/獅頭山/新竹靈隱寺辦學);1950 年底受汐止靜修禪院達心、玄光比丘尼邀請籌辦彌勒內院——太虛「人生佛教」法脈渡台(與東初老人同出太虛門下,東初系見邊 id 108/109);1959 年開缸肉身不腐為台灣首位肉身菩薩;內院 MOI 登記主神釋迦牟尼佛,法脈邊依彌勒立名歸彌勒佛系(跨主祀先例);彌勒佛網絡首條邊",
    source: "維基百科釋慈航條(逐字);維基百科慈航紀念堂條(1963 玄光/2000 漢寶德/肉身舍利);內政部登記(座標/主神)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E9%87%8B%E6%85%88%E8%88%AA"
  },
  {
    id: 111,
    deity: "九天玄女",
    fromExternalName: "竹坑水圳(九天玄女神像漂流顯聖地,台中龍井)",
    toTempleId: 156,
    relation: "分香",
    year: 1821,
    status: "待查",
    note: "朝奉宮官網沿革:清嘉慶年間竹坑先民於當地水圳發現神像卡在水草間,三番兩次送離皆漂流回原處,視為神意奉祀;道光元年(1821)士紳集資建廟——漂流神物顯聖模式第三例(南鯤鯓王船、鹿港奉天宮神柴之後);內政部宗教知識網(cid=228)稱朝奉宮為全台九天玄女廟之最早;顯聖情節屬神蹟敘事故標待查,建廟年份沿革明載;九天玄女網絡首條邊",
    source: "龍井朝奉宮官網沿革(chaofengtemple.org);內政部宗教知識網 cid=228(全台最早認定);南華大學碩士論文(個案研究);內政部登記(座標)",
    evidenceUrl: "https://chaofengtemple.org/about"
  },
  {
    id: 112,
    deity: "濟公活佛",
    fromTempleId: 157,
    toTempleId: 158,
    relation: "分香",
    year: 1974,
    status: "確定",
    note: "龍隱寺官網沿革逐字:「在民國63年…前往高雄,甲仙龍鳳寺求濟公禪師金身的分靈,同年雕金身安奉於邱家,開始行醫濟世」——甲仙濟公香火傳入觸口;龍鳳寺主祀天上聖母(聖母二媽)、濟公菩薩同祀前正殿,屬跨主祀分香邊(新莊地藏庵文武大眾爺先例);1966 顯聖托夢邱家之緣起為神蹟敘事,1974 分靈為廟方沿革史實;濟公活佛網絡首條邊",
    source: "觸口龍隱寺官網關於本寺(逐字);內政部登記(兩廟座標/主神)",
    evidenceUrl: "https://www.longin.org.tw/about.html"
  },
  {
    id: 113,
    deity: "媽祖",
    fromExternalName: "泉州天后宮(康家祖佛隨請過台原鄉,中國福建)",
    toTempleId: 157,
    relation: "分香",
    year: null,
    status: "確定",
    note: "甲仙龍鳳寺登記沿革逐字(folk.tw 鏡射):「本寺開基主神聖母二媽,原乃主持康三德家中祖佛,由康家祖先從泉州天后宮隨請過台」;光緒5年(1879)聖母初次奉旨步行至北港進香,為過台已久之明證;隨請年份無載(year 留空);移民攜神模式(家佛濟世→1956 建寺);媽祖網絡第 11 條邊",
    source: "內政部登記沿革(folk.tw moi_78 鏡射,逐字);內政部登記(座標)",
    evidenceUrl: "https://folk.tw/temples/moi_78_%E9%BE%8D%E9%B3%B3%E5%B1%B1%E9%BE%8D%E9%B3%B3%E5%AF%BA/"
  },
  {
    id: 114,
    deity: "五顯大帝",
    fromExternalName: "港墘庄福德祠(五顯大帝康熙年間原祀地,日治廢庄,台南仁德)",
    toTempleId: 160,
    relation: "分香",
    year: 1910,
    status: "待查",
    note: "沿革載(trfc.tw/FB 台灣廟宇故事):康熙年間五顯大帝奉祀於港漧庄福德祠;日治約 1910 年港漧廢庄、福德祠傾圮,庄民王漢迎回安奉——廢庄搶救迎回之傳承;耆老口述性質故標待查,迎回年份「約 1910」;與五華宮同源港墘庄,構成五顯大帝港墘双傳承;五顯大帝網絡首條邊(渡台源流仍無載,此為境內傳承邊)",
    source: "trfc.tw 全國宗教資訊(TWN002930);FB 台灣廟宇故事(沿革口述);內政部登記(座標)",
    evidenceUrl: "https://trfc.tw/temple/TWN002930"
  },
  {
    id: 115,
    deity: "五顯大帝",
    fromExternalName: "港墘庄福德祠(五顯大帝康熙年間原祀地,日治廢庄,台南仁德)",
    toTempleId: 161,
    relation: "分香",
    year: null,
    status: "待查",
    note: "沿革載(廟方/FB 台灣廟宇故事,據地方耆老口述):清朝年間自上崙里(古稱港墘村落)五顯大帝廟移請;日治打壓民間信仰時神靈附轎狂奔至王賽巷自宅之顯聖敘事;移請年份無載(year 留空);與仁德五帝廟同源港墘庄;五顯大帝網絡第二條邊",
    source: "FB 台灣廟宇故事(沿革口述);trfc.tw 全國宗教資訊(TWN002931);folk.tw moi_11250(基本資料);內政部登記(座標)",
    evidenceUrl: "https://trfc.tw/temple/TWN002931"
  },
  {
    id: 116,
    deity: "釋迦牟尼佛",
    fromExternalName: "隆德寺(噶瑪噶舉傳承主座,印度錫金)",
    toTempleId: 162,
    relation: "法脈",
    year: 1986,
    status: "確定",
    note: "維基:1985 年夏瑪巴仁波切來台後籌建噶瑪噶居寺(噶舉在台尚無具規模叢林);1986 年洛本天津仁波切於台南左鎮開山;1991 年洛本獲夏瑪巴認證於錫金隆德寺坐床;寺主過去世為第15世大寶法王上首弟子——噶瑪噶舉傳承自錫金主座隆德寺傳入台灣之首座叢林;E3 藏傳佛教首輪(藏傳屬 D14 五大類之佛教,收已立案+文獻法脈者);MOI 登記主神釋迦牟尼佛,法脈邊歸釋迦牟尼佛系",
    source: "維基百科噶瑪噶居寺條(沿革逐字);噶瑪噶居寺官網(lopon.org.tw);左鎮區公所;內政部登記(座標/主神)",
    evidenceUrl: "https://zh.wikipedia.org/wiki/%E5%99%B6%E7%91%AA%E5%99%B6%E5%B1%85%E5%AF%BA"
  },
  {
    id: 117,
    deity: "三寶佛",
    fromExternalName: "薩迦寺(薩迦派祖寺,中國西藏)",
    toTempleId: 163,
    relation: "法脈",
    year: 2010,
    status: "確定",
    note: "臺灣薩迦寺官網載堪千阿貝仁波切囑託授權建寺並命名:「建寺的目的在弘揚教法,命名為台灣薩迦寺對薩迦光榮傳承意義深遠」;2010 年 6 月創建,住持確吉蔣稱金剛上師——薩迦派(1073 年昆·袞卻杰布建祖寺、八思巴發揚)法脈傳台,全台唯一薩迦派寺院;E3 藏傳佛教首輪;MOI 登記主神三寶佛,法脈邊歸三寶佛系",
    source: "臺灣薩迦寺官網(sakya.org.tw,堪千阿貝仁波切授權敘述);內政部登記(座標/主神)",
    evidenceUrl: "https://www.sakya.org.tw"
  },
  {
    id: 118,
    deity: "城隍爺",
    fromTempleId: 167,
    toTempleId: 168,
    relation: "分香",
    year: 1814,
    status: "確定",
    note: "東福殿官網沿革逐字:「清治嘉慶十九年(1814年)境內商賈先賢沽市於鳳山縣新城(今高雄市鳳山區),恭向鳳邑城隍廟乞得香火迎真靈奉祀」——開基城隍金身今仍奉於廟中;維基與國家文化記憶庫同載分靈自鳳山縣城隍廟;鳳邑城隍廟為嘉慶5年(1800)知縣吳兆麟於鳳山新城所建(官祀縣城隍);商人沽市乞香之移民分香模式;城隍網絡第二條邊(繼同安→霞海 1821 之後,官祀城隍境內分香之首例)——v8.16「城隍無分香文獻」判定因官網沿革出土而翻案",
    source: "東港東福殿城隍廟官網建廟沿革(逐字);維基百科東港東福殿城隍廟條;國家文化記憶庫;內政部登記(座標)",
    evidenceUrl: "https://www.ch512.org.tw/history.html"
  },
  {
    id: 119,
    deity: "三官大帝",
    fromExternalName: "平鎮社子元和宮(三官大帝爐主輪祀,無固定廟址,桃園)",
    toTempleId: 103,
    relation: "分香",
    year: 1902,
    status: "確定",
    note: "興元宮廟方沿革逐字:民前十年(1902)朱傳明率地方仕紳「以鑾駕之榮,往平鎮社子元和宮恭迎聖火,供民膜拜」;國家文化記憶庫同載(自安平鎮社子元和宮——平鎮舊稱安平鎮);元和宮考證(平鎮庄廟踏查):位東社里,原奉三官大帝百餘載,後為後寮社子公祀尊神,1914 年議決分爐憑鬮分祀,社子得原爐,神尊數十年無固定座落由爐主輪流在家安奉——爐主輪祀制故無廟址座標(MOI 未立案之因),依柳營查畝營先例以外部節點呈現;《師大臺灣史學報》陳志豪(清代臺灣北部的三官大帝信仰源流小考)載南桃園社子溪三七圳灌溉圈有爐主輪祀三官大帝現象;三官大帝網絡第二條邊(繼台南三官→左鎮之後)——v5.2 以來「座標俟查」之謎因輪祀制解開",
    source: "興元宮廟方沿革(逐字);國家文化記憶庫(中壢興元宮);平鎮庄廟踏查(FB godtourpingzhen,元和宮輪祀考證);《師大臺灣史學報》陳志豪論文",
    evidenceUrl: "https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Place&id=161571"
  }
];
























// 外部源頭節點座標(近似值,僅供地圖繪製源流連線用,非精確歷史位置)
const externalNodes = [
  {
    name: "湄洲媽祖祖廟(中國福建莆田)",
    lat: 25.048,
    lng: 119.098
  },
  {
    name: "笨港天后宮(清康熙年間建,今已不存)",
    lat: 23.576,
    lng: 120.303
  },
  {
    name: "鄭成功艦隊隨軍媽祖(相傳自湄洲分香)",
    lat: 23.05,
    lng: 120.13
  },
  {
    name: "安海龍山寺(中國福建晉江)",
    lat: 24.72,
    lng: 118.445
  },
  {
    name: "泉州塗門關帝廟(今通淮關岳廟,中國福建)",
    lat: 24.904831,
    lng: 118.588388
  },
  {
    name: "荊州關羽祠(中國湖北)",
    lat: 30.350253,
    lng: 112.178178
  },
  {
    name: "東山關帝廟(中國福建漳州)",
    lat: 23.737172,
    lng: 117.531821
  },
  {
    name: "澎湖紅毛城武聖廟(紅木埕武聖廟)",
    lat: 23.573158,
    lng: 119.575211
  },
  {
    name: "覺修宮(台北市)",
    lat: 25.076178,
    lng: 121.513649
  },
  {
    name: "同安縣祖廟(廟名未載,中國福建泉州)",
    lat: 24.726117,
    lng: 118.146788
  },
  {
    name: "泉州府城(漳泉渡台香火源,中國福建)",
    lat: 24.910571,
    lng: 118.545742
  },
  {
    name: "九華山(地藏菩薩道場,中國安徽)",
    lat: 30.463426,
    lng: 117.818174
  },
  {
    name: "蘇州靈巖山寺(印光大師道場,中國江蘇)",
    lat: 31.26433,
    lng: 120.49714
  },
  {
    name: "承天禪寺(新北土城,廣欽老和尚道場)",
    lat: 24.95067,
    lng: 121.446297
  },
  {
    name: "知恩院(日本淨土宗大本山,京都)",
    lat: 35.005622,
    lng: 135.783539
  },
  {
    name: "福建(齋教諸派渡台源,中國)",
    lat: 26.077495,
    lng: 119.291822
  },
  {
    name: "清末東門天公壇(新竹,1909年拆除)",
    lat: 24.804211,
    lng: 120.970256
  },
  {
    name: "泉郡富美宮(中國福建泉州)",
    lat: 24.894586,
    lng: 118.582945
  },
  {
    name: "五府千歲王船(相傳漂至南鯤鯓沙汕)",
    lat: 23.28,
    lng: 120.1
  },
  {
    name: "安溪清水巖(清水祖師祖庭,中國福建泉州)",
    lat: 25.1271,
    lng: 118.1139
  },
  {
    name: "武當山天柱峰金殿(玄天上帝道場,中國湖北)",
    lat: 32.4003,
    lng: 111.004
  },
  {
    name: "漳州府漳浦縣京仔社(中國福建)",
    lat: 24.120234,
    lng: 117.608852
  },
  {
    name: "白礁慈濟宮(保生大帝祖廟,中國福建漳州)",
    lat: 24.48,
    lng: 117.94778
  },
  {
    name: "漳州府(開漳聖王信仰原鄉,中國福建)",
    lat: 24.5128,
    lng: 117.6518
  },
  {
    name: "霖田祖廟(三山國王祖廟,中國廣東揭西)",
    lat: 23.43,
    lng: 115.83
  },
  {
    name: "山西芮城永樂宮(呂仙公祖庭,中國山西)",
    lat: 34.69,
    lng: 110.69
  },
  {
    name: "福建泉州(神農大帝香火原鄉,中國)",
    lat: 24.91,
    lng: 118.58
  },
  {
    name: "花蓮吉安田浦金母顯靈聖地(民國37年降鸞起家)",
    lat: 23.977904,
    lng: 121.586703
  },
  {
    name: "福建(中壇元帥香火原鄉,中國)",
    lat: 24.5,
    lng: 118.1
  },
  {
    name: "福建泉州府晉江縣(郭姓六房祖佛郭聖王原鄉,中國)",
    lat: 24.81,
    lng: 118.58
  },
  {
    name: "柳營查畝營(代天巡狩李府千歲王船放流起點,台南)",
    lat: 23.28,
    lng: 120.31
  },
  {
    name: "北園別館(明鄭鄭經園亭,開元寺前身,台南)",
    lat: 23.01187,
    lng: 120.22282
  },
  {
    name: "福州湧泉寺(曹洞宗閩剎,中國福建)",
    lat: 26.0455,
    lng: 119.295
  },
  {
    name: "福建泉州府同安縣(霞海城隍香火原鄉,中國)",
    lat: 24.75,
    lng: 118.15
  },
{
    name: "福州白龍庵(五福大帝祖廟,中國福建福州)",
    lat: 26.06,
    lng: 119.3
  },
  {
    name: "福建泉州府城(陳姓鄉族渡台原鄉,中國)",
    lat: 24.91,
    lng: 118.59
  },
  {
    name: "廣東梅縣陰那山靈光寺(慚愧祖師祖庭,中國廣東)",
    lat: 24.38,
    lng: 116.25
  },
  {
    name: "金門新頭伍德宮(蘇府王爺祖廟,中國福建金門)",
    lat: 24.44,
    lng: 118.32
  },
  {
    name: "澎湖紅木埕武聖廟(關聖帝君)",
    lat: 23.571158,
    lng: 119.575211
  },
  {
    name: "鼓山龍水港化龍宮(高雄)",
    lat: 22.655,
    lng: 120.275
  },
  {
    name: "福建泉州(廣澤尊王金身原鄉,中國)",
    lat: 24.91,
    lng: 118.58
  },
  {
    name: "福州閩侯縣南嶼鎮南旗村西來庵(中國福建福州)",
    lat: 25.98,
    lng: 119.22
  },
  {
    name: "蘇府王爺神柴(康熙23年漂至鹿港外海)",
    lat: 24.07,
    lng: 120.42
  },
  {
    name: "南京毘盧寺僧伽訓練班(太虛大師創辦,中國江蘇)",
    lat: 32.04,
    lng: 118.8
  },
  {
    name: "竹坑水圳(九天玄女神像漂流顯聖地,台中龍井)",
    lat: 24.175,
    lng: 120.543
  },
  {
    name: "泉州天后宮(康家祖佛隨請過台原鄉,中國福建)",
    lat: 24.91,
    lng: 118.58
  },
  {
    name: "港墘庄福德祠(五顯大帝康熙年間原祀地,日治廢庄,台南仁德)",
    lat: 22.96,
    lng: 120.26
  },
  {
    name: "隆德寺(噶瑪噶舉傳承主座,印度錫金)",
    lat: 27.38,
    lng: 88.58
  },
  {
    name: "薩迦寺(薩迦派祖寺,中國西藏)",
    lat: 28.9,
    lng: 88.02
  },
  {
    name: "平鎮社子元和宮(三官大帝爐主輪祀,無固定廟址,桃園)",
    lat: 24.96,
    lng: 121.23
  }
];












