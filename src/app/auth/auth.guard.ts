import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../auth.service';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  const rol = authService.getRol();
  const rolesPermitidos = route.data?.['roles'] as string[] | undefined;

  if (rolesPermitidos && !rolesPermitidos.includes(rol ?? '')) {
    router.navigate(['/sin-acceso']);
    return false;
  }

  return true;
};