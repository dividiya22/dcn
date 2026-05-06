# PRD — Experiment 9: Database Connect via Servlet/JSP with SQL Operations

---

## 📌 Project Overview

**Experiment Name:** DB Connect via Servlet/JSP + SQL Queries  
**Experiment Number:** 9  
**Type:** Full Stack — Frontend + Backend + Database  
**Tech Stack:**
- Frontend: HTML, CSS, JavaScript
- Backend: Java Servlet + JSP
- Database: MySQL
- JDBC Driver: `mysql-connector-java`
- Server: Apache Tomcat (Port 8080)

**Backend:** ✅ Required (Java Servlet + JDBC + MySQL)

**Project Folder Rule:**  
All code must reside inside `/EXP9_DB_Servlet_JSP/` in the project root. No files outside this folder.

---

## 🎯 Objective

Build a Java Servlet/JSP application that:
1. **Connects** to a MySQL database via JDBC
2. **Extracts and displays** data from multiple tables
3. **Experiments with various SQL queries** (SELECT, INSERT, UPDATE, DELETE, JOIN)
4. **Inserts new user registrations** from the website's registration form into the database whenever a user clicks Submit

---

## 📄 Pages & Servlets Required

1. `index.html` — Landing / navigation page
2. `register.html` — User registration form
3. `login.html` — User login form
4. `RegisterServlet.java` — Handles registration + DB INSERT
5. `LoginServlet.java` — Validates login against DB
6. `users.jsp` — Display all users from DB (SELECT query)
7. `user-detail.jsp` — Single user detail (SELECT WHERE)
8. `sql-lab.jsp` — SQL query experimentation page (admin only)
9. `welcome.jsp` — Post-login welcome page
10. `DBConnection.java` — JDBC connection manager

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Setup & Mocks (Days 1–2)

**Goal:** Folder structure and static HTML mocks.

#### Tasks:
- [ ] Create `EXP9_DB_Servlet_JSP/` folder in project root
- [ ] Create web app structure:
  ```
  EXP9_DB_Servlet_JSP/
  ├── src/main/java/com/exp9/
  │   ├── db/
  │   └── servlets/
  └── src/main/webapp/
      ├── WEB-INF/web.xml
      ├── css/
      ├── js/
      └── mocks/
  ```
- [ ] Create static HTML mocks:
  - `mocks/mock_register.html` — full registration form layout
  - `mocks/mock_login.html` — login form layout
  - `mocks/mock_users_table.html` — users list table layout with dummy data
  - `mocks/mock_user_detail.html` — single user profile card layout
  - `mocks/mock_sql_lab.html` — SQL lab interface layout
- [ ] Mock requirements:
  - Registration mock: ALL form fields visible with labels and `[ERROR]` placeholders
  - Users table mock: `<table>` with 5 dummy rows showing all columns
  - SQL Lab mock: textarea for query input, results table area, query history panel

**Deliverable:** 5 mock HTML files.

---

### 🗄️ Sprint 2 — Database Design (Days 3–4)

**Goal:** Create MySQL schema and seed data.

#### Database: `bookstore_db`

#### Tables:

**`users` table:**
```sql
CREATE TABLE users (
  user_id       INT PRIMARY KEY AUTO_INCREMENT,
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(100) UNIQUE NOT NULL,
  mobile        VARCHAR(15),
  username      VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  gender        ENUM('Male','Female','Other'),
  date_of_birth DATE,
  address       TEXT,
  city          VARCHAR(50),
  state         VARCHAR(50),
  pincode       VARCHAR(10),
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active     BOOLEAN DEFAULT TRUE
);
```

**`books` table:**
```sql
CREATE TABLE books (
  book_id    INT PRIMARY KEY AUTO_INCREMENT,
  title      VARCHAR(200) NOT NULL,
  author     VARCHAR(100) NOT NULL,
  isbn       VARCHAR(20) UNIQUE,
  publisher  VARCHAR(100),
  price      DECIMAL(8,2) NOT NULL,
  stock      INT DEFAULT 0,
  category   VARCHAR(50),
  added_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**`orders` table:**
```sql
CREATE TABLE orders (
  order_id   INT PRIMARY KEY AUTO_INCREMENT,
  user_id    INT REFERENCES users(user_id),
  book_id    INT REFERENCES books(book_id),
  quantity   INT DEFAULT 1,
  total_amt  DECIMAL(10,2),
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status     ENUM('Pending','Confirmed','Shipped','Delivered') DEFAULT 'Pending'
);
```

#### Seed Data (`db/seed.sql`):
- 5 sample users
- 10 sample books
- 5 sample orders

#### SQL Query Collection (`db/queries.sql`):
Document all required SQL queries for the experiment:
```sql
-- 1. SELECT all users
SELECT * FROM users ORDER BY created_at DESC;

-- 2. SELECT user by email
SELECT * FROM users WHERE email = 'test@test.com';

-- 3. INSERT new user (from registration form)
INSERT INTO users (full_name, email, mobile, username, password_hash, gender)
VALUES (?, ?, ?, ?, ?, ?);

-- 4. UPDATE user profile
UPDATE users SET mobile = ?, address = ? WHERE user_id = ?;

-- 5. DELETE inactive user
DELETE FROM users WHERE is_active = FALSE;

-- 6. JOIN: Orders with user and book details
SELECT u.full_name, b.title, o.quantity, o.total_amt, o.order_date
FROM orders o
JOIN users u ON o.user_id = u.user_id
JOIN books b ON o.book_id = b.book_id
ORDER BY o.order_date DESC;

-- 7. COUNT users registered today
SELECT COUNT(*) as today_registrations
FROM users
WHERE DATE(created_at) = CURDATE();

-- 8. Books by price range
SELECT * FROM books WHERE price BETWEEN 100 AND 500 ORDER BY price;

-- 9. Aggregate: total revenue per user
SELECT u.full_name, SUM(o.total_amt) as total_spent
FROM orders o JOIN users u ON o.user_id = u.user_id
GROUP BY u.user_id ORDER BY total_spent DESC;

-- 10. Books out of stock
SELECT * FROM books WHERE stock = 0;
```

**Deliverable:** `db/schema.sql`, `db/seed.sql`, `db/queries.sql`

---

### 🔗 Sprint 3 — JDBC Connection Layer (Days 5–6)

**Goal:** Java DB utilities for all database operations.

#### `src/main/java/com/exp9/db/DBConnection.java`:
```java
public class DBConnection {
    private static final String URL = "jdbc:mysql://localhost:3306/bookstore_db";
    private static final String USER = "root";
    private static final String PASS = "your_password";

    static {
        try { Class.forName("com.mysql.cj.jdbc.Driver"); }
        catch (ClassNotFoundException e) { e.printStackTrace(); }
    }

    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASS);
    }
}
```

#### `src/main/java/com/exp9/db/UserDAO.java`:
```java
// Methods required:
void insertUser(User user);                          // INSERT on registration
User getUserByEmail(String email);                   // SELECT for login
User getUserByUsername(String username);             // SELECT
List<User> getAllUsers();                             // SELECT all
void updateUser(User user);                          // UPDATE
boolean validateLogin(String username, String pwd);  // Login check
int getUserCount();                                  // COUNT
```

#### `src/main/java/com/exp9/db/BookDAO.java`:
```java
List<Book> getAllBooks();
List<Book> getBooksByPriceRange(double min, double max);
List<Book> getOutOfStockBooks();
```

#### `src/main/java/com/exp9/db/OrderDAO.java`:
```java
List<OrderDetail> getOrdersWithDetails();   // JOIN query
Map<String, Double> getRevenuePerUser();    // GROUP BY query
```

#### Model classes in `com/exp9/model/`:
- `User.java` — all user fields + getters/setters
- `Book.java` — all book fields + getters/setters
- `OrderDetail.java` — joined order result fields

**Deliverable:** All DAO and model Java files.

---

### 🎨 Sprint 4 — CSS Design System (Day 7)

**Goal:** `css/style.css` for all pages.

#### CSS Rules:
- **Theme:** Clean light mode — Background `#F8FAFC`, cards `#FFFFFF`
- **Primary:** `#2563EB` (blue), Secondary: `#7C3AED` (purple)
- **Success:** `#16A34A`, Error: `#DC2626`
- **Sidebar:** Dark `#1E293B`, text `#94A3B8`, active item highlight blue
- **Data tables:**
  - Header: `#F1F5F9` background
  - Alternating rows: white / `#F8FAFC`
  - Hover: `#EFF6FF` (light blue)
  - Sortable column headers: cursor pointer, sort icon (▲▼)
- **SQL Lab:** Dark code editor theme — background `#1E1E1E`, text `#D4D4D4` (VS Code-like)
- **Registration form:** Two-column grid layout (responsive → single column at 768px)
- **Toast notifications:** Fixed bottom-right, slide-in animation, auto-dismiss 3s

---

### 📝 Sprint 5 — Registration Servlet & Form (Days 8–9)

**Goal:** `register.html` + `RegisterServlet.java` — Insert user to DB on form submit.

#### `register.html` UI Layout:
```
+--------------------------------------------------+
| NAVBAR                                           |
+--------------------------------------------------+
| PAGE TITLE: "Create Your Account"               |
+--------------------------------------------------+
| FORM (2-column grid):                            |
|   Full Name          | Username                  |
|   Email              | Mobile                    |
|   Password           | Confirm Password          |
|   Gender (radio)     | Date of Birth             |
|   Address (full-row textarea)                    |
|   City | State | Pincode                         |
|   [Register] button                              |
|   "Already have an account? Login"               |
+--------------------------------------------------+
| FOOTER                                           |
+--------------------------------------------------+
```

#### JS Conditions (`js/register.js`):
- All fields validated client-side before form submission (Exp 4 rules)
- Show password strength indicator
- Real-time username availability check message (static — just UI, no AJAX)
- On valid submit: form POST to `/register` servlet

#### `RegisterServlet.java` Logic:
```
POST /register
1. Read all form parameters: full_name, email, mobile, username, password, gender, dob, address, city, state, pincode
2. Server-side validation:
   a. Email not empty and valid format
   b. Username not empty, 4-20 chars alphanumeric
   c. Password min 8 chars
3. Check if email already exists: UserDAO.getUserByEmail(email)
   → If exists: forward back to register.html with error "Email already registered"
4. Hash password: use MD5 or SHA-256 via MessageDigest
5. Create User object and call UserDAO.insertUser(user)
6. On success: redirect to login.html with query param ?registered=true
7. On DB error: forward to register.html with generic error message
```

---

### 🔐 Sprint 6 — Login Servlet (Day 10)

**Goal:** `login.html` + `LoginServlet.java` — Authenticate against DB.

#### `login.html` UI Layout:
```
+------------------------------------------+
| NAVBAR                                   |
+------------------------------------------+
| CENTERED CARD:                           |
|   "Sign In" heading                      |
|   Success banner (if ?registered=true)  |
|   Username / Email field                 |
|   Password (show/hide toggle)           |
|   [Login] button                        |
|   "New user? Register"                   |
+------------------------------------------+
| FOOTER                                   |
+------------------------------------------+
```

#### `LoginServlet.java` Logic:
```
POST /login
1. Read username and password from form
2. Call UserDAO.validateLogin(username, password) — checks hashed password
3. If valid:
   a. Create HttpSession
   b. session.setAttribute("user", userObject)
   c. Redirect to welcome.jsp
4. If invalid:
   a. Set request attribute: error = "Invalid username or password"
   b. Forward to login.html
5. If DB error:
   a. Set error = "Database error. Please try again."
   b. Forward to login.html
```

---

### 📊 Sprint 7 — Users JSP & SQL Lab (Days 11–12)

**Goal:** `users.jsp`, `user-detail.jsp`, `sql-lab.jsp`.

#### `users.jsp` UI Layout:
```
+--------------------------------------------------+
| SIDEBAR: Navigation links                        |
+--------------------------------------------------+
| MAIN: "All Registered Users"                    |
|   STATS ROW: Total | Today | Active             |
|   SEARCH BAR: filter by name/email              |
|   DATA TABLE:                                    |
|   ID | Name | Email | Mobile | City | Joined    |
|   [View] button per row → user-detail.jsp?id=X  |
|   PAGINATION: prev/next                          |
+--------------------------------------------------+
```

**JSP Logic:**
- Check session (redirect to login if no session)
- Call `UserDAO.getAllUsers()` → iterate with JSTL `<c:forEach>`
- Search: JS-based table filter on `keyup`
- Pagination: show 10 rows per page (JS-based DOM hide/show)

#### `user-detail.jsp` UI Layout:
```
+--------------------------------------------------+
| BREADCRUMB: Home > Users > [Name]               |
+--------------------------------------------------+
| USER CARD:                                       |
|   Avatar circle (initials) | Full details panel |
|   Name, Email, Mobile, Gender, DOB, Address     |
|   Joined date | Order history count             |
+--------------------------------------------------+
| USER ORDERS TABLE:                               |
|   Order ID | Book | Qty | Amount | Date | Status|
+--------------------------------------------------+
```

**JSP Logic:** `UserDAO.getUserByEmail()` + `OrderDAO.getOrdersByUserId()`

#### `sql-lab.jsp` UI Layout:
```
+--------------------------------------------------+
| HEADER: "SQL Query Lab"                         |
+--------------------------------------------------+
| LEFT: PREDEFINED QUERIES PANEL                  |
|   Numbered list of 10 preset queries            |
|   Click to load into editor                     |
+--------------------------------------------------+
| CENTER: SQL EDITOR                              |
|   Dark-themed <textarea> for SQL input          |
|   [Run Query] button → POST to SqlLabServlet    |
+--------------------------------------------------+
| BOTTOM: RESULTS TABLE                           |
|   Dynamic table generated from ResultSet        |
|   Row count badge                               |
|   Execution time display                        |
+--------------------------------------------------+
```

**SqlLabServlet Logic:**
- Accept SQL from form POST
- Whitelist: only allow SELECT queries (reject INSERT/UPDATE/DELETE for safety)
- Execute via JDBC, iterate `ResultSet`
- Build HTML table dynamically from column metadata (`ResultSetMetaData`)
- Return table HTML to page

#### JS Conditions (`js/sql-lab.js`):
- Preset queries: clicking a query in list loads text into textarea
- Query history: store last 5 queries in `localStorage`, display in history panel
- Row highlight: hover on result rows
- Copy query button: copy textarea content to clipboard

---

### 🚀 Sprint 8 — Deployment & Testing (Days 13–14)

**Goal:** Deploy to Tomcat and test all SQL operations.

#### SQL Operations to Verify:
- [ ] Registration form inserts new row into `users` table
- [ ] `users.jsp` displays all users from DB (SELECT *)
- [ ] Login validates against hashed password in DB (SELECT WHERE)
- [ ] SQL Lab runs JOIN query and displays combined results
- [ ] SQL Lab runs GROUP BY / aggregate queries
- [ ] Duplicate email registration shows error correctly
- [ ] `user-detail.jsp` shows correct user by ID parameter

#### Deployment:
- [ ] Package as `EXP9_db.war`
- [ ] Deploy to `TOMCAT_HOME/webapps/`
- [ ] Access: `http://localhost:8080/EXP9_db/`

---

## 📁 Final Folder Structure

```
EXP9_DB_Servlet_JSP/
├── src/main/java/com/exp9/
│   ├── db/
│   │   ├── DBConnection.java
│   │   ├── UserDAO.java
│   │   ├── BookDAO.java
│   │   └── OrderDAO.java
│   ├── model/
│   │   ├── User.java
│   │   ├── Book.java
│   │   └── OrderDetail.java
│   └── servlets/
│       ├── RegisterServlet.java
│       ├── LoginServlet.java
│       ├── SqlLabServlet.java
│       └── LogoutServlet.java
├── src/main/webapp/
│   ├── WEB-INF/web.xml
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── welcome.jsp
│   ├── users.jsp
│   ├── user-detail.jsp
│   ├── sql-lab.jsp
│   ├── css/style.css
│   ├── js/
│   │   ├── register.js
│   │   ├── login.js
│   │   └── sql-lab.js
│   └── mocks/
│       ├── mock_register.html
│       ├── mock_login.html
│       ├── mock_users_table.html
│       ├── mock_user_detail.html
│       └── mock_sql_lab.html
└── db/
    ├── schema.sql
    ├── seed.sql
    └── queries.sql
```

---

## ✅ Acceptance Criteria

- Registration form inserts new user into `users` table on every submit click
- Duplicate email shows "Email already registered" error (no duplicate DB rows)
- Login validates hashed password against DB
- `users.jsp` shows all registered users pulled from DB
- JOIN query in SQL Lab displays user + order + book combined data
- SQL Lab shows query results dynamically without page reload (form POST)
- Aggregate queries (GROUP BY, COUNT) execute and display correctly
- All mocks completed before Sprint 5
- Deployed and accessible at `http://localhost:8080/EXP9_db/`
