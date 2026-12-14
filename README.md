# 做好領導｜LeadWell

[![Live Demo](https://img.shields.io/badge/Live-GitHub%20Pages-1e40af?style=flat&logo=github)](https://jackylawck.github.io/LeadWell/)
[![Bilingual](https://img.shields.io/badge/Language-繁體中文%20%7C%20English-2563eb?style=flat)](https://jackylawck.github.io/LeadWell/?lang=en)
[![Security](https://img.shields.io/badge/Security-Strict%20CSP%20%7C%20Non--AI-0d9488?style=flat)](./SECURITY.md)
[![PWA Ready](https://img.shields.io/badge/Mobile-Add%20to%20Home%20Screen-4f46e5?style=flat)](./manifest.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## 繁體中文說明 (Traditional Chinese)

### 專案簡介
**「做好領導｜LeadWell」** 是一個純前端、非 AI、瀏覽器本地運行的互動式管理決策羅盤，專為前線主管、部門經理、HR 培訓師及管理學課程師生設計。

工具採用**「前端快速定位 → 後端務實行動建議」**架構：使用者只需回答 2 至 3 步情境評估，即可透過互動 SVG 圖表即時模擬「優化團隊環境」或「調整帶教與授權方式」對團隊表現的帶動效果，並獲得具體可執行的管理建議。

### 互動決策架構

```mermaid
flowchart LR
    Entry["切入角度選擇<br/>做好領導｜LeadWell"] --> TrackA["路線 A：調整團隊環境與分工<br/>管理取向 × 八大環境情境 (I–VIII)"]
    Entry --> TrackB["路線 B：因材施教與動態授權<br/>成員準備度 (R1–R4) × 四種風格 (S1–S4)"]
    TrackA --> SimA["互動效能曲線模擬器<br/>微調團隊關係 / 工作清晰度 / 管理職權"]
    TrackB --> SimB["四象限成長滑塊模擬器<br/>動態切換指導、教練、支持與授權"]
    SimA --> Rx["後端務實行動建議<br/>建立互信 · 排除障礙 · 激發動力 · 授權護欄"]
    SimB --> Rx

    style Entry fill:#1e3a8a,color:#fff,stroke:#1e3a8a
    style TrackA fill:#1e40af,color:#fff,stroke:#1e40af
    style TrackB fill:#0f766e,color:#fff,stroke:#0f766e
    style Rx fill:#d97706,color:#fff,stroke:#b45309
```

### 核心功能亮點
* **互動視覺模擬（零外部圖表庫依賴）：** 撥動「主管與團隊關係、工作清晰度、管理職權」開關，或拖動「R1 → R4 成熟度進度條」，即時觀察預期表現變化與風格切換。
* **平實商務語境與客觀作答提醒：** 問卷介面採用自然商務用語，並內置客觀評估提示，協助主管聚焦於當前具體任務，減少主觀印象偏差。
* **職場實景對照與替代方案：** 每個情境區間與準備度階段均附有具體職場實景示例；當現實環境暫時無法改變時，亦提供務實的替代處理建議。
* **工作坊與課堂協作支援：** 內置「填入示範數據」、「複製分析摘要」及「URL Hash 分享連結」（開啟連結即可還原相同的語言與模擬狀態）。
* **全中英雙語與手機主畫面支援：** 頁頂可一鍵切換繁體中文與 English（亦支援 `?lang=zh` 或 `?lang=en` 直達），並內置 Web App Manifest，方便 iOS / Android 用戶直接加入手機主畫面使用。

### 安全、私隱與合規邊界
* **純規則運算（非 AI）：** 本工具僅執行預先編寫的固定規則與查表邏輯，不涉及任何 AI 模型推論或演算法推薦。
* **嚴格內容安全政策（Strict CSP）：** `index.html`、`styles.css`、`locales.js` 與 `app.js` 嚴格分離，啟用 `default-src 'none'` 白名單策略，全面停用內聯腳本、內聯事件與 `innerHTML`。
* **本地運算與零資料留存：** 所有計算均在用戶瀏覽器本地執行，不設後端伺服器、資料庫或 Cookie，作者不收集亦不儲存任何個人資料。
* **治理與安全文件：** 詳見 [治理、合規邊界與免責聲明 (`GOVERNANCE.md`)](./GOVERNANCE.md) 及 [資訊安全政策 (`SECURITY.md`)](./SECURITY.md)。

### 檔案結構與部署
```text
LeadWell/
├── GOVERNANCE.md        # 治理、非 AI 聲明、法規適用邊界與法律免責聲明
├── SECURITY.md          # 資訊安全政策、Strict CSP 規格與漏洞通報指引
├── LICENSE              # MIT 授權條款
├── README.md            # 中英文專案說明文件
├── index.html           # 主頁結構、SEO / 社交預覽標籤與 Strict CSP 標頭
├── styles.css           # 響應式版面、手機橫滑與無障礙焦點樣式
├── locales.js           # 獨立中英雙語語言包與行動建議內容庫
├── app.js               # 互動模擬引擎、安全 DOM 渲染與 URL 白名單校驗
├── manifest.json        # PWA 設定（支援加入手機主畫面）
├── LeadWell192icon.png  # 192×192 簡約風應用程式圖示
└── LeadWell512icon.png  # 512×512 高解析度應用程式與社交預覽圖示
```
將檔案上傳至 GitHub 倉庫後，於 **Settings → Pages** 選擇 `Deploy from a branch`（`main` / `root`）即可免建置直接發佈。

### 理論基礎與適用邊界
本工具僅供教育、培訓與自我反思用途，並非心理測評工具，亦不得作為正式招聘、晉升或績效考核等人力資源決策依據。前端診斷參考 **Fiedler 權變模型**（採 5 題精簡版評估，結果僅供方向性參考）與 **Hersey-Blanchard 情境領導模型（SLT / SLII）**；後端行動建議則啟發式整合 **Path-Goal 路徑目標理論**、**變革型領導（4 I's）**、**Herzberg 雙因素理論**、**Vroom VIE 期望理論**及 **Kahneman System 2 慢思考**原則。

---

## English Description

### Overview
**LeadWell** is a client-side, deterministic (non-AI), zero-backend interactive leadership decision compass designed for people managers, team leads, HR trainers, and management educators.

Built around a **"Fast Front-End Mapping → Practical Back-End Action Plan"** workflow, LeadWell transforms situational leadership frameworks into interactive SVG simulations—allowing managers to test how adjustments in team environment or coaching style lift team performance.

### Key Features
* **Interactive SVG Simulators (Zero External Dependencies):** Toggle *Manager–Team Relations*, *Task Clarity*, and *Management Authority* switches—or drag the *R1 → R4* readiness slider—to visualize expected performance shifts and style transitions in real time.
* **Plain Business Language & Objective Prompts:** Uses natural workplace wording paired with built-in reflection prompts to keep assessments focused on the specific task at hand.
* **Real-World Scenarios & Practical Fallbacks:** Includes concrete workplace examples for every octant and readiness stage, plus actionable fallback paths when real-world constraints cannot be changed immediately.
* **Workshop & Classroom Ready:** Features a one-click sample data preset, clipboard summary export, and shareable URL hash links that restore the exact language and simulator state.
* **Full Bilingual & Mobile Home-Screen Support:** Instant toggle between Traditional Chinese and English (plus direct `?lang=en` / `?lang=zh` URLs), packaged with a PWA manifest for quick "Add to Home Screen" access on iOS and Android.

### Security, Privacy & Governance
* **Deterministic Non-AI Design:** Runs strictly on predefined rules and lookup tables with zero AI, ML, or algorithmic inference.
* **Strict Content Security Policy (CSP):** Cleanly separated static assets enforcing `default-src 'none'`, zero inline scripts/styles/handlers, zero `innerHTML`, and strict URL hash parameter sanitization.
* **Local Execution & Zero Data Retention:** Executes 100% locally in the browser with no backend, cookies, analytics, or personal data collection.
* **Governance & Security Policies:** See [`GOVERNANCE.md`](./GOVERNANCE.md) for regulatory applicability boundaries and disclaimers, and [`SECURITY.md`](./SECURITY.md) for security architecture and vulnerability reporting.

### Theoretical Foundations & Intended Use
LeadWell is an educational and self-reflection aid—not a psychometric instrument and not intended for formal HR decisions (such as hiring, promotion, or appraisal). Front-end diagnostics draw on **Fiedler's Contingency Model** (streamlined 5-item scale for directional guidance) and the **Hersey-Blanchard Situational Leadership Model (SLT / SLII)**, while back-end playbooks heuristically synthesize **Path-Goal Theory**, **Transformational Leadership (4 I's)**, **Herzberg's Dual-Factor Theory**, **Vroom's VIE Expectancy Theory**, and **Kahneman's System 2** reflection principles.

---

## 授權條款 / License
本專案採用 [MIT License](./LICENSE) 授權條款。  
This project is licensed under the [MIT License](./LICENSE).
