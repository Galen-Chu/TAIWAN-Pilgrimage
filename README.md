# 台灣進香朝聖地圖 | Taiwan Pilgrim Map

> 標記神靈在台灣的落地點，連結廟宇之間的源流，並記錄你自己的進香之路。

本專案原為「台灣香客大樓地圖」，自 2026-08 起轉向新的核心概念：從「住宿定位」走向「信仰地圖」——以台灣廟宇為節點、以神靈源流為連結、以個人進香足跡為縱軸的互動地圖。

*A bilingual (中文/English) interactive map. Formerly the "Taiwan Pilgrim Building Map", pivoting toward a belief-oriented map of temples, deity lineages, and personal pilgrimage journeys.*

**線上版**:https://galen-chu.github.io/TAIWAN-Pilgrimage/

## 核心概念

地圖由三層構成，用「連結」串起來：

1. **廟宇節點** — 全台廟宇基本資訊（名稱、主祀神、地址、座標、創建年代等）。
2. **神靈落地點與源流連結** — 標記神靈在台灣「落地生根」的具體位置（開基廟、祖廟、歷史登陸點等），並以源流連結（分香、謁祖進香、遶境）呈現廟宇之間的傳承關係。
3. **個人進香之路** — 記錄自己走過的廟宇，連成屬於自己的進香足跡與統計。

詳細說明見 [docs/CONCEPT.md](docs/CONCEPT.md)。

## 現有功能（香客大樓時期已實作）

- **互動地圖**：Leaflet.js + OpenStreetMap，目前收錄 24 間寺廟種子資料
- **篩選**：依主祀神（媽祖、五府千歲、保生大帝、關聖帝君、呂洞賓、佛教、觀音菩薩、土地公）與區域（北/中/南/東）篩選
- **搜尋**：中英文廟名與地址搜尋
- **雙語介面**：中文/英文切換
- **路線規劃**：OSRM 路線規劃，顯示距離與預估時間
- **響應式設計**：桌機、平板、手機皆可用

## 規劃功能（核心概念轉向後，需求已定案 2026-08-18）

- [x] **分層地圖**：全量立案廟宇為淺色底圖（延遲載入 + 叢集）+ 精選落地點（開基廟、祖廟、歷史登陸點）強調圖層
- [x] **源流連結**：分香/謁祖/承繼/法脈/輪祀關係線，二十五個信仰網絡共 83 筆（媽祖/觀音/關聖帝君/玉皇/地藏/阿彌陀佛/齋教/文武大眾爺/五府千歲/池府千歲/清水祖師/玄天上帝/蕭府王爺/朱府千歲/吳府千歲/保生大帝/開漳聖王/三山國王/呂洞賓/神農大帝/瑤池金母/中壇元帥/廣澤尊王/李府千歲/釋迦牟尼佛），含外部源頭節點與 evidenceUrl 出處；各待查項見 CLAUDE.md
- [x] **依原鄉族群篩選**：D16 originGroup 節點屬性（泉州/漳州/潮州/客家，30 節點，皆具名出處可考）；勾選時僅精選層篩選，全量底層無此欄位暫隱（同香客大樓篩選先例）；源流線不受原鄉篩選影響
- [x] **進香 check-in**：記錄參拜（時間、備註），精選與底圖廟宇皆可打卡
- [x] **進香足跡**：參拜紀錄依時間連成路線圖層，統計參拜次數/廟數/神明涵蓋，已參拜標記金環
- [x] **資料儲存與備份**：localStorage 保存（重載持久），支援 JSON（完整備份）與 GPX（足跡路線）匯入匯出（無後端）
- [x] **香客大樓資訊**：舊資料降階為廟宇屬性欄位（`lodging`），彈窗/詳情卡顯示，並提供「僅顯示有香客大樓」篩選器供規劃進香住宿
- [x] **語言政策調整**：介面與資料中文為主（D6），移除全介面英文化切換，英文命名僅用於精選落地點（次要行顯示）
- [x] **資料擴充**：匯入政府開放資料與策展資料（全量底層 12,432 筆已產生 `data/moi-temples.js`，2026-11-30 季更；座標經 2026-08-21 複校與 OSM 校正）

決策詳情見 [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)；階段歸檔與擴充評估候選見 [docs/ROADMAP.md](docs/ROADMAP.md)。

## 技術堆疊

- **前端**：HTML5、CSS3、JavaScript（ES6+）
- **地圖**：Leaflet.js + OpenStreetMap 圖磚
- **路線**：Leaflet Routing Machine + OSRM
- **相依套件**：Leaflet 生態系自托管於 `vendor/`（不經 CDN，版本與授權見 `vendor/README.md`）
- **無建置工具**：純靜態檔案

## 專案結構

```
pilgrim-map/
├── index.html              # 主頁面
├── css/
│   ├── styles.css          # 主要樣式
│   └── responsive.css      # 響應式樣式
├── js/
│   ├── app.js              # 主控制器
│   ├── map.js              # 地圖初始化、標記與圖層控制
│   ├── base-layer.js       # 全量廟宇底圖（延遲載入 + 叢集）
│   ├── lineage-layer.js    # 源流連結圖層（十五個信仰網絡）
│   ├── journey.js          # 進香足跡儲存（localStorage + JSON/GPX）
│   ├── journey-ui.js       # 打卡表單、足跡圖層與側欄面板
│   ├── filters.js          # 篩選功能
│   ├── search.js           # 搜尋功能
│   ├── routing.js          # 路線規劃
│   └── i18n.js             # 介面文字（D6：中文為主）
├── data/
│   ├── temples.js          # 精選廟宇節點（策展層，116 筆；含歷史遺構 9）
│   ├── lineage.js          # 源流連結資料（二十五個信仰網絡，83 筆）
│   ├── deities.js          # 神明名稱註冊表（原名保留 + 系統歸類）
│   └── moi-temples.js      # 全量廟宇底層（12,432 筆，generated；2026-11-30 季更）
├── docs/
│   ├── CONCEPT.md          # 核心概念說明
│   ├── DATA_SOURCES.md     # 資料來源評估
│   ├── REQUIREMENTS.md     # 需求決策清單
│   └── ROADMAP.md          # 階段歸檔與擴充評估候選
├── tools/
│   ├── import-moi-data.js  # 內政部 8203 匯入管線（node tools/import-moi-data.js）
│   ├── validate-data.js    # 資料驗證腳本（node tools/validate-data.js）
│   └── check-evidence.js   # 源流出處連結健檢（node tools/check-evidence.js [--strict]）
├── vendor/                 # 第三方函式庫自托管（版本與授權見 vendor/README.md）
│   ├── leaflet/
│   ├── leaflet-routing-machine/
│   └── leaflet.markercluster/
└── README.md
```

## 本機執行

1. 進入專案目錄
2. 啟動本機伺服器：
   ```bash
   python -m http.server 8080
   ```
3. 瀏覽器開啟 `http://localhost:8080`

## 部署

已部署於 **GitHub Pages**（2026-08-31 啟用，D7 定案）：<https://galen-chu.github.io/TAIWAN-Pilgrimage/>

來源為 main 分支根目錄，merge/push 後自動更新線上版；push/PR 亦自動執行資料驗證（`.github/workflows/validate.yml`，O1）。其他靜態托管（Netlify 拖放資料夾、任何網頁伺服器）皆可作為備選。

## Roadmap

| 階段 | 內容 | 狀態 |
|------|------|------|
| v0.x | 香客大樓地圖（24 間寺廟、篩選、搜尋、路線） | ✅ 完成 |
| v0.9 | 核心概念轉向、資料模型重構、全量匯入管線、神明名稱註冊表 | ✅ 完成（2026-08-18） |
| v1.0 | 分層地圖 + 落地點標記 + 源流連結圖層 | ✅ 完成（2026-08-21；源流首批＝媽祖，其餘五系統策展中） |
| v1.x | 個人進香之路（check-in、足跡、統計、匯入匯出） | ✅ 完成（2026-08-24，E2E 16/16） |
| v2.0（2026-08 策展衝刺） | 部署上線＋六大系統＋齋教＋文武大眾爺源流策展（四輪，D7/D10/D11） | ✅ 完成（2026-08-31，歸檔見 [docs/ROADMAP.md](docs/ROADMAP.md)；git tag `v2.0`） |
| v3.0 | 王爺系統首批（E1）＋鸞堂收錄（E6）＋D5/D6 UI 收尾（D12） | ✅ 完成（2026-08-31；git tag `v3.0`） |
| v4.0 | 玄天上帝＋清水祖師首批、王爺深挖（池府千歲）、新增「輪祀」關係（D13） | ✅ 完成（2026-09-01） |
| v4.1 | 單府王爺擴充（蕭府王爺北斗富美舘、朱府千歲水裡港福順宮）；v4.x 歸檔 | ✅ 完成（2026-09-01；git tag `v4.0` 涵蓋 v4.x） |
| v4.2 | 富美系各廟（聚寶宮/梧棲/花壇）、吳府（鹿港護安宮）、E1 待查項收錄（清福寺/永福岩/受福宮） | ✅ 完成（2026-09-01） |
| O 系列（工程優化批） | 快修批（更名同步/圖釘修復/vendor 自托管/OG 分享圖）＋O1 CI 驗證＋O2 源流圖例與網絡篩選＋O3 出處健檢工具＋O6 資料季更（12,425 筆） | ✅ 完成（2026-10-07，歸檔見 [docs/ROADMAP.md](docs/ROADMAP.md)；CI 首跑綠、線上驗收 19 項全過） |
| v5.0（E1 續批） | D14 範疇總綱定案（核心＋歷史層）；保生大帝源流首批（白礁→學甲上白礁謁祖/大龍峒保安宮）＋開漳聖王系統（仁和宮→景福宮、碧山巖）＋MOI Q4 季更 12,432 筆 | ✅ 完成（2026-11-30；E 系列開發安排見 [docs/ROADMAP.md](docs/ROADMAP.md)） |
| v5.1（E1 續） | 三山國王系統（霖田祖廟→台南三山國王廟 1729；鹿港/九甲圍義山宮節點）＋開漳聖王續充（仁和宮→新店太平宮 1807） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v5.2（E1 續） | 三官大帝系統（擴散型網絡，節點優先：開基三官廟 1778/八德三元宮）＋呂洞賓源流首條（芮城永樂宮→台北指南宮 1882） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v5.3（E1 續） | 神農大帝系統（福建泉州→三重先嗇宮 1745 待查；公館五穀宮節點；田都元帥明確排除） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v5.4（E1 續） | 瑤池金母系統（台灣本土起源型：花蓮吉安田浦顯靈聖地承繼→勝安宮/慈惠堂總堂；240 筆） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v5.5（E1 續） | 中壇元帥系統（福建原鄉→新營太子宮 1688 建廟；255 筆） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v5.6（E1 續） | 廣澤尊王系統（福建晉江郭姓祖佛→南勢街西羅殿 1718；台灣祖廟與進香中心） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v5.7（E1 續充/複查） | 三山國王續充（忠主宮確定/霖肇宮待查）＋神農大帝境內分香（五鶴山→玉里春日 1954） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.0（E4 歷史層試作） | D15 歷史遺構資料模型定案＋三點試作（桃園忠烈祠〔桃園神社〕/吉安慶修院/臨濟護國禪寺） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.1（E2 原鄉試作） | D16 originGroup 模型定案＋首批 12 節點標籤（泉州 4/漳州 3/潮州 3/客家 2，皆具名出處可考） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.2（E2 擴充＋修復） | originGroup 擴充至 29 節點；修復 v0.x 重複條目（保安宮/學甲慈濟宮併入策展版）；興元宮/左鎮三官大帝廟節點（源流邊俟對端座標） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.3（篩選 UI＋李府千歲） | **依原鄉族群篩選上線**（29 節點直接實作，D16 門檻為建議值）；李府千歲系統（柳營→蘇厝真護宮王船留祀）；O1 moi diff 工具＋健檢自述 UA | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.4（E2E 回歸＋慶安宮＋釋教組合神） | origin filter E2E 18 斷言全過（Selenium headless）；西港慶安宮節點（1712，臺灣第一香；蘇厝香線兩說並存不畫邊）；三寶佛/西方三聖入註冊表（組合神名） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.5（慈惠堂法脈＋三崇宮＋鸞堂型神系） | 松山慈惠堂節點＋花蓮總堂→松山法脈邊（1970「請回印令承傳母命」官網逐字）；平鎮三崇宮節點（漳州三界爐 1765，originGroup 第 30 節點達標）；九天玄女/濟公活佛入註冊表（31 系統） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.6（釋迦牟尼佛首輪） | 釋迦牟尼佛系統（歸類 1,098 筆，全量最大宗）＋北園別館承繼→台南開元寺（1690 改建海會寺，台灣最早官建佛寺） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.7（延平郡王＋彌勒佛） | 延平郡王（鄭成功）系統（開台聖王/國姓爺同指，歸類 75 筆）＋台南鄭氏家廟節點（1663 鄭經建）；彌勒佛系統（歸類 87 筆） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.8（E4 遺構擴充） | 通霄神社（1937，戰後忠烈祠奉祀鄭成功）＋嘉義神社（1915/1943，現射日塔）＋台北西本願寺（1901 淨土真宗別院）——遺構 3→6 | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.9（歷史遺構層上線） | 新竹神社（1918，戰後為靖廬之特殊案例）——遺構 7；**獨立「歷史遺構層」圖層開關實作**（D15 門檻彈性提前，遺構節點灰階⛩圖示獨立叢集）；E2E 21 斷言全過 | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.10（遺構座標攻堅） | 花蓮港神社（1916，現花蓮縣忠烈祠祀鄭成功）＋台中神社（1912/1940，遺址座標取自現址孔子廟）——遺構 9 | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.11（台南聚焦輪） | **台南四大古剎補齊**——竹溪寺（1664 說台灣最早佛寺，2024 重建落成）＋法華寺（夢蝶園→1684 建寺，善慧上人住持） | ✅ 完成（2026-12-01；詳 [docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |
| v6.x 起（E 系列） | 擴充續輪策展、獨立歷史層圖層（遺構 ≥10 筆時）；E2 續充/E3/E5–E6 詳安排 | 📋 開發安排已定（[docs/ROADMAP.md](docs/ROADMAP.md)「E 系列開發安排」） |

## 資料來源

候選資料來源（政府開放資料、OSM、Wikidata、宗教百景等）與評估，見 [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md)。

## 參與貢獻

- 新增或校正廟宇資料與源流關係
- 協助中英文翻譯
- 回報 bug、建議功能

## Credits

- Map Data: [OpenStreetMap](https://www.openstreetmap.org)
- Routing: [OSRM](http://project-osrm.org/)
- Map Library: [Leaflet.js](https://leafletjs.com/)
- Open Data: [政府資料開放平臺](https://data.gov.tw)

## License

MIT License
