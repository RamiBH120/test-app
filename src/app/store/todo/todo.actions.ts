import { createActionGroup, props } from '@ngrx/store';
import { CreateTodoDto, Todo, UpdateTodoDto } from '../../models/todo/todo.model';

export const TodoActions = createActionGroup({
  source: 'Todo',
  events: {
    'Load Todos': props<{ todos: Todo[] }>(),
    'Add Todo': props<{ todo: CreateTodoDto }>(),
    'Update Todo': props<{ todo: UpdateTodoDto }>(),
    'Toggle Todo': props<{ id: string }>(),
    'Delete Todo': props<{ id: string }>(),
    'Clear All Todos': props<any>(),
  }
});