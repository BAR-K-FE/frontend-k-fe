import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RolUsuario } from '../models/auth.model';

export const rolGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const expectedRol = route.data['rol'] as RolUsuario;

  if (authService.isAuthenticated() && authService.hasRole(expectedRol)) {
    return true;
  }

  router.navigate(['/']);
  return false;
};
