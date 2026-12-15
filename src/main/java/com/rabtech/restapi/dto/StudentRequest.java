
package com.rabtech.restapi.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class StudentRequest {

    @NotNull(message = "Name cannot be null")
    @Size(min = 3, max = 50, message = "Name must contain 3 to 50 characters")
    private String name;

    @NotNull(message = "Email cannot be null")
    @Email(message = "Enter a valid email address")
    private String email;

    @NotNull(message = "Age cannot be null")
    private Integer age;
    private Long departmentId;

    public StudentRequest() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public Long getDepartmentId() {
    return departmentId;
}

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

}
