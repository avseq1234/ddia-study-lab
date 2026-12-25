<div align="center">

# DDIA Study Lab（繁體中文版）

### 動手玩，學會 *Designing Data-Intensive Applications*。

[English README](README.en.md)

**160 張互動圖表**、章節內的 **43 個動手實驗**、收錄 84 題系統設計練習的**離線練習工作室**（49 題章節練習 + 35 題經典題目），每一章還有逐步旁白與面試重點，涵蓋 DDIA 第 2 版全書。最後把所學用在期末專題：設計一個 AI 平台。

<img src="assets/demo.gif" alt="Tracing a route through the leader-failover diagram: PATH, pick Client, pick Follower 2, and the shortest path lights up" width="80%">

<sub>領導者容錯移轉（第 6 章）：選擇起點與終點節點，圖表就會點亮兩者之間的路徑。</sub>

<a href="#誠實說明提案與已實作"><img src="assets/badges/status.svg" alt="Status: design prototype"></a> <a href="https://github.com/Hurdadd/ddia-study-lab"><img src="assets/badges/stars.svg" alt="GitHub stars"></a> <a href="LICENSE"><img src="assets/badges/license.svg" alt="License: AGPL-3.0-only"></a> <a href="https://ddia-study-lab.vercel.app/"><img src="assets/badges/languages.svg" alt="Documentation: Persian and English"></a> <a href="https://ddia-study-lab.vercel.app/"><img src="assets/badges/website.svg" alt="Website: public"></a>

14 章 · 160 張互動圖表 · 43 個章內實驗 · 84 題工作室練習（49 章節 + 35 經典） · 15 份 ADR · 1 個期末專題

原作者：**[hurdad ashouri](https://github.com/Hurdadd)** · 原專案：[Hurdadd/ddia-study-lab](https://github.com/Hurdadd/ddia-study-lab)

⭐ 如果對你有幫助，請為[原專案](https://github.com/Hurdadd/ddia-study-lab)加星，並分享給正在準備系統設計面試的人。

</div>

## 翻譯進度

這是 [Hurdadd/ddia-study-lab](https://github.com/Hurdadd/ddia-study-lab) 的繁體中文翻譯，目前為試譯階段。

| 內容 | 狀態 |
| :--- | :--- |
| README、[首頁](index.html) | ✅ 繁體中文 / 英文可切換 |
| [第 1 章](ch1-tradeoffs/index.html)正文、3 個章內實驗、術語懸浮提示 | ✅ 繁體中文 / 英文可切換 |
| 第 1 章圖表內的文字、[習題解答](ch1-tradeoffs/solutions.html) | ⏳ 仍為英文 |
| 第 2–14 章、名詞解釋頁、練習工作室、期末專題 | ⏳ 仍為英文／波斯文 |

線上網站 [ddia-study-lab.vercel.app](https://ddia-study-lab.vercel.app/) 是原作者的英文／波斯文版。要看繁體中文版，請依照[在本機執行](#在本機執行)的步驟。

## 星星數快照（原專案）

<a href="https://github.com/Hurdadd/ddia-study-lab?tab=stargazers"><img src="assets/star-history.svg" width="880" alt="Star count snapshot of current stargazers"></a>

這張圖依據目前仍為原專案加星的帳號重新繪製，所以是快照，不是只增不減的歷史紀錄：有人取消加星，他的點就會從曲線上消失。徽章、網站標示和 [`assets/stars.json`](assets/stars.json) 記錄的是目前數量。

## 重點速覽（給人類與 AI agent）

- **這是什麼：**《Designing Data-Intensive Applications》第 2 版的免費靜態研讀網站，外加系統設計練習工作室。沒有後端、不需帳號、不需 API key；章節、計算器、實驗與工作室都在瀏覽器裡執行。
- **語言：**繁體中文（首頁與第 1 章）、英文，以及波斯文（尚未翻譯的頁面，由右至左）；支援淺色與深色主題。
- **涵蓋主題：**複寫、分片、交易、共識、儲存引擎、批次與串流處理、CDC、exactly-once、綱要演進、倫理。
- **互動內容：**160 張圖表、43 個章內實驗（每章 3 個，第 6 章 4 個），以及收錄 84 題的練習工作室（49 題章節練習 + 35 題經典題目）。執行練習時，可以看到封包流動、瓶頸浮現，以及通過或失敗的判定。
- **名詞解釋：**章節裡有 287 個技術術語帶虛線底線，其中 226 個附有圖表。滑鼠停留會顯示一行定義，點擊則開啟完整條目：不含術語的日常場景、比喻、附關鍵數字的技術說明、延伸段落與常見陷阱。索引在 [`glossary/index.html`](glossary/index.html)，每章也有自己的條目頁。
- **入口：**[`index.html`](index.html)、`ch1-tradeoffs/` 到 `ch14-doing-right/`、[`glossary/index.html`](glossary/index.html)、[`studio/index.html`](studio/index.html)、[`final-project/index.html`](final-project/index.html)。
- **機器可讀摘要：**[`llms.txt`](llms.txt)。工作室內部說明：[`docs/STUDIO.md`](docs/STUDIO.md)。
- **隱私：**不需帳號，也沒有追蹤 cookie。原作者的公開網站使用 Vercel Web Analytics 統計不含 cookie 的頁面瀏覽（網址、來源網頁、大略國家、裝置與瀏覽器），不會跨網站追蹤。練習答案與儲存的作品都留在你的瀏覽器裡；學習內容不會呼叫任何模型或平台 API。
- **執行方式：**`python3 -m http.server 8766 --bind 127.0.0.1`，然後開啟 `http://127.0.0.1:8766/`。
- **授權：**AGPL-3.0-only。獨立專案，與原書作者及 O'Reilly 無關。

## 為什麼有這個 repo

大多數分散式系統筆記停在定義，大多數 AI 平台 repo 則直接從基礎設施開始。這個專案把兩端接起來：

1. **打好基礎**：《Designing Data-Intensive Applications》第 2 版的 14 章，每章都有互動圖表、三到四個章內實驗、老師式講解、面試重點與習題解答；以英文版每分鐘 150 字計算，每章約 45–105 分鐘。
2. **練習為決策辯護**：期末專題工作坊把這些章節變成一個連貫的 AI 平台設計：需求 → 估算 → ADR → 請求流程動畫 → 復原演練 → 作品集佐證。
3. **誠實交代範圍**：提案就標示為*提案*，實測就標示為*實測*。沒有假的基準測試，也不會暗示已有正式上線的系統。

> **現在就能使用的：**教學網站、設計工作坊、計算器、架構／UML 圖，以及本機動畫導覽。平台 API、worker、資料庫、CDC、模型服務、真實評估與災難復原自動化**都尚未實作**。

## 你會得到什麼

| | |
| :--- | :--- |
| 📚 **14 個雙語章節** | 每章都有一覽表、常見面試題、常見錯誤與 5 分鐘檢查清單；以英文版每分鐘 150 字計算約 45–105 分鐘 |
| 📊 **160 張互動圖表** | 資料流、生命週期、UML 與決策樹，每張都附逐步旁白，就像老師站在黑板前 |
| 🔬 **43 個章內實驗** | 多數章節三個、第 6 章四個：做出決策、逐步推進事件、重播完整流程，看看當機、重試或延遲之後什麼還在 |
| 🔤 **287 個術語、226 張圖** | 章節中的術語帶虛線底線；停留看一行定義，點擊看完整條目 |
| 🛠️ **練習工作室** | 畫出設計、按下 **Run** 看封包流動，然後取得判定、分數、參考設計與逐步解答，全部在瀏覽器內完成 |
| 🧪 **49 題經審查的章節練習** | 分級、排定優先順序並附面試提要；另有 35 題經典系統設計題，工作室共 84 題；還有 [2026 年評估與 Senior/Staff 路徑](exercise-audit.html) |
| 🏗️ **期末專題：Own the Stack** | 一個 AI 平台、五種能力、十五份 ADR，附理由、替代方案、驗證方式與重新評估條件 |
| 🧮 **可編輯的估算** | 工作負載與成本計算，附 12 項明確假設與限制；改動數字，看看什麼會先撐不住 |
| 🛟 **有理由的復原目標** | 針對各種故障訂定 RPO/RTO 目標，附推導預算與演練計畫，而不是口號 |
| 🎭 **開發者視角** | 以七個虛構場景走過提案中的平台，包括 worker 中斷與恢復 |

## 從做中學：實驗與練習工作室

每一章在解釋概念的段落之後，都緊接著動手實驗。做出一個決策（例如同步或非同步複寫）、一次推進一個事件，或按下**播放完整流程**，看每個情境走到結局。

![章節實驗：一次寫入、一則被攔住的複寫訊息，以及一次過時的讀取](docs/media/chapter-lab.gif)

**練習工作室**是獨立的練習區，收錄 84 題（49 題來自章節，35 題是短網址、聊天系統這類經典題目）。在畫布上建立設計、按下 **Run**，就能看到封包沿著每條邊流動、過載的節點丟棄請求，並由判定卡指出瓶頸。接著可以評分、和參考設計比較，再打開逐步解答。工作室執行時不會呼叫 AI 或網路，儲存的作品都留在瀏覽器裡。

![工作室執行畫面：封包沿著邊流動，並出現判定卡](docs/media/studio-run.gif)

| 部分 | 位置 | 說明 |
| :--- | :--- | :--- |
| 章內實驗 | 每章各教學段落的結尾 | [`assets/concept-labs.js`](assets/concept-labs.js)，43 個有測試的確定性模型 |
| 練習工作室 | [`studio/index.html`](studio/index.html) | [工作室文件](docs/STUDIO.md)：執行、判定、評分、導覽、深層連結 |
| 章節練習 → 工作室 | `studio/index.html?exercise=ch8-ex4` | 開啟該題練習與參考設計 |

## 14 章學習地圖

| # | 章節 | 核心問題 | 圖表 |
| :--- | :--- | :--- | :---: |
| 01 | [資料系統架構的取捨（已翻譯）](ch1-tradeoffs/index.html) | 為什麼結帳、搜尋和報表需要不同的工具？ | 8 |
| 02 | [非功能需求](ch2-nonfunctional/index.html) | 延遲、容錯與成長要如何衡量？ | 10 |
| 03 | [資料模型與查詢語言](ch3-data-models/index.html) | 資料表、文件、圖或事件日誌，哪個適合？ | 11 |
| 04 | [儲存與檢索](ch4-storage-retrieval/index.html) | 如何快速找到一筆訂單，又能彙總數百萬筆？ | 10 |
| 05 | [編碼與演進](ch5-encoding-evolution/index.html) | 新舊版本的應用程式如何持續溝通？ | 9 |
| 06 | [複寫](ch6-replication/index.html) | 副本如何趨於一致？衝突又從何而來？ | 10 |
| 07 | [分片](ch7-sharding/index.html) | 如何把資料分散到多台伺服器而不產生熱點？ | 10 |
| 08 | [交易](ch8-transactions/index.html) | 最後一個座位歸誰？如何公平決定？ | 12 |
| 09 | [分散式系統的麻煩](ch9-distributed-trouble/index.html) | 回應一直沒來，事情到底發生了沒？ | 12 |
| 10 | [一致性與共識](ch10-consensus/index.html) | 領導者故障後，節點如何對下一任達成共識？ | 13 |
| 11 | [批次處理](ch11-batch-processing/index.html) | 如何可靠地從原始檔案產出完整的每晚報表？ | 15 |
| 12 | [串流處理](ch12-stream-processing/index.html) | 重複、遲到的事件與即時計數：如何保持正確？ | 13 |
| 13 | [串流系統的哲學](ch13-streaming-philosophy/index.html) | 衍生檢視如何保持可重建、可信賴？ | 14 |
| 14 | [做正確的事](ch14-doing-right/index.html) | 偏見、監控、同意：資料究竟是**為了什麼**？ | 13 |

## 期末專題六步驟

| 步驟 | 探索 | 你會得到 |
| :--- | :--- | :--- |
| **01 · 理解** | [專題總覽](final-project/index.html#overview) | 開發者、問題、輸入／輸出與第一個切片 |
| **02 · 估算** | [工作負載與成本](final-project/index.html#estimates) | 可編輯的計算、12 項假設與明確限制 |
| **03 · 決定** | [架構決策](final-project/index.html#decisions) | 15 份 ADR，附替代方案、理由、驗證方式與重新評估條件 |
| **04 · 追蹤** | [請求流程動畫](final-project/index.html#architecture) | 跟著一個提案中的請求穿越平台邊界 |
| **05 · 復原** | [RPO 與 RTO](final-project/index.html#recovery) | 針對各種故障的目標、復原預算與演練計畫 |
| **06 · 體驗** | [開發者視角](final-project/index.html#outcome) | 七個虛構場景，包括 worker 中斷與恢復 |

面試相關背景請[瀏覽附出處的證據](final-project/index.html#company-evidence)：一份官方練習與七則求職者自述，並註明其限制。

## 一個平台，五種能力

```mermaid
flowchart LR
    DEV([AI-app developer]) --> GW[Model Gateway<br/>budgets · deadlines · adapters]
    DEV --> CTX[Live Context<br/>versioned retrieval · CDC]
    CTX --> RT[Durable Runtime<br/>persisted runs · retries · fencing]
    RT --> INV[AI Investigator<br/>read-only · evidence + uncertainty]
    RT --> EVAL[Evaluation & Release<br/>frozen versions · trials · promotion]
    GW --> RT
    CTX --> INV
```

| 能力 | 提案中的職責 |
| :--- | :--- |
| **Live Context** | 有版本、有授權的資料；檢索新鮮度、CDC 與刪除防護 |
| **Durable Runtime** | 持久保存的執行與步驟、重試、所有權隔離與取消 |
| **AI Investigator** | 唯讀的事故調查，附證據與不確定性 |
| **Evaluation & Release** | 凍結的版本、資料集、試驗，以及以證據為依據的升版 |
| **Model Gateway** | 供應商轉接器、預算、期限、用量，以及後續的本地模型服務階段 |

設計從一個小型的端到端切片開始，之後附引用的問答應用應該能重用同一個核心。基礎模型訓練與多 GPU 訓練排程器不在第一個切片的範圍內。

## 每個復原數字背後都有理由

| 故障情境 | RPO 目標 | RTO 目標 | 適用界線 |
| :--- | :--- | :--- | :--- |
| Worker 當機 | 已確認的狀態遺失 **0** | **2 分鐘** | 資料庫與磁碟完好 |
| 資料庫／磁碟遺失 | **≤5 分鐘** | **≤30 分鐘** | ≤10GB 的合成試行；獨立備份 + WAL |
| 整個地區失效 | **≤15 分鐘** | **≤4 小時** | 跨地區冷復原；使用現行 IAM |
| 衍生檢索索引 | 權威資料遺失 **0** | **≤4 小時** | 來源完好；一百萬份文件的情境 |

**這些是選定的設計目標，不是實測結果，也不是託管 SLA。**目前只有目標受眾這項決策已被採納，技術 ADR 仍屬提案。[閱讀契約](final-project/recovery.json) · [查看演練指南](docs/RECOVERY.md)

## 在本機執行

只需要 Python **3.10+**，不需 API key 或資料庫。

```sh
git clone -b zh-hant https://github.com/avseq1234/ddia-study-lab.git
cd ddia-study-lab
python3 -m http.server 8766 --bind 127.0.0.1
```

開啟 **[localhost:8766](http://127.0.0.1:8766/)**，右上角的按鈕可以切換中文與英文。字型從 Google Fonts 載入，並有本機備用字型。計算器與動畫不會呼叫模型或平台 API。動畫由使用者控制，支援暫停、逐步播放、鍵盤操作與減少動態效果。

<details>
<summary><strong>開發與驗證</strong></summary>

已提交的 HTML 可直接使用。修改期末專題的原始檔之後，請執行：

```sh
python3 assets/build_final_project.py
python3 assets/check_publication.py
python3 assets/check_final_project.py
python3 assets/check_teaching_examples.py
python3 assets/check_solutions.py
python3 assets/check_exercise_audit.py
python3 assets/check_glossary.py
python3 assets/check_links.py
python3 assets/structcheck.py index.html final-project/index.html
python3 assets/build_site.py
python3 assets/check_publication.py --export
```

只要遺失核心範例、範例內容重複、缺少習題解答、站內連結或錨點失效，或名詞解釋不同步，內容檢查就會失敗。

以允許清單產生的 `public/` 不含憑證、本機歷史、審查截圖、產生器狀態與工具快取。凍結的圖表匯出檔與九組匯出／規格雜湊以 SHA-256 檢查；只有重新產生圖表時才需要 Archify。

瀏覽器檢查需先啟動本機伺服器，並使用 Node.js 與已安裝的 Chrome：

```sh
npm ci
npm run test:browser
```

若要測試其他來源，請設定 `BASE_URL`。若使用 Playwright Chromium，請執行 `npx playwright install chromium` 並設定 `PW_CHANNEL=chromium`。截圖會留在已忽略的審查目錄中。

CI 設定位於 `.github/ci-templates/checks.yml`，目前**未啟用**：啟用需要具備 `workflow` 權限範圍的憑證。詳見 [DEVELOPMENT](docs/DEVELOPMENT.md)。

</details>

<details>
<summary><strong>Repo 結構</strong></summary>

```text
assets/          共用樣式、腳本、產生器與檢查工具
ch*/             十四個雙語章節、圖表與章內實驗
studio/          離線練習工作室（assets/studio*.js、assets/studio-data.js）
final-project/   期末專題、ADR、估算、復原與證據紀錄
docs/            開發、復原、部署與第三方聲明
.github/         貢獻範本與未啟用的 CI 範本
```

</details>

## 誠實說明：提案與已實作

| ✅ 已實作、可使用 | 🔧 提案中、尚未建置 |
| :--- | :--- |
| 14 個雙語章節、160 張圖表、43 個實驗、49 題經審查的章節練習、84 題工作室練習（49 + 35 經典） | 平台 API、worker、資料庫、CDC 管線 |
| 15 份 ADR、估算、復原預算、演練指南 | 模型服務、真實評估、災難復原自動化 |
| 請求流程動畫與虛構的開發者視角 | 實測 SLO、基準測試、正式環境部署 |

數字都附有單位、公式與假設，否則就標示為待定。面試證據會把[唯一一份官方練習](https://www.anthropic.com/engineering/AI-resistant-technical-evaluations)與求職者自述分開，並註明範圍與限制。業界文章絕不會被當成面試的證明。

## 參與專案

| 貢獻 | 了解規範 | 回報問題 |
| :--- | :--- | :--- |
| [貢獻指南](CONTRIBUTING.md) | [行為準則](CODE_OF_CONDUCT.md) | [支援](SUPPORT.md) |
| [DCO 簽署](DCO) | [治理方式](GOVERNANCE.md) | [安全政策](SECURITY.md) |

請把提案與已實作的行為分開，也把估算與觀察分開。提到公司或面試的說法時請註明出處，並保留不確定性。對原專案的貢獻需要維護者審查，並依 DCO 附上 `Signed-off-by`；不需簽 CLA，也不強制轉讓著作權。

## 著作權與授權

原創內容 © 2026 **hurdad ashouri**，以 [**GNU AGPL-3.0-only**](LICENSE) 授權；本翻譯為其修改版本，採用相同授權。散布或修改時，請保留聲明並遵守相應的原始碼分享義務。部署方式請見[部署說明](docs/HOSTING.md)，變更紀錄請見 [changelog](CHANGELOG.md)。

這是獨立的非官方研讀專案，與原書作者、O'Reilly 或證據清單中提到的公司皆無關聯，也未獲其背書。內容參考 Martin Kleppmann 與 Chris Riccomini 所著《Designing Data-Intensive Applications》第 2 版。書籍、字型、圖表元件與連結帳號的權利均屬原權利人所有。請見 [NOTICE](NOTICE) 與[第三方聲明](docs/THIRD_PARTY_NOTICES.md)。

---

<div align="center">

**理解取捨。為決策辯護。Own the stack。**

</div>
