# Student Management REST API

A Spring Boot REST API developed as part of the **Rabtech Academy Internship – Task 04**. This project demonstrates RESTful web services, database persistence using Hibernate/JPA, entity relationships, input validation, and centralized exception handling.

## Technologies Used

- Java 21
- Spring Boot 4.1.3
- Spring Web
- Spring Data JPA
- Hibernate ORM
- MySQL 8
- Maven
- Jakarta Bean Validation
- Postman

## Features

- Create, retrieve, update, and delete student records.
- Manage departments.
- Establish a Many-to-One relationship between students and departments.
- Persist application data using MySQL and Hibernate/JPA.
- Validate incoming request data.
- Retrieve students based on minimum age using a custom JPQL query.
- Handle missing resources using custom exceptions.
- Centralize exception handling with `@RestControllerAdvice`.

## Project Structure

```text
springboot-rest-api
├── src
│   ├── main
│   │   ├── java/com/rabtech/restapi
│   │   │   ├── controller
│   │   │   ├── dto
│   │   │   ├── entity
│   │   │   ├── exception
│   │   │   ├── repository
│   │   │   └── service
│   │   └── resources
│   │       └── application.properties
│   └── test
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE student_management;
```

Configure the database connection in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=root
spring.datasource.password=YOUR_LOCAL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Replace `YOUR_LOCAL_PASSWORD` with your local MySQL password.

## REST API Endpoints

### Student APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Create a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/{id}` | Retrieve a student by ID |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |
| GET | `/api/students/minimum-age/{age}` | Filter students by minimum age |

### Department APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/departments` | Create a department |
| GET | `/api/departments` | Retrieve all departments |

## Sample Student Request

**POST** `/api/students`

```json
{
  "name": "Divya",
  "email": "divya@example.com",
  "age": 21,
  "departmentId": 1
}
```

## How to Run the Project

1. Clone the repository.
2. Create the MySQL database.
3. Configure the database credentials in `application.properties`.
4. Open a terminal in the project directory.
5. Run the application:

```bash
mvn spring-boot:run
```

The application will start at:

`http://localhost:8080`

## Testing

Run the Maven test suite:

```bash
mvn clean test
```

The project was successfully compiled and tested using Maven.

## Internship

**Organization:** Rabtech Academy  
**Task:** Task 04 – Spring Boot REST API & Hibernate/JPA Persistence