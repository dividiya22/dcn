# PRD — Experiment 6: Online Examination System with JSP & Database

---

## 📌 Project Overview

**Experiment Name:** Online Examination System (JSP + DB)  
**Experiment Number:** 6  
**Type:** Full Stack — Frontend + Backend  
**Tech Stack:**
- Frontend: HTML, CSS, JavaScript
- Backend: Java (JSP / Servlets)
- Database: MySQL
- Server: Apache Tomcat 8.5+
- Build Tool: Maven (optional) or manual classpath

**Backend:** ✅ Required  

**Project Folder Rule:**  
All code must reside inside `/EXP6_Online_Exam_JSP_DB/` in the project root. No files outside this folder.

---

## 🎯 Objective

Build a three-tier web application using JSP and a relational database for:
1. Conducting an **online examination** with MCQ questions
2. Displaying a **student mark list** after exam completion
3. Fetching student information stored in the database
4. Serving everything through Apache Tomcat

---

## 📄 Pages Required

1. `index.html` — Landing/welcome page  
2. `login.jsp` — Student login  
3. `exam.jsp` — Online exam page (MCQ questions)  
4. `submit.jsp` — Exam submission handler  
5. `result.jsp` — Individual student result  
6. `marklist.jsp` — Full student mark list table  
7. `admin.jsp` — Admin view (manage questions, view all results)

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Project Setup & Mocks (Days 1–3)

**Goal:** Set up project structure and create static HTML mocks.

#### Tasks:
- [ ] Create folder `EXP6_Online_Exam_JSP_DB/` in project root
- [ ] Create standard web app structure:
  ```
  EXP6_Online_Exam_JSP_DB/
  ├── src/
  │   └── main/
  │       ├── java/
  │       │   └── com/exp6/
  │       │       ├── db/
  │       │       └── servlets/
  │       └── webapp/
  │           ├── WEB-INF/
  │           │   └── web.xml
  │           ├── css/
  │           ├── js/
  │           └── mocks/
  ```
- [ ] Create static HTML mocks (no backend, hardcoded data):
  - `mocks/mock_login.html`
  - `mocks/mock_exam.html` — MCQ layout with 5 sample questions
  - `mocks/mock_result.html` — result summary layout
  - `mocks/mock_marklist.html` — full student table layout
  - `mocks/mock_admin.html` — admin panel layout
- [ ] Mock rules:
  - All forms visible with field names
  - Table structures for mark list with dummy rows
  - Comments per section

**Deliverable:** 5 raw HTML mock files.

---

### 🗄️ Sprint 2 — Database Design & Setup (Days 4–5)

**Goal:** Define and create MySQL database schema.

#### Database: `online_exam_db`

#### Tables:

**`students` table:**
```sql
CREATE TABLE students (
  student_id   INT PRIMARY KEY AUTO_INCREMENT,
  roll_no      VARCHAR(20) UNIQUE NOT NULL,
  full_name    VARCHAR(100) NOT NULL,
  email        VARCHAR(100) UNIQUE NOT NULL,
  password     VARCHAR(255) NOT NULL,
  department   VARCHAR(50),
  semester     INT,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**`questions` table:**
```sql
CREATE TABLE questions (
  question_id  INT PRIMARY KEY AUTO_INCREMENT,
  question_text TEXT NOT NULL,
  option_a     VARCHAR(255) NOT NULL,
  option_b     VARCHAR(255) NOT NULL,
  option_c     VARCHAR(255) NOT NULL,
  option_d     VARCHAR(255) NOT NULL,
  correct_ans  CHAR(1) NOT NULL,  -- 'A', 'B', 'C', or 'D'
  marks        INT DEFAULT 1,
  subject      VARCHAR(50)
);
```

**`exam_results` table:**
```sql
CREATE TABLE exam_results (
  result_id    INT PRIMARY KEY AUTO_INCREMENT,
  student_id   INT REFERENCES students(student_id),
  total_marks  INT NOT NULL,
  obtained_marks INT NOT NULL,
  percentage   DECIMAL(5,2),
  grade        VARCHAR(5),
  exam_date    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  time_taken   INT  -- in seconds
);
```

**`student_answers` table:**
```sql
CREATE TABLE student_answers (
  answer_id    INT PRIMARY KEY AUTO_INCREMENT,
  result_id    INT REFERENCES exam_results(result_id),
  question_id  INT REFERENCES questions(question_id),
  selected_ans CHAR(1),
  is_correct   BOOLEAN
);
```

#### Seed Data:
- Insert 5 sample students
- Insert 10 sample questions
- Insert 2 sample results

**Deliverable:** `db/schema.sql` with all CREATE TABLE + INSERT seed statements.

---

### 🔗 Sprint 3 — Database Connection Layer (Days 6–7)

**Goal:** Java classes to handle all DB operations.

#### Files to Create:

**`src/main/java/com/exp6/db/DBConnection.java`**
- Static method `getConnection()` returning `java.sql.Connection`
- JDBC URL: `jdbc:mysql://localhost:3306/online_exam_db`
- Username/password from config
- Driver: `com.mysql.cj.jdbc.Driver`
- Connection pool: use basic try-with-resources

**`src/main/java/com/exp6/db/StudentDAO.java`**
```java
// Methods:
Student getStudentByRollNo(String rollNo);
boolean validateLogin(String rollNo, String password);
List<Student> getAllStudents();
```

**`src/main/java/com/exp6/db/ExamDAO.java`**
```java
// Methods:
List<Question> getAllQuestions();
int saveExamResult(int studentId, Map<Integer, String> answers);
ExamResult getResultByStudentId(int studentId);
List<ExamResult> getAllResults();
```

**`src/main/java/com/exp6/model/`**
- `Student.java` — POJO with all student fields + getters/setters
- `Question.java` — POJO with all question fields
- `ExamResult.java` — POJO with result fields

**Deliverable:** All DAO and model Java files.

---

### 🎨 Sprint 4 — CSS Design System (Day 8)

**Goal:** `css/style.css` for all pages.

#### CSS Rules:
- **Background:** `#0F172A` (dark slate)
- **Card:** `#1E293B`, border-radius `12px`, box-shadow
- **Primary:** `#3B82F6` (blue)
- **Success:** `#22C55E` (green)
- **Error:** `#EF4444` (red)
- **Warning:** `#F59E0B` (amber)
- **Text:** `#E2E8F0`
- **Exam timer:** fixed top-right, countdown in red when <5 mins
- **MCQ options:** radio button cards — default grey, selected blue, correct green, wrong red
- **Mark list table:** alternating rows, sortable headers
- **Grade badges:** color-coded (A=green, B=blue, C=yellow, D/F=red)

---

### 📝 Sprint 5 — Login & Exam JSPs (Days 9–10)

**Goal:** Student login and exam taking pages.

#### `login.jsp` UI Layout:
```
+------------------------------------------+
| HEADER: "Online Examination Portal"      |
+------------------------------------------+
| CENTERED CARD:                           |
|   Roll Number field                      |
|   Password field (show/hide)             |
|   [Start Exam] button                    |
|   Error message area                     |
+------------------------------------------+
```

**Login JSP Logic:**
- On POST: call `StudentDAO.validateLogin(rollNo, password)`
- If valid: create `HttpSession`, set `session.setAttribute("student", studentObj)`
- Redirect to `exam.jsp`
- If invalid: forward back to `login.jsp` with error message

#### `exam.jsp` UI Layout:
```
+--------------------------------------------------+
| HEADER: "Exam | Student: [Name] | Timer: 30:00" |
+--------------------------------------------------+
| QUESTION PANEL:                                  |
|   Progress: "Question 3 of 10"                  |
|   Question text                                  |
|   4 MCQ option cards (radio buttons)             |
|   [← Previous] [Next →] [Submit Exam]           |
+--------------------------------------------------+
| QUESTION NAVIGATOR (sidebar):                    |
|   Grid of numbered buttons                       |
|   Colors: Unanswered=grey, Answered=blue        |
+--------------------------------------------------+
```

**Exam JSP Logic:**
- Check session: if no student session, redirect to `login.jsp`
- Fetch all questions from `ExamDAO.getAllQuestions()` on page load
- Store questions list in session attribute
- Timer: 30 minutes countdown using JavaScript `setInterval`
- Auto-submit when timer reaches 0
- Question navigator: AJAX-free page with form storing all answers in hidden inputs

#### JS Conditions (`js/exam.js`):
- Countdown timer: display MM:SS format; red color when <5 minutes
- Question navigator: clicking a number jumps to that question (show/hide sections)
- Answer selection: clicking option card selects that radio and highlights card
- Before submit: confirm modal "Are you sure you want to submit?"
- Auto-submit: call `form.submit()` when timer = 0

---

### 📊 Sprint 6 — Result & Mark List JSPs (Days 11–12)

**Goal:** `result.jsp` and `marklist.jsp`.

#### `result.jsp` UI Layout:
```
+--------------------------------------------------+
| HEADER: "Your Result"                           |
+--------------------------------------------------+
| SCORE CIRCLE: Large circular % display           |
| Student Name | Roll No | Date                    |
+--------------------------------------------------+
| STATS ROW: Correct | Wrong | Unattempted         |
+--------------------------------------------------+
| GRADE BADGE: A / B / C / D / F                  |
+--------------------------------------------------+
| ANSWER REVIEW TABLE:                             |
|   Q# | Your Answer | Correct Answer | Status    |
+--------------------------------------------------+
| [View Mark List] [Logout]                        |
+--------------------------------------------------+
```

**Result Servlet Logic:**
- Check session
- Call `ExamDAO.saveExamResult()` on POST from exam.jsp
- Calculate: marks obtained, total, percentage, grade (A≥90, B≥80, C≥70, D≥60, F<60)
- Display results via EL expressions `${result.percentage}`

#### `marklist.jsp` UI Layout:
```
+--------------------------------------------------+
| HEADER: "Student Mark List"                     |
+--------------------------------------------------+
| SEARCH bar: filter by student name/roll         |
+--------------------------------------------------+
| TABLE:                                           |
|   Rank | Roll No | Name | Marks | % | Grade     |
|   Color-coded grade badges                       |
|   Sorted by marks descending                     |
+--------------------------------------------------+
| SUMMARY: Highest | Lowest | Average | Pass %    |
+--------------------------------------------------+
```

**Mark List Servlet Logic:**
- Fetch all results from `ExamDAO.getAllResults()`
- Sort by `obtained_marks` DESC
- Calculate rank dynamically
- Calculate class statistics (average, pass percentage)

#### JS Conditions (`js/result.js`):
- Animate score circle from 0 to actual percentage on page load
- Search/filter: `keyup` event filters table rows by name or roll number
- Sort columns: click header to sort table rows ascending/descending

---

### ⚙️ Sprint 7 — web.xml & Servlet Configuration (Day 13)

**Goal:** Configure all servlets in `web.xml`.

#### `WEB-INF/web.xml` Configuration:
```xml
<!-- Servlets to configure: -->
<!-- LoginServlet   → /login -->
<!-- ExamServlet    → /exam -->
<!-- SubmitServlet  → /submit -->
<!-- ResultServlet  → /result -->
<!-- MarkListServlet → /marklist -->
<!-- AdminServlet   → /admin -->

<!-- Session timeout: 45 minutes -->
<!-- Welcome file: index.html -->
```

#### Security Conditions:
- All JSPs except `login.jsp` and `index.html`: check for valid session at top
- If no session: `response.sendRedirect("login.jsp")`
- Logout: invalidate session and redirect to `login.jsp`

---

### 🚀 Sprint 8 — Tomcat Deployment & Testing (Days 14–15)

**Goal:** Deploy to Tomcat and test all flows.

#### Deployment Steps:
- [ ] Package project as WAR file: `EXP6_exam.war`
- [ ] Copy WAR to `TOMCAT_HOME/webapps/`
- [ ] Start Tomcat: `TOMCAT_HOME/bin/startup.bat`
- [ ] Access: `http://localhost:8080/EXP6_exam/`

#### Test Cases:
- [ ] Login with valid student credentials
- [ ] Login with invalid credentials (error message shown)
- [ ] Take exam: select answers for all questions
- [ ] Timer countdown works and auto-submits
- [ ] Results page shows correct score and grade
- [ ] Mark list shows all students ranked
- [ ] Database has correct data after exam submission
- [ ] Session expires after 45 minutes

---

## 📁 Final Folder Structure

```
EXP6_Online_Exam_JSP_DB/
├── src/main/java/com/exp6/
│   ├── db/
│   │   ├── DBConnection.java
│   │   ├── StudentDAO.java
│   │   └── ExamDAO.java
│   ├── model/
│   │   ├── Student.java
│   │   ├── Question.java
│   │   └── ExamResult.java
│   └── servlets/
│       ├── LoginServlet.java
│       ├── ExamServlet.java
│       ├── SubmitServlet.java
│       └── ResultServlet.java
├── src/main/webapp/
│   ├── WEB-INF/web.xml
│   ├── index.html
│   ├── login.jsp
│   ├── exam.jsp
│   ├── submit.jsp
│   ├── result.jsp
│   ├── marklist.jsp
│   ├── admin.jsp
│   ├── css/style.css
│   ├── js/
│   │   ├── exam.js
│   │   └── result.js
│   └── mocks/
│       └── (5 mock HTML files)
└── db/
    └── schema.sql
```

---

## ✅ Acceptance Criteria

- Student can log in with DB credentials
- Exam displays 10 MCQ questions with timer
- Auto-submit triggers when timer hits 0
- Result page shows score, percentage, grade, and answer review
- Mark list shows all students ranked by marks
- All data persisted in MySQL database
- Session management prevents unauthorized access
- Deploys successfully on Tomcat at port 8080
- All mocks completed before Sprint 5 begins
