# Student Management REST API

A secure RESTful web application developed using Java and Spring Boot as part of the **Rabtech Academy Internship (Tasks 04 & 05)**.

The application provides student and department management with MySQL database persistence, input validation, centralized exception handling, and JWT-based authentication and authorization.

## Technologies Used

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
- Postman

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
│   │   │   └── service/
│   │   │
│   │   └── resources/
│   │       └── application.properties
│   │
│   └── test/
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

Configure the database in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

jwt.secret=${JWT_SECRET}
```

Set the following environment variables before running the application:

- `DB_PASSWORD` – Your local MySQL password.
- `JWT_SECRET` – A Base64-encoded secret key of at least 32 bytes.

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

Registration and login endpoints are publicly accessible.

### Admin API

| Method | Endpoint | Authorization |
|---|---|---|
| GET | `/api/admin/dashboard` | ADMIN role only |

All other protected endpoints require a valid JWT Bearer token.

## Authentication Workflow

1. A user registers using the registration API.
2. The password is encrypted using BCrypt before storing it in the database.
3. The user logs in using their username and password.
4. Spring Security authenticates the credentials.
5. The application generates a signed JWT token.
6. The client sends the token in the Authorization header for protected requests.
7. The JWT filter validates the token and establishes the authenticated security context.
8. Spring Security checks the user's role before granting access to restricted endpoints.

Authorization header format:

```text
Authorization: Bearer <JWT_TOKEN>
```

## HTTP Security Responses

| Status Code | Meaning |
|---|---|
| 200 OK | Request successful |
| 401 Unauthorized | Missing or invalid authentication |
| 403 Forbidden | Authenticated user does not have sufficient permissions |

## How to Run the Project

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

### 5. Compile the application

On Windows:

```powershell
.\mvnw.cmd clean compile
```

### 6. Run the application

```powershell
.\mvnw.cmd spring-boot:run
```

The application runs at:

`http://localhost:8080`

## Postman Testing

The project includes an exported Postman collection:

`Rabtech_Task5_Postman_Collection.json`

Import this file into Postman to test the authentication and authorization APIs.

The following scenarios were tested successfully:

| Test Scenario | Expected Result |
|---|---|
| Register a user | 200 OK |
| Login with valid credentials | 200 OK |
| Access students API without token | 401 Unauthorized |
| Access students API with valid token | 200 OK |
| Access admin API using USER token | 403 Forbidden |
| Access admin API using ADMIN token | 200 OK |

## Internship Details

**Organization:** Rabtech Academy

**Tasks Completed:**
- Task 04 – Spring Boot REST API & Hibernate/JPA Persistence
- Task 05 – Spring Security 6 & JWT Authentication

## Author

**Divya Ganesan**

GitHub: https://github.com/Divyagg3027

---

*Developed as part of the Rabtech Academy Internship to demonstrate REST API development, database integration, authentication, and authorization using Java and Spring Boot.*