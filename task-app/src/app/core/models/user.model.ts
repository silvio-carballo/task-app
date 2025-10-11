export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface LoginResponse {
  user: User;
  isNew: boolean;
}
