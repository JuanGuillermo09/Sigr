import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, NgClass } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { PedidoService } from '../../services';
import { MenuService } from '../../services';
import { AuthService } from '../../services';
import { Pedido, EstadoPedido, DetallePedido } from '../../models';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, NgClass, NavbarComponent],
  templateUrl: './pedidos.component.html',
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class PedidosComponent {
  private pedidoService = inject(PedidoService);
  private menuService = inject(MenuService);
  private authService = inject(AuthService);

  pedidos = this.pedidoService.getPedidos();
  platos = this.menuService.getPlatos();
  user = this.authService.user();

  filterEstado = signal<EstadoPedido | 'todos'>('todos');
  showNuevoForm = signal(false);

  nuevoPedido = signal({
    mesaNumero: 1,
    observaciones: '',
    detalles: [] as DetallePedido[],
  });

  get pedidosFiltrados(): Pedido[] {
    const filter = this.filterEstado();
    if (filter === 'todos') return this.pedidos;
    return this.pedidoService.getPedidosPorEstado(filter);
  }

  estados: (EstadoPedido | 'todos')[] = ['todos', 'pendiente', 'preparando', 'servido', 'entregado', 'cancelado'];

  estadoBadge(estado: string): string {
    const badges: Record<string, string> = {
      pendiente: 'bg-amber-100 text-amber-800',
      preparando: 'bg-blue-100 text-blue-800',
      servido: 'bg-indigo-100 text-indigo-800',
      entregado: 'bg-green-100 text-green-800',
      cancelado: 'bg-red-100 text-red-800',
    };
    return badges[estado] ?? 'bg-gray-100 text-gray-800';
  }

  setFilter(estado: EstadoPedido | 'todos'): void {
    this.filterEstado.set(estado);
  }

  openNuevoPedido(): void {
    this.nuevoPedido.set({ mesaNumero: 1, observaciones: '', detalles: [] });
    this.showNuevoForm.set(true);
  }

  agregarPlato(platoId: string): void {
    const plato = this.menuService.getPlato(platoId);
    if (!plato) return;
    const pedido = this.nuevoPedido();
    const existente = pedido.detalles.find((d) => d.platoId === platoId);
    if (existente) {
      existente.cantidad += 1;
      existente.subtotal = existente.cantidad * existente.precioUnitario;
    } else {
      pedido.detalles.push({ platoId: plato.id, platoNombre: plato.nombre, cantidad: 1, precioUnitario: plato.precio, subtotal: plato.precio });
    }
    this.nuevoPedido.set({ ...pedido });
  }

  quitarPlato(platoId: string): void {
    const pedido = this.nuevoPedido();
    const index = pedido.detalles.findIndex((d) => d.platoId === platoId);
    if (index === -1) return;
    if (pedido.detalles[index].cantidad > 1) {
      pedido.detalles[index].cantidad -= 1;
      pedido.detalles[index].subtotal = pedido.detalles[index].cantidad * pedido.detalles[index].precioUnitario;
    } else {
      pedido.detalles.splice(index, 1);
    }
    this.nuevoPedido.set({ ...pedido });
  }

  get totalNuevoPedido(): number {
    return this.nuevoPedido().detalles.reduce((sum, d) => sum + d.subtotal, 0);
  }

  crearPedido(): void {
    const pedido = this.nuevoPedido();
    if (pedido.detalles.length === 0) return;
    const meseroId = this.user?.id ?? '2';
    const meseroNombre = this.user?.nombre ?? 'Mesero';
    this.pedidoService.crearPedido({ mesaNumero: pedido.mesaNumero, meseroId, meseroNombre, detalles: pedido.detalles, observaciones: pedido.observaciones });
    this.pedidos = this.pedidoService.getPedidos();
    this.showNuevoForm.set(false);
  }

  cambiarEstado(id: string, estado: EstadoPedido): void {
    this.pedidoService.actualizarEstado(id, estado);
    this.pedidos = this.pedidoService.getPedidos();
  }

  cancelarPedido(id: string): void {
    this.pedidoService.cancelarPedido(id);
    this.pedidos = this.pedidoService.getPedidos();
  }

  closeForm(): void {
    this.showNuevoForm.set(false);
  }
}
