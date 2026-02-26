import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '@core/models/producto.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { EuroPipe } from '@shared/pipes/euro.pipe';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, EuroPipe],
  template: `
    <mat-card class="mb-4 overflow-hidden">
      <img mat-card-image [src]="producto.imagenUrl" [alt]="producto.nombre" class="h-48 object-cover" *ngIf="producto.imagenUrl">
      <mat-card-content class="pt-4">
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-lg font-bold">{{ producto.nombre }}</h3>
            <p class="text-sm text-gray-600 line-clamp-2">{{ producto.descripcion }}</p>
          </div>
          <span class="text-lg font-bold text-primario">{{ producto.precio | euro }}</span>
        </div>
      </mat-card-content>
      <mat-card-actions align="end" class="pb-4 pr-4">
        <button mat-mini-fab color="primary" (click)="onAdd.emit(producto)" [disabled]="!producto.disponible">
          <mat-icon>add</mat-icon>
        </button>
      </mat-card-actions>
    </mat-card>
  `
})
export class ProductoCardComponent {
  @Input() producto!: Producto;
  @Output() onAdd = new EventEmitter<Producto>();
}
