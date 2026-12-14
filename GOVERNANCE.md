# 治理、合規邊界與免責聲明 | Governance, Compliance Scope & Disclaimer

**專案名稱 / Project:** 做好領導｜LeadWell  
**版本狀態 / Status:** 靜態純前端工具（非 AI、零後端、零個人資料留存） / Static Client-Side Tool (Non-AI, Zero Backend, Zero Data Retention)  
**最後更新 / Last Updated:** 2026-12  

---

## 繁體中文說明 (Traditional Chinese)

### 1. 系統性質與「非人工智能」聲明
**「做好領導｜LeadWell」** 是一個完全基於固定規則（Deterministic Rule-Based）運作的純前端靜態網頁工具。
* 所有互動評估、分數加總、情境象限映射與行動建議均透過預先編寫的靜態程式碼（`app.js` 與 `locales.js`）在用戶瀏覽器本地執行。
* **本專案運行期間不包含、不呼叫亦不依賴任何人工智能（AI）、機器學習（ML）、大語言模型（LLM）、統計推論引擎或自主演算法。**

### 2. 適用法規與國際標準邊界矩陣
為確保資訊透明並避免不當宣稱，以下按技術事實列出各項全球法規與標準於本專案的實際適用情況：

| 法規／標準 | 適用狀態 | 事實依據與控制邊界 |
| :--- | :--- | :--- |
| **歐盟《人工智能法案》（EU AI Act, Reg. (EU) 2024/1689）** | **不適用** | 本專案僅執行人工界定的固定規則與查表邏輯，不符合第 3(1) 條「AI 系統」定義（參見序言第 12 條 Recital 12），且不屬於供招聘或人事管理決策之系統。 |
| **國家網信辦相關規定**（《生成式 AI 管理暫行辦法》、《算法推薦管理規定》等） | **不適用** | 不含生成式 AI、深度合成或個人化演算法推薦功能，亦未在中國內地部署後端營運服務。 |
| **ISO/IEC 42001（人工智能管理體系）** | **不適用** | 本專案不涉及任何 AI 系統的運行或提供，亦非受第三方審核之組織管理體系。 |
| **歐盟 GDPR / 香港《個人資料（私隱）條例》（PDPO, 第 486 章） / 《個人信息保護法》（PIPL）** | **作者層面零個人資料處理** | 專案不設後端伺服器、資料庫、帳號系統、Cookie 或分析追蹤工具；作者不收集、不儲存、不處理亦不跨境傳輸任何用戶個人資料。 |
| **ISO/IEC 27001（資訊安全）& ISO/IEC 27701（私隱資訊管理）** | **非認證專案；設計層面自願參照核心原則** | 上述標準為組織層級管理體系認證，不適用於單一靜態開源工具。本專案未宣稱取得認證，僅在技術實作上自願參照「預設安全（Security-by-Design）」與「預設私隱（Privacy-by-Design）」原則。 |
| **WCAG 2.1 無障礙設計原則** | **自願參照（非正式稽核）** | 已實作語意化 HTML、鍵盤焦點可見性（`:focus-visible`）及螢幕閱讀器播報節流機制，但未經第三方無障礙合規認證。 |

### 3. 私隱設計與第三方託管邊界
* **本地運算：** 你在問卷中點選的數值與模擬開關狀態僅暫存於你本機瀏覽器的記憶體中，關閉分頁即消失。
* **URL Hash 分享功能：** 當你主動點擊「複製分享連結」時，系統僅將匿名的模擬參數（如語言、取向類型、情境代碼、簡測分數）寫入網址 `#` 之後的片段。該連結不包含姓名、電郵或任何可直接識別個人身分的資料；但是否將該連結分享予他人（如透過電郵或即時通訊軟體），完全由你自行控制並承擔相應責任。
* **第三方基礎設施（GitHub Pages）：** 本靜態網站託管於 GitHub Pages。訪客瀏覽本網站時，GitHub 作為基礎設施供應商可能會基於安全與營運需要記錄標準技術連線日誌（例如 IP 位址與瀏覽器資訊）。作者無法存取、檢視或控制該等日誌；相關處理悉依 [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) 辦理。

### 4. 預期用途與責任限制聲明（重要保護條款）
* **僅供教育、培訓與自我反思：** 本工具旨在將管理學經典概念轉化為互動視覺模擬，適合管理學教學、企業工作坊討論及主管自我檢視，**並非**經過心理計量學驗證的性格或能力測評工具。
* **禁止用作正式人力資源或法律決策依據：** 本工具之分析結果與建議**不得**作為招聘、晉升、調職、薪酬調整、正式績效評核、紀律處分或解僱等具法律或重大影響之人事業務決策依據。任何機構或個人如違反此預期用途而使用本工具，須自行承擔全部法律與合規責任。
* **不構成專業顧問意見：** 本專案內容不構成法律、人力資源合規、企業管治或心理輔導專業意見。
* **授權與免責：** 本專案依據 [MIT License](./LICENSE) 以「現狀（AS IS）」提供，不附帶任何明示或默示之擔保；在適用法律允許的最大範圍內，作者及版權持有人不對因使用或無法使用本工具所引致的任何直接或間接損失承擔責任。

---

## English Version

### 1. System Nature & Non-AI Declaration
**LeadWell** is a purely deterministic, rule-based, client-side static web application.
* All assessments, arithmetic scoring, situational quadrant mappings, and action checklists execute locally in the user's browser using predefined static scripts (`app.js` and `locales.js`).
* **This project does not incorporate, invoke, or rely on any Artificial Intelligence (AI), Machine Learning (ML), Large Language Models (LLMs), statistical inference engines, or autonomous adaptive algorithms at runtime.**

### 2. Regulatory & International Standards Applicability Matrix
To maintain transparent governance boundaries without overclaiming, the table below reflects the factual applicability of major global frameworks to this project:

| Regulation / Standard | Applicability Status | Factual Basis & Control Boundary |
| :--- | :--- | :--- |
| **EU AI Act (Regulation (EU) 2024/1689)** | **Not Applicable (Out of Scope)** | Executes solely human-defined deterministic rules and lookup tables; does not meet the Article 3(1) definition of an "AI system" (see Recital 12) and is not intended for formal employment or worker management decisions. |
| **CAC Regulations (PRC)** (Generative AI Measures, Algorithm Recommendation Provisions, etc.) | **Not Applicable (Out of Scope)** | Contains no generative AI, deep synthesis, or algorithmic content recommendation features, and operates no backend service in Mainland China. |
| **ISO/IEC 42001 (AIMS)** | **Not Applicable (Out of Scope)** | No AI system is operated or provided by this repository; furthermore, ISO/IEC 42001 is an organizational management system standard rather than a static open-source tool certification. |
| **EU GDPR / Hong Kong PDPO (Cap. 486) / PRC PIPL** | **Zero Personal Data Processing by Author** | No backend server, database, user account, cookie, or analytics script is used. The author does not collect, hold, process, or transfer any personal data. |
| **ISO/IEC 27001 (ISMS) & ISO/IEC 27701 (PIMS)** | **Not Certified; Selected Principles Voluntarily Referenced** | These are organizational management system standards, not product certifications for a static repository. No certification is claimed; the codebase voluntarily aligns with core Security-by-Design and Privacy-by-Design principles. |
| **WCAG 2.1 Accessibility Guidelines** | **Voluntarily Referenced (Unaudited)** | Implements semantic HTML, keyboard `:focus-visible` indicators, and throttled ARIA live announcements, without formal third-party accessibility certification. |

### 3. Privacy-by-Design & Third-Party Hosting Boundary
* **Local Execution:** Inputs and simulator toggles reside solely in your browser's volatile memory and are cleared when the tab is closed.
* **URL Hash Sharing:** When you choose "Copy Shareable Link," only anonymous simulator parameters (language, orientation label, octant/stage code, mini-scale score) are appended to the client-side URL fragment (`#`). No names, emails, or direct personal identifiers are included. Sharing that URL externally is strictly user-initiated and under the user's sole control.
* **Static Hosting Infrastructure (GitHub Pages):** This site is hosted on GitHub Pages. When you access the site, GitHub may process standard technical connection logs (such as IP addresses) for security and operational purposes. The author has no access to or control over these logs; please refer to the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

### 4. Intended Use & Limitation of Liability
* **Educational & Self-Reflection Aid Only:** LeadWell translates management concepts into interactive visual simulations for classrooms, workshops, and personal reflection. It is **not** a psychometrically validated assessment instrument.
* **Prohibition on Formal HR / Employment Decision-Making:** Outputs from this tool **must not** be used as a basis for recruitment, promotion, compensation, formal performance appraisal, disciplinary action, or termination decisions. Any organization or individual deploying this tool outside its stated educational scope assumes sole legal and regulatory responsibility.
* **No Professional Advice:** Nothing in this repository constitutes legal, HR compliance, corporate governance, or psychological advice.
* **License & Warranty Disclaimer:** Provided **"AS IS"** under the [MIT License](./LICENSE), without warranty of any kind. To the fullest extent permitted by applicable law, the author and copyright holder shall not be liable for any claim, damages, or other liability arising from the use of this software.
