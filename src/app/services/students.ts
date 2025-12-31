import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { map, Observable } from 'rxjs';
import { Student } from '../models/students.modules'; 


@Injectable({
  providedIn: 'root',
})
export class StudentService { 
 
  baseApiUrl = environment.baseApiUrl;
  
  constructor(private http: HttpClient) {}

  // getAllStudents(): Observable<Student[]> { 
  //   return this.http.get<Student[]>(`${this.baseApiUrl}api/students`);
  // }

    public getAllStudents(){
    return this.http.get(this.baseApiUrl + 'api/students').pipe(
        map((res: any) => {
          return res.map((data:any) => new Student(data));
      })
    );
  }
}
