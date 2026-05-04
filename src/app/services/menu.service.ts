import { Injectable, signal } from '@angular/core';
import { Categoria, Plato } from '../models';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private categorias = signal<Categoria[]>([]);
  private platos = signal<Plato[]>([]);

  categorias$ = this.categorias.asReadonly();
  platos$ = this.platos.asReadonly();

  constructor() {
    this.initData();
  }

  private initData(): void {
    const cats: Categoria[] = [
      { id: '1', nombre: 'Entradas', descripcion: 'Platos de entrada', activa: true, fechaCreacion: new Date('2025-01-01') },
      { id: '2', nombre: 'Platos Fuertes', descripcion: 'Platos principales', activa: true, fechaCreacion: new Date('2025-01-01') },
      { id: '3', nombre: 'Postres', descripcion: 'Dulces y postres', activa: true, fechaCreacion: new Date('2025-01-01') },
      { id: '4', nombre: 'Bebidas', descripcion: 'Bebidas alcohólicas y no alcohólicas', activa: true, fechaCreacion: new Date('2025-01-01') },
    ];

    const platos: Plato[] = [
      { id: '1', nombre: 'Bruschetta', descripcion: 'Pan tostado con tomate y albahaca', precio: 8.50, categoriaId: '1', categoriaNombre: 'Entradas', disponible: true, tiempoPreparacion: 10, imagenUrl: '' },
      { id: '2', nombre: 'Sopa del día', descripcion: 'Sopa fresca del chef', precio: 6.00, categoriaId: '1', categoriaNombre: 'Entradas', disponible: true, tiempoPreparacion: 15, imagenUrl: '' },
      { id: '3', nombre: 'Lomo Saltado', descripcion: 'Lomo fino salteado con cebolla y tomate', precio: 18.00, categoriaId: '2', categoriaNombre: 'Platos Fuertes', disponible: true, tiempoPreparacion: 25, imagenUrl: '' },
      { id: '4', nombre: 'Arroz con Mariscos', descripcion: 'Arroz caldoso con mariscos frescos', precio: 22.00, categoriaId: '2', categoriaNombre: 'Platos Fuertes', disponible: true, tiempoPreparacion: 30, imagenUrl: '' },
      { id: '5', nombre: 'Pasta Alfredo', descripcion: 'Fettuccine con salsa cremosa', precio: 15.00, categoriaId: '2', categoriaNombre: 'Platos Fuertes', disponible: true, tiempoPreparacion: 20, imagenUrl: '' },
      { id: '6', nombre: 'Tiramisú', descripcion: 'Clásico postre italiano', precio: 7.50, categoriaId: '3', categoriaNombre: 'Postres', disponible: true, tiempoPreparacion: 5, imagenUrl: '' },
      { id: '7', nombre: 'Flan de Caramelo', descripcion: 'Flan casero con caramelo', precio: 5.50, categoriaId: '3', categoriaNombre: 'Postres', disponible: true, tiempoPreparacion: 5, imagenUrl: '' },
      { id: '8', nombre: 'Limonada Natural', descripcion: 'Limonada fresca', precio: 3.50, categoriaId: '4', categoriaNombre: 'Bebidas', disponible: true, tiempoPreparacion: 5, imagenUrl: '' },
      { id: '9', nombre: 'Copa de Vino', descripcion: 'Vino tinto o blanco', precio: 6.00, categoriaId: '4', categoriaNombre: 'Bebidas', disponible: true, tiempoPreparacion: 2, imagenUrl: '' },
    ];

    this.categorias.set(cats);
    this.platos.set(platos);
  }

  getCategorias(): Categoria[] {
    return this.categorias();
  }

  addCategoria(data: Omit<Categoria, 'id' | 'fechaCreacion'>): Categoria {
    const nueva: Categoria = {
      ...data,
      id: Date.now().toString(),
      fechaCreacion: new Date(),
    };
    this.categorias.set([...this.categorias(), nueva]);
    return nueva;
  }

  updateCategoria(id: string, data: Partial<Categoria>): boolean {
    const cats = this.categorias();
    const index = cats.findIndex((c) => c.id === id);
    if (index === -1) return false;
    cats[index] = { ...cats[index], ...data };
    this.categorias.set([...cats]);
    return true;
  }

  deleteCategoria(id: string): boolean {
    const hasPlatos = this.platos().some((p) => p.categoriaId === id);
    if (hasPlatos) return false;
    this.categorias.set(this.categorias().filter((c) => c.id !== id));
    return true;
  }

  getPlatos(): Plato[] {
    return this.platos();
  }

  getPlatosPorCategoria(categoriaId: string): Plato[] {
    return this.platos().filter((p) => p.categoriaId === categoriaId);
  }

  getPlato(id: string): Plato | undefined {
    return this.platos().find((p) => p.id === id);
  }

  addPlato(data: Omit<Plato, 'id'>): Plato {
    const cat = this.categorias().find((c) => c.id === data.categoriaId);
    const nuevo: Plato = {
      ...data,
      id: Date.now().toString(),
      categoriaNombre: cat?.nombre ?? '',
    };
    this.platos.set([...this.platos(), nuevo]);
    return nuevo;
  }

  updatePlato(id: string, data: Partial<Plato>): boolean {
    const plts = this.platos();
    const index = plts.findIndex((p) => p.id === id);
    if (index === -1) return false;
    if (data.categoriaId) {
      const cat = this.categorias().find((c) => c.id === data.categoriaId);
      data.categoriaNombre = cat?.nombre ?? '';
    }
    plts[index] = { ...plts[index], ...data };
    this.platos.set([...plts]);
    return true;
  }

  deletePlato(id: string): boolean {
    this.platos.set(this.platos().filter((p) => p.id !== id));
    return true;
  }
}
