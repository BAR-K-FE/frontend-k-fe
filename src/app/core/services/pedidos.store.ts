import { Injectable, signal, computed } from '@angular/core';
import { Pedido, EstatusPedido } from '../models/pedido.model';

@Injectable({ providedIn: 'root' })
export class PedidosStore {
  pedidos = signal<Pedido[]>([]);

  pendientes = computed(() =>
    this.pedidos().filter(p => p.estatus === 'PENDIENTE')
  );

  enPreparacion = computed(() =>
    this.pedidos().filter(p => p.estatus === 'EN_PREPARACION')
  );

  listos = computed(() =>
    this.pedidos().filter(p => p.estatus === 'LISTO')
  );

  actualizarEstatus(id: string, estatus: EstatusPedido) {
    this.pedidos.update(pedidos =>
      pedidos.map(p => p.id === id ? { ...p, estatus } : p)
    );
  }

  agregarPedido(pedido: Pedido) {
    this.pedidos.update(pedidos => [pedido, ...pedidos]);
  }
}
