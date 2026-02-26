import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { CarritoStore } from '@core/services/carrito.store';
import { ApiService } from '@core/services/api.service';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { EuroPipe } from '@shared/pipes/euro.pipe';
import { CrearPedidoDto } from '@core/models/pedido.model';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatListModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    EuroPipe
  ],
  template: `
    <div class="min-h-screen bg-white">
      <header class="bg-white border-b p-4 flex items-center">
        <button mat-icon-button routerLink="../">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <h1 class="text-xl font-bold ml-2">Tu Pedido</h1>
      </header>

      <div class="p-4" *ngIf="carritoStore.items().length === 0">
        <p class="text-center text-gray-500 my-10">Tu carrito está vacío</p>
        <button mat-raised-button color="primary" class="w-full" routerLink="../">
          Ver Menú
        </button>
      </div>

      <mat-list *ngIf="carritoStore.items().length > 0">
        <mat-list-item *ngFor="let item of carritoStore.items()">
          <div matListItemTitle class="flex justify-between font-bold">
            <span>{{ item.nombre }}</span>
            <span>{{ item.precio * item.cantidad | euro }}</span>
          </div>
          <div matListItemLine class="flex justify-between items-center text-sm">
            <span>Cantidad: {{ item.cantidad }}</span>
            <button mat-icon-button color="warn" (click)="carritoStore.eliminar(item.id)">
              <mat-icon>delete</mat-icon>
            </button>
          </div>
        </mat-list-item>
        <mat-divider></mat-divider>
        <div class="p-4 flex justify-between text-xl font-bold">
          <span>Total</span>
          <span class="text-primario">{{ carritoStore.total() | euro }}</span>
        </div>
      </mat-list>

      <div class="fixed bottom-0 left-0 right-0 p-4 bg-white border-t" *ngIf="carritoStore.items().length > 0">
        <button
          mat-raised-button
          color="primary"
          class="w-full py-6 text-lg"
          (click)="confirmarPedido()"
          [disabled]="loading">
          {{ loading ? 'Enviando...' : 'Confirmar Pedido' }}
        </button>
      </div>
    </div>
  `
})
export class CarritoComponent {
  carritoStore = inject(CarritoStore);
  private api = inject(ApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loading = false;
  mesaId = '';

  constructor() {
    this.mesaId = this.route.snapshot.params['id'];
  }

  confirmarPedido() {
    const dto: CrearPedidoDto = {
      mesaId: this.mesaId,
      items: this.carritoStore.items().map((i: any) => ({
        productoId: i.id,
        cantidad: i.cantidad,
        notas: i.notas
      }))
    };

    this.loading = true;
    this.api.post<any>('/pedidos', dto).subscribe({
      next: (res: any) => {
        const pedidoId = res.id;
        this.carritoStore.limpiar();
        this.router.navigate(['../seguimiento', pedidoId], { relativeTo: this.route });
      },
      error: () => {
        this.loading = false;
        alert('Error al enviar el pedido');
      }
    });
  }
}
