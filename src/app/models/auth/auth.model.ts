export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface User {
  email: string;
  loginTime: Date;
}