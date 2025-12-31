import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../../../models/students.modules';
import { StudentService } from '../../../services/students';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {

  studentsList: Student[] = [];

  constructor(private studentService: StudentService) {
    this.getAllStudents();
  }

  ngOnInit(): void {


  }
  private getAllStudents() {
    this.studentService.getAllStudents()
      .subscribe({
        next: (data) => {
          this.studentsList = data;
          console.log('Fetched students:', data);
        },
        error: (err) => {
          console.error('Error fetching students:', err);
        }
      });
  }
}
