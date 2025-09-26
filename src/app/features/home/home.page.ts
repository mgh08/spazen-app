import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  personOutline, 
  sparklesOutline, 
  calendarOutline, 
  flowerOutline, 
  imagesOutline, 
  timeOutline, 
  star 
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonIcon
  ],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-title>SpaZen</ion-title>
        <ion-button slot="end" fill="clear" (click)="navigateToLogin()">
          <ion-icon name="person-outline" slot="icon-only"></ion-icon>
        </ion-button>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true">
      <div class="home-container">
        <!-- Hero Section -->
        <div class="hero-section">
          <div class="hero-content">
            <div class="hero-text">
              <h1>Bienvenido a <span class="brand">SpaZen</span></h1>
              <p>Tu oasis de tranquilidad y bienestar</p>
              <div class="hero-stats">
                <div class="stat">
                  <strong>500+</strong>
                  <span>Clientes Felices</span>
                </div>
                <div class="stat">
                  <strong>15+</strong>
                  <span>Tratamientos</span>
                </div>
                <div class="stat">
                  <strong>5★</strong>
                  <span>Calificación</span>
                </div>
              </div>
            </div>
            <div class="hero-image">
              <img src="https://picsum.photos/350/250?random=100" alt="SpaZen Relaxation" />
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <ion-button 
            (click)="navigateToServices()" 
            expand="block" 
            size="large"
            class="primary-cta">
            <ion-icon name="sparkles-outline" slot="start"></ion-icon>
            Explorar Servicios
          </ion-button>
          
          <ion-button 
            (click)="navigateToBooking()" 
            expand="block" 
            fill="outline" 
            size="large"
            class="secondary-cta">
            <ion-icon name="calendar-outline" slot="start"></ion-icon>
            Reservar Ahora
          </ion-button>
        </div>

        <!-- Features Section -->
        <div class="features-section">
          <h2>¿Por qué elegir SpaZen?</h2>
          
          <div class="features-grid">
            <ion-card (click)="navigateToServices()" class="feature-card services-card">
              <div class="card-icon">
                <ion-icon name="flower-outline"></ion-icon>
              </div>
              <ion-card-header>
                <ion-card-title>Tratamientos Premium</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p>Masajes terapéuticos, relajantes y faciales con productos orgánicos</p>
                <div class="card-features">
                  <span class="feature-tag">6 Servicios</span>
                  <span class="feature-tag">Desde $75,000</span>
                </div>
              </ion-card-content>
            </ion-card>

            <ion-card (click)="navigateToGallery()" class="feature-card gallery-card">
              <div class="card-icon">
                <ion-icon name="images-outline"></ion-icon>
              </div>
              <ion-card-header>
                <ion-card-title>Instalaciones Modernas</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p>Espacios diseñados para tu comodidad y relajación total</p>
                <div class="card-features">
                  <span class="feature-tag">8 Ambientes</span>
                  <span class="feature-tag">HD Photos</span>
                </div>
              </ion-card-content>
            </ion-card>

            <ion-card (click)="navigateToBooking()" class="feature-card booking-card">
              <div class="card-icon">
                <ion-icon name="time-outline"></ion-icon>
              </div>
              <ion-card-header>
                <ion-card-title>Reservas Flexibles</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p>Agenda fácil y rápida con terapeutas especializados</p>
                <div class="card-features">
                  <span class="feature-tag">3 Terapeutas</span>
                  <span class="feature-tag">Horarios flexibles</span>
                </div>
              </ion-card-content>
            </ion-card>
          </div>
        </div>

        <!-- Testimonials -->
        <div class="testimonials-section">
          <h2>Lo que dicen nuestros clientes</h2>
          <div class="testimonials-grid">
            <div class="testimonial">
              <div class="testimonial-rating">
                <ion-icon name="star" color="warning"></ion-icon>
                <ion-icon name="star" color="warning"></ion-icon>
                <ion-icon name="star" color="warning"></ion-icon>
                <ion-icon name="star" color="warning"></ion-icon>
                <ion-icon name="star" color="warning"></ion-icon>
              </div>
              <p>"Una experiencia increíble, el masaje relajante me ayudó mucho con el estrés del trabajo."</p>
              <div class="testimonial-author">
                <img src="https://i.pravatar.cc/60?img=15" alt="María" />
                <div>
                  <strong>María González</strong>
                  <span>Cliente frecuente</span>
                </div>
              </div>
            </div>

            <div class="testimonial">
              <div class="testimonial-rating">
                <ion-icon name="star" color="warning"></ion-icon>
                <ion-icon name="star" color="warning"></ion-icon>
                <ion-icon name="star" color="warning"></ion-icon>
                <ion-icon name="star" color="warning"></ion-icon>
                <ion-icon name="star" color="warning"></ion-icon>
              </div>
              <p>"El facial anti-edad superó mis expectativas. Mi piel se ve radiante."</p>
              <div class="testimonial-author">
                <img src="https://i.pravatar.cc/60?img=17" alt="Sofia" />
                <div>
                  <strong>Sofia Herrera</strong>
                  <span>Primera vez</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- CTA Section -->
        <div class="cta-section">
          <h2>¿Listo para relajarte?</h2>
          <p>Reserva tu cita y déjanos cuidar de tu bienestar</p>
          <ion-button 
            (click)="navigateToBooking()" 
            expand="block" 
            size="large"
            class="cta-button">
            <ion-icon name="calendar-outline" slot="start"></ion-icon>
            Reservar Mi Cita
          </ion-button>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .home-container {
      padding: 0;
      background: linear-gradient(135deg, #fafafa 0%, #f0f8ff 100%);
    }

    .hero-section {
      background: var(--spazen-gradient-ocean);
      color: white;
      padding: 2rem 1rem;
      border-radius: 0 0 30px 30px;
      margin-bottom: 2rem;
    }

    .hero-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      align-items: center;
    }

    .hero-text h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
      line-height: 1.2;
    }

    .brand {
      color: var(--spazen-cream);
    }

    .hero-text p {
      font-size: 1.2rem;
      opacity: 0.9;
      margin-bottom: 2rem;
    }

    .hero-stats {
      display: flex;
      gap: 2rem;
      margin-top: 2rem;
    }

    .stat {
      text-align: center;
    }

    .stat strong {
      display: block;
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--spazen-cream);
    }

    .stat span {
      font-size: 0.9rem;
      opacity: 0.8;
    }

    .hero-image {
      text-align: center;
    }

    .hero-image img {
      width: 100%;
      max-width: 350px;
      border-radius: 20px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    }

    .quick-actions {
      padding: 0 1rem;
      max-width: 500px;
      margin: 0 auto 3rem auto;
      display: flex;
      gap: 1rem;
    }

    .primary-cta {
      --border-radius: 16px;
      --padding-top: 16px;
      --padding-bottom: 16px;
      font-weight: 600;
      flex: 1;
    }

    .secondary-cta {
      --border-radius: 16px;
      --padding-top: 16px;
      --padding-bottom: 16px;
      font-weight: 600;
      flex: 1;
    }

    .features-section {
      padding: 0 1rem 2rem 1rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .features-section h2 {
      text-align: center;
      font-size: 2rem;
      font-weight: 700;
      color: var(--spazen-ocean-deep);
      margin-bottom: 2rem;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .feature-card {
      --border-radius: 20px;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      cursor: pointer;
      overflow: hidden;
      position: relative;
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
    }

    .card-icon {
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 50px;
      height: 50px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .services-card .card-icon {
      background: var(--spazen-gradient-warm);
      color: var(--spazen-ocean-deep);
    }

    .gallery-card .card-icon {
      background: linear-gradient(135deg, var(--spazen-turquoise), var(--spazen-ocean-deep));
      color: white;
    }

    .booking-card .card-icon {
      background: var(--spazen-gradient-sunset);
      color: white;
    }

    .feature-card ion-card-header {
      padding-top: 1.5rem;
      padding-right: 4rem;
    }

    .feature-card ion-card-title {
      font-size: 1.3rem;
      font-weight: 600;
      color: var(--spazen-ocean-deep);
    }

    .feature-card p {
      color: var(--ion-color-medium);
      line-height: 1.5;
      margin-bottom: 1rem;
    }

    .card-features {
      display: flex;
      gap: 0.5rem;
    }

    .feature-tag {
      background: var(--ion-color-light);
      color: var(--spazen-ocean-deep);
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    .testimonials-section {
      background: var(--spazen-gradient-warm);
      padding: 3rem 1rem;
      margin: 3rem 0;
    }

    .testimonials-section h2 {
      text-align: center;
      font-size: 2rem;
      font-weight: 700;
      color: var(--spazen-ocean-deep);
      margin-bottom: 2rem;
    }

    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }

    .testimonial {
      background: white;
      padding: 2rem;
      border-radius: 20px;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }

    .testimonial-rating {
      display: flex;
      gap: 0.25rem;
      margin-bottom: 1rem;
    }

    .testimonial p {
      font-style: italic;
      color: var(--ion-color-dark);
      margin-bottom: 1.5rem;
      line-height: 1.6;
    }

    .testimonial-author {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .testimonial-author img {
      width: 50px;
      height: 50px;
      border-radius: 50%;
    }

    .testimonial-author strong {
      display: block;
      color: var(--spazen-ocean-deep);
      font-weight: 600;
    }

    .testimonial-author span {
      color: var(--ion-color-medium);
      font-size: 0.9rem;
    }

    .cta-section {
      text-align: center;
      padding: 3rem 1rem;
      background: var(--spazen-gradient-ocean);
      color: white;
      border-radius: 30px 30px 0 0;
    }

    .cta-section h2 {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .cta-section p {
      font-size: 1.1rem;
      opacity: 0.9;
      margin-bottom: 2rem;
    }

    .cta-button {
      --border-radius: 16px;
      --padding-top: 16px;
      --padding-bottom: 16px;
      font-weight: 600;
      max-width: 300px;
      margin: 0 auto;
      --background: rgba(255, 255, 255, 0.2);
      --color: white;
      backdrop-filter: blur(10px);
    }

    @media (max-width: 768px) {
      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
      }
      
      .hero-text h1 {
        font-size: 2rem;
      }
      
      .hero-stats {
        justify-content: center;
        gap: 1rem;
      }
      
      .quick-actions {
        flex-direction: column;
      }
      
      .features-grid {
        grid-template-columns: 1fr;
      }
      
      .testimonials-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomePage {
  private router = inject(Router);
  
  constructor() {
    addIcons({
      personOutline,
      sparklesOutline,
      calendarOutline,
      flowerOutline,
      imagesOutline,
      timeOutline,
      star
    });
  }
  
  navigateToServices() {
    console.log('Navegando a servicios...');
    this.router.navigate(['/catalog']);
  }
  
  navigateToGallery() {
    console.log('Navegando a galería...');
    this.router.navigate(['/photos']);
  }
  
  navigateToBooking() {
    console.log('Navegando a reservar cita...');
    this.router.navigate(['/agenda']);
  }
  
  navigateToLogin() {
    console.log('Navegando a login...');
    this.router.navigate(['/auth/login']);
  }
}