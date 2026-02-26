import { Injectable, signal, computed } from '@angular/core';
import { ItemCarrito, Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class CarritoStore {
  items = signal<ItemCarrito[]>([]);

  total = computed(() =>
    this.items().reduce((acc, i) => acc + i.precio * i.cantidad, 0)
  );

  agregar(producto: Producto) {
    const existente = this.items().find(i => i.id === producto.id);
    if (existente) {
      this.items.update(items =>
        items.map(i => i.id === producto.id
          ? { ...i, cantidad: i.cantidad + 1 }
          : i
        )
      );
    } else {
      this.items.update(items => [...items, { ...producto, cantidad: 1 }]);
    }
  }

  eliminar(productoId: string) {
    this.items.update(items => items.filter(i => i.id !== productoId));
  }

  limpiar() {
    this.items.set([]);
  }
}
