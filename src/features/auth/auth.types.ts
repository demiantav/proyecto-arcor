export interface User {
  id: string;
  name: string;
  role: string;
  routeName: string;
  initials: string;
}

export interface AuthSession {
  user: User;
}

export interface LoginCredentials {
  username: string;
  password: string;
}
