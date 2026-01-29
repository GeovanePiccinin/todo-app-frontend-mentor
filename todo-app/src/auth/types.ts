export interface User {
  id: string;
  email: string;
}

export interface AuthContextValue {
  user: User | null;
  login(email: string, password: string): Promise<void>;
  logout(): void;
  isAuthenticated: boolean;
}

export interface AuthService {
  login(
    email: string,
    password: string,
  ): Promise<{ id: string; email: string }>;
  logout(): Promise<void>;
}
