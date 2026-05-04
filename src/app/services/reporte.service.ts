import { Injectable, signal } from '@angular/core';
import { ReporteVenta, DetalleCierreCaja, ReporteResumen } from '../models';

@Injectable({ providedIn: 'root' })
export class ReporteService {
  private ventas = signal<ReporteVenta[]>([]);
  private cierresCaja = signal<DetalleCierreCaja[]>([]);

  ventas$ = this.ventas.asReadonly();
  cierresCaja$ = this.cierresCaja.asReadonly();

  constructor() {
    this.initData();
  }

  private initData(): void {
    const hoy = new Date();
    const ayer = new Date(hoy);
    ayer.setDate(ayer.getDate() - 1);

    const sampleVentas: ReporteVenta[] = [
      { id: '1', fecha: hoy, totalVentas: 1250.00, cantidadPedidos: 15, pedidosCancelados: 1, promedioPorPedido: 83.33, platoMasVendido: 'Lomo Saltado' },
      { id: '2', fecha: ayer, totalVentas: 980.00, cantidadPedidos: 12, pedidosCancelados: 0, promedioPorPedido: 81.67, platoMasVendido: 'Arroz con Mariscos' },
    ];

    const sampleCierres: DetalleCierreCaja[] = [
      { fecha: hoy, ventasEfectivo: 750.00, ventasTarjeta: 500.00, ventasTotal: 1250.00, gastos: 50.00, totalCaja: 1200.00, responsable: 'Admin Principal', estado: 'cerrado' },
      { fecha: ayer, ventasEfectivo: 580.00, ventasTarjeta: 400.00, ventasTotal: 980.00, gastos: 30.00, totalCaja: 950.00, responsable: 'Admin Principal', estado: 'cerrado' },
    ];

    this.ventas.set(sampleVentas);
    this.cierresCaja.set(sampleCierres);
  }

  getVentas(): ReporteVenta[] {
    return this.ventas();
  }

  getCierresCaja(): DetalleCierreCaja[] {
    return this.cierresCaja();
  }

  generarResumen(fechaInicio: Date, fechaFin: Date): ReporteResumen {
    const ventasFiltradas = this.ventas().filter((v) => v.fecha >= fechaInicio && v.fecha <= fechaFin);
    const totalVentas = ventasFiltradas.reduce((sum, v) => sum + v.totalVentas, 0);
    const totalPedidos = ventasFiltradas.reduce((sum, v) => sum + v.cantidadPedidos, 0);
    const totalCancelados = ventasFiltradas.reduce((sum, v) => sum + v.pedidosCancelados, 0);

    return {
      fechaInicio,
      fechaFin,
      totalVentas,
      totalPedidos,
      totalReservas: 0,
      totalCancelados,
      ventasPorDia: ventasFiltradas.map((v) => ({ fecha: v.fecha, total: v.totalVentas })),
      platosTop: [
        { nombre: 'Lomo Saltado', cantidad: 45, total: 810.00 },
        { nombre: 'Arroz con Mariscos', cantidad: 38, total: 836.00 },
        { nombre: 'Pasta Alfredo', cantidad: 30, total: 450.00 },
        { nombre: 'Bruschetta', cantidad: 25, total: 212.50 },
        { nombre: 'Tiramisú', cantidad: 20, total: 150.00 },
      ],
    };
  }

  cerrarCaja(responsable: string, gastos: number): DetalleCierreCaja {
    const hoy = new Date();
    const ventaHoy = this.ventas().find((v) => this.isSameDay(v.fecha, hoy));
    const ventasTotal = ventaHoy?.totalVentas ?? 0;
    const ventasEfectivo = ventasTotal * 0.6;
    const ventasTarjeta = ventasTotal * 0.4;

    const cierre: DetalleCierreCaja = {
      fecha: hoy,
      ventasEfectivo,
      ventasTarjeta,
      ventasTotal,
      gastos,
      totalCaja: ventasTotal - gastos,
      responsable,
      estado: 'cerrado',
    };

    this.cierresCaja.set([...this.cierresCaja(), cierre]);
    return cierre;
  }

  abrirCaja(responsable: string): DetalleCierreCaja {
    const hoy = new Date();
    const apertura: DetalleCierreCaja = {
      fecha: hoy,
      ventasEfectivo: 0,
      ventasTarjeta: 0,
      ventasTotal: 0,
      gastos: 0,
      totalCaja: 0,
      responsable,
      estado: 'abierto',
    };
    this.cierresCaja.set([...this.cierresCaja(), apertura]);
    return apertura;
  }

  getCajaActual(): DetalleCierreCaja | null {
    return this.cierresCaja().find((c) => c.estado === 'abierto') ?? null;
  }

  private isSameDay(d1: Date, d2: Date): boolean {
    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
  }
}
