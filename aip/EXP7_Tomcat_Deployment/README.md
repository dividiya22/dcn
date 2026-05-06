# EXP7: Tomcat Server Setup & Static Deployment

This project demonstrates how to set up an Apache Tomcat server and deploy a static web application to it.

## Quick Start Guide

1. **Install Tomcat 9**:
   - Download the ZIP from `tomcat.apache.org`.
   - Extract it to `C:\tomcat9`.

2. **Configure Port 8080**:
   - Ensure `conf/server.xml` has the Connector set to `port="8080"`.
   - You can find a reference config in `tomcat-config/server.xml`.

3. **Deploy the App**:
   - Copy the entire contents of the `books/` folder from this project.
   - Paste them into `C:\tomcat9\webapps\rama\`.

4. **Start the Server**:
   - Run `bin/startup.bat`.
   - Open your browser to: `http://localhost:8080/rama/books.html`.

## Project Files
- `setup-guide.html`: A visual, step-by-step installation guide.
- `verify.html`: An interactive page to test if your deployment is successful.
- `books/`: The static bookstore application files.
- `tomcat-config/`: Reference configuration files for Tomcat.

## Features
- **Server Detection**: The bookstore app uses JavaScript to detect if it's being served via Tomcat 8080.
- **Dynamic Time**: Displays the server-side time (simulated via JS) in the footer.
- **Dark Mode Guide**: A premium, responsive documentation page for the setup process.
