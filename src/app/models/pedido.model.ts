export type EstadoPedido = 'pendiente' | 'preparando' | 'servido' | 'entregado' | 'cancelado';

export interface DetallePedido {
  platoId: string;
  platoNombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Pedido {
  id: string;
  mesaNumero: number;
  meseroId: string;
  meseroNombre: string;
  detalles: DetallePedido[];
  total: number;
  estado: EstadoPedido;
  fechaCreacion: Date;
  fechaEntrega: Date | null;
  observaciones: string;
}
