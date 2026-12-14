# 資訊安全政策 | Security Policy

## 繁體中文說明 (Traditional Chinese)

### 1. 安全設計架構（Security-by-Design）
**「做好領導｜LeadWell」** 採用最小攻擊面原則建構，確保在靜態託管環境下維持高水平的前端安全：

* **零後端與零外部依賴：** 所有檔案（`index.html`、`styles.css`、`locales.js`、`app.js`）均由同源靜態託管，不載入任何第三方 CDN、字體庫、追蹤腳本或外部 API。
* **嚴格內容安全政策（Strict CSP）：**
  * 啟用 `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none';`。
  * 禁止所有內聯腳本（Inline Scripts）、內聯樣式（Inline Styles）與內聯事件處理器（如 `onclick`），並阻斷非授權網路連線（`connect-src` 繼承 `'none'`）。
  * `img-src data:` 僅用於空白 favicon（`href="data:,"`），以消除瀏覽器額外 404 請求。
* **防範 DOM XSS 注入：** 全站全面停用 `innerHTML`、`outerHTML` 與 `document.write`，所有動態介面均使用 `document.createElement` 與 `textContent` 安全構建。
* **輸入白名單校驗：** URL 查詢參數（`?lang=`）與分享連結參數（`#fiedler?`、`#slt?`）均實施嚴格白名單比對及數值區間檢查，非法參數將自動清理並回退至預設安全狀態。
* **無參照來源洩漏：** 啟用 `<meta name="referrer" content="no-referrer" />`。

### 2. 支援版本
僅維護並支援部署於主分支（`main`）的最新版本。

### 3. 安全邊界與已知限制
* 本專案託管於 GitHub Pages，HTTPS 傳輸加密、伺服器層級安全標頭與基礎設施可用性由 GitHub 平台負責。
* 由於採用 `<meta http-equiv="Content-Security-Policy">` 實作 CSP，`frame-ancestors` 等僅限 HTTP Response Header 支援之指令無法於純靜態 HTML 層級設定。

### 4. 回報安全漏洞
如發現任何安全隱患（例如潛在 XSS、CSP 繞過或參數處理異常），請勿直接公開於公開討論區，請透過本倉庫的 **GitHub Security Advisories（Private Vulnerability Reporting）** 功能私密回報，或透過 GitHub 聯絡維護者。我們將儘快核實並發布修補更新。

---

## English Version

### 1. Security-by-Design Architecture
**LeadWell** is engineered with a minimal attack surface for secure static web delivery:

* **Zero Backend & Zero External Dependencies:** All assets (`index.html`, `styles.css`, `locales.js`, `app.js`) are served strictly from `'self'` with no third-party CDNs, external fonts, analytics trackers, or remote API calls.
* **Strict Content Security Policy (CSP):**
  * Enforces `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none';`.
  * Prohibits all inline scripts, inline styles, and inline event handlers (e.g., `onclick`), and blocks outbound network requests (`connect-src` inherits `'none'`).
  * `img-src data:` is permitted solely for the empty inline favicon (`href="data:,"`).
* **DOM XSS Prevention:** Zero use of `innerHTML`, `outerHTML`, or `document.write`. All dynamic UI elements are built exclusively with `document.createElement` and `textContent`.
* **Strict Parameter Sanitization:** URL query parameters (`?lang=`) and hash parameters (`#fiedler?`, `#slt?`) undergo explicit allowlist validation and numeric range checks; malformed values are sanitized safely to defaults.
* **Referrer Privacy:** Enforces `<meta name="referrer" content="no-referrer" />`.

### 2. Supported Versions
Only the latest version deployed on the `main` branch is actively maintained and supported.

### 3. Security Boundaries & Known Constraints
* Transport security (HTTPS), server infrastructure, and platform availability are managed by GitHub Pages.
* Because CSP is delivered via an HTML `<meta>` tag on static hosting, HTTP-header-only directives such as `frame-ancestors` cannot be enforced at the HTML layer.

### 4. Reporting a Vulnerability
If you discover a security issue (such as a potential XSS vector, CSP bypass, or unsafe parameter handling), please report it privately via **GitHub Security Advisories (Private Vulnerability Reporting)** on this repository rather than opening a public issue. Reports will be reviewed and addressed promptly.
