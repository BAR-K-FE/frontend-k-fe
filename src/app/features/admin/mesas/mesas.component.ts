import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { QRCodeComponent } from 'angularx-qrcode';
import { ApiService } from '@core/services/api.service';
import { Mesa } from '@core/models/mesa.model';

@Component({
  selector: 'app-mesas',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, QRCodeComponent],
  template: `
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold">Gestión de Mesas</h2>
      <button mat-raised-button color="primary" (click)="crearMesa()">
        <mat-icon>add</mat-icon> Nueva Mesa
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <mat-card *ngFor="let mesa of mesas()" class="overflow-hidden">
        <div class="p-4 bg-gray-50 flex justify-center">
          <qrcode [qrdata]="mesa.qrCodigo" [width]="180" [errorCorrectionLevel]="'M'"></qrcode>
        </div>
        <mat-card-content class="p-4">
          <div class="flex justify-between items-center">
            <h3 class="text-xl font-bold">Mesa {{ mesa.numero }}</h3>
            <span [class]="mesa.activa ? 'text-green-600' : 'text-red-600'" class="text-xs font-bold uppercase">
              {{ mesa.activa ? 'Activa' : 'Inactiva' }}
            </span>
          </div>
          <p class="text-sm text-gray-500 mt-1">ID: {{ mesa.id }}</p>
        </mat-card-content>
        <mat-card-actions class="p-2 bg-gray-50 flex justify-around">
          <button mat-button color="primary" (click)="imprimirQR(mesa)">
            <mat-icon>print</mat-icon> QR
          </button>
          <button mat-button color="warn" (click)="eliminarMesa(mesa.id)">
            <mat-icon>delete</mat-icon>
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `
})
export class MesasComponent implements OnInit {
  private api = inject(ApiService);
  mesas = signal<Mesa[]>([]);

  ngOnInit() {
    this.cargarMesas();
  }

  cargarMesas() {
    this.api.get<Mesa[]>('/mesas').subscribe({
      next: (data) => this.mesas.set(data),
      error: () => {
        // Mock data
        this.mesas.set([
          { id: '1', numero: 1, qrCodigo: 'http://localhost:4200/mesa/1', activa: true },
          { id: '2', numero: 2, qrCodigo: 'http://localhost:4200/mesa/2', activa: true },
          { id: '3', numero: 3, qrCodigo: 'http://localhost:4200/mesa/3', activa: true }
        ]);
      }
    });
  }

  crearMesa() {
    this.api.post<Mesa>('/mesas', {}).subscribe({
      next: (nueva) => this.mesas.update(m => [...m, nueva])
    });
  }

  eliminarMesa(id: string) {
    if (confirm('¿Eliminar esta mesa?')) {
      this.api.delete(`/mesas/${id}`).subscribe({
        next: () => this.mesas.update(m => m.filter(x => x.id !== id))
      });
    }
  }

  imprimirQR(mesa: Mesa) {
    window.print();
  }
}
