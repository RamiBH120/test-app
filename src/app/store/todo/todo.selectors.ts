import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodoState } from './todo.reducer';

export const selectTodoState = createFeatureSelector<TodoState>('todo');

export const selectAllTodos = createSelector(
  selectTodoState,
  (state) => state.todos
);

export const selectTodoById = (id: string) =>
  createSelector(selectAllTodos, (todos) => todos.find((t) => t.id === id));

export const selectActiveTodos = createSelector(selectAllTodos, (todos) =>
  todos.filter((t) => !t.completed)
);

export const selectCompletedTodos = createSelector(selectAllTodos, (todos) =>
  todos.filter((t) => t.completed)
);

export const selectTodoCount = createSelector(
  selectAllTodos,
  (todos) => todos.length
);

export const selectActiveTodoCount = createSelector(
  selectActiveTodos,
  (todos) => todos.length
);

// Sort by priority and end date
export const selectTodosSorted = createSelector(selectAllTodos, (todos) => {
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return [...todos].sort((a, b) => {
    // First by priority
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
    if (priorityDiff !== 0) return priorityDiff;
    
    // Then by end date (earlier first)
    return new Date(a.endDate).getTime() - new Date(b.endDate).getTime();
  });
});