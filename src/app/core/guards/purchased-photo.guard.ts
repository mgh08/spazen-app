import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, catchError, of } from 'rxjs';
import { PhotoService } from '../services/photo.service';

export const purchasedPhotoGuard: CanActivateFn = (route) => {
  const photoService = inject(PhotoService);
  const router = inject(Router);
  
  const photoId = route.paramMap.get('id');
  
  if (!photoId) {
    router.navigate(['/photos']);
    return false;
  }

  return photoService.checkPhotoAccess(photoId).pipe(
    map(access => {
      if (access.canViewFull) {
        return true;
      } else {
        router.navigate(['/photos', photoId], {
          queryParams: { needsPurchase: true }
        });
        return false;
      }
    }),
    catchError(() => {
      router.navigate(['/photos']);
      return of(false);
    })
  );
};