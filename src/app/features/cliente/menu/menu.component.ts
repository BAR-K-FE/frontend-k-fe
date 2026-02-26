import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '@core/services/api.service';
import { CarritoStore } from '@core/services/carrito.store';
import { Categoria, Producto } from '@core/models/producto.model';
import { ProductoCardComponent } from './producto-card/producto-card.component';
import { MatTabsModule } from '@angular/material/tabs';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ProductoCardComponent,
    MatTabsModule,
    MatBadgeModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="min-h-screen bg-gray-50 pb-20">
      <header class="bg-primario text-white p-4 sticky top-0 z-10 shadow-md">
        <h1 class="text-xl font-bold text-center">Menú - Mesa {{ mesaId }}</h1>
      </header>

      <div *ngIf="loading()" class="flex justify-center p-10">
        <span class="animate-spin text-4xl">⌛</span>
      </div>

      <mat-tab-group *ngIf="!loading()">
        <mat-tab *ngFor="let cat of categorias()" [label]="cat.nombre">
          <div class="p-4">
            <app-producto-card
              *ngFor="let prod of cat.productos"
              [producto]="prod"
              (onAdd)="agregarAlCarrito($event)">
            </app-producto-card>
          </div>
        </mat-tab>
      </mat-tab-group>

      <!-- Carrito flotante -->
      <div class="fixed bottom-4 right-4 z-20">
        <button mat-fab color="accent" routerLink="carrito" [matBadge]="carritoStore.items().length" matBadgeColor="warn">
          <mat-icon>shopping_cart</mat-icon>
        </button>
      </div>
    </div>
  `
})
export class MenuComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);
  carritoStore = inject(CarritoStore);

  mesaId = '';
  categorias = signal<Categoria[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.mesaId = this.route.snapshot.params['id'];
    this.cargarMenu();
  }

  cargarMenu() {
    this.api.get<Categoria[]>('/menu').subscribe({
      next: (data: Categoria[]) => {
        this.categorias.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  agregarAlCarrito(producto: Producto) {
    this.carritoStore.agregar(producto);
  }
}
