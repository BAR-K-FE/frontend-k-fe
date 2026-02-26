import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pedido, EstatusPedido } from '@core/models/pedido.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-pedido-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatDividerModule],
  template: `
    <mat-card class="mb-4 bg-slate-800 text-white border-l-4" [ngClass]="getBorderClass()">
      <mat-card-header class="flex justify-between items-start pt-4">
        <mat-card-title>Mesa {{ pedido.mesaNumero }}</mat-card-title>
        <span class="text-xs text-slate-400">{{ pedido.creadoEn | date:'HH:mm' }}</span>
      </mat-card-header>

      <mat-card-content class="py-4">
        <ul class="space-y-2">
          <li *ngFor="let item of pedido.items" class="flex justify-between">
            <span class="font-bold">{{ item.cantidad }}x {{ item.nombreProducto }}</span>
          </li>
        </ul>
        <div *ngIf="pedido.notas" class="mt-4 p-2 bg-slate-700 rounded text-sm text-amber-200">
          <strong>Nota:</strong> {{ pedido.notas }}
        </div>
      </mat-card-content>

      <mat-divider class="bg-slate-700"></mat-divider>

      <mat-card-actions align="end" class="p-4">
        <button *ngIf="pedido.estatus === 'PENDIENTE'" mat-raised-button color="primary" (click)="onStatusChange.emit('EN_PREPARACION')">
          PREPARAR
        </button>
        <button *ngIf="pedido.estatus === 'EN_PREPARACION'" mat-raised-button color="accent" (click)="onStatusChange.emit('LISTO')">
          LISTO
        </button>
        <button *ngIf="pedido.estatus === 'LISTO'" mat-raised-button class="bg-green-600 text-white" (click)="onStatusChange.emit('ENTREGADO')">
          ENTREGAR
        </button>
      </mat-card-actions>
    </mat-card>
  `
})
export class PedidoCardComponent {
  @Input() pedido!: Pedido;
  @Output() onStatusChange = new EventEmitter<EstatusPedido>();

  getBorderClass() {
    switch (this.pedido.estatus) {
      case 'PENDIENTE': return 'border-orange-500';
      case 'EN_PREPARACION': return 'border-blue-500';
      case 'LISTO': return 'border-green-500';
      default: return 'border-slate-500';
    }
  }
}
