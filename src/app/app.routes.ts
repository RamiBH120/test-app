import { Routes } from '@angular/router';
import { authGuard, loginGuard } from './guards/auth-guard';
import { LoginComponent } from './components/login/login';
import { TodoListComponent } from './components/todo-list/todo-list';
import { TodoFormComponent } from './components/todo-form/todo-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [loginGuard]
  },
  {
    path: 'todos',
    component: TodoListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'todos/add',
    component: TodoFormComponent,
    canActivate: [authGuard]
  },
  {
    path: 'todos/edit/:id',
    component: TodoFormComponent,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];