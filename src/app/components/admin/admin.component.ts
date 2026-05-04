import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, TitleCasePipe, NgClass } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { AuthService } from '../../services';
import { User, UserRole } from '../../models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule, DatePipe, TitleCasePipe, NgClass, NavbarComponent],
  templateUrl: './admin.component.html',
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class AdminComponent {
  private authService = inject(AuthService);

  usuarios = this.authService.getUsuarios();
  currentUser = this.authService.user();
  showForm = signal(false);
  editingId = signal<string | null>(null);

  userForm = signal({ nombre: '', email: '', password: '', rol: 'mesero' as UserRole });
  roles: UserRole[] = ['admin', 'mesero', 'cliente'];

  systemInfo = [
    { label: 'Sistema', value: 'SIGR v1.0.0' },
    { label: 'Framework', value: 'Angular 20 (Standalone)' },
    { label: 'Estilos', value: 'Tailwind CSS v4' },
    { label: 'Control de Versiones', value: 'Git' },
    { label: 'Fecha de Línea Base', value: '03/05/2026' },
    { label: 'Commit', value: 'a93b4f1' },
  ];

  credentials = [
    { role: 'Admin', email: 'admin@sigr.com', password: 'admin123' },
    { role: 'Mesero', email: 'mesero@sigr.com', password: 'mesero123' },
    { role: 'Cliente', email: 'cliente@sigr.com', password: 'cliente123' },
  ];

  roleBadge(rol: string): string {
    const badges: Record<string, string> = {
      admin: 'bg-purple-100 text-purple-800',
      mesero: 'bg-blue-100 text-blue-800',
      cliente: 'bg-green-100 text-green-800',
    };
    return badges[rol] ?? 'bg-gray-100 text-gray-800';
  }

  openForm(user?: User): void {
    if (user) {
      this.editingId.set(user.id);
      this.userForm.set({ nombre: user.nombre, email: user.email, password: '', rol: user.rol });
    } else {
      this.editingId.set(null);
      this.userForm.set({ nombre: '', email: '', password: '', rol: 'mesero' });
    }
    this.showForm.set(true);
  }

  saveUser(): void {
    const form = this.userForm();
    if (!form.nombre || !form.email) return;
    if (this.editingId()) {
      const data: Partial<User> = { nombre: form.nombre, email: form.email, rol: form.rol };
      if (form.password) data.password = form.password;
      this.authService.actualizarUsuario(this.editingId()!, data);
    } else {
      if (!form.password) return;
      this.authService.agregarUsuario({ nombre: form.nombre, email: form.email, password: form.password, rol: form.rol });
    }
    this.usuarios = this.authService.getUsuarios();
    this.showForm.set(false);
    this.editingId.set(null);
  }

  deleteUser(id: string): void {
    if (id === this.currentUser?.id) { alert('No puedes eliminar tu propio usuario'); return; }
    if (confirm('¿Eliminar este usuario?')) { this.authService.eliminarUsuario(id); this.usuarios = this.authService.getUsuarios(); }
  }

  closeForm(): void { this.showForm.set(false); this.editingId.set(null); }
}
