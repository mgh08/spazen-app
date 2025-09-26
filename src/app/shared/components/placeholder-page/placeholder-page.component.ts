import { Component, Input } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-placeholder-page',
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, RouterLink],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>{{ title }}</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="container">
        <h2>{{ title }}</h2>
        <p>Esta página está en construcción</p>
        <p>{{ description }}</p>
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
      margin-bottom: 1rem;
      color: var(--ion-color-primary);
    }

    p {
      margin-bottom: 1rem;
      color: var(--ion-color-medium);
    }
  `]
})
export class PlaceholderPageComponent {
  @Input() title = 'Página';
  @Input() description = 'Funcionalidad por implementar';
}