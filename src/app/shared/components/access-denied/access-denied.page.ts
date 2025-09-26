import { Component } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-access-denied',
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, RouterLink],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title></ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="container">
        <h2>Acceso Denegado</h2>
        <p>No tienes permisos para acceder a esta página</p>
        <ion-button routerLink="/home" fill="outline">
          Volver al Inicio
        </ion-button>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 2rem;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
    }
    h2 {
      color: var(--ion-color-primary);
      margin-bottom: 1rem;
    }
    p {
      color: var(--ion-color-medium);
      margin-bottom: 2rem;
    }
  `]
})
export class AccessDeniedPage {}
