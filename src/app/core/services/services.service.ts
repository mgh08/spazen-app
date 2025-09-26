import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from './http.service';
import { 
  Service, 
  ServiceFilters, 
  CreateService, 
  UpdateService,
  PaginatedResponse 
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private readonly http = inject(HttpService);

  /**
   * Obtiene todos los servicios con filtros opcionales
   */
  getServices(filters?: ServiceFilters): Observable<Service[]> {
    const params: Record<string, unknown> = {};
    
    if (filters) {
      if (filters.category) params['category'] = filters.category;
      if (filters.search) params['q'] = filters.search;
      if (filters.minPrice) params['price_gte'] = filters.minPrice;
      if (filters.maxPrice) params['price_lte'] = filters.maxPrice;
      if (filters.minDuration) params['durationMin_gte'] = filters.minDuration;
      if (filters.maxDuration) params['durationMin_lte'] = filters.maxDuration;
    }
    
    return this.http.get<Service[]>('/services', params);
  }

  /**
   * Obtiene servicios con paginación
   */
  getServicesPaginated(
    page = 1, 
    limit = 10, 
    filters?: ServiceFilters
  ): Observable<PaginatedResponse<Service>> {
    const params: Record<string, unknown> = {};
    
    if (filters) {
      if (filters.category) params['category'] = filters.category;
      if (filters.search) params['q'] = filters.search;
      if (filters.minPrice) params['price_gte'] = filters.minPrice;
      if (filters.maxPrice) params['price_lte'] = filters.maxPrice;
      if (filters.minDuration) params['durationMin_gte'] = filters.minDuration;
      if (filters.maxDuration) params['durationMin_lte'] = filters.maxDuration;
    }
    
    return this.http.getPaginated<Service>('/services', page, limit, params);
  }

  /**
   * Obtiene un servicio por ID
   */
  getService(id: string): Observable<Service> {
    return this.http.get<Service>(`/services/${id}`);
  }

  /**
   * Obtiene un servicio por slug
   */
  getServiceBySlug(slug: string): Observable<Service> {
    return this.http.get<Service>('/services', { slug });
  }

  /**
   * Crea un nuevo servicio (admin)
   */
  createService(service: CreateService): Observable<Service> {
    return this.http.post<Service>('/services', service);
  }

  /**
   * Actualiza un servicio (admin)
   */
  updateService(id: string, service: UpdateService): Observable<Service> {
    return this.http.put<Service>(`/services/${id}`, service);
  }

  /**
   * Elimina un servicio (admin)
   */
  deleteService(id: string): Observable<void> {
    return this.http.delete<void>(`/services/${id}`);
  }

  /**
   * Obtiene las categorías disponibles
   */
  getCategories(): Observable<string[]> {
    return this.http.get<string[]>('/services/categories');
  }

  /**
   * Activa/desactiva un servicio
   */
  toggleServiceStatus(id: string, isActive: boolean): Observable<Service> {
    return this.http.patch<Service>(`/services/${id}`, { isActive });
  }
}