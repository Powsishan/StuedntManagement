import { Routes } from '@angular/router';
import { StudentList } from './components/students/student-list/student-list';

export const routes: Routes = [
    {
        path: '',
        redirectTo:'',
        pathMatch: 'full'
    },
    {
        path:'students',
         loadComponent:()=> import('./components/students/student-list/student-list').then(m => m.StudentList),
    }


];
