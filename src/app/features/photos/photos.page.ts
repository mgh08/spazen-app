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
  IonCardContent,
  IonButton,
  IonIcon,
  IonBadge,
  IonChip,
  IonLabel,
  IonSegment,
  IonSegmentButton,
  IonImg
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { eyeOutline, downloadOutline, lockClosedOutline, starOutline, heartOutline, shareOutline } from 'ionicons/icons';

interface Photo {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  isPremium: boolean;
  price?: number;
  tags: string[];
  likes: number;
  views: number;
}

@Component({
  selector: 'app-photos',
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
    IonCardContent,
    IonButton,
    IonIcon,
    IonBadge,
    IonChip,
    IonLabel,
    IonSegment,
    IonSegmentButton,
    IonImg
  ],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Galería SpaZen</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="gallery-container">
        <!-- Hero Section -->
        <div class="hero-section">
          <h1>Explora Nuestras Instalaciones</h1>
          <p>Descubre el ambiente de relajación y tranquilidad que te espera</p>
        </div>

        <!-- Category Filter -->
        <ion-segment [(ngModel)]="selectedCategory" (ionChange)="filterByCategory()">
          <ion-segment-button value="all">
            <ion-label>Todas</ion-label>
          </ion-segment-button>
          <ion-segment-button value="spa">
            <ion-label>Spa</ion-label>
          </ion-segment-button>
          <ion-segment-button value="rooms">
            <ion-label>Salas</ion-label>
          </ion-segment-button>
          <ion-segment-button value="treatments">
            <ion-label>Tratamientos</ion-label>
          </ion-segment-button>
          <ion-segment-button value="facilities">
            <ion-label>Instalaciones</ion-label>
          </ion-segment-button>
        </ion-segment>

        <!-- Photo Grid -->
        <ion-grid class="photo-grid">
          <ion-row>
            <ion-col 
              *ngFor="let photo of filteredPhotos" 
              size="12" 
              size-sm="6" 
              size-md="4" 
              size-lg="3">
              
              <ion-card class="photo-card" (click)="openPhotoDetail(photo)">
                <div class="image-container">
                  <ion-img [src]="photo.imageUrl" [alt]="photo.title"></ion-img>
                  
                  <!-- Premium Badge -->
                  <ion-badge *ngIf="photo.isPremium" color="warning" class="premium-badge">
                    <ion-icon name="lock-closed-outline"></ion-icon>
                    Premium
                  </ion-badge>
                  
                  <!-- Free Badge -->
                  <ion-badge *ngIf="!photo.isPremium" color="success" class="free-badge">
                    Gratis
                  </ion-badge>
                  
                  <!-- Overlay -->
                  <div class="image-overlay">
                    <div class="overlay-actions">
                      <ion-button fill="clear" size="small" color="light">
                        <ion-icon name="eye-outline" slot="icon-only"></ion-icon>
                      </ion-button>
                      <ion-button fill="clear" size="small" color="light">
                        <ion-icon name="heart-outline" slot="icon-only"></ion-icon>
                      </ion-button>
                      <ion-button fill="clear" size="small" color="light">
                        <ion-icon name="share-outline" slot="icon-only"></ion-icon>
                      </ion-button>
                    </div>
                  </div>
                </div>
                
                <ion-card-content>
                  <h3 class="photo-title">{{ photo.title }}</h3>
                  <p class="photo-description">{{ photo.description }}</p>
                  
                  <!-- Tags -->
                  <div class="photo-tags">
                    <ion-chip *ngFor="let tag of photo.tags.slice(0, 2)" color="light" class="tag-chip">
                      <ion-label>{{ tag }}</ion-label>
                    </ion-chip>
                  </div>
                  
                  <!-- Stats -->
                  <div class="photo-stats">
                    <div class="stat">
                      <ion-icon name="eye-outline"></ion-icon>
                      <span>{{ photo.views }}</span>
                    </div>
                    <div class="stat">
                      <ion-icon name="heart-outline"></ion-icon>
                      <span>{{ photo.likes }}</span>
                    </div>
                  </div>
                  
                  <!-- Action Button -->
                  <ion-button 
                    expand="block" 
                    [color]="photo.isPremium ? 'warning' : 'primary'"
                    class="action-button"
                    (click)="handlePhotoAction(photo, $event)">
                    <ion-icon 
                      [name]="photo.isPremium ? 'lock-closed-outline' : 'eye-outline'" 
                      slot="start">
                    </ion-icon>
                    {{ photo.isPremium ? 'Comprar $' + photo.price : 'Ver Completa' }}
                  </ion-button>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <!-- Premium Section -->
        <div class="premium-section">
          <div class="premium-content">
            <h2>Contenido Premium</h2>
            <p>Accede a nuestra colección exclusiva de imágenes en alta resolución</p>
            <ul class="premium-benefits">
              <li>
                <ion-icon name="star-outline"></ion-icon>
                Imágenes en alta resolución
              </li>
              <li>
                <ion-icon name="star-outline"></ion-icon>
                Acceso ilimitado a todas las galerías
              </li>
              <li>
                <ion-icon name="star-outline"></ion-icon>
                Contenido exclusivo de tratamientos
              </li>
              <li>
                <ion-icon name="star-outline"></ion-icon>
                Descarga sin marca de agua
              </li>
            </ul>
            <ion-button expand="block" color="warning" size="large">
              <ion-icon name="star-outline" slot="start"></ion-icon>
              Obtener Acceso Premium
            </ion-button>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .gallery-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem;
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

    ion-segment {
      margin-bottom: 2rem;
      --border-radius: 12px;
    }

    .photo-grid {
      margin-bottom: 3rem;
    }

    .photo-card {
      margin-bottom: 1rem;
      --border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      cursor: pointer;
      height: 100%;
    }

    .photo-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }

    .image-container {
      position: relative;
      height: 200px;
      overflow: hidden;
      border-radius: 16px 16px 0 0;
    }

    .image-container ion-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .photo-card:hover .image-container ion-img {
      transform: scale(1.05);
    }

    .premium-badge, .free-badge {
      position: absolute;
      top: 12px;
      right: 12px;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .image-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .photo-card:hover .image-overlay {
      opacity: 1;
    }

    .overlay-actions {
      display: flex;
      gap: 1rem;
    }

    .overlay-actions ion-button {
      --border-radius: 50%;
      --padding-start: 12px;
      --padding-end: 12px;
    }

    .photo-title {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--ion-color-dark);
    }

    .photo-description {
      color: var(--ion-color-medium);
      font-size: 0.9rem;
      line-height: 1.4;
      margin-bottom: 1rem;
    }

    .photo-tags {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }

    .tag-chip {
      --border-radius: 12px;
      height: 28px;
    }

    .photo-stats {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
    }

    .stat {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--ion-color-medium);
      font-size: 0.9rem;
    }

    .action-button {
      --border-radius: 12px;
      font-weight: 600;
    }

    .premium-section {
      background: linear-gradient(135deg, var(--ion-color-warning-tint), var(--ion-color-tertiary-tint));
      border-radius: 20px;
      padding: 2rem;
      text-align: center;
      color: white;
      margin-top: 3rem;
    }

    .premium-content h2 {
      font-size: 1.8rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .premium-content p {
      font-size: 1.1rem;
      opacity: 0.9;
      margin-bottom: 2rem;
    }

    .premium-benefits {
      list-style: none;
      padding: 0;
      margin: 0 0 2rem 0;
      text-align: left;
      max-width: 400px;
      margin-left: auto;
      margin-right: auto;
    }

    .premium-benefits li {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 1rem;
      font-size: 1rem;
    }

    .premium-benefits ion-icon {
      color: var(--ion-color-warning);
      flex-shrink: 0;
    }

    @media (max-width: 768px) {
      .gallery-container {
        padding: 0.5rem;
      }
      
      .hero-section {
        padding: 1.5rem 1rem;
      }
      
      .hero-section h1 {
        font-size: 1.6rem;
      }
      
      .premium-section {
        padding: 1.5rem;
      }
      
      .premium-content h2 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class PhotosPage implements OnInit {
  private router = inject(Router);
  
  selectedCategory = 'all';
  
  photos: Photo[] = [
    {
      id: '1',
      title: 'Sala de Masajes Premium',
      description: 'Ambiente sereno con vista al jardín zen y iluminación natural suave.',
      imageUrl: 'assets/images/sala-premium.svg',
      category: 'rooms',
      isPremium: false,
      tags: ['Relajación', 'Naturaleza', 'Zen'],
      likes: 124,
      views: 2340
    },
    {
      id: '2',
      title: 'Tratamiento de Piedras Calientes',
      description: 'Sesión exclusiva de terapia con piedras volcánicas en ambiente controlado.',
      imageUrl: 'assets/images/piedras-calientes.svg',
      category: 'treatments',
      isPremium: true,
      price: 15000,
      tags: ['Premium', 'Terapéutico', 'Exclusivo'],
      likes: 98,
      views: 1820
    },
    {
      id: '3',
      title: 'Área de Relajación',
      description: 'Espacio tranquilo para meditación y preparación antes de los tratamientos.',
      imageUrl: 'assets/images/area-relajacion.svg',
      category: 'facilities',
      isPremium: false,
      tags: ['Meditación', 'Preparación', 'Tranquilo'],
      likes: 156,
      views: 2890
    },
    {
      id: '4',
      title: 'Facial Profesional',
      description: 'Tratamiento facial personalizado con productos orgánicos premium.',
      imageUrl: 'assets/images/facial-premium.svg',
      category: 'treatments',
      isPremium: true,
      price: 12000,
      tags: ['Facial', 'Orgánico', 'Personalizado'],
      likes: 87,
      views: 1560
    },
    {
      id: '5',
      title: 'Jardín Zen Exterior',
      description: 'Espacio exterior con elementos naturales para conectar con la naturaleza.',
      imageUrl: 'assets/images/jardin-zen.svg',
      category: 'facilities',
      isPremium: false,
      tags: ['Exterior', 'Naturaleza', 'Zen'],
      likes: 203,
      views: 3240
    },
    {
      id: '6',
      title: 'Suite para Parejas',
      description: 'Ambiente íntimo y romántico diseñado especialmente para experiencias en pareja.',
      imageUrl: 'assets/images/suite-parejas.svg',
      category: 'rooms',
      isPremium: true,
      price: 25000,
      tags: ['Parejas', 'Romántico', 'Exclusivo'],
      likes: 145,
      views: 2100
    },
    {
      id: '7',
      title: 'Recepción y Lobby',
      description: 'Área de bienvenida con diseño moderno y elementos naturales relajantes.',
      imageUrl: 'assets/images/recepcion-lobby.svg',
      category: 'spa',
      isPremium: false,
      tags: ['Recepción', 'Moderno', 'Bienvenida'],
      likes: 92,
      views: 1680
    },
    {
      id: '8',
      title: 'Aromaterapia Exclusiva',
      description: 'Sesión privada de aromaterapia con aceites esenciales importados.',
      imageUrl: 'assets/images/aromaterapia.svg',
      category: 'treatments',
      isPremium: true,
      price: 18000,
      tags: ['Aromaterapia', 'Privado', 'Exclusivo'],
      likes: 76,
      views: 1340
    }
  ];
  
  filteredPhotos: Photo[] = [];

  constructor() {
    addIcons({ eyeOutline, downloadOutline, lockClosedOutline, starOutline, heartOutline, shareOutline });
  }

  ngOnInit() {
    this.filteredPhotos = this.photos;
  }

  filterByCategory() {
    if (this.selectedCategory === 'all') {
      this.filteredPhotos = this.photos;
    } else {
      this.filteredPhotos = this.photos.filter(photo => 
        photo.category === this.selectedCategory
      );
    }
  }

  openPhotoDetail(photo: Photo) {
    this.router.navigate(['/photos', photo.id]);
  }

  handlePhotoAction(photo: Photo, event: Event) {
    event.stopPropagation();
    
    if (photo.isPremium) {
      // Lógica para comprar acceso
      console.log('Comprar acceso a foto premium:', photo.id);
    } else {
      // Navegar a vista completa
      this.router.navigate(['/photos', photo.id, 'view']);
    }
  }
}
