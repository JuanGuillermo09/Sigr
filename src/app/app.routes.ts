import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { DashboardComponent } from './components/dashboard/dashboard';
import { MenuComponent } from './components/menu/menu';
import { PedidosComponent } from './components/pedidos/pedidos';
import { ReservasComponent } from './components/reservas/reservas';
import { ReportesComponent } from './components/reportes/reportes';
import { AdminComponent } from './components/admin/admin';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
  },
  {
    path: 'menu',
    component: MenuComponent,
    canActivate: [authGuard],
  },
  {
    path: 'pedidos',
    component: PedidosComponent,
    canActivate: [authGuard],
  },
  {
    path: 'reservas',
    component: ReservasComponent,
    canActivate: [authGuard],
  },
  {
    path: 'reportes',
    component: ReportesComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: '/login', pathMatch: 'full' },
];
