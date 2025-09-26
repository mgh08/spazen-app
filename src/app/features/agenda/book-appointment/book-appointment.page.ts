import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonDatetime,
  IonButton,
  IonIcon,
  IonInput,
  IonRadioGroup,
  IonRadio,
  IonToast
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  calendarOutline, 
  timeOutline, 
  personOutline, 
  checkmarkCircleOutline 
} from 'ionicons/icons';

interface Service {
  id: string;
  name: string;
  duration: number;
  price: number;
}

interface Therapist {
  id: string;
  name: string;
  specialties: string[];
}

@Component({
  selector: 'app-book-appointment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonDatetime,
    IonButton,
    IonIcon,
    IonInput,
    IonRadioGroup,
    IonRadio,
    IonToast
  ],
  templateUrl: './book-appointment.page.html',
  styleUrls: ['./book-appointment.page.scss']
})
export class BookAppointmentPage {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  
  bookingForm: FormGroup;
  showToast = false;
  toastMessage = '';
  toastColor = 'success';
  
  minDate = new Date().toISOString();
  maxDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(); // 30 days from now
  
  services: Service[] = [
    { id: '1', name: 'Masaje Sueco Relajante', duration: 60, price: 80000 },
    { id: '2', name: 'Masaje de Tejido Profundo', duration: 75, price: 95000 },
    { id: '3', name: 'Masaje con Piedras Calientes', duration: 90, price: 110000 },
    { id: '4', name: 'Facial Premium', duration: 60, price: 85000 },
    { id: '5', name: 'Aromaterapia', duration: 45, price: 70000 },
    { id: '6', name: 'Masaje en Pareja', duration: 90, price: 150000 }
  ];
  
  therapists: Therapist[] = [
    { id: '1', name: 'María García', specialties: ['Masajes Relajantes', 'Aromaterapia'] },
    { id: '2', name: 'Carlos Mendoza', specialties: ['Tejido Profundo', 'Deportivo'] },
    { id: '3', name: 'Ana Rodríguez', specialties: ['Piedras Calientes', 'Faciales'] }
  ];
  
  availableTimeSlots = [
    '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'
  ];
  
  selectedService: Service | null = null;

  constructor() {
    addIcons({ 
      calendarOutline, 
      timeOutline, 
      personOutline, 
      checkmarkCircleOutline 
    });

    this.bookingForm = this.formBuilder.group({
      serviceId: ['', Validators.required],
      therapistId: ['', Validators.required],
      date: [new Date().toISOString(), Validators.required],
      time: ['', Validators.required],
      clientName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      notes: ['']
    });
  }

  onServiceChange() {
    const serviceId = this.bookingForm.get('serviceId')?.value;
    this.selectedService = this.services.find(s => s.id === serviceId) || null;
  }

  getSelectedTherapist(): Therapist | undefined {
    const therapistId = this.bookingForm.get('therapistId')?.value;
    return this.therapists.find(t => t.id === therapistId);
  }

  onSubmit() {
    if (this.bookingForm.valid) {
      console.log('Booking data:', this.bookingForm.value);
      
      // Simulate booking creation
      this.showSuccessToast('¡Reserva confirmada! Te contactaremos pronto.');
      
      // Navigate back to agenda after 2 seconds
      setTimeout(() => {
        this.router.navigate(['/agenda']);
      }, 2000);
    } else {
      this.showErrorToast('Por favor completa todos los campos requeridos');
    }
  }

  private showSuccessToast(message: string) {
    this.toastMessage = message;
    this.toastColor = 'success';
    this.showToast = true;
  }

  private showErrorToast(message: string) {
    this.toastMessage = message;
    this.toastColor = 'danger';
    this.showToast = true;
  }
}
