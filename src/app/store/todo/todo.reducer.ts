import { createReducer, on } from '@ngrx/store';
import { Todo } from '../../models/todo/todo.model';
import { TodoActions } from './todo.actions';

export interface TodoState {
  todos: Todo[];
}

export const initialState: TodoState = {
  todos: [],
};

export const todoReducer = createReducer(
  initialState,
  on(TodoActions.loadTodos, (state, { todos }) => ({
    ...state,
    todos,
  })),
  on(TodoActions.addTodo, (state, { todo }) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      ...todo,
      completed: false,
      createdAt: new Date(),
    };
    return {
      ...state,
      todos: [newTodo, ...state.todos],
    };
  }),
  on(TodoActions.updateTodo, (state, { todo }) => ({
    ...state,
    todos: state.todos.map((t) =>
      t.id === todo.id
        ? {
            ...t,
            title: todo.title,
            description: todo.description,
            priority: todo.priority,
            endDate: todo.endDate,
          }
        : t
    ),
  })),
  on(TodoActions.toggleTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ),
  })),
  on(TodoActions.deleteTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.filter((t) => t.id !== id),
  })),
  on(TodoActions.clearAllTodos, () => initialState)
);