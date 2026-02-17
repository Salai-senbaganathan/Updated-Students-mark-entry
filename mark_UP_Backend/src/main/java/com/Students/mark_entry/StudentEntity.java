package com.Students.mark_entry;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.Data;
import lombok.NonNull;

@Entity
@Data
public class StudentEntity {
    @Id
    @GeneratedValue
    int ID;
    String name;
    int mark;
}
