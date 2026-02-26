import { Routes } from '@angular/router';

export const COCINA_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./cocina.component').then(m => m.CocinaComponent)
  }
];
