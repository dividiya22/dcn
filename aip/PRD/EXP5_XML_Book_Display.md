# PRD — Experiment 5: XML Book Information with XSL & CSS Display

---

## 📌 Project Overview

**Experiment Name:** XML Book Information Display  
**Experiment Number:** 5  
**Type:** Frontend Only (XML + XSL + CSS)  
**Tech Stack:** XML, XSL (XSLT), CSS, HTML (generated via XSL transform)  
**Backend:** ❌ Not Required  

**Project Folder Rule:**  
All code must reside inside `/EXP5_XML_Book_Display/` in the project root. No files outside this folder.

---

## 🎯 Objective

Create an XML file containing book information and display it as a styled HTML table using XSLT (XSL Stylesheet) and CSS. The display must meet specific visual requirements:
- Table header row in **Grey** color
- Author Names column in a **distinct color**, **capitalized**, and **bold**
- Other columns in unique, custom colors
- The entire transformation must happen via XSL — no JavaScript manipulation of XML required

---

## 📄 Files Required

1. `books.xml` — XML data file with book records
2. `books.xsl` — XSL stylesheet that transforms XML to HTML table
3. `books.xsd` — XML Schema Definition (validates XML structure)
4. `style.css` — CSS for visual styling of generated table
5. `index.html` — Fallback HTML page explaining the experiment and linking to XML

---

## 🗂️ Sprint Plan

---

### 🚀 Sprint 1 — Setup & Mocks (Days 1–2)

**Goal:** Folder structure and static HTML mock of the expected output.

#### Tasks:
- [ ] Create folder `EXP5_XML_Book_Display/` in project root
- [ ] Create subfolder: `mocks/`
- [ ] Create `mocks/mock_output_table.html`:
  - Static HTML replica of what the XSL transform will produce
  - Full table with dummy data
  - All column colors applied manually via inline styles
  - Header row in grey
  - Author column in distinct color, bold, uppercase text
  - No XML/XSL — pure static HTML only
  - Comments: `<!-- COLUMN: TITLE -->`, `<!-- COLUMN: AUTHOR -->`, etc.

**Sample Books Data (minimum 5 books):**

| Title | Author | ISBN | Publisher | Edition | Price |
|-------|--------|------|-----------|---------|-------|
| The Great Gatsby | F. Scott Fitzgerald | 978-0743273565 | Scribner | 1st | ₹299 |
| To Kill a Mockingbird | Harper Lee | 978-0061935466 | HarperCollins | 1st | ₹349 |
| 1984 | George Orwell | 978-0451524935 | Signet Classic | 1st | ₹199 |
| The Alchemist | Paulo Coelho | 978-0062315007 | HarperOne | 25th Anniversary | ₹249 |
| Harry Potter | J.K. Rowling | 978-0439708180 | Scholastic | 1st | ₹399 |
| Clean Code | Robert C. Martin | 978-0132350884 | Prentice Hall | 1st | ₹799 |
| The Pragmatic Programmer | David Thomas | 978-0135957059 | Addison-Wesley | 20th Anniversary | ₹699 |

**Deliverable:** `mocks/mock_output_table.html` showing complete expected visual output.

---

### 📄 Sprint 2 — XML Data File (Day 3)

**Goal:** Create the `books.xml` data file.

#### File: `books.xml`

#### XML Structure Specification:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="books.xsl"?>
<bookstore>
  <book id="B001">
    <title>The Great Gatsby</title>
    <author>F. Scott Fitzgerald</author>
    <isbn>978-0743273565</isbn>
    <publisher>Scribner</publisher>
    <edition>1st</edition>
    <price currency="INR">299</price>
  </book>
  <!-- Minimum 7 books total -->
</bookstore>
```

#### XML Rules:
- Root element: `<bookstore>`
- Each book: `<book id="BXXX">` with unique id attribute
- All 6 fields required per book: `<title>`, `<author>`, `<isbn>`, `<publisher>`, `<edition>`, `<price>`
- `<price>` must have `currency` attribute
- Encoding: UTF-8
- XML declaration on line 1
- XSL processing instruction on line 2: `<?xml-stylesheet type="text/xsl" href="books.xsl"?>`

**Deliverable:** `books.xml` with minimum 7 book records.

---

### 📋 Sprint 3 — XML Schema (XSD) (Day 4)

**Goal:** Create `books.xsd` — schema validating the XML structure.

#### File: `books.xsd`

#### XSD Specification:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">
  <xs:element name="bookstore">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="book" maxOccurs="unbounded">
          <!-- id attribute: required, type string -->
          <!-- title: required, xs:string -->
          <!-- author: required, xs:string -->
          <!-- isbn: required, xs:string, pattern restriction -->
          <!-- publisher: required, xs:string -->
          <!-- edition: required, xs:string -->
          <!-- price: required, xs:decimal, currency attribute -->
        </xs:element>
      </xs:sequence>
    </xs:complexType>
  </xs:element>
</xs:schema>
```

#### XSD Rules:
- `book` element: `maxOccurs="unbounded"`, `minOccurs="1"`
- `id` attribute: required, type `xs:string`
- `isbn` field: pattern restriction `[0-9\-]{13,17}`
- `price` field: type `xs:decimal`, `minInclusive="0"`
- `currency` attribute on price: required, type `xs:string`

**Deliverable:** `books.xsd` with complete schema definition.

---

### 🎨 Sprint 4 — XSL Stylesheet (Day 5)

**Goal:** Create `books.xsl` — XSLT that transforms XML to HTML table.

#### File: `books.xsl`

#### XSLT Structure:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" version="5.0" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html>
      <head>
        <title>Book Store Catalog</title>
        <link rel="stylesheet" href="style.css"/>
      </head>
      <body>
        <h1>Book Information</h1>
        <table class="book-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Publisher</th>
              <th>Edition</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            <xsl:for-each select="bookstore/book">
              <xsl:sort select="title"/>
              <tr>
                <td class="col-title"><xsl:value-of select="title"/></td>
                <td class="col-author">
                  <xsl:value-of select="translate(author,
                    'abcdefghijklmnopqrstuvwxyz',
                    'ABCDEFGHIJKLMNOPQRSTUVWXYZ')"/>
                </td>
                <td class="col-isbn"><xsl:value-of select="isbn"/></td>
                <td class="col-publisher"><xsl:value-of select="publisher"/></td>
                <td class="col-edition"><xsl:value-of select="edition"/></td>
                <td class="col-price">
                  <xsl:value-of select="price/@currency"/>
                  <xsl:text> </xsl:text>
                  <xsl:value-of select="price"/>
                </td>
              </tr>
            </xsl:for-each>
          </tbody>
        </table>
      </body>
    </html>
  </xsl:template>

</xsl:stylesheet>
```

#### XSLT Rules:
- Use `<xsl:for-each select="bookstore/book">` to iterate books
- Sort books alphabetically by title: `<xsl:sort select="title"/>`
- Author capitalization: use `translate()` function to convert to uppercase
- Each column gets a distinct CSS class: `col-title`, `col-author`, `col-isbn`, `col-publisher`, `col-edition`, `col-price`
- `<thead>` gets class `table-header` for grey styling

**Deliverable:** `books.xsl` with complete XSLT transformation.

---

### 🎨 Sprint 5 — CSS Styling (Day 6)

**Goal:** Create `style.css` matching the required visual specification.

#### File: `style.css`

#### CSS Specification:
```css
/* Page */
body {
  font-family: Arial, sans-serif;
  background: #f5f5f5;
  padding: 20px;
}

h1 {
  color: #2C3E50;
  text-align: center;
  margin-bottom: 20px;
}

/* Table base */
.book-table {
  width: 100%;
  border-collapse: collapse;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  background: white;
}

/* HEADER: Grey as required */
.book-table thead tr {
  background-color: #808080; /* GREY */
  color: white;
}
.book-table thead th {
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  letter-spacing: 0.5px;
}

/* All table data cells */
.book-table tbody td {
  padding: 10px 16px;
  border-bottom: 1px solid #E0E0E0;
  font-size: 13px;
}

/* Alternating row colors */
.book-table tbody tr:nth-child(even) { background: #FAFAFA; }
.book-table tbody tr:hover { background: #FFF8E7; }

/* AUTHOR COLUMN: Distinct color + bold + capitalized (uppercase via XSL) */
.col-author {
  color: #1565C0;       /* Distinct blue color */
  font-weight: bold;
  text-transform: uppercase; /* CSS fallback capitalization */
}

/* Other column distinct colors */
.col-title     { color: #2E7D32; }  /* Green */
.col-isbn      { color: #6A1B9A; }  /* Purple */
.col-publisher { color: #E65100; }  /* Deep orange */
.col-edition   { color: #00695C; }  /* Teal */
.col-price     { color: #B71C1C; font-weight: bold; }  /* Red */
```

**Deliverable:** `style.css` with all required column color rules.

---

### 🏠 Sprint 6 — Index / Explanation Page (Day 7)

**Goal:** `index.html` — informational page explaining how to run the experiment.

#### UI Layout:
```
+--------------------------------------------------+
| HEADER: "Experiment 5 — XML Book Display"        |
+--------------------------------------------------+
| SECTION: "About this Experiment"                 |
|   Explanation of XML, XSL, XSD, CSS              |
+--------------------------------------------------+
| SECTION: "How to View"                           |
|   Instructions to open books.xml in browser      |
|   Note: Enable XML/XSL in Chrome via flags        |
|   Or use Firefox (supports XSL natively)          |
+--------------------------------------------------+
| SECTION: "File Structure" — formatted code block |
+--------------------------------------------------+
| SECTION: STATIC PREVIEW TABLE                    |
|   HTML-rendered version of the expected output   |
|   (same as mock, embedded directly in page)      |
+--------------------------------------------------+
| FOOTER                                           |
+--------------------------------------------------+
```

#### JS Conditions (`js/index.js`):
- Add copy-to-clipboard button for the file structure code block
- Tabs to switch between "XML View" and "Output Preview"

---

### ✅ Sprint 7 — QA & Validation (Day 8)

#### Tasks:
- [ ] Open `books.xml` in Firefox — verify table renders with correct colors
- [ ] Verify header row is grey (`#808080`)
- [ ] Verify Author column is blue, bold, and fully uppercase
- [ ] Verify each other column has a distinct color
- [ ] Validate `books.xml` against `books.xsd` (use online validator or XMLSpy)
- [ ] Ensure at least 7 book records in XML
- [ ] Check `style.css` loads via XSL `<link>` tag
- [ ] All mocks completed before Sprint 3

---

## 📁 Final Folder Structure

```
EXP5_XML_Book_Display/
├── books.xml
├── books.xsl
├── books.xsd
├── style.css
├── index.html
├── js/
│   └── index.js
└── mocks/
    └── mock_output_table.html
```

---

## ✅ Acceptance Criteria

- `books.xml` renders as a styled table in Firefox browser
- Table header row background is grey `#808080`
- Author Names column: blue color `#1565C0`, bold, capitalized (uppercase)
- All other columns have distinct, unique colors as per CSS spec
- XML validates against `books.xsd` schema
- Books are sorted alphabetically by title in output
- At least 7 book records with all 6 required fields
- Static mock exists in `mocks/` folder
- No backend or JavaScript XML manipulation — pure XML+XSL+CSS only
