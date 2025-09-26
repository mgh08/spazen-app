import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  
  // No añadir token a peticiones de autenticación
  if (req.url.includes('/auth/')) {
    return next(req);
  }

  // Obtener token del servicio de autenticación
  const token = authService.getToken();
  
  // Clonar la petición y añadir el token
  const authReq = token 
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  return next(authReq).pipe(
    catchError(error => {
      // Si el token ha expirado (401), intentar renovar
      if (error.status === 401 && token) {
        return authService.refreshToken().pipe(
          switchMap(() => {
            // Reintentar la petición original con el nuevo token
            const newToken = authService.getToken();
            const retryReq = newToken
              ? req.clone({
                  setHeaders: {
                    Authorization: `Bearer ${newToken}`
                  }
                })
              : req;
            return next(retryReq);
          }),
          catchError(() => {
            // Si la renovación falla, cerrar sesión
            authService.logout();
            return throwError(() => error);
          })
        );
      }
      
      return throwError(() => error);
    })
  );
};