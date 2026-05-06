# PRD — Experiment 1: Static Online Bookstore Pages (Amazon-like)

---

## 📌 Project Overview

**Experiment Name:** Static Online Bookstore  
**Experiment Number:** 1  
**Type:** Frontend Only  
**Tech Stack Allowed:**  
- Structure: HTML only (no frameworks, no React, no Vue)  
- Styling: CSS (external stylesheet)  
- Logic: Vanilla JavaScript  
- Backend: ❌ Not Required  

**Project Folder Rule:**  
All code, assets, and files for this experiment MUST reside inside a dedicated folder:  
`/EXP1_Static_Bookstore_Pages/` in the project root directory.  
No files should be placed outside this folder.

---

## 🎯 Objective

Develop fully static HTML pages for an online bookstore website that visually resembles the layout and structure of **www.amazon.com**. All pages must be standalone HTML files with no server-side logic. Mocks must be created for every page before development begins.

---

## 📄 Pages Required

1. `index.html` — Home Page  
2. `register.html` — User Registration Page  
3. `login.html` — User Login Page  
4. `profile.html` — User Profile Page  
5. `catalog.html` — Books Catalog Page  
6. `cart.html` — Shopping Cart Page  
7. `payment.html` — Payment by Credit Card Page  
8. `order-confirmation.html` — Order Confirmation Page  

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Project Setup & Mocks (Days 1–2)

**Goal:** Establish folder structure and create wireframe/mock layouts for all pages.

#### Tasks:
- [ ] Create folder `EXP1_Static_Bookstore_Pages/` in project root
- [ ] Create subfolders:
  - `css/` — for all stylesheets
  - `js/` — for all JavaScript files
  - `images/` — for all image assets (use placeholder images or generated assets)
  - `mocks/` — for wireframe mockup HTML files (static layout only, no styling)
- [ ] Create mock file for each page inside `mocks/` folder:
  - `mock_home.html`
  - `mock_register.html`
  - `mock_login.html`
  - `mock_profile.html`
  - `mock_catalog.html`
  - `mock_cart.html`
  - `mock_payment.html`
  - `mock_order_confirmation.html`
- [ ] Each mock must contain:
  - Semantic HTML block layout (header, nav, main, aside, footer)
  - Placeholder text using `[PLACEHOLDER]` labels
  - No CSS applied — raw HTML structure only
  - Comments indicating sections: `<!-- HERO SECTION -->`, `<!-- NAV -->`, etc.

**Deliverable:** 8 mock HTML files showing page skeleton layout.

---

### 🎨 Sprint 2 — Global CSS Design System (Days 3–4)

**Goal:** Build the shared CSS file that all pages will use.

#### File: `css/style.css`

#### CSS Rules & Conditions:
- **Color Palette:**
  - Primary: `#FF9900` (Amazon orange)
  - Secondary: `#232F3E` (Amazon dark navy)
  - Background: `#EAEDED` (light grey)
  - White: `#FFFFFF`
  - Text: `#111111`
  - Link hover: `#C7511F`
- **Typography:**
  - Font family: `Arial, sans-serif` (no external fonts unless approved)
  - Base font size: `14px`
  - Headings: bold, dark navy color
- **Layout System:**
  - Use CSS Flexbox for horizontal nav/header layouts
  - Use CSS Grid for catalog product grid
  - Max container width: `1200px`, centered with `margin: 0 auto`
- **Navbar:**
  - Fixed top, full width
  - Dark navy background
  - Orange hover on links
  - Logo on left, search bar in center, cart icon on right
- **Footer:**
  - Dark navy background
  - Multi-column links layout using Flexbox
  - Copyright line at bottom
- **Buttons:**
  - `.btn-primary` — orange background, dark text, rounded corners (`border-radius: 4px`)
  - `.btn-secondary` — white background, dark border
  - Hover: darken by 10%
- **Cards (for books):**
  - White background, box-shadow: `0 2px 5px rgba(0,0,0,0.15)`
  - Hover: lift effect using `transform: translateY(-3px)`
  - Border-radius: `4px`

**Deliverable:** One complete `style.css` file used across all pages.

---

### 🏠 Sprint 3 — Home Page (Day 5)

**Goal:** Build `index.html` — the main landing page.

#### UI Layout Specification:
```
+--------------------------------------------------+
|  NAVBAR: Logo | Search Bar | Cart Icon | Sign In |
+--------------------------------------------------+
|  HERO BANNER: Full-width promotional image/offer |
+--------------------------------------------------+
|  CATEGORY ROW: Books | Electronics | Clothing... |
+--------------------------------------------------+
|  FEATURED BOOKS GRID: 4 columns, 8 book cards   |
|  Each card: Cover image, Title, Author, Price   |
+--------------------------------------------------+
|  DEALS SECTION: Highlighted discounted books    |
+--------------------------------------------------+
|  FOOTER: Multi-column links + copyright         |
+--------------------------------------------------+
```

#### HTML Conditions:
- Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` semantic tags
- Hero banner: `<div class="hero-banner">` with inline background image style
- Category row: `<ul>` with `<li>` items as horizontal flex list
- Book cards: `<div class="book-card">` containing `<img>`, `<h3>`, `<p>`, `<span class="price">`, `<button>`
- At least 8 static book entries hardcoded in HTML

#### JS Conditions (file: `js/home.js`):
- On page load, highlight the first featured book with a "Best Seller" badge
- Implement a simple banner image rotation (cycle between 2–3 banners every 4 seconds using `setInterval`)
- Add to Cart button: on click, show an alert `"Book added to cart!"`

**Deliverable:** Completed `index.html` linked to `style.css` and `home.js`.

---

### 📝 Sprint 4 — Registration & Login Pages (Day 6)

**Goal:** Build `register.html` and `login.html`.

#### Registration Page UI Layout:
```
+------------------------------------------+
|  NAVBAR                                  |
+------------------------------------------+
|  CENTERED FORM CARD (max-width: 450px)   |
|  Title: "Create Account"                 |
|  Fields: Full Name, Email, Password,     |
|          Confirm Password, Mobile        |
|  Checkbox: "I agree to Terms"            |
|  Button: "Register"                      |
|  Link: "Already have an account? Login"  |
+------------------------------------------+
|  FOOTER                                  |
+------------------------------------------+
```

#### Login Page UI Layout:
```
+------------------------------------------+
|  NAVBAR                                  |
+------------------------------------------+
|  CENTERED FORM CARD (max-width: 380px)   |
|  Title: "Sign In"                        |
|  Fields: Email, Password                 |
|  Button: "Sign In"                       |
|  Link: "New user? Register here"         |
|  Link: "Forgot Password?"                |
+------------------------------------------+
|  FOOTER                                  |
+------------------------------------------+
```

#### CSS Conditions:
- Form card: white background, border `1px solid #D5D9D9`, padding `20px`, border-radius `8px`
- Input fields: full width, border `1px solid #A2A6AC`, padding `8px`, margin-bottom `12px`
- Input focus: orange outline `outline: 2px solid #FF9900`

#### JS Conditions (file: `js/forms.js`):
- Registration validation rules:
  - Full Name: required, min 3 characters
  - Email: required, must match regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
  - Password: required, min 8 characters, must contain 1 uppercase, 1 number
  - Confirm Password: must match Password field
  - Mobile: required, exactly 10 digits
  - Terms checkbox: must be checked
- On error: display inline error message below each field in red
- On success: show alert `"Registration Successful! Please Login."`
- Login validation: Email and Password required; show error if empty

**Deliverable:** `register.html`, `login.html` both functional with inline validation.

---

### 👤 Sprint 5 — Profile & Catalog Pages (Day 7)

**Goal:** Build `profile.html` and `catalog.html`.

#### User Profile Page UI Layout:
```
+--------------------------------------------------+
|  NAVBAR                                          |
+--------------------------------------------------+
|  LEFT SIDEBAR          |  RIGHT CONTENT AREA     |
|  - Profile Picture     |  - Account Details Form |
|  - Name                |  - Order History Table  |
|  - Member Since        |  - Wishlist Items        |
+--------------------------------------------------+
|  FOOTER                                          |
+--------------------------------------------------+
```

#### Books Catalog Page UI Layout:
```
+--------------------------------------------------+
|  NAVBAR + Search results bar                     |
+--------------------------------------------------+
|  LEFT FILTER PANEL  |  RIGHT BOOK GRID           |
|  - Category         |  4-column grid of cards    |
|  - Price Range      |  Each card: image, title,  |
|  - Rating           |  author, price, "Add Cart" |
|  - Sort By          |  Pagination at bottom      |
+--------------------------------------------------+
|  FOOTER                                          |
+--------------------------------------------------+
```

#### JS Conditions (file: `js/catalog.js`):
- Filter panel: clicking a category checkbox should filter visible cards using `display: none/block`
- Price range: input range slider updates visible price on change
- Sort: dropdown to sort cards by price ascending/descending (reorder DOM elements)
- Pagination: show 8 books per page, next/prev buttons manipulate `display` property

**Deliverable:** `profile.html` and `catalog.html` with filtering and sorting logic.

---

### 🛒 Sprint 6 — Cart, Payment & Order Confirmation Pages (Day 8)

**Goal:** Build `cart.html`, `payment.html`, `order-confirmation.html`.

#### Shopping Cart Page UI Layout:
```
+--------------------------------------------------+
|  NAVBAR                                          |
+--------------------------------------------------+
|  CART ITEMS TABLE          |  ORDER SUMMARY BOX  |
|  Columns: Image | Title |  |  Subtotal           |
|  Qty | Price | Remove      |  Shipping           |
|                            |  Total              |
|                            |  [Proceed to Pay]   |
+--------------------------------------------------+
|  FOOTER                                          |
+--------------------------------------------------+
```

#### Payment Page UI Layout:
```
+------------------------------------------+
|  NAVBAR                                  |
+------------------------------------------+
|  PAYMENT FORM (max-width: 500px)         |
|  Card Number (16 digits)                 |
|  Card Holder Name                        |
|  Expiry Date (MM/YY)                     |
|  CVV (3 digits)                          |
|  Billing Address                         |
|  [Pay Now] Button                        |
+------------------------------------------+
|  FOOTER                                  |
+------------------------------------------+
```

#### Order Confirmation UI Layout:
```
+------------------------------------------+
|  NAVBAR                                  |
+------------------------------------------+
|  SUCCESS ICON (✓ green checkmark)        |
|  "Order Placed Successfully!"            |
|  Order ID: #[STATIC_ID]                  |
|  Estimated Delivery: [Date]              |
|  [Continue Shopping] Button              |
+------------------------------------------+
|  FOOTER                                  |
+------------------------------------------+
```

#### JS Conditions (file: `js/cart.js`):
- Cart quantity +/- buttons: update quantity and recalculate row total
- Remove button: remove the row from DOM
- Order summary: dynamically update subtotal and total on quantity change
- Payment validation:
  - Card Number: exactly 16 digits, numbers only
  - Card Holder: required, letters only
  - Expiry: valid MM/YY format, must be future date
  - CVV: exactly 3 digits
- On valid payment submission: redirect to `order-confirmation.html`

**Deliverable:** All three pages with working JS interactions.

---

### ✅ Sprint 7 — Final Polish & Cross-Page Linking (Day 9)

**Goal:** Ensure all pages are linked, consistent, and polished.

#### Tasks:
- [ ] Add `<a>` links between all pages in navbar
- [ ] Ensure consistent navbar and footer across all 8 pages
- [ ] Test all JS validations in browser (Chrome)
- [ ] Test responsive layout at 768px (tablet) breakpoint
- [ ] Add `<title>` tags to every HTML page
- [ ] Add meta description tags to every HTML page
- [ ] Validate HTML structure using browser DevTools
- [ ] Ensure all images have `alt` attributes
- [ ] Code review: no inline styles except for hero banner background

**Deliverable:** Fully linked, polished, and consistent 8-page static bookstore website.

---

## 📁 Final Folder Structure

```
EXP1_Static_Bookstore_Pages/
├── index.html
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
│   ├── home.js
│   ├── forms.js
│   ├── catalog.js
│   └── cart.js
├── images/
│   └── (placeholder or generated images)
└── mocks/
    ├── mock_home.html
    ├── mock_register.html
    ├── mock_login.html
    ├── mock_profile.html
    ├── mock_catalog.html
    ├── mock_cart.html
    ├── mock_payment.html
    └── mock_order_confirmation.html
```

---

## ✅ Acceptance Criteria

- All 8 pages render correctly in Chrome without errors
- All navigation links between pages work
- JS validations show inline errors for invalid inputs
- Book cards display correctly in grid layout
- Cart quantity updates dynamically without page reload
- No backend calls — everything is fully static
- All mocks created before development begins
