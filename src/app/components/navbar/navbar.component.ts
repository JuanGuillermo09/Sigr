import { Component, inject, computed, signal, ViewEncapsulation } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class NavbarComponent {
  private authService = inject(AuthService);
  sidebarOpen = signal(false);

  user = this.authService.user;
  userRole = this.authService.userRole;
  isAdmin = this.authService.isAdmin;
  isMesero = this.authService.isMesero;

  menuItems = computed(() => {
    const role = this.userRole();
    const items = [
      { path: '/', label: 'Dashboard', icon: '📊' },
      { path: '/pedidos', label: 'Pedidos', icon: '📋' },
      { path: '/menu', label: 'Menú', icon: '🍽️' },
      { path: '/reservas', label: 'Reservas', icon: '📅' },
    ];

    if (role === 'admin') {
      items.push({ path: '/reportes', label: 'Reportes', icon: '📈' });
      items.push({ path: '/admin', label: 'Admin', icon: '⚙️' });
    }

    return items;
  });

  toggleSidebar(): void {
    this.sidebarOpen.set(!this.sidebarOpen());
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  logout(): void {
    this.authService.logout();
  }
}
