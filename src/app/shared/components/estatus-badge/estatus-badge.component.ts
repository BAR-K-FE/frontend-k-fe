import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstatusPedido } from '@core/models/pedido.model';

@Component({
  selector: 'app-estatus-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [ngClass]="getBadgeClass()" class="px-2 py-1 rounded-full text-xs font-bold uppercase">
      {{ estatus }}
    </span>
  `
})
export class EstatusBadgeComponent {
  @Input() estatus!: EstatusPedido;

  getBadgeClass() {
    switch (this.estatus) {
      case 'PENDIENTE': return 'bg-orange-100 text-orange-800';
      case 'EN_PREPARACION': return 'bg-blue-100 text-blue-800';
      case 'LISTO': return 'bg-green-100 text-green-800';
      case 'ENTREGADO': return 'bg-gray-100 text-gray-800';
      case 'CANCELADO': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
}
