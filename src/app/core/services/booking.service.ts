import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from './http.service';
import { 
  Booking, 
  CreateBooking, 
  UpdateBooking,
  Availability,
  Therapist 
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private readonly http = inject(HttpService);

  /**
   * Obtiene las reservas del usuario actual
   */
  getUserBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>('/bookings/me');
  }

  /**
   * Obtiene todas las reservas (admin/terapeuta)
   */
  getAllBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>('/bookings');
  }

  /**
   * Obtiene una reserva específica
   */
  getBooking(id: string): Observable<Booking> {
    return this.http.get<Booking>(`/bookings/${id}`);
  }

  /**
   * Crea una nueva reserva
   */
  createBooking(booking: CreateBooking): Observable<Booking> {
    return this.http.post<Booking>('/bookings', booking);
  }

  /**
   * Actualiza una reserva
   */
  updateBooking(id: string, booking: UpdateBooking): Observable<Booking> {
    return this.http.put<Booking>(`/bookings/${id}`, booking);
  }

  /**
   * Cancela una reserva
   */
  cancelBooking(id: string, reason?: string): Observable<Booking> {
    return this.http.put<Booking>(`/bookings/${id}/cancel`, { reason });
  }

  /**
   * Reprograma una reserva
   */
  rescheduleBooking(id: string, newStart: Date, newEnd: Date): Observable<Booking> {
    return this.http.put<Booking>(`/bookings/${id}/reschedule`, {
      start: newStart.toISOString(),
      end: newEnd.toISOString()
    });
  }

  /**
   * Obtiene la disponibilidad de un terapeuta en una fecha específica
   */
  getAvailability(therapistId: string, date: string): Observable<Availability> {
    return this.http.get<Availability>('/availability', {
      therapistId,
      date
    });
  }

  /**
   * Obtiene todos los terapeutas disponibles
   */
  getTherapists(): Observable<Therapist[]> {
    return this.http.get<Therapist[]>('/therapists');
  }

  /**
   * Obtiene un terapeuta específico
   */
  getTherapist(id: string): Observable<Therapist> {
    return this.http.get<Therapist>(`/therapists/${id}`);
  }

  /**
   * Marca una reserva como completada (terapeuta)
   */
  completeBooking(id: string, notes?: string): Observable<Booking> {
    return this.http.put<Booking>(`/bookings/${id}/complete`, { notes });
  }

  /**
   * Marca una reserva como no show (terapeuta)
   */
  markNoShow(id: string): Observable<Booking> {
    return this.http.put<Booking>(`/bookings/${id}/no-show`, {});
  }

  /**
   * Verifica si una fecha/hora está disponible
   */
  checkAvailability(therapistId: string, start: Date, end: Date): Observable<boolean> {
    return this.http.get<boolean>('/availability/check', {
      therapistId,
      start: start.toISOString(),
      end: end.toISOString()
    });
  }

  /**
   * Obtiene los horarios bloqueados (feriados, vacaciones, etc.)
   */
  getBlockedDates(therapistId: string, startDate: string, endDate: string): Observable<string[]> {
    return this.http.get<string[]>('/availability/blocked', {
      therapistId,
      startDate,
      endDate
    });
  }

  /**
   * Envía recordatorio de cita
   */
  sendReminder(bookingId: string): Observable<void> {
    return this.http.post<void>(`/bookings/${bookingId}/reminder`, {});
  }

  /**
   * Genera archivo ICS para exportar
   */
  generateICS(bookingId: string): Observable<Blob> {
    return this.http.get<Blob>(`/bookings/${bookingId}/ics`);
  }
}