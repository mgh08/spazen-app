import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonBadge,
  IonChip,
  IonLabel,
  IonSegment,
  IonSegmentButton,
  IonList,
  IonItem,
  IonAvatar,
  IonFab,
  IonFabButton,
  IonDatetime,
  IonAccordion,
  IonAccordionGroup
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  calendarOutline, 
  timeOutline, 
  personOutline, 
  addOutline, 
  checkmarkCircleOutline,
  alertCircleOutline,
  closeCircleOutline,
  refreshOutline,
  filterOutline
} from 'ionicons/icons';

interface Appointment {
  id: string;
  clientName: string;
  clientAvatar: string;
  service: string;
  therapist: string;
  date: string;
  time: string;
  duration: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  price: number;
  notes?: string;
}

@Component({
  selector: 'app-agenda',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonBadge,
    IonChip,
    IonLabel,
    IonSegment,
    IonSegmentButton,
    IonList,
    IonItem,
    IonAvatar,
    IonFab,
    IonFabButton,
    IonDatetime,
    IonAccordion,
    IonAccordionGroup
  ],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Agenda de Citas</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="refreshAgenda()">
            <ion-icon name="refresh-outline" slot="icon-only"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="agenda-container">
        <!-- Stats Cards -->
        <ion-grid class="stats-grid">
          <ion-row>
            <ion-col size="6" size-md="3">
              <ion-card class="stat-card confirmed">
                <ion-card-content>
                  <div class="stat-icon">
                    <ion-icon name="checkmark-circle-outline"></ion-icon>
                  </div>
                  <div class="stat-info">
                    <h3>{{ getAppointmentsByStatus('confirmed').length }}</h3>
                    <p>Confirmadas</p>
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>
            
            <ion-col size="6" size-md="3">
              <ion-card class="stat-card pending">
                <ion-card-content>
                  <div class="stat-icon">
                    <ion-icon name="alert-circle-outline"></ion-icon>
                  </div>
                  <div class="stat-info">
                    <h3>{{ getAppointmentsByStatus('pending').length }}</h3>
                    <p>Pendientes</p>
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>
            
            <ion-col size="6" size-md="3">
              <ion-card class="stat-card completed">
                <ion-card-content>
                  <div class="stat-icon">
                    <ion-icon name="checkmark-circle-outline"></ion-icon>
                  </div>
                  <div class="stat-info">
                    <h3>{{ getAppointmentsByStatus('completed').length }}</h3>
                    <p>Completadas</p>
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>
            
            <ion-col size="6" size-md="3">
              <ion-card class="stat-card revenue">
                <ion-card-content>
                  <div class="stat-icon">
                    <ion-icon name="calendar-outline"></ion-icon>
                  </div>
                  <div class="stat-info">
                    <h3>\${{ getTotalRevenue() | number:'1.0-0' }}</h3>
                    <p>Ingresos Hoy</p>
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <!-- Date Selector -->
        <ion-card class="date-selector">
          <ion-card-header>
            <ion-card-title>Seleccionar Fecha</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-datetime 
              [(ngModel)]="selectedDate"
              (ionChange)="onDateChange()"
              presentation="date"
              [showDefaultButtons]="true">
            </ion-datetime>
          </ion-card-content>
        </ion-card>

        <!-- Filter Tabs -->
        <ion-segment [(ngModel)]="selectedFilter" (ionChange)="filterAppointments()">
          <ion-segment-button value="all">
            <ion-label>Todas</ion-label>
          </ion-segment-button>
          <ion-segment-button value="confirmed">
            <ion-label>Confirmadas</ion-label>
          </ion-segment-button>
          <ion-segment-button value="pending">
            <ion-label>Pendientes</ion-label>
          </ion-segment-button>
          <ion-segment-button value="completed">
            <ion-label>Completadas</ion-label>
          </ion-segment-button>
        </ion-segment>

        <!-- Appointments List -->
        <div class="appointments-section">
          <div class="section-header">
            <h2>Citas del Día</h2>
            <ion-chip class="appointments-count">
              {{ filteredAppointments.length }} citas
            </ion-chip>
          </div>

          <div *ngIf="filteredAppointments.length === 0" class="empty-state">
            <ion-icon name="calendar-outline"></ion-icon>
            <h3>No hay citas programadas</h3>
            <p>Para este día no se han programado citas</p>
            <ion-button (click)="openBookingModal()" fill="outline">
              <ion-icon name="add-outline" slot="start"></ion-icon>
              Programar Cita
            </ion-button>
          </div>

          <ion-list *ngIf="filteredAppointments.length > 0" class="appointments-list">
            <ion-item 
              *ngFor="let appointment of filteredAppointments" 
              class="appointment-item"
              [class.confirmed]="appointment.status === 'confirmed'"
              [class.pending]="appointment.status === 'pending'"
              [class.cancelled]="appointment.status === 'cancelled'"
              [class.completed]="appointment.status === 'completed'"
              (click)="openAppointmentDetail(appointment)">
              
              <ion-avatar slot="start">
                <img [src]="appointment.clientAvatar" [alt]="appointment.clientName">
              </ion-avatar>
              
              <div class="appointment-info">
                <h3>{{ appointment.clientName }}</h3>
                <p class="service-name">{{ appointment.service }}</p>
                <p class="therapist-name">con {{ appointment.therapist }}</p>
                
                <div class="appointment-meta">
                  <div class="time-info">
                    <ion-icon name="time-outline"></ion-icon>
                    <span>{{ appointment.time }} ({{ appointment.duration }}min)</span>
                  </div>
                  <div class="price-info">
                    <span class="price">\${{ appointment.price | number:'1.0-0' }}</span>
                  </div>
                </div>
              </div>
              
              <div slot="end" class="appointment-actions">
                <ion-badge 
                  [color]="getStatusColor(appointment.status)"
                  class="status-badge">
                  {{ getStatusText(appointment.status) }}
                </ion-badge>
                
                <div class="action-buttons" *ngIf="appointment.status === 'pending'">
                  <ion-button 
                    size="small" 
                    fill="clear" 
                    color="success"
                    (click)="confirmAppointment(appointment, $event)">
                    <ion-icon name="checkmark-circle-outline" slot="icon-only"></ion-icon>
                  </ion-button>
                  <ion-button 
                    size="small" 
                    fill="clear" 
                    color="danger"
                    (click)="cancelAppointment(appointment, $event)">
                    <ion-icon name="close-circle-outline" slot="icon-only"></ion-icon>
                  </ion-button>
                </div>
              </div>
            </ion-item>
          </ion-list>
        </div>

        <!-- Therapist Schedule -->
        <ion-card class="therapist-schedule">
          <ion-card-header>
            <ion-card-title>Horarios de Terapeutas</ion-card-title>
            <ion-card-subtitle>Disponibilidad para hoy</ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <ion-accordion-group>
              <ion-accordion *ngFor="let therapist of therapists" value="{{ therapist.id }}">
                <ion-item slot="header" color="light">
                  <ion-avatar slot="start">
                    <img [src]="therapist.avatar" [alt]="therapist.name">
                  </ion-avatar>
                  <ion-label>
                    <h3>{{ therapist.name }}</h3>
                    <p>{{ therapist.specialty }}</p>
                  </ion-label>
                  <ion-badge 
                    slot="end" 
                    [color]="therapist.available ? 'success' : 'medium'">
                    {{ therapist.available ? 'Disponible' : 'Ocupado' }}
                  </ion-badge>
                </ion-item>
                
                <div class="ion-padding" slot="content">
                  <div class="therapist-schedule-grid">
                    <div *ngFor="let slot of therapist.schedule" 
                         class="time-slot"
                         [class.occupied]="slot.occupied"
                         [class.available]="!slot.occupied">
                      <span class="time">{{ slot.time }}</span>
                      <span class="status">{{ slot.occupied ? 'Ocupado' : 'Libre' }}</span>
                    </div>
                  </div>
                </div>
              </ion-accordion>
            </ion-accordion-group>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Floating Action Button -->
      <ion-fab vertical="bottom" horizontal="end">
        <ion-fab-button (click)="openBookingModal()" color="primary">
          <ion-icon name="add-outline"></ion-icon>
        </ion-fab-button>
      </ion-fab>
    </ion-content>
  `,
  styles: [`
    .agenda-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem;
    }

    .stats-grid {
      margin-bottom: 1rem;
    }

    .stat-card {
      --border-radius: 16px;
      margin-bottom: 0;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .stat-card ion-card-content {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-card.confirmed .stat-icon {
      background: var(--ion-color-success-tint);
      color: var(--ion-color-success);
    }

    .stat-card.pending .stat-icon {
      background: var(--ion-color-warning-tint);
      color: var(--ion-color-warning);
    }

    .stat-card.completed .stat-icon {
      background: var(--ion-color-primary-tint);
      color: var(--ion-color-primary);
    }

    .stat-card.revenue .stat-icon {
      background: var(--ion-color-secondary-tint);
      color: var(--ion-color-secondary);
    }

    .stat-info h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0;
      color: var(--ion-color-dark);
    }

    .stat-info p {
      font-size: 0.9rem;
      color: var(--ion-color-medium);
      margin: 0;
    }

    .date-selector {
      --border-radius: 16px;
      margin-bottom: 1rem;
    }

    ion-segment {
      margin-bottom: 2rem;
      --border-radius: 12px;
    }

    .appointments-section {
      margin-bottom: 2rem;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .section-header h2 {
      font-size: 1.3rem;
      font-weight: 600;
      margin: 0;
      color: var(--ion-color-dark);
    }

    .appointments-count {
      --background: var(--ion-color-primary-tint);
      --color: var(--ion-color-primary);
    }

    .empty-state {
      text-align: center;
      padding: 3rem 1rem;
      color: var(--ion-color-medium);
    }

    .empty-state ion-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .empty-state h3 {
      font-size: 1.2rem;
      margin-bottom: 0.5rem;
      color: var(--ion-color-dark);
    }

    .appointments-list {
      --border-radius: 16px;
      border-radius: 16px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .appointment-item {
      --padding-start: 1rem;
      --padding-end: 1rem;
      --min-height: 80px;
      margin-bottom: 8px;
      border-radius: 12px;
      border-left: 4px solid transparent;
    }

    .appointment-item.confirmed {
      border-left-color: var(--ion-color-success);
    }

    .appointment-item.pending {
      border-left-color: var(--ion-color-warning);
    }

    .appointment-item.cancelled {
      border-left-color: var(--ion-color-danger);
    }

    .appointment-item.completed {
      border-left-color: var(--ion-color-primary);
    }

    .appointment-info {
      flex: 1;
    }

    .appointment-info h3 {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 0.25rem;
      color: var(--ion-color-dark);
    }

    .service-name {
      font-size: 0.95rem;
      color: var(--ion-color-primary);
      font-weight: 500;
      margin-bottom: 0.25rem;
    }

    .therapist-name {
      font-size: 0.85rem;
      color: var(--ion-color-medium);
      margin-bottom: 0.5rem;
    }

    .appointment-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .time-info {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.85rem;
      color: var(--ion-color-medium);
    }

    .price-info .price {
      font-size: 1rem;
      font-weight: 600;
      color: var(--ion-color-success);
    }

    .appointment-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.5rem;
    }

    .status-badge {
      font-size: 0.75rem;
      font-weight: 500;
    }

    .action-buttons {
      display: flex;
      gap: 0.25rem;
    }

    .therapist-schedule {
      --border-radius: 16px;
      margin-bottom: 2rem;
    }

    .therapist-schedule-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 0.5rem;
      margin-top: 1rem;
    }

    .time-slot {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--ion-color-light);
    }

    .time-slot.available {
      background: var(--ion-color-success-tint);
      border-color: var(--ion-color-success);
    }

    .time-slot.occupied {
      background: var(--ion-color-light);
      border-color: var(--ion-color-medium);
    }

    .time-slot .time {
      font-weight: 600;
      font-size: 0.9rem;
    }

    .time-slot .status {
      font-size: 0.75rem;
      color: var(--ion-color-medium);
    }

    ion-fab-button {
      --box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    }

    @media (max-width: 768px) {
      .agenda-container {
        padding: 0.5rem;
      }
      
      .section-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }
      
      .appointment-meta {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.25rem;
      }
      
      .therapist-schedule-grid {
        grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
      }
    }
  `]
})
export class AgendaPage implements OnInit {
  private router = inject(Router);
  
  selectedDate = new Date().toISOString();
  selectedFilter = 'all';
  
  appointments: Appointment[] = [
    {
      id: '1',
      clientName: 'María González',
      clientAvatar: 'https://i.pravatar.cc/100?img=1',
      service: 'Masaje Relajante Completo',
      therapist: 'Ana Martínez',
      date: new Date().toISOString().split('T')[0],
      time: '09:00',
      duration: 90,
      status: 'confirmed',
      price: 120000,
      notes: 'Cliente regular, prefiere presión media'
    },
    {
      id: '2',
      clientName: 'Carlos Ramírez',
      clientAvatar: 'https://i.pravatar.cc/100?img=3',
      service: 'Masaje Terapéutico Espalda',
      therapist: 'Laura Silva',
      date: new Date().toISOString().split('T')[0],
      time: '10:30',
      duration: 60,
      status: 'pending',
      price: 85000,
      notes: 'Dolor cervical por trabajo de oficina'
    },
    {
      id: '3',
      clientName: 'Sofia Herrera',
      clientAvatar: 'https://i.pravatar.cc/100?img=5',
      service: 'Facial Anti-edad Premium',
      therapist: 'Carmen López',
      date: new Date().toISOString().split('T')[0],
      time: '14:00',
      duration: 75,
      status: 'confirmed',
      price: 150000
    },
    {
      id: '4',
      clientName: 'Miguel Torres',
      clientAvatar: 'https://i.pravatar.cc/100?img=7',
      service: 'Masaje Deportivo',
      therapist: 'Ricardo Mendoza',
      date: new Date().toISOString().split('T')[0],
      time: '16:00',
      duration: 60,
      status: 'completed',
      price: 95000,
      notes: 'Preparación para maratón'
    }
  ];

  therapists = [
    {
      id: '1',
      name: 'Ana Martínez',
      specialty: 'Masajes Relajantes',
      avatar: 'https://i.pravatar.cc/100?img=9',
      available: true,
      schedule: [
        { time: '09:00', occupied: true },
        { time: '10:30', occupied: false },
        { time: '12:00', occupied: false },
        { time: '14:00', occupied: false },
        { time: '15:30', occupied: false },
        { time: '17:00', occupied: false }
      ]
    },
    {
      id: '2',
      name: 'Laura Silva',
      specialty: 'Terapia Muscular',
      avatar: 'https://i.pravatar.cc/100?img=11',
      available: true,
      schedule: [
        { time: '09:00', occupied: false },
        { time: '10:30', occupied: true },
        { time: '12:00', occupied: false },
        { time: '14:00', occupied: false },
        { time: '15:30', occupied: false },
        { time: '17:00', occupied: true }
      ]
    },
    {
      id: '3',
      name: 'Carmen López',
      specialty: 'Tratamientos Faciales',
      avatar: 'https://i.pravatar.cc/100?img=13',
      available: false,
      schedule: [
        { time: '09:00', occupied: true },
        { time: '10:30', occupied: true },
        { time: '12:00', occupied: true },
        { time: '14:00', occupied: true },
        { time: '15:30', occupied: false },
        { time: '17:00', occupied: false }
      ]
    }
  ];
  
  filteredAppointments: Appointment[] = [];

  constructor() {
    addIcons({ 
      calendarOutline, 
      timeOutline, 
      personOutline, 
      addOutline, 
      checkmarkCircleOutline,
      alertCircleOutline,
      closeCircleOutline,
      refreshOutline,
      filterOutline
    });
  }

  ngOnInit() {
    this.filteredAppointments = this.appointments;
  }

  onDateChange() {
    // Filter appointments by selected date
    this.filterAppointments();
  }

  filterAppointments() {
    let filtered = this.appointments;
    
    if (this.selectedFilter !== 'all') {
      filtered = filtered.filter(appointment => 
        appointment.status === this.selectedFilter
      );
    }
    
    this.filteredAppointments = filtered;
  }

  getAppointmentsByStatus(status: string) {
    return this.appointments.filter(appointment => appointment.status === status);
  }

  getTotalRevenue() {
    return this.appointments
      .filter(appointment => appointment.status === 'completed')
      .reduce((total, appointment) => total + appointment.price, 0);
  }

  getStatusColor(status: string) {
    switch (status) {
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'danger';
      case 'completed': return 'primary';
      default: return 'medium';
    }
  }

  getStatusText(status: string) {
    switch (status) {
      case 'confirmed': return 'Confirmada';
      case 'pending': return 'Pendiente';
      case 'cancelled': return 'Cancelada';
      case 'completed': return 'Completada';
      default: return 'Desconocido';
    }
  }

  refreshAgenda() {
    // Simulate refresh
    console.log('Refreshing agenda...');
  }

  openBookingModal() {
    this.router.navigate(['/agenda/book-appointment']);
  }

  openAppointmentDetail(appointment: Appointment) {
    this.router.navigate(['/agenda/booking-detail', appointment.id]);
  }

  confirmAppointment(appointment: Appointment, event: Event) {
    event.stopPropagation();
    appointment.status = 'confirmed';
    console.log('Appointment confirmed:', appointment.id);
  }

  cancelAppointment(appointment: Appointment, event: Event) {
    event.stopPropagation();
    appointment.status = 'cancelled';
    console.log('Appointment cancelled:', appointment.id);
  }
}
