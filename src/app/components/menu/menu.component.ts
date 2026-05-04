import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { MenuService } from '../../services';
import { Plato, Categoria } from '../../models';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, NavbarComponent],
  templateUrl: './menu.component.html',
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class MenuComponent {
  private menuService = inject(MenuService);

  activeTab = signal<'platos' | 'categorias'>('platos');
  categorias = this.menuService.getCategorias();
  platos = this.menuService.getPlatos();

  showPlatoForm = signal(false);
  showCategoriaForm = signal(false);
  editingId = signal<string | null>(null);

  platoForm = signal<Partial<Plato>>({
    nombre: '',
    descripcion: '',
    precio: 0,
    categoriaId: '',
    disponible: true,
    tiempoPreparacion: 15,
    imagenUrl: '',
  });

  categoriaForm = signal<Partial<Categoria>>({
    nombre: '',
    descripcion: '',
    activa: true,
  });

  get selectedCategoriaPlatos(): Plato[] {
    const catId = this.platoForm().categoriaId;
    if (!catId) return this.platos;
    return this.menuService.getPlatosPorCategoria(catId);
  }

  setActiveTab(tab: 'platos' | 'categorias'): void {
    this.activeTab.set(tab);
  }

  openPlatoForm(plato?: Plato): void {
    if (plato) {
      this.editingId.set(plato.id);
      this.platoForm.set({ ...plato });
    } else {
      this.editingId.set(null);
      this.platoForm.set({
        nombre: '',
        descripcion: '',
        precio: 0,
        categoriaId: this.categorias[0]?.id ?? '',
        disponible: true,
        tiempoPreparacion: 15,
        imagenUrl: '',
      });
    }
    this.showPlatoForm.set(true);
  }

  openCategoriaForm(cat?: Categoria): void {
    if (cat) {
      this.editingId.set(cat.id);
      this.categoriaForm.set({ ...cat });
    } else {
      this.editingId.set(null);
      this.categoriaForm.set({ nombre: '', descripcion: '', activa: true });
    }
    this.showCategoriaForm.set(true);
  }

  savePlato(): void {
    const data = this.platoForm();
    if (!data.nombre || !data.categoriaId) return;

    if (this.editingId()) {
      this.menuService.updatePlato(this.editingId()!, data as Plato);
    } else {
      this.menuService.addPlato(data as Omit<Plato, 'id'>);
    }
    this.platos = this.menuService.getPlatos();
    this.showPlatoForm.set(false);
  }

  saveCategoria(): void {
    const data = this.categoriaForm();
    if (!data.nombre) return;

    if (this.editingId()) {
      this.menuService.updateCategoria(this.editingId()!, data as Categoria);
    } else {
      this.menuService.addCategoria(data as Omit<Categoria, 'id' | 'fechaCreacion'>);
    }
    this.categorias = this.menuService.getCategorias();
    this.showCategoriaForm.set(false);
  }

  deletePlato(id: string): void {
    if (confirm('¿Eliminar este plato?')) {
      this.menuService.deletePlato(id);
      this.platos = this.menuService.getPlatos();
    }
  }

  deleteCategoria(id: string): void {
    if (confirm('¿Eliminar esta categoría?')) {
      const success = this.menuService.deleteCategoria(id);
      if (!success) {
        alert('No se puede eliminar una categoría con platos asociados');
        return;
      }
      this.categorias = this.menuService.getCategorias();
    }
  }

  closeForms(): void {
    this.showPlatoForm.set(false);
    this.showCategoriaForm.set(false);
    this.editingId.set(null);
  }
}
