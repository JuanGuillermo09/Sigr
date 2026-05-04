import { Injectable, signal } from '@angular/core';
import { Pedido, DetallePedido, EstadoPedido } from '../models';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private pedidos = signal<Pedido[]>([]);

  pedidos$ = this.pedidos.asReadonly();

  constructor() {
    this.initData();
  }

  private initData(): void {
    const samplePedidos: Pedido[] = [
      {
        id: '1',
        mesaNumero: 5,
        meseroId: '2',
        meseroNombre: 'Carlos Mesero',
        detalles: [
          { platoId: '3', platoNombre: 'Lomo Saltado', cantidad: 2, precioUnitario: 18.00, subtotal: 36.00 },
          { platoId: '8', platoNombre: 'Limonada Natural', cantidad: 2, precioUnitario: 3.50, subtotal: 7.00 },
        ],
        total: 43.00,
        estado: 'preparando',
        fechaCreacion: new Date(),
        fechaEntrega: null,
        observaciones: 'Sin cebolla en el lomo',
      },
      {
        id: '2',
        mesaNumero: 3,
        meseroId: '2',
        meseroNombre: 'Carlos Mesero',
        detalles: [
          { platoId: '4', platoNombre: 'Arroz con Mariscos', cantidad: 1, precioUnitario: 22.00, subtotal: 22.00 },
          { platoId: '6', platoNombre: 'Tiramisú', cantidad: 1, precioUnitario: 7.50, subtotal: 7.50 },
          { platoId: '9', platoNombre: 'Copa de Vino', cantidad: 1, precioUnitario: 6.00, subtotal: 6.00 },
        ],
        total: 35.50,
        estado: 'pendiente',
        fechaCreacion: new Date(),
        fechaEntrega: null,
        observaciones: '',
      },
      {
        id: '3',
        mesaNumero: 8,
        meseroId: '2',
        meseroNombre: 'Carlos Mesero',
        detalles: [
          { platoId: '1', platoNombre: 'Bruschetta', cantidad: 1, precioUnitario: 8.50, subtotal: 8.50 },
          { platoId: '5', platoNombre: 'Pasta Alfredo', cantidad: 1, precioUnitario: 15.00, subtotal: 15.00 },
        ],
        total: 23.50,
        estado: 'entregado',
        fechaCreacion: new Date(Date.now() - 3600000),
        fechaEntrega: new Date(Date.now() - 1800000),
        observaciones: '',
      },
    ];
    this.pedidos.set(samplePedidos);
  }

  getPedidos(): Pedido[] {
    return this.pedidos();
  }

  getPedidosPorEstado(estado: EstadoPedido): Pedido[] {
    return this.pedidos().filter((p) => p.estado === estado);
  }

  getPedido(id: string): Pedido | undefined {
    return this.pedidos().find((p) => p.id === id);
  }

  crearPedido(data: { mesaNumero: number; meseroId: string; meseroNombre: string; detalles: DetallePedido[]; observaciones: string }): Pedido {
    const total = data.detalles.reduce((sum, d) => sum + d.subtotal, 0);
    const nuevo: Pedido = {
      id: Date.now().toString(),
      mesaNumero: data.mesaNumero,
      meseroId: data.meseroId,
      meseroNombre: data.meseroNombre,
      detalles: data.detalles,
      total,
      estado: 'pendiente',
      fechaCreacion: new Date(),
      fechaEntrega: null,
      observaciones: data.observaciones,
    };
    this.pedidos.set([...this.pedidos(), nuevo]);
    return nuevo;
  }

  actualizarEstado(id: string, estado: EstadoPedido): boolean {
    const pedidos = this.pedidos();
    const index = pedidos.findIndex((p) => p.id === id);
    if (index === -1) return false;
    pedidos[index] = {
      ...pedidos[index],
      estado,
      fechaEntrega: ['entregado', 'cancelado'].includes(estado) ? new Date() : pedidos[index].fechaEntrega,
    };
    this.pedidos.set([...pedidos]);
    return true;
  }

  cancelarPedido(id: string): boolean {
    return this.actualizarEstado(id, 'cancelado');
  }

  getPedidosPorMesa(mesaNumero: number): Pedido[] {
    return this.pedidos().filter((p) => p.mesaNumero === mesaNumero && p.estado !== 'entregado' && p.estado !== 'cancelado');
  }

  getPedidosPorMesero(meseroId: string): Pedido[] {
    return this.pedidos().filter((p) => p.meseroId === meseroId);
  }
}
