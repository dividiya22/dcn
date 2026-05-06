# PRD — Experiment 3: Class Timetable Website with CSS Layouts

---

## 📌 Project Overview

**Experiment Name:** Class Timetable with CSS Layouts  
**Experiment Number:** 3  
**Type:** Frontend Only  
**Tech Stack:** HTML, CSS, Vanilla JavaScript (No frameworks)  
**Backend:** ❌ Not Required  

**Project Folder Rule:**  
All code must reside inside `/EXP3_Class_Timetable_CSS/` in the project root. No files outside this folder.

---

## 🎯 Objective

Create a visually appealing class timetable website that demonstrates different CSS layout techniques. The timetable must use at least **3 distinct CSS layout methods**: CSS Grid, Flexbox, and CSS Table layout. Each layout should present the same timetable data differently to showcase layout versatility.

---

## 📄 Pages Required

1. `index.html` — Main timetable page with layout switcher
2. `grid-layout.html` — Timetable using CSS Grid
3. `flex-layout.html` — Timetable using Flexbox
4. `table-layout.html` — Timetable using HTML `<table>` with CSS styling

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Setup & Mocks (Days 1–2)

**Goal:** Create folder structure and static wireframe mocks.

#### Tasks:
- [ ] Create folder `EXP3_Class_Timetable_CSS/` in project root
- [ ] Create subfolders: `css/`, `js/`, `mocks/`
- [ ] Create raw HTML mocks (no CSS, only structure):
  - `mocks/mock_index.html` — layout switcher page skeleton
  - `mocks/mock_grid.html` — grid layout skeleton
  - `mocks/mock_flex.html` — flex layout skeleton
  - `mocks/mock_table.html` — table layout skeleton
- [ ] Mock rules:
  - Show all timetable sections as `<div>` or `<table>` blocks with `[PLACEHOLDER]`
  - Comments per section: `<!-- ROW: MONDAY -->` etc.
  - No styling applied

**Sample Timetable Data to Use (hardcoded in HTML):**

| Time        | Monday    | Tuesday   | Wednesday | Thursday  | Friday    |
|-------------|-----------|-----------|-----------|-----------|-----------|
| 9:00–10:00  | Maths     | Physics   | English   | Chemistry | CS Lab    |
| 10:00–11:00 | Physics   | Maths     | Chemistry | English   | Maths     |
| 11:00–12:00 | Break     | Break     | Break     | Break     | Break     |
| 12:00–1:00  | English   | CS Lab    | Maths     | Physics   | English   |
| 1:00–2:00   | Lunch     | Lunch     | Lunch     | Lunch     | Lunch     |
| 2:00–3:00   | Chemistry | English   | Physics   | CS Lab    | Chemistry |
| 3:00–4:00   | CS Lab    | Chemistry | CS Lab    | Maths     | Physics   |

**Deliverable:** 4 mock HTML files.

---

### 🎨 Sprint 2 — Shared CSS + Color System (Days 3–4)

**Goal:** Build shared stylesheet and subject-specific color coding.

#### File: `css/style.css`

#### CSS Rules:
- **Background:** `#1A1A2E` (dark navy page background)
- **Card background:** `#16213E`
- **Primary accent:** `#0F3460`
- **Highlight:** `#E94560` (red-pink)
- **Text:** `#EAEAEA`

#### Subject Color Coding:
```css
.subject-maths      { background: #4A90D9; color: white; }
.subject-physics    { background: #7B68EE; color: white; }
.subject-english    { background: #50C878; color: white; }
.subject-chemistry  { background: #FF8C00; color: white; }
.subject-cs         { background: #FF6B6B; color: white; }
.subject-break      { background: #555; color: #ccc; font-style: italic; }
.subject-lunch      { background: #333; color: #aaa; font-style: italic; }
```

#### Shared Components:
- `.page-header` — title bar with school name and logo icon
- `.layout-switcher` — tab/button row to switch between layouts
- `.time-col` — left time column styling
- `.day-header` — day name column header
- `.cell-base` — base class for every timetable cell (padding, border-radius, text-align)

**Deliverable:** `css/style.css` covering all shared styles.

---

### 📐 Sprint 3 — CSS Grid Layout Page (Day 5)

**Goal:** `grid-layout.html` — Timetable rendered with CSS Grid.

#### UI Layout:
```
+--------------------------------------------------+
| PAGE HEADER: School Name + Timetable Title       |
+--------------------------------------------------+
| LAYOUT SWITCHER: [Grid] [Flex] [Table]           |
+--------------------------------------------------+
| LEGEND: Color key for subjects                   |
+--------------------------------------------------+
| CSS GRID TIMETABLE:                              |
|  grid-template-columns: 80px repeat(5, 1fr)     |
|  grid-template-rows: auto per time slot          |
|  Row 1: Empty | Mon | Tue | Wed | Thu | Fri      |
|  Rows 2–8: Time | Subject Cell × 5 days          |
+--------------------------------------------------+
| FOOTER: Current semester info                   |
+--------------------------------------------------+
```

#### CSS Grid Specification:
```css
.timetable-grid {
  display: grid;
  grid-template-columns: 80px repeat(5, 1fr);
  gap: 4px;
  padding: 16px;
}
.cell-base {
  padding: 12px 8px;
  border-radius: 6px;
  text-align: center;
  font-size: 13px;
  font-weight: bold;
}
```

#### JS Conditions (`js/timetable.js`):
- Layout switcher tabs: clicking [Flex] or [Table] navigates to respective page
- Hover on a subject cell highlights all cells of the same subject: add `.highlighted` class
- Click on a cell opens a small detail popup (subject name, teacher name, room number — static data)
- Current day column gets `.current-day` class highlighted in gold border

**Deliverable:** `grid-layout.html` with CSS Grid layout.

---

### 📐 Sprint 4 — Flexbox Layout Page (Day 6)

**Goal:** `flex-layout.html` — Timetable using Flexbox.

#### UI Layout:
```
+--------------------------------------------------+
| PAGE HEADER + LAYOUT SWITCHER                    |
+--------------------------------------------------+
| FLEX ROW 1: Header row — Time | Mon | Tue ...   |
|   display: flex; flex-direction: row             |
+--------------------------------------------------+
| FLEX ROWs 2–8: One flex row per time slot        |
|   Each row: time label + 5 subject cells         |
|   .flex-row { display: flex; align-items: stretch}|
|   Each cell: flex: 1; min-height: 60px          |
+--------------------------------------------------+
| LEGEND + FOOTER                                  |
+--------------------------------------------------+
```

#### CSS Flexbox Specification:
```css
.timetable-flex { display: flex; flex-direction: column; gap: 4px; }
.flex-row { display: flex; flex-direction: row; gap: 4px; }
.flex-row .time-cell { width: 80px; flex-shrink: 0; }
.flex-row .subject-cell { flex: 1; min-height: 60px; }
```

#### Unique Feature for This Layout:
- Add a vertical "Now" indicator bar on the current day column using `position: relative`
- Animate it with a subtle pulse: `@keyframes pulse { 0%, 100% { opacity:1 } 50% { opacity:0.5 } }`

**Deliverable:** `flex-layout.html` with Flexbox layout.

---

### 📐 Sprint 5 — HTML Table Layout Page (Day 7)

**Goal:** `table-layout.html` — Timetable using styled HTML `<table>`.

#### UI Layout:
```
+--------------------------------------------------+
| PAGE HEADER + LAYOUT SWITCHER                    |
+--------------------------------------------------+
| HTML <table> with CSS styling:                   |
|   <thead>: Day headers — grey background         |
|   <tbody>: Time rows with subject cells          |
|   <th> for Time column: dark background          |
|   Alternating row colors (nth-child)             |
|   Border-collapse: collapse                      |
+--------------------------------------------------+
| LEGEND + FOOTER                                  |
+--------------------------------------------------+
```

#### CSS Table Specification:
```css
table { width: 100%; border-collapse: collapse; }
thead th { background: #2A2A4A; color: #fff; padding: 12px; }
tbody tr:nth-child(even) { background: rgba(255,255,255,0.04); }
td { padding: 10px; border: 1px solid rgba(255,255,255,0.1); }
```

**Deliverable:** `table-layout.html` with HTML table layout.

---

### 🏠 Sprint 6 — Index / Landing Page (Day 8)

**Goal:** `index.html` — landing page that links to all three layouts.

#### UI Layout:
```
+--------------------------------------------------+
| HEADER: School name + current date               |
+--------------------------------------------------+
| WELCOME SECTION: "View your timetable in style" |
+--------------------------------------------------+
| 3 LAYOUT CARDS (Flexbox row):                    |
|   [Grid Layout] [Flex Layout] [Table Layout]     |
|   Each card: icon + name + description + link    |
+--------------------------------------------------+
| CURRENT WEEK MINI-CALENDAR: highlight today      |
+--------------------------------------------------+
| FOOTER                                           |
+--------------------------------------------------+
```

#### JS Conditions (`js/index.js`):
- Display current date and day dynamically using `new Date()`
- Mini-calendar: generate 7-day week view dynamically, highlight today
- Auto-redirect to `grid-layout.html` after 5s countdown (with cancel button)

---

### ✅ Sprint 7 — Polish & QA (Day 9)

#### Tasks:
- [ ] Consistent header/footer across all 4 pages
- [ ] Layout switcher works on all 3 timetable pages
- [ ] All subject colors match legend
- [ ] Current day highlighting works on page load
- [ ] Cell hover/click popup opens and closes cleanly
- [ ] `<title>` and `<meta>` on every page
- [ ] All mocks completed before Sprint 3

---

## 📁 Final Folder Structure

```
EXP3_Class_Timetable_CSS/
├── index.html
├── grid-layout.html
├── flex-layout.html
├── table-layout.html
├── css/
│   └── style.css
├── js/
│   ├── timetable.js
│   └── index.js
└── mocks/
    ├── mock_index.html
    ├── mock_grid.html
    ├── mock_flex.html
    └── mock_table.html
```

---

## ✅ Acceptance Criteria

- Three distinct CSS layout methods demonstrated across three pages
- Subject color coding consistent across all layouts
- Current day highlighted on page load using JavaScript Date
- Cell hover highlights all same-subject cells
- Layout switcher tabs navigate between pages
- All mocks complete before development sprints begin
- No backend — fully static and client-side only
