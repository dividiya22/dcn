# PRD — Experiment 8: User Authentication via Servlet & Cookies

---

## 📌 Project Overview

**Experiment Name:** User Authentication with Servlet & Cookies  
**Experiment Number:** 8  
**Type:** Full Stack — Frontend + Backend (Servlet + Cookies)  
**Tech Stack:**
- Frontend: HTML, CSS, JavaScript
- Backend: Java Servlet (javax.servlet)
- Session Management: HTTP Cookies
- Server: Apache Tomcat (Port 8080)
- No Database required — credentials stored in cookies

**Backend:** ✅ Required (Java Servlet + Cookie API)

**Project Folder Rule:**  
All code must reside inside `/EXP8_Auth_Servlet_Cookies/` in the project root. No files outside this folder.

---

## 🎯 Objective

Build a Servlet-based authentication system using HTTP Cookies. The system must:
1. **Create a Cookie** containing four predefined user credentials (user1–user4 / pwd1–pwd4)
2. **Read the login form** inputs and validate against the Cookie values
3. **Welcome valid users** by name (e.g., "Welcome, user1!")
4. **Reject invalid users** with: `"You are not an authenticated user."`

**Predefined Users:**

| Username | Password |
|----------|----------|
| user1 | pwd1 |
| user2 | pwd2 |
| user3 | pwd3 |
| user4 | pwd4 |

---

## 📄 Pages & Servlets Required

1. `index.html` — Landing page with navigation
2. `login.html` — Login form (static HTML)
3. `welcome.jsp` — Welcome page for authenticated users
4. `error.jsp` — Unauthorized access error page
5. `logout.html` — Logout confirmation page
6. `SetCookieServlet.java` — Creates the authentication cookie
7. `AuthServlet.java` — Validates login against cookie data
8. `LogoutServlet.java` — Clears cookies and invalidates session

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Project Setup & Mocks (Days 1–2)

**Goal:** Create folder structure and static HTML mocks.

#### Tasks:
- [ ] Create folder `EXP8_Auth_Servlet_Cookies/` in project root
- [ ] Create standard web app structure:
  ```
  EXP8_Auth_Servlet_Cookies/
  ├── src/main/java/com/exp8/
  │   └── servlets/
  └── src/main/webapp/
      ├── WEB-INF/web.xml
      ├── css/
      ├── js/
      └── mocks/
  ```
- [ ] Create static HTML mocks (no backend):
  - `mocks/mock_login.html` — login form skeleton with fields and error area
  - `mocks/mock_welcome.html` — welcome message layout with user name placeholder
  - `mocks/mock_error.html` — unauthorized error page layout
  - `mocks/mock_logout.html` — logout confirmation layout
- [ ] Mock requirements:
  - Login form: fields `username`, `password`, submit button, error message `<div>`
  - Welcome: greeting area, user name placeholder `[USERNAME]`, logout button
  - Error: large error icon, error message, [Back to Login] button

**Deliverable:** 4 mock HTML files.

---

### 🎨 Sprint 2 — CSS Design System (Days 3–4)

**Goal:** `css/style.css` covering all pages.

#### CSS Rules:
- **Background:** Gradient `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`
- **Card:** White/translucent, `backdrop-filter: blur(10px)`, border `1px solid rgba(255,255,255,0.1)`, border-radius `16px`
- **Login card:** max-width `400px`, centered, padding `40px`
- **Input fields:** Dark background `rgba(255,255,255,0.1)`, white text, border `1px solid rgba(255,255,255,0.2)`, focus: border white
- **Buttons:**
  - `.btn-login` — gradient `#E94560` to `#C62A47`, white text, full width
  - `.btn-logout` — transparent, border white, hover fill white
- **Welcome card:** Green accent `#22C55E`, large user avatar circle with initials
- **Error card:** Red accent `#EF4444`, warning icon, pulse animation on icon
- **Cookie status bar:** Fixed bottom bar showing cookie info (for debug purposes)
- **Success message:** Slide-in from top, green background, auto-dismiss

#### Animations:
```css
@keyframes slideIn {
  from { transform: translateY(-20px); opacity: 0; }
  to   { transform: translateY(0);     opacity: 1; }
}
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.05); }
}
.card { animation: slideIn 0.4s ease-out; }
.error-icon { animation: pulse 1.5s infinite; }
```

**Deliverable:** `css/style.css`.

---

### ⚙️ Sprint 3 — SetCookieServlet (Day 5)

**Goal:** Java Servlet that creates the authentication cookie.

#### File: `src/main/java/com/exp8/servlets/SetCookieServlet.java`

#### Servlet Specification:
```java
@WebServlet("/setCookie")
public class SetCookieServlet extends HttpServlet {

    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        // Cookie stores user credentials as comma-separated pairs
        // Format: "user1:pwd1,user2:pwd2,user3:pwd3,user4:pwd4"
        String credentials = "user1:pwd1,user2:pwd2,user3:pwd3,user4:pwd4";
        Cookie authCookie = new Cookie("AUTH_USERS", credentials);

        // Cookie settings:
        authCookie.setMaxAge(60 * 60 * 24);  // Expires in 24 hours
        authCookie.setPath("/");              // Available to all paths

        response.addCookie(authCookie);
        response.setContentType("text/html");
        response.getWriter().println(
            "<html><body>" +
            "<h2>Cookie Set Successfully!</h2>" +
            "<p>AUTH_USERS cookie created with 4 user credentials.</p>" +
            "<a href='login.html'>Go to Login</a>" +
            "</body></html>"
        );
    }
}
```

#### Cookie Logic Conditions:
- Cookie name: `AUTH_USERS`
- Cookie value format: `username:password` pairs separated by commas
- Max age: 24 hours (`86400` seconds)
- Path: `/` (available to entire web application)
- The servlet must be called ONCE before login testing (via `http://localhost:8080/EXP8/setCookie`)
- If cookie already exists: print "Cookie already set" message instead of overwriting

---

### 🔐 Sprint 4 — AuthServlet (Days 6–7)

**Goal:** Servlet that reads login form and validates against cookie.

#### File: `src/main/java/com/exp8/servlets/AuthServlet.java`

#### Servlet Specification:
```java
@WebServlet("/authenticate")
public class AuthServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String inputUser = request.getParameter("username");  // from login form
        String inputPwd  = request.getParameter("password");  // from login form

        // Step 1: Read AUTH_USERS cookie from request
        Cookie[] cookies = request.getCookies();
        String authCookieValue = null;
        if (cookies != null) {
            for (Cookie c : cookies) {
                if ("AUTH_USERS".equals(c.getName())) {
                    authCookieValue = c.getValue();
                    break;
                }
            }
        }

        // Step 2: If no cookie found → redirect to setCookie first
        if (authCookieValue == null) {
            response.sendRedirect("setCookie");
            return;
        }

        // Step 3: Parse credentials from cookie value
        // Format: "user1:pwd1,user2:pwd2,..."
        boolean isAuthenticated = false;
        String[] pairs = authCookieValue.split(",");
        for (String pair : pairs) {
            String[] parts = pair.split(":");
            if (parts.length == 2 &&
                parts[0].equals(inputUser) &&
                parts[1].equals(inputPwd)) {
                isAuthenticated = true;
                break;
            }
        }

        // Step 4: Route based on authentication result
        if (isAuthenticated) {
            // Create session and set user attribute
            HttpSession session = request.getSession(true);
            session.setAttribute("loggedInUser", inputUser);
            session.setMaxInactiveInterval(30 * 60); // 30 min timeout

            // Forward to welcome.jsp
            request.setAttribute("username", inputUser);
            request.getRequestDispatcher("welcome.jsp").forward(request, response);
        } else {
            // Forward to error.jsp
            request.setAttribute("errorMsg", "You are not an authenticated user.");
            request.getRequestDispatcher("error.jsp").forward(request, response);
        }
    }
}
```

#### Authentication Logic Conditions:
1. Read `AUTH_USERS` cookie from incoming request
2. If cookie missing: redirect to `/setCookie` endpoint first
3. Split cookie value by `,` to get credential pairs
4. Split each pair by `:` to get username and password
5. Case-sensitive comparison with form inputs
6. If match found → create `HttpSession`, set `loggedInUser` attribute, forward to `welcome.jsp`
7. If no match → set `errorMsg` attribute, forward to `error.jsp`
8. Never redirect — use `forward()` to preserve request attributes

---

### 🚪 Sprint 5 — LogoutServlet (Day 8)

**Goal:** Servlet that logs the user out.

#### File: `src/main/java/com/exp8/servlets/LogoutServlet.java`

#### Servlet Specification:
```java
@WebServlet("/logout")
public class LogoutServlet extends HttpServlet {

    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        // Step 1: Invalidate the HTTP session
        HttpSession session = request.getSession(false);
        if (session != null) {
            session.invalidate();
        }

        // Step 2: Expire the AUTH_USERS cookie
        Cookie expiredCookie = new Cookie("AUTH_USERS", "");
        expiredCookie.setMaxAge(0);  // Delete immediately
        expiredCookie.setPath("/");
        response.addCookie(expiredCookie);

        // Step 3: Redirect to login page
        response.sendRedirect("login.html");
    }
}
```

---

### 🌐 Sprint 6 — Frontend Pages (Days 9–10)

**Goal:** All HTML/JSP pages for the user-facing interface.

#### `login.html` UI Layout:
```
+------------------------------------------+
| LOGO / APP TITLE: "Auth Portal"          |
+------------------------------------------+
| CENTERED CARD (max-width: 400px):        |
|   Heading: "Sign In"                     |
|   Username field (id="username")         |
|   Password field (id="password")         |
|   [Login] button (POST → /authenticate) |
|   OR                                     |
|   "First time? Set up cookies first"    |
|   [Set Up Cookies] link → /setCookie    |
+------------------------------------------+
| FOOTER: "Test users: user1-user4"        |
+------------------------------------------+
```

#### `welcome.jsp` UI Layout:
```
+------------------------------------------+
| HEADER with logout button (top-right)    |
+------------------------------------------+
| CENTERED CARD:                           |
|   ✓ Green checkmark animation            |
|   "Welcome, [username]!" (from session) |
|   Subtitle: "You are authenticated"      |
|   Session info: time logged in           |
|   Cookie info panel (expandable)        |
|   [Logout] button → /logout             |
+------------------------------------------+
```

**JSP Expression:** `<%= session.getAttribute("loggedInUser") %>`

#### `error.jsp` UI Layout:
```
+------------------------------------------+
| CENTERED CARD:                           |
|   ✗ Red X icon (pulsing animation)      |
|   "You are not an authenticated user."  |
|   Hint: "Valid users: user1 to user4"   |
|   [← Try Again] button → login.html    |
+------------------------------------------+
```

#### `index.html` UI Layout:
```
+--------------------------------------------------+
| HEADER: "Experiment 8 — Cookie Authentication" |
+--------------------------------------------------+
| FLOW DIAGRAM: Set Cookie → Login → Auth → Result |
+--------------------------------------------------+
| ACTION CARDS:                                    |
|   [1. Set Cookies] — calls /setCookie           |
|   [2. Login] — opens login.html                 |
|   [3. View Cookie] — shows cookie debug info    |
+--------------------------------------------------+
```

#### JS Conditions (`js/auth.js`):
- Login form: prevent submit if username or password is empty; show inline error
- Show/hide password toggle button on login form
- `index.html`: Cookie debugger section — read `document.cookie` and display parsed values
- Highlight which users are available based on cookie: iterate `document.cookie` and display user list
- Welcome page: show elapsed session time counter using `setInterval`
- Auto-logout warning: 2 minutes before 30-min session expires, show alert

---

### ⚙️ Sprint 7 — web.xml Configuration (Day 11)

**Goal:** Configure all servlets and security settings.

#### `WEB-INF/web.xml`:
```xml
<!-- Servlets: -->
<!--   SetCookieServlet → /setCookie  -->
<!--   AuthServlet      → /authenticate -->
<!--   LogoutServlet    → /logout  -->

<!-- Welcome files: -->
<!--   index.html, login.html -->

<!-- Session timeout: 30 minutes -->

<!-- Error page for 403: error.jsp -->
<!-- Error page for 404: 404.html -->
```

---

### 🚀 Sprint 8 — Tomcat Deployment & Testing (Days 12–13)

**Goal:** Deploy and test all authentication flows.

#### Deployment:
- [ ] Build WAR: `EXP8_auth.war`
- [ ] Deploy to `TOMCAT_HOME/webapps/`
- [ ] Access: `http://localhost:8080/EXP8_auth/`

#### Test Scenarios:
| Scenario | Input | Expected Result |
|----------|-------|-----------------|
| Valid user | user1 / pwd1 | Welcome, user1! |
| Valid user | user4 / pwd4 | Welcome, user4! |
| Wrong password | user1 / wrongpwd | "You are not an authenticated user." |
| Wrong username | hacker / pwd1 | "You are not an authenticated user." |
| Empty fields | (blank) / (blank) | JS inline error, no form submit |
| No cookie set | (log in without /setCookie first) | Redirect to /setCookie |
| Logout | Click Logout | Cookie deleted, redirect to login |

---

## 📁 Final Folder Structure

```
EXP8_Auth_Servlet_Cookies/
├── src/main/java/com/exp8/servlets/
│   ├── SetCookieServlet.java
│   ├── AuthServlet.java
│   └── LogoutServlet.java
├── src/main/webapp/
│   ├── WEB-INF/web.xml
│   ├── index.html
│   ├── login.html
│   ├── welcome.jsp
│   ├── error.jsp
│   ├── logout.html
│   ├── 404.html
│   ├── css/style.css
│   ├── js/auth.js
│   └── mocks/
│       ├── mock_login.html
│       ├── mock_welcome.html
│       ├── mock_error.html
│       └── mock_logout.html
```

---

## ✅ Acceptance Criteria

- `/setCookie` creates AUTH_USERS cookie with all 4 credentials
- Valid users (user1–user4 with correct passwords) see welcome page with their name
- Invalid credentials show: `"You are not an authenticated user."`
- Logout invalidates session AND deletes AUTH_USERS cookie
- JS prevents empty form submission
- Cookie persists for 24 hours across browser sessions
- All 4 test users authenticate successfully
- All mocks created before Sprint 6
