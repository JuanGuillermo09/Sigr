import { Component, inject, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe, NgClass } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { PedidoService } from '../../services';
import { ReservaService } from '../../services';
import { MenuService } from '../../services';
import { ReporteService } from '../../services';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe, NgClass, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class DashboardComponent {
  hoy = new Date();
  private pedidoService = inject(PedidoService);
  private reservaService = inject(ReservaService);
  private menuService = inject(MenuService);
  private reporteService = inject(ReporteService);

  totalPedidos = this.pedidoService.pedidos$;
  totalReservas = this.reservaService.reservas$;
  totalPlatos = this.menuService.platos$;
  ventas = this.reporteService.ventas$;

  get pedidosPendientes(): number {
    return this.pedidoService.getPedidosPorEstado('pendiente').length;
  }

  get pedidosEnPreparacion(): number {
    return this.pedidoService.getPedidosPorEstado('preparando').length;
  }

  get reservasHoy(): number {
    return this.reservaService.getReservasPorFecha(new Date()).length;
  }

  get ventaDelDia(): number {
    const ventas = this.reporteService.getVentas();
    const hoy = new Date();
    const ventaHoy = ventas.find((v) =>
      this.isSameDay(v.fecha, hoy)
    );
    return ventaHoy?.totalVentas ?? 0;
  }

  pedidosRecientes = this.pedidoService.getPedidos().slice(0, 5);
  reservasRecientes = this.reservaService.getReservas().slice(0, 5);

  estadoBadge(estado: string): string {
    const badges: Record<string, string> = {
      pendiente: 'bg-amber-100 text-amber-800',
      preparando: 'bg-blue-100 text-blue-800',
      servido: 'bg-indigo-100 text-indigo-800',
      entregado: 'bg-green-100 text-green-800',
      cancelado: 'bg-red-100 text-red-800',
      confirmada: 'bg-green-100 text-green-800',
      completada: 'bg-indigo-100 text-indigo-800',
    };
    return badges[estado] ?? 'bg-gray-100 text-gray-800';
  }

  private isSameDay(d1: Date, d2: Date): boolean {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }
}
