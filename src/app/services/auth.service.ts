import { Injectable, signal, computed } from '@angular/core';
import { User, AuthResponse, UserRole } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(null);
  private isAuthenticated = signal(false);

  user = this.currentUser.asReadonly();
  isLoggedIn = this.isAuthenticated.asReadonly();
  userRole = computed(() => this.currentUser()?.rol ?? null);

  isAdmin = computed(() => this.currentUser()?.rol === 'admin');
  isMesero = computed(() => this.currentUser()?.rol === 'mesero');
  isCliente = computed(() => this.currentUser()?.rol === 'cliente');

  private usuarios: User[] = [
    {
      id: '1',
      nombre: 'Admin Principal',
      email: 'admin@sigr.com',
      password: 'admin123',
      rol: 'admin',
      fechaCreacion: new Date('2025-01-01'),
    },
    {
      id: '2',
      nombre: 'Carlos Mesero',
      email: 'mesero@sigr.com',
      password: 'mesero123',
      rol: 'mesero',
      fechaCreacion: new Date('2025-01-15'),
    },
    {
      id: '3',
      nombre: 'Maria Cliente',
      email: 'cliente@sigr.com',
      password: 'cliente123',
      rol: 'cliente',
      fechaCreacion: new Date('2025-02-01'),
    },
  ];

  login(email: string, password: string): boolean {
    const user = this.usuarios.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      this.currentUser.set(user);
      this.isAuthenticated.set(true);
      localStorage.setItem('sigr_user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    localStorage.removeItem('sigr_user');
  }

  loadSession(): void {
    const stored = localStorage.getItem('sigr_user');
    if (stored) {
      const user = JSON.parse(stored);
      user.fechaCreacion = new Date(user.fechaCreacion);
      this.currentUser.set(user);
      this.isAuthenticated.set(true);
    }
  }

  getUsuarios(): User[] {
    return [...this.usuarios];
  }

  agregarUsuario(user: Omit<User, 'id' | 'fechaCreacion'>): User {
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      fechaCreacion: new Date(),
    };
    this.usuarios.push(newUser);
    return newUser;
  }

  actualizarUsuario(id: string, data: Partial<User>): User | null {
    const index = this.usuarios.findIndex((u) => u.id === id);
    if (index === -1) return null;
    this.usuarios[index] = { ...this.usuarios[index], ...data };
    if (id === this.currentUser()?.id) {
      this.currentUser.set(this.usuarios[index]);
    }
    return this.usuarios[index];
  }

  eliminarUsuario(id: string): boolean {
    const index = this.usuarios.findIndex((u) => u.id === id);
    if (index === -1 || id === this.currentUser()?.id) return false;
    this.usuarios.splice(index, 1);
    return true;
  }
}
