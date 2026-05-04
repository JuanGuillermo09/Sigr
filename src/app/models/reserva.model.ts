export type EstadoReserva = 'confirmada' | 'pendiente' | 'cancelada' | 'completada';

export interface Reserva {
  id: string;
  clienteNombre: string;
  clienteTelefono: string;
  clienteEmail: string;
  fecha: Date;
  hora: string;
  cantidadPersonas: number;
  mesaNumero: number;
  estado: EstadoReserva;
  observaciones: string;
  fechaCreacion: Date;
}
