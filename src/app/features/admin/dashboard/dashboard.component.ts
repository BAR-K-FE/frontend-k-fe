import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '@core/services/api.service';
import { EuroPipe } from '@shared/pipes/euro.pipe';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, EuroPipe],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <mat-card class="bg-blue-50 border-blue-200">
        <mat-card-content class="p-6 flex items-center">
          <div class="p-4 bg-blue-500 rounded-full text-white mr-4">
            <mat-icon>shopping_basket</mat-icon>
          </div>
          <div>
            <p class="text-gray-600 mb-1">Pedidos Hoy</p>
            <h3 class="text-3xl font-bold">{{ stats().pedidosHoy }}</h3>
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card class="bg-green-50 border-green-200">
        <mat-card-content class="p-6 flex items-center">
          <div class="p-4 bg-green-500 rounded-full text-white mr-4">
            <mat-icon>payments</mat-icon>
          </div>
          <div>
            <p class="text-gray-600 mb-1">Ingresos Hoy</p>
            <h3 class="text-3xl font-bold">{{ stats().ingresosHoy | euro }}</h3>
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card class="bg-orange-50 border-orange-200">
        <mat-card-content class="p-6 flex items-center">
          <div class="p-4 bg-orange-500 rounded-full text-white mr-4">
            <mat-icon>table_restaurant</mat-icon>
          </div>
          <div>
            <p class="text-gray-600 mb-1">Mesa más activa</p>
            <h3 class="text-3xl font-bold">Mesa {{ stats().mesaMasActiva }}</h3>
          </div>
        </mat-card-content>
      </mat-card>
    </div>

    <mat-card>
      <mat-card-header>
        <mat-card-title>Actividad Reciente</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <p class="p-10 text-center text-gray-400">Gráfico de actividad (Simulado)</p>
        <div class="h-48 bg-gray-50 rounded flex items-end justify-around p-4">
          <div *ngFor="let h of [40, 70, 45, 90, 65, 80, 30]"
               [style.height.%]="h"
               class="w-8 bg-primario rounded-t opacity-70"></div>
        </div>
      </mat-card-content>
    </mat-card>
  `
})
export class DashboardComponent implements OnInit {
  private api = inject(ApiService);
  stats = signal({
    pedidosHoy: 0,
    ingresosHoy: 0,
    mesaMasActiva: '-'
  });

  ngOnInit() {
    this.cargarStats();
  }

  cargarStats() {
    this.api.get<any>('/admin/stats').subscribe({
      next: (data) => this.stats.set(data),
      error: () => {
        // Mock data if API fails
        this.stats.set({
          pedidosHoy: 24,
          ingresosHoy: 450.50,
          mesaMasActiva: '5'
        });
      }
    });
  }
}
