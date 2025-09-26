import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardContent, 
  IonCardHeader, 
  IonCardTitle,
  IonButton,
  IonIcon,
  IonChip,
  IonLabel,
  IonSearchbar,
  IonGrid,
  IonRow,
  IonCol,
  IonBadge,
  IonButtons,
  IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { timeOutline, pricetagOutline, personOutline, locationOutline, starOutline, heartOutline } from 'ionicons/icons';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  category: string;
  image: string;
  benefits: string[];
  rating: number;
  therapist: string;
  popular: boolean;
}

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonButton,
    IonIcon,
    IonChip,
    IonLabel,
    IonSearchbar,
    IonGrid,
    IonRow,
    IonCol,
    IonBadge,
    IonButtons,
    IonBackButton
  ],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Catálogo de Servicios</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="catalog-container">
        <!-- Hero Section -->
        <div class="hero-section">
          <h1>Descubre Nuestros Tratamientos</h1>
          <p>Experimenta la relajación y bienestar que tu cuerpo necesita</p>
        </div>

        <!-- Search Bar -->
        <ion-searchbar 
          [(ngModel)]="searchTerm" 
          (ionInput)="filterServices()"
          placeholder="Buscar tratamientos..."
          show-clear-button="focus"
          class="custom-searchbar">
        </ion-searchbar>

        <!-- Category Filters -->
        <div class="category-filters">
          <ion-chip 
            *ngFor="let category of categories" 
            [class.active]="selectedCategory === category"
            (click)="filterByCategory(category)">
            <ion-label>{{ category }}</ion-label>
          </ion-chip>
        </div>

        <!-- Services Grid -->
        <ion-grid>
          <ion-row>
            <ion-col size="12" size-md="6" size-lg="4" *ngFor="let service of filteredServices">
              <ion-card class="service-card" (click)="viewServiceDetail(service.id)">
                <div class="card-image">
                  <img [src]="service.image" [alt]="service.name">
                  <ion-badge *ngIf="service.popular" color="warning" class="popular-badge">
                    <ion-icon name="star-outline"></ion-icon>
                    Popular
                  </ion-badge>
                  <ion-button fill="clear" size="small" class="favorite-btn">
                    <ion-icon name="heart-outline" slot="icon-only"></ion-icon>
                  </ion-button>
                </div>
                
                <ion-card-header>
                  <div class="card-header-content">
                    <ion-card-title>{{ service.name }}</ion-card-title>
                    <div class="rating">
                      <ion-icon name="star-outline"></ion-icon>
                      <span>{{ service.rating }}</span>
                    </div>
                  </div>
                  <ion-chip color="primary" class="category-chip">
                    <ion-label>{{ service.category }}</ion-label>
                  </ion-chip>
                </ion-card-header>

                <ion-card-content>
                  <p class="service-description">{{ service.description }}</p>
                  
                  <div class="service-details">
                    <div class="detail-item">
                      <ion-icon name="time-outline"></ion-icon>
                      <span>{{ service.duration }} min</span>
                    </div>
                    <div class="detail-item">
                      <ion-icon name="person-outline"></ion-icon>
                      <span>{{ service.therapist }}</span>
                    </div>
                  </div>

                  <div class="benefits">
                    <ion-chip *ngFor="let benefit of service.benefits.slice(0, 2)" color="light" class="benefit-chip">
                      <ion-label>{{ benefit }}</ion-label>
                    </ion-chip>
                  </div>

                  <div class="price-section">
                    <div class="price">
                      <span class="currency">$</span>
                      <span class="amount">{{ service.price | number:'1.0-0' }}</span>
                      <span class="period">COP</span>
                    </div>
                    <ion-button expand="block" color="primary" class="book-button">
                      Reservar Ahora
                    </ion-button>
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <!-- Empty State -->
        <div *ngIf="filteredServices.length === 0" class="empty-state">
          <ion-icon name="search-outline" size="large"></ion-icon>
          <h3>No se encontraron servicios</h3>
          <p>Intenta con otros términos de búsqueda o categorías</p>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .catalog-container {
      padding: 1rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .hero-section {
      text-align: center;
      padding: 2rem 0;
      background: linear-gradient(135deg, var(--ion-color-primary-tint), var(--ion-color-secondary-tint));
      border-radius: 16px;
      margin-bottom: 2rem;
      color: white;
    }

    .hero-section h1 {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }

    .hero-section p {
      font-size: 1.1rem;
      opacity: 0.9;
    }

    .custom-searchbar {
      margin: 1rem 0;
      --border-radius: 12px;
      --box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .category-filters {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 2rem;
      overflow-x: auto;
      padding: 0.5rem 0;
    }

    .category-filters ion-chip {
      --border-radius: 20px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .category-filters ion-chip.active {
      --background: var(--ion-color-primary);
      --color: white;
    }

    .service-card {
      margin-bottom: 1rem;
      --border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      cursor: pointer;
      height: 100%;
    }

    .service-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }

    .card-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .service-card:hover .card-image img {
      transform: scale(1.05);
    }

    .popular-badge {
      position: absolute;
      top: 12px;
      left: 12px;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .favorite-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 2;
      --background: rgba(255, 255, 255, 0.9);
      --border-radius: 50%;
    }

    .card-header-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 0.5rem;
    }

    .rating {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--ion-color-warning);
      font-weight: 600;
    }

    .category-chip {
      --border-radius: 12px;
      height: 24px;
    }

    .service-description {
      color: var(--ion-color-medium);
      line-height: 1.5;
      margin-bottom: 1rem;
    }

    .service-details {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--ion-color-medium);
      font-size: 0.9rem;
    }

    .benefits {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }

    .benefit-chip {
      --border-radius: 12px;
      height: 28px;
    }

    .price-section {
      border-top: 1px solid var(--ion-color-light);
      padding-top: 1rem;
    }

    .price {
      display: flex;
      align-items: baseline;
      justify-content: center;
      margin-bottom: 1rem;
    }

    .currency {
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--ion-color-primary);
    }

    .amount {
      font-size: 2rem;
      font-weight: 700;
      color: var(--ion-color-primary);
      margin: 0 4px;
    }

    .period {
      font-size: 1rem;
      color: var(--ion-color-medium);
    }

    .book-button {
      --border-radius: 12px;
      font-weight: 600;
    }

    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      color: var(--ion-color-medium);
    }

    .empty-state ion-icon {
      margin-bottom: 1rem;
      opacity: 0.6;
    }

    @media (max-width: 768px) {
      .catalog-container {
        padding: 0.5rem;
      }
      
      .hero-section {
        padding: 1.5rem 1rem;
      }
      
      .hero-section h1 {
        font-size: 1.6rem;
      }
    }
  `]
})
export class CatalogPage implements OnInit {
  private router = inject(Router);
  
  searchTerm = '';
  selectedCategory = 'Todos';
  
  categories = ['Todos', 'Relajantes', 'Terapéuticos', 'Faciales', 'Corporales', 'Parejas'];
  
  services: Service[] = [
    {
      id: '1',
      name: 'Masaje Sueco Relajante',
      description: 'Masaje clásico con movimientos suaves y largos que libera tensiones y mejora la circulación sanguínea.',
      price: 80000,
      duration: 60,
      category: 'Relajantes',
      image: 'assets/images/masaje-sueco.svg',
      benefits: ['Reduce estrés', 'Mejora circulación', 'Relaja músculos'],
      rating: 4.8,
      therapist: 'María García',
      popular: true
    },
    {
      id: '2',
      name: 'Masaje de Tejido Profundo',
      description: 'Técnica intensa que trabaja las capas profundas del músculo para aliviar tensiones crónicas.',
      price: 95000,
      duration: 75,
      category: 'Terapéuticos',
      image: 'assets/images/tejido-profundo.svg',
      benefits: ['Alivia dolor', 'Mejora postura', 'Libera nudos'],
      rating: 4.9,
      therapist: 'Carlos Mendoza',
      popular: true
    },
    {
      id: '3',
      name: 'Masaje con Piedras Calientes',
      description: 'Relajación profunda usando piedras volcánicas calientes que liberan tensión y mejoran el flujo energético.',
      price: 110000,
      duration: 90,
      category: 'Relajantes',
      image: 'assets/images/piedras-calientes.svg',
      benefits: ['Calor terapéutico', 'Relaja profundamente', 'Equilibra energía'],
      rating: 4.7,
      therapist: 'Ana Rodríguez',
      popular: false
    },
    {
      id: '4',
      name: 'Facial Hidratante Premium',
      description: 'Tratamiento facial completo con productos naturales que hidrata, nutre y revitaliza tu piel.',
      price: 75000,
      duration: 60,
      category: 'Faciales',
      image: 'assets/images/facial-premium.svg',
      benefits: ['Hidrata piel', 'Combate arrugas', 'Brillo natural'],
      rating: 4.6,
      therapist: 'Laura Sánchez',
      popular: false
    },
    {
      id: '5',
      name: 'Masaje Aromaterapia',
      description: 'Combina masaje relajante con aceites esenciales naturales para una experiencia sensorial única.',
      price: 85000,
      duration: 70,
      category: 'Relajantes',
      image: 'assets/images/aromaterapia.svg',
      benefits: ['Aromas terapéuticos', 'Reduce ansiedad', 'Mejora humor'],
      rating: 4.8,
      therapist: 'Patricia Torres',
      popular: true
    },
    {
      id: '6',
      name: 'Masaje para Parejas',
      description: 'Experiencia romántica diseñada para parejas en una sala privada con ambiente especial.',
      price: 160000,
      duration: 90,
      category: 'Parejas',
      image: 'assets/images/masaje-parejas.svg',
      benefits: ['Experiencia romántica', 'Sala privada', 'Ambiente especial'],
      rating: 4.9,
      therapist: 'Equipo Especializado',
      popular: true
    }
  ];
  
  filteredServices: Service[] = [];

  constructor() {
    addIcons({ timeOutline, pricetagOutline, personOutline, locationOutline, starOutline, heartOutline });
  }

  ngOnInit() {
    this.filteredServices = this.services;
  }

  filterServices() {
    this.filteredServices = this.services.filter(service =>
      service.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      service.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    
    if (this.selectedCategory !== 'Todos') {
      this.filteredServices = this.filteredServices.filter(service =>
        service.category === this.selectedCategory
      );
    }
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    this.filterServices();
  }

  viewServiceDetail(serviceId: string) {
    this.router.navigate(['/catalog', serviceId]);
  }
}