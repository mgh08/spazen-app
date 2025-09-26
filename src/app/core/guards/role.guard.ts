import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const user = authService.getCurrentUser();
    
    if (!user) {
      router.navigate(['/auth/login']);
      return false;
    }

    if (allowedRoles.includes(user.role)) {
      return true;
    }

    // Redirigir a página de acceso denegado o home
    router.navigate(['/access-denied']);
    return false;
  };
};

export const adminGuard: CanActivateFn = roleGuard(['admin']);
export const therapistGuard: CanActivateFn = roleGuard(['admin', 'terapeuta']);
export const clientGuard: CanActivateFn = roleGuard(['admin', 'terapeuta', 'cliente']);