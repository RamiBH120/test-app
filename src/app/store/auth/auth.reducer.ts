import { createReducer, on } from '@ngrx/store';
import { AuthState } from '../../models/auth/auth.model';
import { AuthActions } from './auth.actions';

export const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.loginSuccess, (state, { email }) => ({
    ...state,
    user: {
      email,
      loginTime: new Date(),
    },
    isAuthenticated: true,
  })),
  on(AuthActions.logout, () => initialState)
);