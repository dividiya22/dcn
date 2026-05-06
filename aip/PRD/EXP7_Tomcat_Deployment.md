# PRD — Experiment 7: Tomcat Server Setup & Static Page Deployment

---

## 📌 Project Overview

**Experiment Name:** Tomcat Server Setup & Static Deployment  
**Experiment Number:** 7  
**Type:** Server Setup + Frontend Deployment  
**Tech Stack:**
- Server: Apache Tomcat (Port 8080)
- Frontend: HTML, CSS (static pages from Exp 1 & 2)
- No additional backend code needed

**Backend:** ✅ Required (Server Configuration)

**Project Folder Rule:**  
All code, configuration, and documentation must reside inside `/EXP7_Tomcat_Deployment/` in the project root. No files outside this folder.

---

## 🎯 Objective

Install and configure Apache Tomcat web server on port **8080**. Deploy the static bookstore web pages (developed in Weeks 1 & 2 — Experiments 1 and 2) into the Tomcat document root. Pages must be accessible via:  
`http://localhost:8080/rama/books.html`

This experiment focuses on server setup, deployment configuration, and verifying that static files served through Tomcat work correctly.

---

## 📄 Files & Deliverables

1. `setup-guide.html` — Step-by-step Tomcat installation guide (static HTML page)
2. `verify.html` — Verification checklist page (static HTML)
3. `tomcat-config/server.xml` — Annotated Tomcat server.xml configuration snapshot
4. `books/` — Folder containing all static bookstore HTML files to be deployed
5. `README.md` — Deployment instructions

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Documentation Mocks & Folder Setup (Days 1–2)

**Goal:** Create project folder and static documentation mocks.

#### Tasks:
- [ ] Create folder `EXP7_Tomcat_Deployment/` in project root
- [ ] Create subfolders: `books/`, `tomcat-config/`, `docs/`, `mocks/`, `css/`, `js/`
- [ ] Create `mocks/mock_setup_guide.html`:
  - Static skeleton of the setup guide page
  - Sections: Introduction | Prerequisites | Installation Steps | Configuration | Verification
  - No CSS — raw HTML only with `[PLACEHOLDER]` text
  - Numbered steps as `<ol>` list items
- [ ] Create `mocks/mock_verify.html`:
  - Checklist layout skeleton
  - Table with columns: Step | Expected Result | Status

**Deliverable:** 2 mock HTML files.

---

### ⚙️ Sprint 2 — Tomcat Installation Specification (Days 3–4)

**Goal:** Document the exact Tomcat installation and configuration process.

#### Tomcat Installation Steps (to be documented in `setup-guide.html`):

**Prerequisites:**
- Java JDK 8 or higher installed
- `JAVA_HOME` environment variable set
- Port 8080 must be free (verify: `netstat -ano | findstr :8080`)

**Installation:**
1. Download Apache Tomcat 9.x from `https://tomcat.apache.org/download-90.cgi`
2. Extract ZIP to `C:\tomcat9\`
3. Set `CATALINA_HOME=C:\tomcat9` environment variable
4. Verify no process on port 8080: `netstat -ano | findstr 8080`
5. Start Tomcat: `C:\tomcat9\bin\startup.bat`
6. Verify: open browser → `http://localhost:8080` → Tomcat welcome page must appear

**Port Configuration (server.xml):**
```xml
<!-- File: CATALINA_HOME/conf/server.xml -->
<Connector port="8080"
           protocol="HTTP/1.1"
           connectionTimeout="20000"
           redirectPort="8443"/>
```

**Document Root:**
- Default webapps dir: `C:\tomcat9\webapps\`
- Create folder: `C:\tomcat9\webapps\rama\`
- All HTML files go inside `rama/`

**Deployment:**
- Copy `books.html` and all related CSS/JS/images to `C:\tomcat9\webapps\rama\`
- Access: `http://localhost:8080/rama/books.html`

#### Configuration Files to Include in Project:
- `tomcat-config/server.xml` — Annotated copy of the Connector section
- `tomcat-config/context.xml` — Default context config for `rama` app
- `tomcat-config/web.xml` — Default welcome file list config:
  ```xml
  <welcome-file-list>
    <welcome-file>books.html</welcome-file>
    <welcome-file>index.html</welcome-file>
  </welcome-file-list>
  ```

**Deliverable:** All Tomcat config files documented and stored in `tomcat-config/`.

---

### 🌐 Sprint 3 — Static Bookstore Pages (Days 5–6)

**Goal:** Assemble the deployable bookstore pages for the `rama` web application.

#### File: `books/books.html` (Main Entry Point)

This is the file that must be accessible at `http://localhost:8080/rama/books.html`.

#### UI Layout for `books.html`:
```
+--------------------------------------------------+
| HEADER: "Online Book Store — Rama Books"         |
+--------------------------------------------------+
| NAVBAR: Home | Catalog | Cart | Login | Register |
+--------------------------------------------------+
| HERO BANNER: Welcome banner with tagline         |
+--------------------------------------------------+
| FEATURED BOOKS: 4-column grid of book cards      |
|   Each card: cover image, title, author, price   |
|   [Add to Cart] button                           |
+--------------------------------------------------+
| CATEGORIES ROW: Fiction | Science | Textbooks... |
+--------------------------------------------------+
| FOOTER: Copyright + Quick Links                 |
+--------------------------------------------------+
```

#### Books Folder Contents (files to be deployed to Tomcat):
```
books/
├── books.html           ← Main entry: http://localhost:8080/rama/books.html
├── index.html           ← Alias for books.html
├── register.html
├── login.html
├── profile.html
├── catalog.html
├── cart.html
├── payment.html
├── order-confirmation.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    └── (book cover images)
```

#### CSS Rules (`css/style.css`):
- Inherit design from Exp 1 color system
- Add `.server-badge` class: small green badge "✓ Served via Tomcat" in top-right corner
- Footer note: "Deployed on Apache Tomcat 9 — Port 8080"

#### JS Conditions (`js/main.js`):
- On page load: fetch and display current timestamp using `new Date()` in footer: "Server Time: [time]"
- Display URL path info: `window.location.href` shown in a status bar at bottom
- Check if page is served via `http://localhost:8080`: if `window.location.hostname === 'localhost'` show green "✓ Tomcat Running" badge, else show grey "⚠ Not on Tomcat"

---

### 📋 Sprint 4 — Setup Guide Page (Day 7)

**Goal:** `setup-guide.html` — Full visual setup guide.

#### UI Layout:
```
+--------------------------------------------------+
| HEADER: "Tomcat Setup Guide — Experiment 7"      |
+--------------------------------------------------+
| PROGRESS SIDEBAR: Clickable steps list           |
|   1. Prerequisites                               |
|   2. Download Tomcat                             |
|   3. Configure Port                              |
|   4. Deploy Pages                                |
|   5. Verify                                      |
+--------------------------------------------------+
| CONTENT AREA:                                    |
|   Each step as a card with:                      |
|   - Step number badge                            |
|   - Step title                                   |
|   - Instructions paragraph                       |
|   - Code block (monospace) for commands          |
|   - Screenshot placeholder or diagram           |
+--------------------------------------------------+
| FOOTER                                           |
+--------------------------------------------------+
```

#### CSS Rules:
- **Dark theme:** Background `#1A1A2E`, card `#16213E`
- **Code blocks:** Background `#0D0D0D`, green monospace text, copy button
- **Step badge:** Circular numbered badge, blue gradient
- **Active step:** Left border highlight in orange

#### JS Conditions (`js/guide.js`):
- Sidebar: clicking a step number smooth-scrolls to that section
- Copy button on code blocks: `navigator.clipboard.writeText()` to copy command
- Check Port 8080: button "Check Port Status" opens `http://localhost:8080` in new tab

---

### ✅ Sprint 5 — Verification Checklist Page (Day 8)

**Goal:** `verify.html` — Interactive verification checklist.

#### UI Layout:
```
+--------------------------------------------------+
| HEADER: "Deployment Verification Checklist"     |
+--------------------------------------------------+
| TABLE: Step | Expected | Status (✓/✗/Pending)   |
|   Row 1: Tomcat running on 8080                 |
|   Row 2: books.html accessible                  |
|   Row 3: CSS loaded correctly                   |
|   Row 4: Navigation links work                  |
|   Row 5: Cart page accessible                   |
|   Row 6: Port 8080 in use (not another process) |
+--------------------------------------------------+
| OVERALL STATUS: PASS / FAIL badge               |
+--------------------------------------------------+
| TROUBLESHOOTING SECTION: common error fixes     |
+--------------------------------------------------+
```

#### JS Conditions (`js/verify.js`):
- [Run Checks] button: attempt `fetch('http://localhost:8080/rama/books.html')` for each URL
- Update table row status to ✓ (green) or ✗ (red) based on response
- Overall badge: green PASS if all rows green, red FAIL otherwise
- CORS warning: if fetch fails due to CORS, show note `"Run this from the Tomcat server itself"`

---

### 🚀 Sprint 6 — Deployment & Final QA (Day 9)

**Goal:** End-to-end deployment test and documentation finalization.

#### Tasks:
- [ ] Copy `books/` folder to `C:\tomcat9\webapps\rama\`
- [ ] Start Tomcat: `startup.bat`
- [ ] Open `http://localhost:8080/rama/books.html` — verify page loads
- [ ] Open `http://localhost:8080/rama/register.html` — verify page loads
- [ ] Open `http://localhost:8080` — verify Tomcat welcome page
- [ ] Confirm port 8080 used: `netstat -ano | findstr 8080`
- [ ] Take screenshots and embed in `setup-guide.html` (as static placeholders)
- [ ] Update `README.md` with exact deployment steps

#### `README.md` Content:
```markdown
# EXP7: Tomcat Deployment

## Quick Start
1. Install Apache Tomcat 9 → set port 8080
2. Copy `books/` folder to `TOMCAT_HOME/webapps/rama/`
3. Run `startup.bat`
4. Open: http://localhost:8080/rama/books.html

## Files
- books/ → All deployable HTML pages
- tomcat-config/ → Server configuration files
- setup-guide.html → Visual installation guide
- verify.html → Deployment verification checklist
```

---

## 📁 Final Folder Structure

```
EXP7_Tomcat_Deployment/
├── README.md
├── setup-guide.html
├── verify.html
├── books/
│   ├── books.html
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── profile.html
│   ├── catalog.html
│   ├── cart.html
│   ├── payment.html
│   ├── order-confirmation.html
│   ├── css/style.css
│   ├── js/main.js
│   └── images/
├── tomcat-config/
│   ├── server.xml
│   ├── context.xml
│   └── web.xml
├── css/
│   └── guide-style.css
├── js/
│   ├── guide.js
│   └── verify.js
└── mocks/
    ├── mock_setup_guide.html
    └── mock_verify.html
```

---

## ✅ Acceptance Criteria

- Tomcat starts on port 8080 without port conflicts
- `http://localhost:8080/rama/books.html` loads the bookstore home page
- All linked pages accessible via Tomcat (register, login, catalog, cart, payment)
- CSS and JS files serve correctly from Tomcat
- `setup-guide.html` explains full installation step by step
- `verify.html` shows pass/fail status for each deployment step
- Tomcat Connector in `server.xml` correctly set to port 8080
- All mocks completed before Sprint 3
