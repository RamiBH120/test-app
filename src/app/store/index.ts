import { ActionReducerMap, MetaReducer, ActionReducer } from '@ngrx/store';
import { authReducer } from './auth/auth.reducer';
import { todoReducer, TodoState } from './todo/todo.reducer';
import { AuthState } from '../models/auth/auth.model';
import { AuthActions } from './auth/auth.actions';

export interface AppState {
  auth: AuthState;
  todo: TodoState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  todo: todoReducer,
};

// Meta-reducer to clear all state on logout
export function clearStateMetaReducer(
  reducer: ActionReducer<AppState>
): ActionReducer<AppState> {
  return (state, action) => {
    if (action.type === AuthActions.logout.type) {
      // Reset state to undefined, letting reducers initialize with their initial state
      state = undefined;
    }
    return reducer(state, action);
  };
}

export const metaReducers: MetaReducer<AppState>[] = [clearStateMetaReducer];