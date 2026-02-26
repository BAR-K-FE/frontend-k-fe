import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { WsService } from '@core/services/ws.service';
import { ApiService } from '@core/services/api.service';
import { Pedido } from '@core/models/pedido.model';
import { EstatusBadgeComponent } from '@shared/components/estatus-badge/estatus-badge.component';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-seguimiento',
  standalone: true,
  imports: [
    CommonModule,
    EstatusBadgeComponent,
    MatCardModule,
    MatProgressBarModule
  ],
  template: `
    <div class="min-h-screen bg-slate-50 p-4">
      <header class="text-center py-6">
        <h1 class="text-2xl font-bold">Estado de tu Pedido</h1>
        <p class="text-gray-600">Mesa {{ mesaId }}</p>
      </header>

      <div *ngIf="pedido()" class="max-w-md mx-auto">
        <mat-card class="mb-6">
          <mat-card-content class="pt-6">
            <div class="flex justify-between items-center mb-6">
              <span class="text-sm text-gray-500 uppercase font-bold tracking-wider">Estado Actual</span>
              <app-estatus-badge [estatus]="pedido()!.estatus"></app-estatus-badge>
            </div>

            <div class="relative py-4">
              <mat-progress-bar
                mode="determinate"
                [value]="getProgressValue()"
                [color]="pedido()!.estatus === 'CANCELADO' ? 'warn' : 'primary'">
              </mat-progress-bar>

              <div class="flex justify-between mt-4 text-[10px] font-bold uppercase text-gray-400">
                <span [class.text-primario]="getProgressValue() >= 25">Pendiente</span>
                <span [class.text-primario]="getProgressValue() >= 50">Preparando</span>
                <span [class.text-primario]="getProgressValue() >= 75">Listo</span>
                <span [class.text-primario]="getProgressValue() >= 100">Entregado</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card>
          <mat-card-header>
            <mat-card-title>Detalles</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <ul class="divide-y">
              <li *ngFor="let item of pedido()!.items" class="py-3 flex justify-between">
                <span>{{ item.cantidad }}x {{ item.nombreProducto }}</span>
                <span class="text-gray-500">{{ item.precioUnitario * item.cantidad | currency:'EUR' }}</span>
              </li>
            </ul>
            <div class="mt-4 pt-4 border-t flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{{ pedido()!.total | currency:'EUR' }}</span>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div *ngIf="!pedido()" class="flex justify-center p-10">
        <span class="animate-spin text-4xl">⌛</span>
      </div>
    </div>
  `
})
export class SeguimientoComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private ws = inject(WsService);
  private api = inject(ApiService);

  mesaId = '';
  pedidoId = '';
  pedido = signal<Pedido | null>(null);
  private wsSub?: Subscription;

  ngOnInit() {
    this.mesaId = this.route.snapshot.params['id'];
    this.pedidoId = this.route.snapshot.params['pedidoId'];
    this.cargarPedido();
    this.conectarWS();
  }

  cargarPedido() {
    this.api.get<Pedido>(`/pedidos/${this.pedidoId}`).subscribe({
      next: (data: Pedido) => this.pedido.set(data),
      error: () => alert('No se pudo cargar el pedido')
    });
  }

  conectarWS() {
    this.wsSub = this.ws.conectarMesa(this.mesaId).subscribe({
      next: (msg: any) => {
        if (msg.tipo === 'ESTATUS_ACTUALIZADO' && msg.payload.id === this.pedidoId) {
          this.pedido.update(p => p ? { ...p, estatus: msg.payload.estatus! } : null);
        }
      }
    });
  }

  ngOnDestroy() {
    this.wsSub?.unsubscribe();
  }

  getProgressValue() {
    const estatus = this.pedido()?.estatus;
    switch (estatus) {
      case 'PENDIENTE': return 25;
      case 'EN_PREPARACION': return 50;
      case 'LISTO': return 75;
      case 'ENTREGADO': return 100;
      case 'CANCELADO': return 100;
      default: return 0;
    }
  }
}
