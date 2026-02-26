import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ApiService } from '@core/services/api.service';
import { Producto, Categoria } from '@core/models/producto.model';
import { EuroPipe } from '@shared/pipes/euro.pipe';

@Component({
  selector: 'app-menu-editor',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatSlideToggleModule, EuroPipe],
  template: `
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">Gestión del Menú</h2>
      <button mat-raised-button color="primary">
        <mat-icon>add</mat-icon> Nuevo Producto
      </button>
    </div>

    <div *ngFor="let cat of categorias()" class="mb-8">
      <h3 class="text-xl font-bold mb-4 p-2 bg-gray-100 rounded">{{ cat.nombre }}</h3>

      <table mat-table [dataSource]="cat.productos" class="w-full shadow-sm">
        <ng-container matColumnDef="nombre">
          <th mat-header-cell *matHeaderCellDef>Nombre</th>
          <td mat-cell *matCellDef="let element">{{ element.nombre }}</td>
        </ng-container>

        <ng-container matColumnDef="precio">
          <th mat-header-cell *matHeaderCellDef>Precio</th>
          <td mat-cell *matCellDef="let element">{{ element.precio | euro }}</td>
        </ng-container>

        <ng-container matColumnDef="disponible">
          <th mat-header-cell *matHeaderCellDef>Disponible</th>
          <td mat-cell *matCellDef="let element">
            <mat-slide-toggle
              [checked]="element.disponible"
              (change)="toggleDisponibilidad(element)">
            </mat-slide-toggle>
          </td>
        </ng-container>

        <ng-container matColumnDef="acciones">
          <th mat-header-cell *matHeaderCellDef>Acciones</th>
          <td mat-cell *matCellDef="let element">
            <button mat-icon-button color="primary"><mat-icon>edit</mat-icon></button>
            <button mat-icon-button color="warn"><mat-icon>delete</mat-icon></button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
    </div>
  `
})
export class MenuEditorComponent implements OnInit {
  private api = inject(ApiService);
  categorias = signal<Categoria[]>([]);
  displayedColumns = ['nombre', 'precio', 'disponible', 'acciones'];

  ngOnInit() {
    this.cargarMenu();
  }

  cargarMenu() {
    this.api.get<Categoria[]>('/menu').subscribe({
      next: (data) => this.categorias.set(data)
    });
  }

  toggleDisponibilidad(producto: Producto) {
    const nuevaDisponibilidad = !producto.disponible;
    this.api.patch(`/productos/${producto.id}`, { disponible: nuevaDisponibilidad }).subscribe({
      next: () => producto.disponible = nuevaDisponibilidad
    });
  }
}
