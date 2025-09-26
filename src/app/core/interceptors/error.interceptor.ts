import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastController } from '@ionic/angular';

export interface ApiError {
  message: string;
  code?: string;
  details?: unknown;
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastController = inject(ToastController);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ha ocurrido un error inesperado';
      
      // Determinar el mensaje de error basado en el status
      switch (error.status) {
        case 0:
          errorMessage = 'Error de conexión. Verifica tu conexión a internet.';
          break;
        case 400:
          errorMessage = error.error?.message || 'Solicitud inválida';
          break;
        case 401:
          errorMessage = 'Sesión expirada. Por favor, inicia sesión nuevamente.';
          break;
        case 403:
          errorMessage = 'No tienes permisos para realizar esta acción';
          break;
        case 404:
          errorMessage = 'Recurso no encontrado';
          break;
        case 422:
          errorMessage = error.error?.message || 'Datos de entrada inválidos';
          break;
        case 500:
          errorMessage = 'Error interno del servidor. Intenta más tarde.';
          break;
        case 503:
          errorMessage = 'Servicio no disponible temporalmente';
          break;
        default:
          errorMessage = error.error?.message || `Error ${error.status}: ${error.statusText}`;
      }

      // Mostrar toast solo para errores que no sean 401 (manejados por auth interceptor)
      if (error.status !== 401) {
        showErrorToast(toastController, errorMessage);
      }

      // Log del error para debugging
      console.error('HTTP Error:', {
        status: error.status,
        message: errorMessage,
        url: req.url,
        error: error.error
      });

      const apiError: ApiError = {
        message: errorMessage,
        code: error.error?.code,
        details: error.error
      };

      return throwError(() => apiError);
    })
  );
};

async function showErrorToast(toastController: ToastController, message: string) {
  const toast = await toastController.create({
    message,
    duration: 4000,
    position: 'top',
    color: 'danger',
    buttons: [
      {
        text: 'Cerrar',
        role: 'cancel'
      }
    ]
  });
  await toast.present();
}