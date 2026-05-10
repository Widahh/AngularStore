import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Auth Guard (functional)
 * Protege rutas que requieren autenticación (ej: /checkout).
 * Si no está logueado, redirige a home y abre el modal de login.
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn) {
    return true;
  }

  // Abrir modal de login y redirigir a home
  authService.triggerLoginModal(true);
  router.navigate(['/']);
  return false;
};
