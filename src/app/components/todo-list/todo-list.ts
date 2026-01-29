import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { TodoActions } from '../../store/todo/todo.actions';
import { AuthActions } from '../../store/auth/auth.actions';
import {
  selectTodosSorted,
  selectActiveTodoCount,
  selectTodoCount
} from '../../store/todo/todo.selectors';
import { selectUserEmail } from '../../store/auth/auth.selectors';
import { Todo } from '../../models/todo/todo.model';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css']
})
export class TodoListComponent {
  private store = inject(Store);
  private router = inject(Router);

  todos$ = this.store.select(selectTodosSorted);
  activeTodoCount$ = this.store.select(selectActiveTodoCount);
  totalTodoCount$ = this.store.select(selectTodoCount);
  userEmail$ = this.store.select(selectUserEmail);

  getPriorityClass(priority: string): string {
    const classes: Record<string, string> = {
      high: 'priority-high',
      medium: 'priority-medium',
      low: 'priority-low'
    };
    return classes[priority] || '';
  }

  isOverdue(endDate: Date): boolean {
    return new Date(endDate) < new Date();
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  onToggleTodo(id: string): void {
    this.store.dispatch(TodoActions.toggleTodo({ id }));
  }

  onEditTodo(todo: Todo): void {
    this.router.navigate(['/todos/edit', todo.id]);
  }

  onDeleteTodo(id: string): void {
    if (confirm('Are you sure you want to delete this todo?')) {
      this.store.dispatch(TodoActions.deleteTodo({ id }));
    }
  }

  onAddTodo(): void {
    this.router.navigate(['/todos/add']);
  }

  onLogout(): void {
    if (confirm('Logging out will clear all your todos. Continue?')) {
      this.store.dispatch(AuthActions.logout());
      this.router.navigate(['/login']);
    }
  }
}