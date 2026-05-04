import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { ReporteService } from '../../services';
import { AuthService } from '../../services';
import { ReporteResumen } from '../../models';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, DatePipe, NavbarComponent],
  templateUrl: './reportes.component.html',
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class ReportesComponent {
  private reporteService = inject(ReporteService);
  private authService = inject(AuthService);

  activeTab = signal<'ventas' | 'cierres' | 'resumen'>('ventas');

  ventas = this.reporteService.getVentas();
  cierresCaja = this.reporteService.getCierresCaja();
  cajaActual = this.reporteService.getCajaActual();

  fechaInicio = signal<string>(this.getDateStr(-7));
  fechaFin = signal<string>(this.getDateStr(0));
  resumen = signal<ReporteResumen | null>(null);
  showCierreForm = signal(false);
  gastosCierre = signal(0);

  private getDateStr(daysOffset: number): string {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    return d.toISOString().split('T')[0];
  }

  setActiveTab(tab: 'ventas' | 'cierres' | 'resumen'): void {
    this.activeTab.set(tab);
  }

  generarResumen(): void {
    const resumen = this.reporteService.generarResumen(
      new Date(this.fechaInicio()),
      new Date(this.fechaFin())
    );
    this.resumen.set(resumen);
  }

  cerrarCaja(): void {
    const user = this.authService.user();
    if (!user) return;
    this.reporteService.cerrarCaja(user.nombre, this.gastosCierre());
    this.cierresCaja = this.reporteService.getCierresCaja();
    this.showCierreForm.set(false);
    this.gastosCierre.set(0);
  }

  openCierreForm(): void {
    this.showCierreForm.set(true);
  }

  closeCierreForm(): void {
    this.showCierreForm.set(false);
  }
}
