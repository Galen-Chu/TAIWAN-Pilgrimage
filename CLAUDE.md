# CLAUDE.md — 台灣進香地圖開發指南(給 Claude Code)

本檔供任何電腦上的 Claude Code 接手開發用。跨機器工作時沒有舊對話記憶,
以本檔與 docs/ 文件為準;文件之間有衝突時,以 docs/REQUIREMENTS.md 的決策為準。

## 專案一句話

以「神靈落地點 + 廟宇源流 + 個人進香之路」為核心的台灣廟宇互動地圖。
純靜態前端(HTML/CSS/JS + Leaflet + OSRM),無建置工具、無後端。

## 接手順序(必讀文件)

1. `README.md` — 專案現況與 Roadmap(階段進度以這裡為準)
2. `docs/REQUIREMENTS.md` — 已定案決策 D1–D16 與決策日誌
3. `docs/CONCEPT.md` — 三層地圖結構、資料模型、神明名稱政策(D9)
4. `docs/DATA_SOURCES.md` — 資料來源、匯入管線、資料品質備註
5. `docs/ROADMAP.md` — 階段歸檔與擴充評估候選(E1–E6)

## 工作規則

- **語言**:與使用者溝通及專案文件用繁體中文;commit message 用英文。
- **開發流程**:分支開發 → 驗證通過 → **使用者核准後才 merge 回 main 並 push**
  (merge/push 是檢查點,未經明示核准不得 push)。
- **分支與合併**:分支命名 `feat/<階段>-<主題>` 或 `docs/<主題>`;
  合併用 `git merge --no-ff` 保留階段紀錄。

## 資料層規則

- **D9 原名保留**:`mainDeityRaw` 一律保留原始主祀神名(含「未記載」),
  正規化只寫入 `deitySystems`/`primarySystem`,絕不覆寫原名。
  canonical 名只是系統代表名,不是唯一正確稱呼;別名對照表在 `data/deities.js`,
  擴充時應附源流註記。
- **產生檔勿手改**:`data/moi-temples.js` 由 `tools/import-moi-data.js` 產生
  (data/raw/ 缺檔會自動下載內政部 8203 XML)。修改註冊表或來源後重新執行產生。
- **驗證必跑**:任何資料變更後執行 `node tools/validate-data.js`,
  必須 0 錯誤才能 commit;2026-10-07 起 GitHub Actions 亦於 push/PR
  自動執行(`.github/workflows/validate.yml`)。
- **新增策展資料**:廟宇加 `data/temples.js`(精選落地點才提供 nameEn/addressEn);
  源流加 `data/lineage.js`,每筆必填 `status`(確定/存爭議/待查)與 `source`,
  查證不到就誠實標「待補」,不得捏造出處。

## 已知事項

- 寫入中文內容後請掃描 U+FFFD 損壞字元(rg "\x{FFFD}"),發現立即修復;
  驗證器亦內建此檢查。
- 待辦:lineage id 56(玄天上帝)出處 `tour.yunlin.gov.tw` 於 2026-10-07 健檢時
  連線逾時,2026-11-30 健檢恢復 HTTP 200(伺服器間歇性故障,持續觀察;
  替代出處仍列為改善項);`node tools/check-evidence.js` 可隨時複查出處
  健康度(建議與每季 O6 資料更新一起跑)。**wiki 429 已解決**(2026-12-01
  v6.3):健檢改雙 UA 策略——先自述 UA(`TAIWAN-Pilgrimage-evidence-check`,
  Wikipedia 依機器人政策對自述客戶端寬容),4xx 時退回瀏覽器 UA 重試
  (pixnet 等站相反);74 URL 全數通過。
- O 系列工程優化批已上線歸檔(2026-10-07,docs/ROADMAP.md「O 系列執行歸檔」):
  CI 驗證/源流圖例與網絡篩選/出處健檢工具/vendor 自托管/更名同步/
  MOI 12,425 筆;遺留 O4 行動裝置實測待實機執行。
- E 系列 v5.0–v6.19 衝刺(tag `v6.0`)+ v7.0–v7.11 深度補查均已完成:
  現況 temples 132/lineages 95(30 網絡)/註冊表 43 系統/遺構 9/
  originGroup 45(泉州28/漳州7/潮州4/客家4/福州1)/MOI 12,432 筆/稀疏沿革 0。
  v7.x 階段:沿革豐富化 20+ 間、originGroup +8(39→44)、重複修複 3 組
  (保安宫/學甲慈濟宫/指南宫)、新增彰化南瑤宫+分香邊、第四座安海觀音分香邊。
  Pending:O4 行動裝置實測、MOI Q1 季更(2026-01)。
  v8.x 邊補充進行中(至 v8.8):汐止拱北殿(呂洞賓第二邊)/高雄文武聖殿(澎湖
  關帝分香邊)/東港東隆宮(溫府千歲節點)/基隆慶安宮(漳州媽祖,originGroup)/
  新竹長和宮(外媽祖節點)/高雄三鳳宮(中壇元帥第二邊)/安平開台天后宮(1661
  鄭成功迎湄洲媽)/台南開基永華宮(1662 陳永華迎泉州廣澤尊王,第二邊)/
  臺南西來庵(五福大帝第二邊,噍吧哖事件名廟,分靈源頭數說並存標待查)/
  台南三官大帝廟(MOI 座標解鎖,v5.2 擱置項→三官大帝網絡成立)/
  鹿港奉天宮神柴漂流邊(蘇府千歲第二邊,v6.17 二說並存之漂流說落地)/
  鹿谷鳳凰山寺→社頭龍鳳山寺(慚愧祖師第二邊,黑令旗分香 1946,MOI 座標)/
  八里大眾廟+1934 迎香火邊(文武大眾爺第二邊,與 1912 新莊說並陳成蘆洲雙源)/
  樹林鎮南宮(五年千歲第二邊,官網逐字分香自馬鳴山 1958,雲嘉移民北傳例)/
  番仔園新龍宮(朱府千歲第二邊,1959 中研院調查分靈說 vs 廟碑唐山說→存爭議)/
  臺灣省城隍廟(城隍四代表補完:府1669/都1891/省1945/移民霞海1821,節點輪);
  城隍/吳府二網絡之第二邊經查公開文獻無具名分香紀錄(城隍=官祀體制,護安宮
  金門行為純交流),俟文獻再議;
  現況 temples 146/lineages 105(31 網絡)/originGroup 46/遺構 9。
- 工具陷阱:PowerShell 內聯 node -e 傳中文參數會發生編碼損壞(v6.3 曾把
  deities.js 一個字毀為 3 個 U+FFFD)——含中文內容的批次修改一律寫腳本
  檔執行,勿用內聯命令。
- 擴充候選:見 docs/ROADMAP.md(E1–E6:儒釋道系統、泉漳潮原鄉、藏傳、日治遺留、
  原民聖地、其他民俗)。範疇總綱=D14(2026-11-30:現行五大類核心＋歷史遺構
  歷史層;西拉雅祀壺俟社群同意;新興宗教/世界宗教暫不收);資料模型已定案:
  歷史遺構=D15(僅收節點不畫邊,試作期隨精選層)、原鄉族群=D16
  (originGroup 選填欄位,僅具名出處可考者填,不得由神明系統推斷);
  原民聖地類未獲社群同意一律不收。
  E 系列開發安排見 ROADMAP「三、E 系列開發安排」。
- UI 驗證工具:headless Chrome via Selenium(腳本 `data/raw/browser-smoke.py` 與
  `data/raw/journey-e2e.py`,gitignored,以 PMS 專案 `.blackvenv` 執行)。
- repo 曾多次改名(現為 `Galen-Chu/TAIWAN-Pilgrimage`),本地 remote 已同步,勿改回舊 URL。
