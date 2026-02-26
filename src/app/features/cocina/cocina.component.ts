import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PedidosStore } from '@core/services/pedidos.store';
import { WsService } from '@core/services/ws.service';
import { ApiService } from '@core/services/api.service';
import { PedidoCardComponent } from './pedido-card/pedido-card.component';
import { EstatusPedido, Pedido } from '@core/models/pedido.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cocina',
  standalone: true,
  imports: [CommonModule, PedidoCardComponent],
  template: `
    <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 h-full bg-slate-900 min-h-screen">
      <!-- Columna PENDIENTE -->
      <div class="bg-slate-800/50 rounded-lg p-4">
        <h2 class="text-xl font-bold mb-4 flex items-center text-orange-400">
          <span class="w-3 h-3 bg-orange-500 rounded-full mr-2"></span>
          PENDIENTES ({{ store.pendientes().length }})
        </h2>
        <div class="overflow-y-auto max-h-[80vh]">
          <app-pedido-card
            *ngFor="let p of store.pendientes()"
            [pedido]="p"
            (onStatusChange)="actualizarEstatus(p.id, $event)">
          </app-pedido-card>
        </div>
      </div>

      <!-- Columna EN PREPARACION -->
      <div class="bg-slate-800/50 rounded-lg p-4">
        <h2 class="text-xl font-bold mb-4 flex items-center text-blue-400">
          <span class="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
          EN PREPARACIÓN ({{ store.enPreparacion().length }})
        </h2>
        <div class="overflow-y-auto max-h-[80vh]">
          <app-pedido-card
            *ngFor="let p of store.enPreparacion()"
            [pedido]="p"
            (onStatusChange)="actualizarEstatus(p.id, $event)">
          </app-pedido-card>
        </div>
      </div>

      <!-- Columna LISTOS -->
      <div class="bg-slate-800/50 rounded-lg p-4">
        <h2 class="text-xl font-bold mb-4 flex items-center text-green-400">
          <span class="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
          LISTOS ({{ store.listos().length }})
        </h2>
        <div class="overflow-y-auto max-h-[80vh]">
          <app-pedido-card
            *ngFor="let p of store.listos()"
            [pedido]="p"
            (onStatusChange)="actualizarEstatus(p.id, $event)">
          </app-pedido-card>
        </div>
      </div>
    </div>
  `
})
export class CocinaComponent implements OnInit, OnDestroy {
  store = inject(PedidosStore);
  private ws = inject(WsService);
  private api = inject(ApiService);
  private wsSub?: Subscription;

  ngOnInit() {
    this.cargarPedidos();
    this.conectarWS();
  }

  cargarPedidos() {
    this.api.get<Pedido[]>('/pedidos/activos').subscribe({
      next: (data: Pedido[]) => this.store.pedidos.set(data)
    });
  }

  conectarWS() {
    this.wsSub = this.ws.conectarCocina().subscribe({
      next: (msg: any) => {
        if (msg.tipo === 'PEDIDO_NUEVO') {
          this.store.agregarPedido(msg.payload as Pedido);
          this.reproducirSonido();
        } else if (msg.tipo === 'ESTATUS_ACTUALIZADO') {
          this.store.actualizarEstatus(msg.payload.id!, msg.payload.estatus!);
        }
      }
    });
  }

  actualizarEstatus(id: string, estatus: EstatusPedido) {
    this.api.patch(`/pedidos/${id}/estatus`, { estatus }).subscribe({
      next: () => this.store.actualizarEstatus(id, estatus)
    });
  }

  reproducirSonido() {
    const audio = new Audio('assets/sounds/new-order.mp3');
    audio.play().catch(() => console.log('Auto-play blocked'));
  }

  ngOnDestroy() {
    this.wsSub?.unsubscribe();
    this.ws.desconectar();
  }
}
