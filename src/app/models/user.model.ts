export interface User {
  id: string;
  nombre: string;
  email: string;
  password: string;
  rol: 'admin' | 'mesero' | 'cliente';
  fechaCreacion: Date;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export type UserRole = 'admin' | 'mesero' | 'cliente';
