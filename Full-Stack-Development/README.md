# CampusConnect – Full-Stack Placement Management System

A web-based placement management system designed to connect students with job opportunities and simplify campus placement activities.

## About the Project

CampusConnect is a full-stack web application developed to manage student registrations, job opportunities, and placement applications through a centralized platform.

The project is built to understand and implement frontend development, backend development, database management, and REST API integration.

## Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Java, Spring Boot |
| Database | MySQL |
| API | REST API |
| Build Tool | Maven |
| Version Control | Git and GitHub |

## Project Structure

```text
Full-Stack-Development/
│
├── CampusConnect-frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── campusconnect-backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw.cmd
│
└── .gitignore
```

## Features

- Student registration
- View all registered students
- Search students using USN
- Update student information
- Delete student records
- View available job opportunities
- Add and manage job opportunities
- Apply for jobs
- Track student applications
- Update application status

## Application Architecture

```text
User
  |
  v
Frontend (HTML, CSS, JavaScript)
  |
  v
REST API (Spring Boot)
  |
  v
MySQL Database
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Start MySQL

Make sure MySQL Server is running and the `campusconnect` database and required tables are created.

### 3. Configure the backend

Configure the database connection in `application.properties` using your local environment variables.

Example:

```properties
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/campusconnect}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
```

Set your local database password in your terminal. Never commit passwords to GitHub.

### 4. Run the Spring Boot backend

Open the backend directory:

```bash
cd campusconnect-backend
```

Run:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 5. Run the frontend

Open another terminal inside the frontend directory:

```bash
py -m http.server 5500 --bind 127.0.0.1
```

Open:

`http://127.0.0.1:5500/index.html`

## Learning Outcomes

Through this project, I explored:

- HTML, CSS and JavaScript fundamentals
- Java and Spring Boot backend development
- REST API creation and integration
- MySQL database connectivity
- CRUD operations
- Git and GitHub version control
- Full-stack application development

## Future Improvements

- Student and administrator authentication
- Role-based access control
- Placement eligibility verification
- Improved user interface
- Automated testing
- Docker containerization
- Cloud deployment

## Author

**Yashaswini K.**

CSE Student | Exploring Full-Stack Development

---

*This project is part of my CSE Domain Exploration journey, where I am learning different computer science domains through practical projects.*
