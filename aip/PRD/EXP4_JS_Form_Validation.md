# PRD — Experiment 4: JavaScript Form Validation

---

## 📌 Project Overview

**Experiment Name:** JavaScript Form Validation  
**Experiment Number:** 4  
**Type:** Frontend Only  
**Tech Stack:** HTML, CSS, Vanilla JavaScript (No frameworks)  
**Backend:** ❌ Not Required  

**Project Folder Rule:**  
All code must reside inside `/EXP4_JS_Form_Validation/` in the project root. No files outside this folder.

---

## 🎯 Objective

Implement comprehensive client-side JavaScript validation for four forms:
1. **Registration Form** — User sign-up with multiple field types
2. **Login Form** — Email and password authentication check
3. **User Profile Form** — Editable profile details
4. **Credit Card Payment Form** — Card number, expiry, CVV validation

All validation must happen on the client side using Vanilla JS only. No server calls. Errors must display inline below each field in real time.

---

## 📄 Pages Required

1. `index.html` — Navigation hub page
2. `register.html` — Registration form with full validation
3. `login.html` — Login form validation
4. `profile.html` — Profile edit form validation
5. `payment.html` — Credit card payment validation

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Setup & Mocks (Days 1–2)

**Goal:** Folder structure and raw HTML mocks for all pages.

#### Tasks:
- [ ] Create `EXP4_JS_Form_Validation/` folder with: `css/`, `js/`, `mocks/`
- [ ] Create mocks:
  - `mocks/mock_register.html` — all form fields visible, no styling
  - `mocks/mock_login.html`
  - `mocks/mock_profile.html`
  - `mocks/mock_payment.html`
- [ ] Mocks must show: every input field, label, submit button, and placeholder for error message `<span class="error">[ERROR]</span>`
- [ ] All form fields must have unique `id` attributes defined in mock stage

**Deliverable:** 4 mock HTML files.

---

### 🎨 Sprint 2 — CSS Design System (Days 3–4)

**Goal:** Visual design for all form pages.

#### File: `css/style.css`

#### CSS Rules:
- **Page background:** `#F0F2F5` (light grey)
- **Form container:** White card, `max-width: 480px`, centered, `border-radius: 12px`, `box-shadow: 0 4px 20px rgba(0,0,0,0.1)`
- **Input fields:**
  - Default: border `1px solid #CDD5E0`, border-radius `6px`, padding `10px 14px`
  - Focus: border `2px solid #4F46E5` (indigo), no outline
  - Valid: border `2px solid #22C55E` (green) + green checkmark icon via `::after`
  - Invalid (after blur): border `2px solid #EF4444` (red)
- **Error messages:** `.error-msg { color: #EF4444; font-size: 12px; margin-top: 4px; display: block; }`
- **Success state:** `.success-msg { color: #22C55E; font-size: 13px; text-align: center; }`
- **Submit button:** Indigo `#4F46E5`, white text, hover `#4338CA`, disabled state grey
- **Progress bar** (registration only): step indicator at top showing steps 1–3

#### Validation State Classes (JS will add/remove these):
```css
.field-valid   { border-color: #22C55E !important; }
.field-invalid { border-color: #EF4444 !important; }
.field-error-msg { display: block !important; }
```

---

### 📝 Sprint 3 — Registration Form (Day 5)

**Goal:** `register.html` — Multi-step registration with full validation.

#### UI Layout:
```
+------------------------------------------+
| PROGRESS BAR: Step 1 | Step 2 | Step 3  |
+------------------------------------------+
| STEP 1: Personal Info                    |
|   Full Name ───────── error msg          |
|   Email ──────────── error msg           |
|   Mobile ─────────── error msg           |
|   Date of Birth ──── error msg           |
|   Gender (radio) ─── error msg           |
|   [Next →]                               |
+------------------------------------------+
| STEP 2: Account Setup                    |
|   Username ───────── error msg           |
|   Password ───────── strength bar        |
|   Confirm Password ── error msg          |
|   [← Back] [Next →]                     |
+------------------------------------------+
| STEP 3: Review & Submit                  |
|   Summary of entered data (read-only)    |
|   Terms checkbox ─── error msg           |
|   [← Back] [Submit]                     |
+------------------------------------------+
```

#### JS Validation Rules (`js/validate-register.js`):

| Field | Rule |
|-------|------|
| Full Name | Required; min 3 chars; only letters and spaces `/^[a-zA-Z\s]{3,}$/` |
| Email | Required; regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| Mobile | Required; exactly 10 digits `/^[0-9]{10}$/` |
| Date of Birth | Required; age must be ≥ 18 years using `new Date()` |
| Gender | At least one radio selected |
| Username | Required; 4–20 chars; alphanumeric + underscore only `/^[a-zA-Z0-9_]{4,20}$/` |
| Password | Min 8 chars; 1 uppercase; 1 number; 1 special char |
| Confirm Password | Must exactly match Password field |
| Terms | Checkbox must be checked |

#### JS Logic Conditions:
- Validate each field on `blur` event (when user leaves field)
- Show inline error immediately below the field using `<span class="error-msg">`
- Clear error when user starts typing again (`input` event)
- Step 1 [Next] button: validate all Step 1 fields before proceeding
- Step 2 [Next] button: validate all Step 2 fields before proceeding
- Step 3 shows read-only summary of all entered values
- Password strength bar: weak (red) = <6 chars; medium (orange) = 6–9; strong (green) = 10+ with all requirements
- [Submit]: final check on Terms checkbox; alert `"Registration successful!"` if all valid

---

### 🔐 Sprint 4 — Login Form (Day 6)

**Goal:** `login.html` — Login validation page.

#### UI Layout:
```
+------------------------------------------+
| CENTERED CARD                            |
|   Logo / Icon                            |
|   "Welcome Back" heading                 |
|   Email ─────── error msg               |
|   Password ──── error msg + show/hide   |
|   [Remember Me] checkbox                |
|   [Sign In] button (disabled if invalid)|
|   "Forgot Password?" link               |
|   "New user? Register"                  |
+------------------------------------------+
```

#### JS Validation Rules (`js/validate-login.js`):

| Field | Rule |
|-------|------|
| Email | Required; valid email format |
| Password | Required; min 1 character (existence check only) |

#### JS Logic Conditions:
- Real-time check: enable [Sign In] button only when BOTH fields are non-empty
- On submit with empty fields: show `"This field is required"` in red
- Show/hide password: toggle `type="password"` ↔ `type="text"` via eye icon button
- Remember Me: save email to `localStorage`; auto-fill on next page load
- After 3 failed attempts (both fields filled but submit clicked 3 times): show `"Too many attempts. Please reset your password."` message

---

### 👤 Sprint 5 — Profile Edit Form (Day 7)

**Goal:** `profile.html` — Editable profile form with validation.

#### UI Layout:
```
+--------------------------------------------------+
| PAGE HEADER: "My Profile"                        |
+--------------------------------------------------+
| LEFT: Profile avatar + [Change Photo] button     |
| RIGHT: Form fields in 2-column grid:             |
|   First Name | Last Name                         |
|   Email (disabled) | Mobile                      |
|   Date of Birth | Gender                         |
|   Address (textarea)                             |
|   City | State | Pincode                         |
|   [Cancel] [Save Changes]                        |
+--------------------------------------------------+
| SUCCESS BAR (hidden until save): "Profile Updated!"|
+--------------------------------------------------+
```

#### JS Validation Rules (`js/validate-profile.js`):

| Field | Rule |
|-------|------|
| First Name | Required; min 2 chars; letters only |
| Last Name | Required; min 2 chars; letters only |
| Mobile | Required; 10 digits |
| Date of Birth | Required; valid date format |
| Pincode | Required; exactly 6 digits |
| Address | Required; min 10 characters |

#### JS Logic Conditions:
- Fields start as read-only; clicking [Edit] (pencil icon) enables editing
- Validate on `blur` per field
- [Save Changes]: validate all fields; if valid, show green success bar for 3s
- [Cancel]: restore original values using a JS snapshot taken on page load
- Profile avatar: clicking [Change Photo] triggers `<input type="file">` hidden element; preview image via `FileReader.readAsDataURL()`

---

### 💳 Sprint 6 — Payment Form (Day 8)

**Goal:** `payment.html` — Credit card payment validation.

#### UI Layout:
```
+--------------------------------------------------+
| CREDIT CARD PREVIEW (visual card widget):        |
|   Front: Card number masked, Name, Expiry        |
|   Back: CVV masked                               |
+--------------------------------------------------+
| PAYMENT FORM:                                    |
|   Card Number (16 digits) ── error msg           |
|   Card Holder Name ──────── error msg           |
|   Expiry Date (MM/YY) ───── error msg           |
|   CVV ────────────────────── error msg          |
|   Billing Address ─────────── error msg         |
|   [Pay Now] button                              |
+--------------------------------------------------+
```

#### JS Validation Rules (`js/validate-payment.js`):

| Field | Rule |
|-------|------|
| Card Number | Required; exactly 16 digits; Luhn algorithm check |
| Card Holder Name | Required; letters and spaces only; min 3 chars |
| Expiry Date | Required; MM/YY format; not past date; month 01–12 |
| CVV | Required; exactly 3 digits |
| Billing Address | Required; min 10 characters |

#### JS Logic Conditions:
- Card number input: auto-format as `XXXX XXXX XXXX XXXX` on `input` event
- Expiry: auto-insert `/` after 2 digits
- CVV: mask after 1s delay (replace chars with `•`)
- Live card preview widget: update displayed number/name/expiry as user types
- Luhn algorithm validation function for card number
- Card type detection: Visa (starts 4), Mastercard (starts 51–55), display icon
- [Pay Now]: full validation; on success show modal `"Payment Successful! ✓"`

---

### ✅ Sprint 7 — Integration & QA (Day 9)

#### Tasks:
- [ ] `index.html` navigation links to all 4 form pages
- [ ] Consistent CSS across all pages
- [ ] All `id` attributes unique across the entire project
- [ ] Test all validation edge cases in Chrome DevTools
- [ ] Confirm no `console.error` on page load
- [ ] `<title>` and `<meta>` on all pages
- [ ] All mocks completed before Sprint 3

---

## 📁 Final Folder Structure

```
EXP4_JS_Form_Validation/
├── index.html
├── register.html
├── login.html
├── profile.html
├── payment.html
├── css/style.css
├── js/
│   ├── validate-register.js
│   ├── validate-login.js
│   ├── validate-profile.js
│   └── validate-payment.js
└── mocks/
    ├── mock_register.html
    ├── mock_login.html
    ├── mock_profile.html
    └── mock_payment.html
```

---

## ✅ Acceptance Criteria

- Inline errors appear on `blur` below each invalid field
- Password strength bar updates in real-time
- Multi-step registration navigates correctly with per-step validation
- Login enables button only when fields are filled
- Credit card number auto-formats and detects card type
- Luhn algorithm validates card number
- Profile avatar file picker works and previews image
- No backend calls — pure client-side JavaScript
