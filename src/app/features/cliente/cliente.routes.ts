import { Routes } from '@angular/router';

export const CLIENTE_ROUTES: Routes = [
  {
    path: ':id',
    children: [
      {
        path: '',
        loadComponent: () => import('./menu/menu.component').then(m => m.MenuComponent)
      },
      {
        path: 'carrito',
        loadComponent: () => import('./carrito/carrito.component').then(m => m.CarritoComponent)
      },
      {
        path: 'seguimiento/:pedidoId',
        loadComponent: () => import('./seguimiento/seguimiento.component').then(m => m.SeguimientoComponent)
      }
    ]
  }
];
