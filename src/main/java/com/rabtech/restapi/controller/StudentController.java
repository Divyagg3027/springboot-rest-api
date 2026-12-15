
package com.rabtech.restapi.controller;

import com.rabtech.restapi.entity.Student;
import com.rabtech.restapi.service.StudentService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import jakarta.validation.Valid;
import com.rabtech.restapi.dto.StudentRequest;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // Add Student
    @PostMapping
    public Student addStudent(@Valid @RequestBody StudentRequest request) {

    Student student = new Student();

    student.setName(request.getName());
    student.setEmail(request.getEmail());
    student.setAge(request.getAge());

    return studentService.addStudent(student, request.getDepartmentId());
    }

    // Get All Students
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    // Get Student By ID
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable Long id) {
        return studentService.getStudentById(id);
    }

    // Update Student
@PutMapping("/{id}")
public Student updateStudent(
        @PathVariable Long id,
        @RequestBody StudentRequest request) {

    Student student = new Student();

    student.setName(request.getName());
    student.setEmail(request.getEmail());
    student.setAge(request.getAge());

    return studentService.updateStudent(
            id,
            student,
            request.getDepartmentId()
    );
    }

    // Delete Student
    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable Long id) {
        studentService.deleteStudent(id);
        return "Student deleted successfully";
    }

    // Find Students By Minimum Age
    @GetMapping("/minimum-age/{age}")
    public List<Student> getStudentsByMinimumAge(@PathVariable Integer age) {
        return studentService.getStudentsByMinimumAge(age);
    }
}
