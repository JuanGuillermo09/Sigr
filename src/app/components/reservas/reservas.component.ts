import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgClass } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { ReservaService } from '../../services';
import { Reserva, EstadoReserva } from '../../models';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [FormsModule, DatePipe, NgClass, NavbarComponent],
  templateUrl: './reservas.component.html',
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class ReservasComponent {
  private reservaService = inject(ReservaService);

  reservas = this.reservaService.getReservas();
  filterEstado = signal<EstadoReserva | 'todos'>('todos');
  filterFecha = signal<string>(this.formatDate(new Date()));
  showForm = signal(false);
  editingId = signal<string | null>(null);

  reservaForm = signal({
    clienteNombre: '',
    clienteTelefono: '',
    clienteEmail: '',
    fecha: this.formatDate(new Date()),
    hora: '19:00',
    cantidadPersonas: 2,
    mesaNumero: 1,
    observaciones: '',
  });

  estados: (EstadoReserva | 'todos')[] = ['todos', 'confirmada', 'pendiente', 'completada', 'cancelada'];

  estadoBadge(estado: string): string {
    const badges: Record<string, string> = {
      pendiente: 'bg-amber-100 text-amber-800',
      confirmada: 'bg-green-100 text-green-800',
      completada: 'bg-indigo-100 text-indigo-800',
      cancelada: 'bg-red-100 text-red-800',
    };
    return badges[estado] ?? 'bg-gray-100 text-gray-800';
  }

  get reservasFiltradas(): Reserva[] {
    let result = this.reservas;
    const estado = this.filterEstado();
    if (estado !== 'todos') result = result.filter((r) => r.estado === estado);
    const fecha = this.filterFecha();
    if (fecha) result = result.filter((r) => this.formatDate(r.fecha) === fecha);
    return result;
  }

  private formatDate(date: Date): string {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  setFilter(estado: EstadoReserva | 'todos'): void { this.filterEstado.set(estado); }

  openForm(reserva?: Reserva): void {
    if (reserva) {
      this.editingId.set(reserva.id);
      this.reservaForm.set({ clienteNombre: reserva.clienteNombre, clienteTelefono: reserva.clienteTelefono, clienteEmail: reserva.clienteEmail, fecha: this.formatDate(reserva.fecha), hora: reserva.hora, cantidadPersonas: reserva.cantidadPersonas, mesaNumero: reserva.mesaNumero, observaciones: reserva.observaciones });
    } else {
      this.editingId.set(null);
      this.reservaForm.set({ clienteNombre: '', clienteTelefono: '', clienteEmail: '', fecha: this.formatDate(new Date()), hora: '19:00', cantidadPersonas: 2, mesaNumero: 1, observaciones: '' });
    }
    this.showForm.set(true);
  }

  saveReserva(): void {
    const form = this.reservaForm();
    if (!form.clienteNombre || !form.fecha || !form.hora) return;
    const data = { clienteNombre: form.clienteNombre, clienteTelefono: form.clienteTelefono, clienteEmail: form.clienteEmail, fecha: new Date(form.fecha), hora: form.hora, cantidadPersonas: form.cantidadPersonas, mesaNumero: form.mesaNumero, estado: 'pendiente' as EstadoReserva, observaciones: form.observaciones };
    if (this.editingId()) { this.reservaService.actualizarReserva(this.editingId()!, data); } else { this.reservaService.crearReserva(data); }
    this.reservas = this.reservaService.getReservas();
    this.showForm.set(false);
    this.editingId.set(null);
  }

  cambiarEstado(id: string, estado: EstadoReserva): void {
    this.reservaService.actualizarEstado(id, estado);
    this.reservas = this.reservaService.getReservas();
  }

  eliminarReserva(id: string): void {
    if (confirm('¿Eliminar esta reserva?')) { this.reservaService.eliminarReserva(id); this.reservas = this.reservaService.getReservas(); }
  }

  closeForm(): void { this.showForm.set(false); this.editingId.set(null); }
}
