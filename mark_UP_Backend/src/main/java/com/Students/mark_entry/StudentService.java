package com.Students.mark_entry;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    StudentRepo studentRepo;

    public StudentEntity createStudent(StudentEntity studentEntity){
        return studentRepo.save(studentEntity);
    }

    public StudentEntity getStudent(int ID){
        return studentRepo.findById(ID)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    public List<StudentEntity> getAllStudents(){
        return studentRepo.findAll();
    }

    public StudentEntity updateStudent(StudentEntity studentEntity){
        return studentRepo.save(studentEntity);
    }

    public void deleteStudent(int ID){
        studentRepo.deleteById(ID);
    }
}
