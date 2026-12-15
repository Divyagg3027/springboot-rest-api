
package com.rabtech.restapi.repository;

import com.rabtech.restapi.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("SELECT s FROM Student s WHERE s.age >= :age")
    List<Student> findStudentsByMinimumAge(@Param("age") Integer age);

}
