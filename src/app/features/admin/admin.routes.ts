import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'menu',
        loadComponent: () => import('./menu-editor/menu-editor.component').then(m => m.MenuEditorComponent)
      },
      {
        path: 'mesas',
        loadComponent: () => import('./mesas/mesas.component').then(m => m.MesasComponent)
      },
      {
        path: 'pedidos',
        loadComponent: () => import('./pedidos-historial/pedidos-historial.component').then(m => m.PedidosHistorialComponent)
      }
    ]
  }
];
