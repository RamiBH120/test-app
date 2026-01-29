import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    'Login': props<{ email: string }>(),
    'Login Success': props<{ email: string }>(),
    'Logout': emptyProps(),
  }
});