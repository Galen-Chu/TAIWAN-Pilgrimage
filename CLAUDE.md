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
- **現況(v9.7 收尾,2026-12-02)**:temples 165/lineages 119(37 網絡)/註冊表 43 系統/
  originGroup 46/遺構 10/MOI 12,432 筆;**驗證警告基線 8**(遺構+泛厲祀,皆預期)。
  階段紀錄(O 系列、v5–v9.7)見 `docs/HISTORY.md` 與 `docs/ROADMAP.md`;**新條目 append 到
  HISTORY.md,本檔只更新這一條現況**。
- **全域僅餘**:MOI Q1 季更(2026-01 資料發布後)、O4 行動裝置實測(需使用者實機)、
  吳府第二邊(俟廟方名冊/謁祖報導/廟誌點名;候選和美和安宮屬推斷不畫)。
- 查證不到的邊誠實結案不畫(吳府先例),新出處出土即可翻案(城隍 v9.7 先例);二說並存標「存爭議」。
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
