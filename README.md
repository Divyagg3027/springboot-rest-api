# CampusFlow – Student Management System

A full-stack enterprise-style Student Management System developed using **Java, Spring Boot, React.js, and MySQL** as part of the **Rabtech Academy Internship (Tasks 04, 05 & 06)**.

CampusFlow integrates a responsive React frontend with a secure Spring Boot REST API to manage students and departments. It includes JWT-based authentication, role-based authorization, centralized exception handling, and interactive API documentation using Swagger/OpenAPI.

## Technologies Used

### Backend
- Java 21
- Spring Boot 3.5.14
- Spring Security 6
- Spring Data JPA
- Hibernate ORM
- MySQL 8
- Maven
- JWT (JSON Web Token)
- JJWT 0.12.6
- BCrypt Password Encoder
- Jakarta Bean Validation
- Springdoc OpenAPI

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite
- Browser Local Storage

### Tools
- Visual Studio Code
- MySQL Workbench
- Postman
- Swagger UI
- Git and GitHub

## Features

### Task 04 – Student Management REST API
- Create, retrieve, update, and delete student records.
- Manage departments.
- Establish a Many-to-One relationship between students and departments.
- Persist application data using MySQL and Hibernate/JPA.
- Validate incoming request data.
- Retrieve students based on minimum age using a custom JPQL query.
- Handle missing resources using custom exceptions.
- Centralized exception handling using `@RestControllerAdvice`.

### Task 05 – Spring Security 6 with JWT Authentication
- User registration and login.
- Secure password storage using BCrypt encryption.
- Custom `UserDetailsService` implementation.
- JWT token generation and validation.
- JWT authentication using `OncePerRequestFilter`.
- Stateless authentication using `SessionCreationPolicy.STATELESS`.
- Role-based authorization for USER and ADMIN.
- Custom authentication entry point for unauthorized requests.
- Custom JSON responses for HTTP 401 and 403 errors.

### Task 06 – Enterprise Java Full Stack Capstone Project
- Developed a responsive React frontend named **CampusFlow**.
- Integrated the React frontend with Spring Boot REST APIs using Axios.
- Implemented a login interface with JWT authentication.
- Stored the authentication token in browser Local Storage.
- Automatically attached JWT tokens to protected API requests using Axios interceptors.
- Developed a dashboard with navigation for Students and Departments.
- Implemented student CRUD operations through the frontend.
- Implemented department creation and retrieval through the frontend.
- Integrated department selection into student management.
- Implemented centralized exception handling using `@RestControllerAdvice` and `@ExceptionHandler`.
- Integrated Swagger UI and OpenAPI documentation.
- Configured JWT Bearer Authentication in Swagger.
- Maintained role-based access for ADMIN endpoints.

## Project Architecture

```text
                 USER
                  |
                  v
          React.js Frontend
             (Vite)
                  |
                  v
          Axios API Service
                  |
                  v
        Spring Boot REST API
                  |
          Spring Security
                  |
          JWT Authentication
                  |
          Service Layer
                  |
          Repository Layer
                  |
                  v
             MySQL DB

       Swagger UI / OpenAPI
       API Documentation
```

## Project Structure

```text
springboot-rest-api/
│
├── src/
│   ├── main/
│   │   ├── java/com/rabtech/restapi/
│   │   │   ├── controller/
│   │   │   ├── dto/
│   │   │   │   └── auth/
│   │   │   ├── entity/
│   │   │   ├── exception/
│   │   │   ├── repository/
│   │   │   ├── security/
│   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   ├── JwtService.java
│   │   │   │   ├── SecurityConfig.java
│   │   │   │   └── OpenAPIConfig.java
│   │   │   └── service/
│   │   │
│   │   └── resources/
│   │       └── application.properties
│   │
│   └── test/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
├── Rabtech_Task5_Postman_Collection.json
├── pom.xml
├── mvnw
├── mvnw.cmd
├── .gitignore
└── README.md
```

## Database Configuration

Create the MySQL database:

```sql
CREATE DATABASE student_management;
```

Configure `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

jwt.secret=${JWT_SECRET}
```

Set the following environment variables before running the backend:

- `DB_PASSWORD` – Your local MySQL password.
- `JWT_SECRET` – A secure Base64-encoded secret key.

**Security Note:** Never commit actual database passwords, JWT secret keys, or authentication tokens to GitHub.

## REST API Endpoints

### Student APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Create a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/{id}` | Retrieve student by ID |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |
| GET | `/api/students/minimum-age/{age}` | Filter students by minimum age |

### Department APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/departments` | Create a department |
| GET | `/api/departments` | Retrieve all departments |

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user and generate JWT |

### Admin API

| Method | Endpoint | Authorization |
|---|---|---|
| GET | `/api/admin/dashboard` | ADMIN role only |

All protected endpoints require a valid JWT Bearer token.

## Swagger / OpenAPI Documentation

CampusFlow uses Springdoc OpenAPI to generate interactive REST API documentation.

After starting the backend, access:

**Swagger UI:** http://localhost:8080/swagger-ui.html

**OpenAPI JSON:** http://localhost:8080/v3/api-docs

Swagger provides:
- Documentation for Student, Department, Authentication, and Admin controllers.
- Request and response schemas.
- Interactive endpoint testing.
- JWT Bearer Authentication using the Authorize option.

## Authentication Workflow

1. A user registers using the registration API.
2. The password is encrypted using BCrypt before storing it in MySQL.
3. The user logs in using their username and password.
4. Spring Security authenticates the credentials.
5. The application generates a signed JWT token.
6. The React frontend stores the token in Local Storage.
7. Axios automatically attaches the token to protected API requests.
8. The JWT filter validates the token and establishes the authenticated security context.
9. Spring Security checks the user's role before granting access to restricted endpoints.

Authorization header format:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Global Exception Handling

The application uses `@RestControllerAdvice` and `@ExceptionHandler` to handle exceptions centrally.

Implemented exception scenarios include:

- Invalid request validation – HTTP 400 Bad Request.
- Missing student or department resources – HTTP 404 Not Found.
- Missing or invalid authentication – HTTP 401 Unauthorized.
- Insufficient user permissions – HTTP 403 Forbidden.

## How to Run the Project

### Prerequisites
- Java 21
- MySQL 8
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Divyagg3027/springboot-rest-api.git
```

### 2. Navigate to the project

```bash
cd springboot-rest-api
```

### 3. Create the MySQL database

```sql
CREATE DATABASE student_management;
```

### 4. Configure environment variables

Set `DB_PASSWORD` and `JWT_SECRET` in your local environment.

### 5. Start the Spring Boot backend

On Windows PowerShell:

```powershell
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

Backend URL:

http://localhost:8080

### 6. Start the React frontend

Open a second terminal:

```powershell
cd frontend
```

Install dependencies:

```powershell
D:\Nodejs\npm.cmd install
```

Start the frontend:

```powershell
D:\Nodejs\npm.cmd run dev
```

Frontend URL:

http://localhost:5173

Keep both the backend and frontend terminals running while using CampusFlow.

## Testing

The application was tested using Postman and Swagger UI.

Verified scenarios include:

| Test Scenario | Result |
|---|---|
| User registration and login | Successful |
| Student CRUD operations | Successful |
| Department creation and retrieval | Successful |
| JWT-protected Student API | 200 OK |
| Missing student resource | 404 Not Found |
| Invalid student request | 400 Bad Request |
| Admin dashboard with ADMIN role | 200 OK |
| Admin dashboard with USER role | 403 Forbidden |
| Swagger API documentation | Accessible |
| Swagger JWT authorization | Successful |

## Internship Details

**Organization:** Rabtech Academy

**Tasks Completed:**
- Task 04 – Spring Boot REST API & Hibernate/JPA Persistence
- Task 05 – Spring Security 6 & JWT Authentication
- Task 06 – Enterprise Java Full Stack Capstone Project

## Author

**Divya Ganesan**

GitHub: https://github.com/Divyagg3027

---

*Developed as part of the Rabtech Academy Internship to demonstrate full-stack application development, REST API integration, database management, authentication, authorization, and API documentation using Java and modern web technologies.*