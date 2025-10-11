export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

export interface CreateUserData {
  email: string;
}