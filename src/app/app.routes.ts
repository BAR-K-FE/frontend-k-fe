import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { rolGuard } from './core/guards/rol.guard';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { CocinaLayoutComponent } from './layout/cocina-layout/cocina-layout.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'mesa',
    loadChildren: () => import('./features/cliente/cliente.routes').then(m => m.CLIENTE_ROUTES)
  },
  {
    path: 'cocina',
    component: CocinaLayoutComponent,
    canActivate: [authGuard, rolGuard],
    data: { rol: 'COCINA' },
    loadChildren: () => import('./features/cocina/cocina.routes').then(m => m.COCINA_ROUTES)
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard, rolGuard],
    data: { rol: 'ADMIN' },
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
