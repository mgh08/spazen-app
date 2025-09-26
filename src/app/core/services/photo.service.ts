import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from './http.service';
import { 
  Photo, 
  PhotoFilters, 
  CreatePhoto, 
  UpdatePhoto,
  PhotoAccessResponse,
  PaginatedResponse 
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  private readonly http = inject(HttpService);

  /**
   * Obtiene todas las fotos con filtros opcionales
   */
  getPhotos(filters?: PhotoFilters): Observable<Photo[]> {
    const params: Record<string, unknown> = {};
    
    if (filters) {
      if (filters.categories?.length) params['categories_like'] = filters.categories.join('|');
      if (filters.tags?.length) params['tags_like'] = filters.tags.join('|');
      if (filters.search) params['q'] = filters.search;
      if (filters.sortBy) params['_sort'] = filters.sortBy;
      if (filters.sortOrder) params['_order'] = filters.sortOrder;
    }
    
    return this.http.get<Photo[]>('/photos', params);
  }

  /**
   * Obtiene fotos con paginación
   */
  getPhotosPaginated(
    page = 1, 
    limit = 12, 
    filters?: PhotoFilters
  ): Observable<PaginatedResponse<Photo>> {
    const params: Record<string, unknown> = {};
    
    if (filters) {
      if (filters.categories?.length) params['categories_like'] = filters.categories.join('|');
      if (filters.tags?.length) params['tags_like'] = filters.tags.join('|');
      if (filters.search) params['q'] = filters.search;
      if (filters.sortBy) params['_sort'] = filters.sortBy;
      if (filters.sortOrder) params['_order'] = filters.sortOrder;
    }
    
    return this.http.getPaginated<Photo>('/photos', page, limit, params);
  }

  /**
   * Obtiene una foto por ID
   */
  getPhoto(id: string): Observable<Photo> {
    return this.http.get<Photo>(`/photos/${id}`);
  }

  /**
   * Verifica si el usuario tiene acceso a una foto en alta resolución
   */
  checkPhotoAccess(photoId: string): Observable<PhotoAccessResponse> {
    return this.http.get<PhotoAccessResponse>(`/photos/${photoId}/access`);
  }

  /**
   * Obtiene la URL para descargar una foto en alta resolución
   */
  getPhotoDownloadUrl(photoId: string): string {
    return this.http.buildUrl(`/photos/${photoId}/file`);
  }

  /**
   * Crea una nueva foto (admin)
   */
  createPhoto(photo: CreatePhoto): Observable<Photo> {
    return this.http.post<Photo>('/photos', photo);
  }

  /**
   * Actualiza una foto (admin)
   */
  updatePhoto(id: string, photo: UpdatePhoto): Observable<Photo> {
    return this.http.put<Photo>(`/photos/${id}`, photo);
  }

  /**
   * Elimina una foto (admin)
   */
  deletePhoto(id: string): Observable<void> {
    return this.http.delete<void>(`/photos/${id}`);
  }

  /**
   * Sube una nueva foto (admin)
   */
  uploadPhoto(file: File, metadata: Partial<Photo>): Observable<Photo> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('metadata', JSON.stringify(metadata));
    
    return this.http.post<Photo>('/photos/upload', formData);
  }

  /**
   * Obtiene todas las categorías disponibles
   */
  getCategories(): Observable<string[]> {
    return this.http.get<string[]>('/photos/categories');
  }

  /**
   * Obtiene todos los tags disponibles
   */
  getTags(): Observable<string[]> {
    return this.http.get<string[]>('/photos/tags');
  }

  /**
   * Activa/desactiva una foto
   */
  togglePhotoStatus(id: string, isActive: boolean): Observable<Photo> {
    return this.http.patch<Photo>(`/photos/${id}`, { isActive });
  }

  /**
   * Obtiene la URL correcta de la foto según los permisos del usuario
   */
  getPhotoUrl(photo: Photo, hasAccess: boolean): string {
    return hasAccess ? photo.fullUrl : photo.watermarkedUrl;
  }

  /**
   * Determina si una foto necesita ser comprada
   */
  needsPurchase(photo: Photo, access?: PhotoAccessResponse): boolean {
    return !access?.canViewFull && photo.price > 0;
  }
}