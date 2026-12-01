# CLAUDE.md — 台灣進香地圖開發指南(給 Claude Code)

本檔供任何電腦上的 Claude Code 接手開發用。跨機器工作時沒有舊對話記憶,
以本檔與 docs/ 文件為準;文件之間有衝突時,以 docs/REQUIREMENTS.md 的決策為準。

## 專案一句話

以「神靈落地點 + 廟宇源流 + 個人進香之路」為核心的台灣廟宇互動地圖。
純靜態前端(HTML/CSS/JS + Leaflet + OSRM),無建置工具、無後端。

## 接手順序(必讀文件)

1. `README.md` — 專案現況與 Roadmap(階段進度以這裡為準)
2. `docs/REQUIREMENTS.md` — 已定案決策 D1–D14 與決策日誌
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
  健康度(建議與每季 O6 資料更新一起跑)。**已知模式**:zh.wikipedia.org
  對本機腳本節奏全面回 HTTP 429(防爬限流,含 6 秒退避重試仍如此),
  wiki 出處請以瀏覽器人工複核,健檢 FAIL 僅為限流假警報。
- O 系列工程優化批已上線歸檔(2026-10-07,docs/ROADMAP.md「O 系列執行歸檔」):
  CI 驗證/源流圖例與網絡篩選/出處健檢工具/vendor 自托管/更名同步/
  MOI 12,425 筆;遺留 O4 行動裝置實測待實機執行。
- E 系列已進入執行期:v5.0(E1 續批——保生大帝首批/開漳聖王系統)完成並
  歸檔(2026-11-30,git tag `v5.0`,docs/ROADMAP.md「v5.0 執行歸檔」);
  v5.1(2026-12-01)三山國王系統(霖田→台南,鹿港/義山宮節點)+開漳聖王
  續充(仁和宮→新店太平宮);現況 temples 86/lineages 71/註冊表 21 系統/
  MOI 12,432 筆;下一輪三官大帝起,詳 ROADMAP「三、E 系列開發安排」。
- 待辦:南鯤鯓分香網絡持續策展(已收 4 組關係,兩輪查證暫無新具名權威出處);
  富美系——鹿港富美宮(無可驗證網頁出處)、新竹富美宮(蕭潘郭三府組成歧異)
  俟有出處再收;范府千歲獨立系統查無可考鏈,待文獻;東港東隆宮溫府千歲源流
  待查;田中參天宮(無座標)待查;協天廟戰後四鸞堂俟有出處再收;新莊地藏庵
  維持無邊結論(厲祀起家);v5.0 新增——大溪仁和宮「全台開基」自稱待查;
  v5.1 新增——彰化溪湖荷婆崙霖肇宮(三山國王台灣分靈大宗)俟具名出處收錄、
  屏東潮州忠主宮(鎮公所頁抓取失敗)俟複查、鹿港三山國王廟/九甲圍義山宮
  源流僅「移民帶入」層級(節點已收,不畫邊)、「三山老祖」名稱歸屬待查。
- 擴充候選:見 docs/ROADMAP.md(E1–E6:儒釋道系統、泉漳潮原鄉、藏傳、日治遺留、
  原民聖地、其他民俗)。範疇總綱=D14(2026-11-30:現行五大類核心＋歷史遺構
  歷史層;西拉雅祀壺俟社群同意;新興宗教/世界宗教暫不收);新維度/新節點類型
  資料模型另立 D15;原民聖地類未獲社群同意一律不收。
  E 系列開發安排見 ROADMAP「三、E 系列開發安排」。
- UI 驗證工具:headless Chrome via Selenium(腳本 `data/raw/browser-smoke.py` 與
  `data/raw/journey-e2e.py`,gitignored,以 PMS 專案 `.blackvenv` 執行)。
- repo 曾多次改名(現為 `Galen-Chu/TAIWAN-Pilgrimage`),本地 remote 已同步,勿改回舊 URL。
