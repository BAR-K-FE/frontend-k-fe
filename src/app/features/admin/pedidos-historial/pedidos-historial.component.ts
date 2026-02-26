import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '@core/services/api.service';
import { Pedido } from '@core/models/pedido.model';
import { EstatusBadgeComponent } from '@shared/components/estatus-badge/estatus-badge.component';
import { EuroPipe } from '@shared/pipes/euro.pipe';

@Component({
  selector: 'app-pedidos-historial',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    EstatusBadgeComponent,
    EuroPipe
  ],
  template: `
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">Historial de Pedidos</h2>
      <button mat-stroked-button color="primary">
        <mat-icon>file_download</mat-icon> Exportar CSV
      </button>
    </div>

    <mat-form-field class="w-full mb-4">
      <mat-label>Filtrar por mesa, ID o estatus</mat-label>
      <input matInput (keyup)="applyFilter($event)" placeholder="Ej. Mesa 5">
    </mat-form-field>

    <table mat-table [dataSource]="pedidos()" class="w-full shadow-md rounded overflow-hidden">
      <ng-container matColumnDef="id">
        <th mat-header-cell *matHeaderCellDef> ID </th>
        <td mat-cell *matCellDef="let p"> <span class="text-xs text-gray-400">#{{ p.id.substring(0,8) }}</span> </td>
      </ng-container>

      <ng-container matColumnDef="mesa">
        <th mat-header-cell *matHeaderCellDef> Mesa </th>
        <td mat-cell *matCellDef="let p"> {{ p.mesaNumero }} </td>
      </ng-container>

      <ng-container matColumnDef="fecha">
        <th mat-header-cell *matHeaderCellDef> Fecha </th>
        <td mat-cell *matCellDef="let p"> {{ p.creadoEn | date:'dd/MM HH:mm' }} </td>
      </ng-container>

      <ng-container matColumnDef="total">
        <th mat-header-cell *matHeaderCellDef> Total </th>
        <td mat-cell *matCellDef="let p" class="font-bold"> {{ p.total | euro }} </td>
      </ng-container>

      <ng-container matColumnDef="estatus">
        <th mat-header-cell *matHeaderCellDef> Estatus </th>
        <td mat-cell *matCellDef="let p">
          <app-estatus-badge [estatus]="p.estatus"></app-estatus-badge>
        </td>
      </ng-container>

      <ng-container matColumnDef="acciones">
        <th mat-header-cell *matHeaderCellDef> Acciones </th>
        <td mat-cell *matCellDef="let p">
          <button mat-icon-button><mat-icon>visibility</mat-icon></button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
    </table>
  `
})
export class PedidosHistorialComponent implements OnInit {
  private api = inject(ApiService);
  pedidos = signal<Pedido[]>([]);
  displayedColumns = ['id', 'mesa', 'fecha', 'total', 'estatus', 'acciones'];

  ngOnInit() {
    this.cargarHistorial();
  }

  cargarHistorial() {
    this.api.get<Pedido[]>('/admin/pedidos').subscribe({
      next: (data) => this.pedidos.set(data),
      error: () => {
        // Mock data
        this.pedidos.set([
          { id: 'uuid1', mesaId: '1', mesaNumero: 1, estatus: 'ENTREGADO', total: 45.5, items: [], creadoEn: new Date().toISOString(), actualizadoEn: new Date().toISOString() },
          { id: 'uuid2', mesaId: '3', mesaNumero: 3, estatus: 'CANCELADO', total: 12.0, items: [], creadoEn: new Date().toISOString(), actualizadoEn: new Date().toISOString() }
        ]);
      }
    });
  }

  applyFilter(event: Event) {
    // Implement filtering logic
  }
}
