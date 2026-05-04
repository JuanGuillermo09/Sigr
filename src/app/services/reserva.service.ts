import { Injectable, signal } from '@angular/core';
import { Reserva, EstadoReserva } from '../models';

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private reservas = signal<Reserva[]>([]);

  reservas$ = this.reservas.asReadonly();

  constructor() {
    this.initData();
  }

  private initData(): void {
    const hoy = new Date();
    const manana = new Date(hoy);
    manana.setDate(manana.getDate() + 1);

    const sampleReservas: Reserva[] = [
      {
        id: '1',
        clienteNombre: 'Juan Pérez',
        clienteTelefono: '555-0101',
        clienteEmail: 'juan@email.com',
        fecha: hoy,
        hora: '19:00',
        cantidadPersonas: 4,
        mesaNumero: 5,
        estado: 'confirmada',
        observaciones: 'Cumpleaños, pedir pastel',
        fechaCreacion: new Date(Date.now() - 86400000),
      },
      {
        id: '2',
        clienteNombre: 'Ana García',
        clienteTelefono: '555-0202',
        clienteEmail: 'ana@email.com',
        fecha: manana,
        hora: '20:30',
        cantidadPersonas: 2,
        mesaNumero: 3,
        estado: 'pendiente',
        observaciones: 'Ventana preferida',
        fechaCreacion: new Date(Date.now() - 43200000),
      },
      {
        id: '3',
        clienteNombre: 'Roberto Díaz',
        clienteTelefono: '555-0303',
        clienteEmail: 'roberto@email.com',
        fecha: hoy,
        hora: '13:00',
        cantidadPersonas: 6,
        mesaNumero: 8,
        estado: 'confirmada',
        observaciones: '',
        fechaCreacion: new Date(Date.now() - 172800000),
      },
    ];
    this.reservas.set(sampleReservas);
  }

  getReservas(): Reserva[] {
    return this.reservas();
  }

  getReservasPorFecha(fecha: Date): Reserva[] {
    return this.reservas().filter((r) => this.isSameDay(r.fecha, fecha));
  }

  getReservasPorEstado(estado: EstadoReserva): Reserva[] {
    return this.reservas().filter((r) => r.estado === estado);
  }

  getReserva(id: string): Reserva | undefined {
    return this.reservas().find((r) => r.id === id);
  }

  crearReserva(data: Omit<Reserva, 'id' | 'fechaCreacion'>): Reserva {
    const nueva: Reserva = {
      ...data,
      id: Date.now().toString(),
      fechaCreacion: new Date(),
    };
    this.reservas.set([...this.reservas(), nueva]);
    return nueva;
  }

  actualizarReserva(id: string, data: Partial<Reserva>): boolean {
    const res = this.reservas();
    const index = res.findIndex((r) => r.id === id);
    if (index === -1) return false;
    res[index] = { ...res[index], ...data };
    this.reservas.set([...res]);
    return true;
  }

  actualizarEstado(id: string, estado: EstadoReserva): boolean {
    return this.actualizarReserva(id, { estado });
  }

  eliminarReserva(id: string): boolean {
    this.reservas.set(this.reservas().filter((r) => r.id !== id));
    return true;
  }

  getMesasDisponibles(fecha: Date, hora: string): number[] {
    const todasMesas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const reservasDelDia = this.getReservasPorFecha(fecha);
    const mesasOcupadas = reservasDelDia
      .filter((r) => r.hora === hora && r.estado !== 'cancelada')
      .map((r) => r.mesaNumero);
    return todasMesas.filter((m) => !mesasOcupadas.includes(m));
  }

  private isSameDay(d1: Date, d2: Date): boolean {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }
}
