
package com.rabtech.restapi.service;

import com.rabtech.restapi.entity.Student;
import com.rabtech.restapi.exception.ResourceNotFoundException;
import com.rabtech.restapi.entity.Department;
import com.rabtech.restapi.repository.StudentRepository;
import com.rabtech.restapi.repository.DepartmentRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final DepartmentRepository departmentRepository;

    public StudentService(
            StudentRepository studentRepository,
            DepartmentRepository departmentRepository) {

        this.studentRepository = studentRepository;
        this.departmentRepository = departmentRepository;
    }

    public Student addStudent(Student student, Long departmentId) {

        if (departmentId != null) {
            Department department = departmentRepository.findById(departmentId)
                    .orElseThrow(() -> new ResourceNotFoundException("Department not found"));

            student.setDepartment(department);
        }

        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
    }

    public Student updateStudent(Long id, Student student, Long departmentId) {

    Student existingStudent = getStudentById(id);

    existingStudent.setName(student.getName());
    existingStudent.setEmail(student.getEmail());
    existingStudent.setAge(student.getAge());

    if (departmentId != null) {
        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found"));

        existingStudent.setDepartment(department);
    }

    return studentRepository.save(existingStudent);
    }

    public void deleteStudent(Long id) {
        Student student = getStudentById(id);
        studentRepository.delete(student);
    }

    public List<Student> getStudentsByMinimumAge(Integer age) {
        return studentRepository.findStudentsByMinimumAge(age);
    }
}
