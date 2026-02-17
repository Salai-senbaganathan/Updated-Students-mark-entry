package com.Students.mark_entry;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.yaml.snakeyaml.events.Event;

import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin("http://localhost:5175")
public class StudentController {

    @Autowired
    StudentService studentService;

    // 🔓 Public – search by ID
    @GetMapping("/{id}")
    public ResponseEntity<StudentEntity> getStudent(@PathVariable int id) {
        return ResponseEntity.ok(studentService.getStudent(id));
    }

    // 🔐 Admin – list all
    @GetMapping
    public ResponseEntity<List<StudentEntity>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    // 🔐 Admin – add
    @PostMapping
    public ResponseEntity<StudentEntity> addStudent(@RequestBody StudentEntity s) {
        return new ResponseEntity<>(studentService.createStudent(s), HttpStatus.CREATED);
    }

    // 🔐 Admin – update
    @PutMapping
    public ResponseEntity<StudentEntity> update(@RequestBody StudentEntity s) {
        return ResponseEntity.ok(studentService.updateStudent(s));
    }

    // 🔐 Admin – delete
    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id) {
        studentService.deleteStudent(id);
    }
}



