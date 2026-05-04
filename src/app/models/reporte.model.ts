export interface ReporteVenta {
  id: string;
  fecha: Date;
  totalVentas: number;
  cantidadPedidos: number;
  pedidosCancelados: number;
  promedioPorPedido: number;
  platoMasVendido: string;
}

export interface DetalleCierreCaja {
  fecha: Date;
  ventasEfectivo: number;
  ventasTarjeta: number;
  ventasTotal: number;
  gastos: number;
  totalCaja: number;
  responsable: string;
  estado: 'abierto' | 'cerrado';
}

export interface ReporteResumen {
  fechaInicio: Date;
  fechaFin: Date;
  totalVentas: number;
  totalPedidos: number;
  totalReservas: number;
  totalCancelados: number;
  ventasPorDia: { fecha: Date; total: number }[];
  platosTop: { nombre: string; cantidad: number; total: number }[];
}
