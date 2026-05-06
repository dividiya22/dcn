# PRD — Experiment 2: Multi-Page Bookstore Website

---

## 📌 Project Overview

**Experiment Name:** Multi-Page Bookstore Website  
**Experiment Number:** 2  
**Type:** Frontend Only  
**Tech Stack:** HTML, CSS, Vanilla JavaScript (No frameworks)  
**Backend:** ❌ Not Required  

**Project Folder Rule:**  
All code must reside inside `/EXP2_Bookstore_Multipage_Site/` in the project root. No files outside this folder.

---

## 🎯 Objective

Build a complete multi-page HTML website for an online bookstore. This experiment extends Experiment 1 with richer interactivity, improved navigation flow, and password strength indicators. All pages share a consistent design system via a single CSS file.

---

## 📄 Pages Required

1. `index.html` — Home Page  
2. `register.html` — User Registration  
3. `login.html` — User Login  
4. `profile.html` — User Profile  
5. `catalog.html` — Books Catalog  
6. `cart.html` — Shopping Cart  
7. `payment.html` — Credit Card Payment  
8. `order-confirmation.html` — Order Confirmation  

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Setup & Mocks (Days 1–2)

**Goal:** Folder structure + raw HTML mocks for all 8 pages.

#### Tasks:
- [ ] Create folder `EXP2_Bookstore_Multipage_Site/` with subfolders: `css/`, `js/`, `images/`, `mocks/`
- [ ] Create one raw mock HTML per page inside `mocks/`:
  - No CSS, only semantic HTML structure with `[PLACEHOLDER]` text
  - Comments marking each section: `<!-- SECTION: HERO -->`, etc.
  - All form fields and table structures must be visible in mocks

**Deliverable:** 8 raw HTML mock files inside `mocks/`.

---

### 🎨 Sprint 2 — Global CSS Design System (Days 3–4)

**Goal:** One shared CSS file for all pages.

#### File: `css/global.css`

#### CSS Rules:
- **Colors:** Primary `#E47911` (orange), Dark `#131A22`, Light BG `#F3F3F3`, Error `#CC0000`, Success `#007600`
- **Font:** `Arial, Helvetica, sans-serif`, base `14px`
- **Layout:** `.container` max-width 1200px centered; Flexbox for nav; CSS Grid for catalog
- **Navbar:** Fixed top, dark background, orange hover links
- **Footer:** Dark, 4-column Flexbox layout, copyright bar
- **Buttons:** `.btn-primary` orange; `.btn-outline` white with border; hover darken effect
- **Cards:** `.card` white background, `box-shadow: 0 2px 5px rgba(0,0,0,0.15)`, hover lift effect
- **Forms:** `.form-group` label+input; inputs full-width; focus orange outline; `.error-msg` red

**Deliverable:** `css/global.css` with all design tokens and component classes.

---

### 🏠 Sprint 3 — Home Page (Day 5)

**Goal:** `index.html` — main landing page.

#### UI Layout:
```
+--------------------------------------------------+
| NAVBAR: Logo | Search | Cart Icon | Sign In      |
+--------------------------------------------------+
| SUB-NAV: Today's Deals | Books | New Arrivals    |
+--------------------------------------------------+
| HERO BANNER: Full-width static promotional image |
+--------------------------------------------------+
| SECTION: "Shop by Category" — 5 category tiles  |
+--------------------------------------------------+
| SECTION: "Featured Books" — 4-column card grid  |
+--------------------------------------------------+
| SECTION: "Best Sellers" — horizontal scroll row |
+--------------------------------------------------+
| FOOTER: 4-col links + copyright                 |
+--------------------------------------------------+
```

#### JS Conditions (`js/home.js`):
- Hero banner rotates every 4s via `setInterval`
- Best Sellers row: prev/next arrow buttons scroll list
- "Add to Cart" click shows toast: `"Added to Cart ✓"`
- Scroll >200px shows floating "Back to Top" button; click smooth-scrolls to top

**Deliverable:** `index.html` + `js/home.js`

---

### 📝 Sprint 4 — Registration & Login (Day 6)

**Goal:** `register.html` and `login.html`.

#### Registration UI:
```
+----------------------------------------------+
| NAVBAR                                        |
| LEFT: Branding image  | RIGHT: Form card      |
|   Full Name           | Email | Mobile        |
|   Password            | Confirm Password      |
|   Gender (radio)      | Date of Birth         |
|   Terms checkbox      | [Create Account]      |
|   "Already registered? Login"                 |
| FOOTER                                        |
+----------------------------------------------+
```

#### Login UI:
```
+----------------------------------------------+
| NAVBAR                                        |
| CENTERED CARD: Email | Password (show/hide)  |
|   [Sign In]  |  [Continue as Guest]           |
|   "New user? Create Account"                  |
| FOOTER                                        |
+----------------------------------------------+
```

#### JS Conditions (`js/auth.js`):
- All validations from Exp 1 PLUS:
  - Date of Birth: must be 18+ years (use `new Date()` comparison)
  - Password strength bar: weak/medium/strong using character checks
  - Show/hide password toggle: change `type` attribute
  - Remember Me: store email in `localStorage`, prefill on load

---

### 👤 Sprint 5 — Profile & Catalog (Day 7)

**Goal:** `profile.html` and `catalog.html`.

#### Profile UI:
```
+--------------------------------------------------+
| NAVBAR                                           |
| LEFT SIDEBAR: Avatar | Name | Menu links         |
| RIGHT: Tabs — Account Details / Orders / Wishlist|
| FOOTER                                           |
+--------------------------------------------------+
```

#### Catalog UI:
```
+--------------------------------------------------+
| NAVBAR                                           |
| FILTER SIDEBAR  |  4-column book card grid       |
| Category, Price,|  Sort dropdown top             |
| Author, Rating  |  Pagination prev/next          |
| FOOTER                                           |
+--------------------------------------------------+
```

#### JS Conditions (`js/catalog.js`):
- Profile tabs: show/hide content via `display` property on click
- Category checkboxes: filter cards by `data-category`
- Price slider: filter by `data-price` within range
- Rating filter: filter by `data-rating` attribute
- Sort: reorder card DOM by price or title alphabetically
- Pagination: 8 items/page, prev/next buttons, `currentPage` variable
- [Clear Filters]: reset all filters, show all cards

---

### 🛒 Sprint 6 — Cart, Payment & Confirmation (Day 8)

**Goal:** `cart.html`, `payment.html`, `order-confirmation.html`.

#### Cart UI:
```
+--------------------------------------------------+
| NAVBAR                                           |
| TABLE: Select | Cover | Title | Qty | Price | ✕  |
| ORDER SUMMARY: Subtotal | Shipping | Total        |
| [Proceed to Payment]                              |
| "Customers also bought" book cards section       |
| FOOTER                                           |
+--------------------------------------------------+
```

#### Payment UI:
```
+--------------------------------------------------+
| NAVBAR                                           |
| LEFT: Order Summary  | RIGHT: Payment Form       |
|                      | Card Number (16 digits)   |
|                      | Card Holder | Expiry | CVV|
|                      | Billing Address           |
|                      | [Pay Now]                 |
| FOOTER                                           |
+--------------------------------------------------+
```

#### Order Confirmation UI:
```
+------------------------------------------+
| NAVBAR                                    |
| ✓ Green checkmark icon                   |
| "Order Placed Successfully!"              |
| Order ID: #[STATIC_ID]                   |
| Estimated Delivery: [Static Date]        |
| [Continue Shopping] button               |
| FOOTER                                   |
+------------------------------------------+
```

#### JS Conditions (`js/cart.js`):
- Qty stepper: +/- update row total and summary dynamically
- Remove row: fade-out animation then remove from DOM
- Select all checkbox: toggle all row checkboxes
- Card number: auto-format `XXXX XXXX XXXX XXXX` via `input` event
- Expiry: auto-insert `/` after MM; CVV limit to 3 digits
- Pay button: validate all fields, redirect to `order-confirmation.html`

---

### ✅ Sprint 7 — Integration & QA (Day 9)

#### Tasks:
- [ ] Consistent `<nav>` with all page links on every page
- [ ] `<title>` and `<meta name="description">` on every page
- [ ] All images have `alt` text
- [ ] No console errors in Chrome DevTools
- [ ] Media query at 768px (tablet view)
- [ ] All links open correct pages

---

## 📁 Final Folder Structure

```
EXP2_Bookstore_Multipage_Site/
├── index.html
├── register.html
├── login.html
├── profile.html
├── catalog.html
├── cart.html
├── payment.html
├── order-confirmation.html
├── css/global.css
├── js/
│   ├── home.js
│   ├── auth.js
│   ├── catalog.js
│   └── cart.js
├── images/
└── mocks/ (8 mock HTML files)
```

---

## ✅ Acceptance Criteria

- All 8 pages render correctly in Chrome without errors
- All inter-page navigation works
- Form validations show inline errors; password strength indicator visible
- Cart totals update dynamically; payment auto-formats card number
- All mocks created before Sprint 3 begins
- No backend calls — fully static
