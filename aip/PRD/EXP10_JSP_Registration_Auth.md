# PRD — Experiment 10: JSP Registration & DB Authentication

---

## 📌 Project Overview

**Experiment Name:** JSP Registration & Database Authentication  
**Experiment Number:** 10  
**Type:** Full Stack — Frontend + Backend + Database  
**Tech Stack:**
- Frontend: HTML, CSS, JavaScript
- Backend: JSP (JavaServer Pages)
- Database: MySQL
- Server: Apache Tomcat (Port 8080)

**Backend:** ✅ Required (JSP + JDBC + MySQL)

**Project Folder Rule:**  
All code must reside inside `/EXP10_JSP_Registration_Auth/` in the project root. No files outside this folder.

---

## 🎯 Objective

Build a JSP-based web application that:
1. **Registers 3–4 users** via a registration form — stores details in MySQL database
2. **Authenticates users** on login using username and password fetched from the database
3. All business logic written directly inside JSP pages (no separate Servlet class files)

---

## 📄 Pages Required

1. `index.html` — Landing page
2. `register.jsp` — Registration form + DB insert logic
3. `login.jsp` — Login form + DB authentication logic
4. `welcome.jsp` — Post-login welcome page
5. `users.jsp` — Display all registered users table
6. `logout.jsp` — Session invalidation + redirect
7. `error.jsp` — Error display page

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Setup & Mocks (Days 1–2)

**Goal:** Folder structure and static HTML mocks for all pages.

#### Tasks:
- [ ] Create `EXP10_JSP_Registration_Auth/` folder in project root
- [ ] Create structure:
  ```
  EXP10_JSP_Registration_Auth/
  ├── src/main/webapp/
  │   ├── WEB-INF/web.xml
  │   ├── css/
  │   ├── js/
  │   └── mocks/
  └── db/
  ```
- [ ] Create static HTML mocks (no backend, dummy data):
  - `mocks/mock_register.html` — registration form with all fields
  - `mocks/mock_login.html` — login form layout
  - `mocks/mock_welcome.html` — welcome card with `[USERNAME]` placeholder
  - `mocks/mock_users.html` — users table with 4 dummy rows
  - `mocks/mock_error.html` — error card layout
- [ ] Mock requirements:
  - All form `id` attributes defined at mock stage
  - `<span class="error">[ERROR]</span>` placeholders below each field
  - Table in `mock_users.html` shows all columns: ID, Name, Email, Mobile, Registered At

**Deliverable:** 5 raw HTML mock files inside `mocks/`.

---

### 🗄️ Sprint 2 — Database Setup (Days 3–4)

**Goal:** MySQL schema and seed data for the experiment.

#### Database: `exp10_db`

#### `users` table:
```sql
CREATE DATABASE IF NOT EXISTS exp10_db;
USE exp10_db;

CREATE TABLE users (
  user_id    INT PRIMARY KEY AUTO_INCREMENT,
  full_name  VARCHAR(100) NOT NULL,
  email      VARCHAR(100) UNIQUE NOT NULL,
  mobile     VARCHAR(15),
  username   VARCHAR(50) UNIQUE NOT NULL,
  password   VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Seed Data — 4 Pre-registered Users:
```sql
INSERT INTO users (full_name, email, mobile, username, password) VALUES
('Alice Johnson',  'alice@test.com',  '9876543210', 'alice',  'Alice@123'),
('Bob Smith',      'bob@test.com',    '9876543211', 'bob',    'Bob@456'),
('Carol Williams', 'carol@test.com',  '9876543212', 'carol',  'Carol@789'),
('David Brown',    'david@test.com',  '9876543213', 'david',  'David@000');
```

#### File: `db/schema.sql`
- Contains: CREATE DATABASE, CREATE TABLE, and all 4 INSERT statements
- Run this before starting the application

**Deliverable:** `db/schema.sql` ready to execute in MySQL.

---

### 🎨 Sprint 3 — CSS Design System (Days 5–6)

**Goal:** `css/style.css` covering all JSP pages.

#### CSS Rules:
- **Page background:** `#EEF2FF` (light indigo)
- **Navbar:** `#312E81` (deep indigo), white text, links hover underline
- **Form card:** White, `border-radius: 12px`, `box-shadow: 0 4px 24px rgba(0,0,0,0.08)`, max-width `480px`, centered
- **Input fields:**
  - Border: `1px solid #C7D2FE`, border-radius `8px`, padding `10px 14px`
  - Focus: border `2px solid #6366F1` (indigo), `box-shadow: 0 0 0 3px rgba(99,102,241,0.1)`
  - Invalid (JS adds class): border `2px solid #EF4444`
  - Valid (JS adds class): border `2px solid #22C55E`
- **Error text:** `.error-msg { color: #EF4444; font-size: 12px; margin-top: 3px; }`
- **Submit button:** Background `#6366F1`, white text, hover `#4F46E5`, full width, border-radius `8px`
- **Welcome card:** Green gradient header, user avatar circle (initials), session info
- **Users table:** Striped rows, indigo header, hover `#EEF2FF`, sticky header
- **Error page:** Red card, pulsing warning icon, [Back] button

#### Key Animations:
```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.card { animation: fadeUp 0.35s ease; }
```

**Deliverable:** `css/style.css`.

---

### 📝 Sprint 4 — Registration JSP (Days 7–8)

**Goal:** `register.jsp` — form display + server-side DB insert.

#### UI Layout:
```
+--------------------------------------------------+
| NAVBAR: Logo | Home | Login | Register           |
+--------------------------------------------------+
| CENTERED FORM CARD: "Create Account"             |
|   Full Name       ── inline error msg           |
|   Email           ── inline error msg           |
|   Mobile          ── inline error msg           |
|   Username        ── inline error msg           |
|   Password        ── strength bar               |
|   [Register] button                              |
|   "Already registered? Login here"              |
+--------------------------------------------------+
| FOOTER                                           |
+--------------------------------------------------+
```

#### `register.jsp` Server-Side Logic (JSP Scriptlet):
```jsp
<%@ page import="java.sql.*" %>
<%
String message = "";
if ("POST".equalsIgnoreCase(request.getMethod())) {
    String fullName = request.getParameter("full_name");
    String email    = request.getParameter("email");
    String mobile   = request.getParameter("mobile");
    String username = request.getParameter("username");
    String password = request.getParameter("password");

    // Server-side validation
    if (fullName == null || fullName.trim().isEmpty()) {
        message = "Full name is required.";
    } else if (email == null || !email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
        message = "Valid email is required.";
    } else if (username == null || username.length() < 4) {
        message = "Username must be at least 4 characters.";
    } else if (password == null || password.length() < 6) {
        message = "Password must be at least 6 characters.";
    } else {
        // DB Insert
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection conn = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/exp10_db", "root", "password");

            // Check duplicate username/email
            PreparedStatement check = conn.prepareStatement(
                "SELECT user_id FROM users WHERE email=? OR username=?");
            check.setString(1, email);
            check.setString(2, username);
            ResultSet rs = check.executeQuery();

            if (rs.next()) {
                message = "Email or Username already exists. Please use different values.";
            } else {
                PreparedStatement ps = conn.prepareStatement(
                    "INSERT INTO users (full_name, email, mobile, username, password) VALUES (?,?,?,?,?)");
                ps.setString(1, fullName);
                ps.setString(2, email);
                ps.setString(3, mobile);
                ps.setString(4, username);
                ps.setString(5, password);
                ps.executeUpdate();
                message = "SUCCESS";
            }
            conn.close();
        } catch (Exception e) {
            message = "Database error: " + e.getMessage();
        }
    }

    if ("SUCCESS".equals(message)) {
        response.sendRedirect("login.jsp?registered=true");
        return;
    }
}
%>
```

#### HTML Form Section in `register.jsp`:
- `<form method="POST" action="register.jsp">`
- Show `<%= message %>` as error banner at top if not empty
- All input fields with `name` attributes matching scriptlet parameters
- Password field: `type="password"`

#### JS Conditions (`js/register.js`):
- Client-side validation on `submit` event (same rules as EXP4)
- Password strength bar: weak/medium/strong
- If URL has `?error=duplicate`, show pre-filled error banner
- Real-time: username field shows "Checking..." on blur (static UI only)

---

### 🔐 Sprint 5 — Login JSP (Days 9–10)

**Goal:** `login.jsp` — form display + DB authentication logic.

#### UI Layout:
```
+------------------------------------------+
| NAVBAR                                   |
+------------------------------------------+
| CENTERED CARD: "Sign In"                |
|   Success banner if ?registered=true    |
|   Username field                         |
|   Password field + show/hide toggle     |
|   [Login] button                         |
|   "New here? Register"                   |
+------------------------------------------+
| FOOTER                                   |
+------------------------------------------+
```

#### `login.jsp` Server-Side Logic (JSP Scriptlet):
```jsp
<%@ page import="java.sql.*" %>
<%
// Show success banner if redirected from registration
String registered = request.getParameter("registered");

String loginError = "";
if ("POST".equalsIgnoreCase(request.getMethod())) {
    String username = request.getParameter("username");
    String password = request.getParameter("password");

    if (username == null || username.isEmpty() || password == null || password.isEmpty()) {
        loginError = "Username and password are required.";
    } else {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection conn = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/exp10_db", "root", "password");

            PreparedStatement ps = conn.prepareStatement(
                "SELECT * FROM users WHERE username = ? AND password = ?");
            ps.setString(1, username);
            ps.setString(2, password);
            ResultSet rs = ps.executeQuery();

            if (rs.next()) {
                // Authentication SUCCESS
                HttpSession sess = request.getSession(true);
                sess.setAttribute("userId",   rs.getInt("user_id"));
                sess.setAttribute("username", rs.getString("username"));
                sess.setAttribute("fullName", rs.getString("full_name"));
                sess.setMaxInactiveInterval(30 * 60); // 30 min
                conn.close();
                response.sendRedirect("welcome.jsp");
                return;
            } else {
                loginError = "Invalid username or password. Please try again.";
            }
            conn.close();
        } catch (Exception e) {
            loginError = "Database error: " + e.getMessage();
        }
    }
}
%>
```

#### HTML Form in `login.jsp`:
- Show `<% if (registered != null) { %>` success banner: "Registration successful! Please log in."
- Show `<%= loginError %>` as red error banner
- `<form method="POST" action="login.jsp">`

#### JS Conditions (`js/login.js`):
- Prevent submit if either field is empty (show inline error)
- Show/hide password toggle
- Enable [Login] button only when both fields have content
- Auto-dismiss success banner after 4 seconds

---

### 🏠 Sprint 6 — Welcome, Users & Logout JSPs (Days 11–12)

**Goal:** `welcome.jsp`, `users.jsp`, `logout.jsp`.

#### `welcome.jsp` UI Layout:
```
+--------------------------------------------------+
| NAVBAR with [View All Users] [Logout] buttons   |
+--------------------------------------------------+
| WELCOME CARD:                                    |
|   Large Avatar (initials from full name)        |
|   "Welcome, [Full Name]!"                        |
|   "Logged in as: [username]"                    |
|   Session started at: [current time]            |
|   [View All Users] | [Logout] buttons           |
+--------------------------------------------------+
```

**JSP Logic:**
```jsp
<%
// Session guard
HttpSession sess = request.getSession(false);
if (sess == null || sess.getAttribute("username") == null) {
    response.sendRedirect("login.jsp");
    return;
}
String fullName = (String) sess.getAttribute("fullName");
String username = (String) sess.getAttribute("username");
%>
```

**EL Expressions used:**
- `<%= fullName %>` — display full name
- `<%= username %>` — display username
- `<%= new java.util.Date() %>` — display current date/time

#### `users.jsp` UI Layout:
```
+--------------------------------------------------+
| NAVBAR                                           |
| PAGE TITLE: "Registered Users" + user count     |
+--------------------------------------------------+
| SEARCH BAR: filter table by name or email        |
+--------------------------------------------------+
| TABLE: ID | Full Name | Email | Mobile | Joined |
|   Rows from DB via SELECT * FROM users           |
|   Alternating row colors                         |
|   Sorted by created_at DESC                      |
+--------------------------------------------------+
```

**JSP Logic — Fetch All Users:**
```jsp
<%
HttpSession sess2 = request.getSession(false);
if (sess2 == null || sess2.getAttribute("username") == null) {
    response.sendRedirect("login.jsp");
    return;
}
Class.forName("com.mysql.cj.jdbc.Driver");
Connection conn = DriverManager.getConnection(
    "jdbc:mysql://localhost:3306/exp10_db", "root", "password");
Statement stmt = conn.createStatement();
ResultSet rs = stmt.executeQuery(
    "SELECT * FROM users ORDER BY created_at DESC");
%>
<!-- HTML table -->
<% while (rs.next()) { %>
  <tr>
    <td><%= rs.getInt("user_id") %></td>
    <td><%= rs.getString("full_name") %></td>
    <td><%= rs.getString("email") %></td>
    <td><%= rs.getString("mobile") %></td>
    <td><%= rs.getTimestamp("created_at") %></td>
  </tr>
<% } conn.close(); %>
```

#### `logout.jsp` Logic:
```jsp
<%
HttpSession s = request.getSession(false);
if (s != null) s.invalidate();
response.sendRedirect("login.jsp");
%>
```

#### JS Conditions (`js/users.js`):
- Search bar: `keyup` event filters table rows by name or email text content
- Sort columns: click `<th>` to toggle ascending/descending sort of rows
- Row count badge: updates dynamically as search filters rows

---

### ⚙️ Sprint 7 — web.xml & Configuration (Day 13)

**Goal:** Configure welcome files and error pages.

#### `WEB-INF/web.xml`:
```xml
<web-app>
  <welcome-file-list>
    <welcome-file>index.html</welcome-file>
    <welcome-file>login.jsp</welcome-file>
  </welcome-file-list>

  <error-page>
    <error-code>404</error-code>
    <location>/error.jsp</location>
  </error-page>

  <session-config>
    <session-timeout>30</session-timeout>
  </session-config>
</web-app>
```

#### `index.html` UI Layout:
```
+--------------------------------------------------+
| HEADER: "Experiment 10 — JSP Auth System"       |
+--------------------------------------------------+
| INFO CARDS:                                      |
|   [Register New User] → register.jsp            |
|   [Login]             → login.jsp               |
|   [View All Users]    → users.jsp               |
+--------------------------------------------------+
| PRE-LOADED USERS SECTION:                        |
|   Table showing the 4 seed users (static HTML)  |
|   Username / Password hint for testing          |
+--------------------------------------------------+
| FOOTER                                           |
+--------------------------------------------------+
```

---

### 🚀 Sprint 8 — Deployment & Testing (Days 14–15)

**Goal:** Deploy to Tomcat and run all test scenarios.

#### Deployment:
- [ ] Run `db/schema.sql` in MySQL — creates DB, table, and 4 seed users
- [ ] Package as `EXP10_auth.war`
- [ ] Deploy to `TOMCAT_HOME/webapps/`
- [ ] Access: `http://localhost:8080/EXP10_auth/`

#### Test Scenarios:

| Test | Action | Expected Result |
|------|--------|-----------------|
| Register new user | Fill form, click Register | Row inserted in DB; redirect to login |
| Register duplicate email | Use existing email | Error: "Email already exists" |
| Login valid user (seed) | alice / Alice@123 | Welcome, Alice Johnson! |
| Login new user | Use just-registered credentials | Welcome message shown |
| Login wrong password | alice / wrongpass | "Invalid username or password" |
| View users page | After login → click View Users | Table shows all users from DB |
| Logout | Click Logout | Session cleared, redirect to login |
| Session guard | Access welcome.jsp directly (no login) | Redirect to login.jsp |
| Count validation | Register 3 new users + 4 seed = 7 total | users.jsp shows 7 rows |

---

## 📁 Final Folder Structure

```
EXP10_JSP_Registration_Auth/
├── src/main/webapp/
│   ├── WEB-INF/
│   │   └── web.xml
│   ├── index.html
│   ├── register.jsp
│   ├── login.jsp
│   ├── welcome.jsp
│   ├── users.jsp
│   ├── logout.jsp
│   ├── error.jsp
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── register.js
│   │   ├── login.js
│   │   └── users.js
│   └── mocks/
│       ├── mock_register.html
│       ├── mock_login.html
│       ├── mock_welcome.html
│       ├── mock_users.html
│       └── mock_error.html
└── db/
    └── schema.sql
```

---

## ✅ Acceptance Criteria

- Registration form inserts new user into `exp10_db.users` on submit
- Duplicate email/username shows appropriate error without crashing
- Login queries DB and authenticates using username + password match
- Valid login creates `HttpSession` and redirects to `welcome.jsp`
- Invalid login shows: `"Invalid username or password"`
- `users.jsp` displays all users fetched live from DB via SELECT *
- Session guard on `welcome.jsp` and `users.jsp` redirects unauthenticated users
- Logout invalidates session and redirects to login page
- All 4 seed users can log in with their preset credentials
- All mocks completed before Sprint 4 begins
- Deployed and accessible at `http://localhost:8080/EXP10_auth/`
