import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
  IonText,
  IonCheckbox,
  IonGrid,
  IonRow,
  IonCol,
  IonSpinner,
  IonToast
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  eyeOutline, 
  eyeOffOutline, 
  mailOutline, 
  lockClosedOutline,
  personCircleOutline,
  logoGoogle,
  logoFacebook,
  arrowForwardOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonContent, 
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonIcon,
    IonText,
    IonCheckbox,
    IonGrid,
    IonRow,
    IonCol,
    IonSpinner,
    IonToast
  ],
  template: `
    <ion-content [fullscreen]="true" class="login-content">
      <div class="login-container">
        <!-- Hero Section -->
        <div class="hero-section">
          <div class="logo-section">
            <ion-icon name="person-circle-outline" class="logo-icon"></ion-icon>
            <h1>SpaZen</h1>
            <p>Tu centro de bienestar y relajación</p>
          </div>
        </div>

        <!-- Login Form -->
        <ion-card class="login-card">
          <ion-card-header class="card-header">
            <ion-card-title>Iniciar Sesión</ion-card-title>
          </ion-card-header>
          
          <ion-card-content>
            <form [formGroup]="loginForm" (ngSubmit)="onLogin()">
              <!-- Email Field -->
              <ion-item class="input-item" [class.item-has-error]="isFieldInvalid('email')">
                <ion-icon name="mail-outline" slot="start" class="input-icon"></ion-icon>
                <ion-label position="stacked">Correo Electrónico</ion-label>
                <ion-input 
                  type="email" 
                  formControlName="email"
                  placeholder="ejemplo@correo.com"
                  [clearInput]="true">
                </ion-input>
              </ion-item>
              <ion-text *ngIf="isFieldInvalid('email')" color="danger" class="error-text">
                <p>{{ getFieldError('email') }}</p>
              </ion-text>

              <!-- Password Field -->
              <ion-item class="input-item" [class.item-has-error]="isFieldInvalid('password')">
                <ion-icon name="lock-closed-outline" slot="start" class="input-icon"></ion-icon>
                <ion-label position="stacked">Contraseña</ion-label>
                <ion-input 
                  [type]="showPassword ? 'text' : 'password'" 
                  formControlName="password"
                  placeholder="Ingresa tu contraseña">
                </ion-input>
                <ion-button 
                  slot="end" 
                  fill="clear" 
                  (click)="togglePasswordVisibility()"
                  class="password-toggle">
                  <ion-icon [name]="showPassword ? 'eye-off-outline' : 'eye-outline'"></ion-icon>
                </ion-button>
              </ion-item>
              <ion-text *ngIf="isFieldInvalid('password')" color="danger" class="error-text">
                <p>{{ getFieldError('password') }}</p>
              </ion-text>

              <!-- Remember Me & Forgot Password -->
              <div class="form-options">
                <ion-item lines="none" class="remember-item">
                  <ion-checkbox 
                    formControlName="rememberMe" 
                    slot="start">
                  </ion-checkbox>
                  <ion-label class="remember-label">Recordarme</ion-label>
                </ion-item>
                
                <ion-button 
                  fill="clear" 
                  size="small" 
                  color="primary"
                  (click)="goToForgotPassword()">
                  ¿Olvidaste tu contraseña?
                </ion-button>
              </div>

              <!-- Login Button -->
              <ion-button 
                expand="block" 
                type="submit" 
                [disabled]="loginForm.invalid || isLoading"
                class="login-button">
                <ion-spinner *ngIf="isLoading" name="crescent"></ion-spinner>
                <span *ngIf="!isLoading">
                  <ion-icon name="arrow-forward-outline" slot="end"></ion-icon>
                  Iniciar Sesión
                </span>
              </ion-button>
            </form>

            <!-- Divider -->
            <div class="divider">
              <span>o continúa con</span>
            </div>

            <!-- Social Login -->
            <ion-grid class="social-login">
              <ion-row>
                <ion-col size="6">
                  <ion-button 
                    expand="block" 
                    fill="outline" 
                    color="danger"
                    (click)="loginWithGoogle()">
                    <ion-icon name="logo-google" slot="start"></ion-icon>
                    Google
                  </ion-button>
                </ion-col>
                <ion-col size="6">
                  <ion-button 
                    expand="block" 
                    fill="outline" 
                    color="primary"
                    (click)="loginWithFacebook()">
                    <ion-icon name="logo-facebook" slot="start"></ion-icon>
                    Facebook
                  </ion-button>
                </ion-col>
              </ion-row>
            </ion-grid>

            <!-- Register Link -->
            <div class="register-link">
              <ion-text color="medium">
                ¿No tienes cuenta? 
                <ion-button 
                  fill="clear" 
                  size="small" 
                  color="primary"
                  (click)="goToRegister()">
                  Regístrate aquí
                </ion-button>
              </ion-text>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Demo Credentials -->
        <ion-card class="demo-card">
          <ion-card-content>
            <h4>Credenciales de Demo</h4>
            <p><strong>Email:</strong> admin&#64;spazen.com</p>
            <p><strong>Contraseña:</strong> admin123</p>
            <ion-button 
              size="small" 
              fill="outline" 
              (click)="fillDemoCredentials()">
              Usar credenciales de demo
            </ion-button>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Toast for messages -->
      <ion-toast
        [isOpen]="showToast"
        [message]="toastMessage"
        [duration]="3000"
        [color]="toastColor"
        (didDismiss)="showToast = false">
      </ion-toast>
    </ion-content>
  `,
  styles: [`
    .login-content {
      --background: var(--spazen-gradient-ocean);
    }

    .login-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      padding: 1rem;
      max-width: 500px;
      margin: 0 auto;
    }

    .hero-section {
      text-align: center;
      padding: 2rem 0;
      color: white;
    }

    .logo-section {
      margin-bottom: 2rem;
    }

    .logo-icon {
      font-size: 4rem;
      color: var(--spazen-cream);
      margin-bottom: 1rem;
    }

    .hero-section h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      color: white;
    }

    .hero-section p {
      font-size: 1.1rem;
      opacity: 0.9;
      margin-bottom: 0;
    }

    .login-card {
      --border-radius: 24px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
      margin: 1rem 0;
    }

    .card-header {
      text-align: center;
      padding-bottom: 0;
    }

    .card-header ion-card-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--spazen-ocean-deep);
    }

    .input-item {
      --border-radius: 12px;
      --background: var(--ion-color-light);
      margin-bottom: 1rem;
      border: 2px solid transparent;
      transition: all 0.3s ease;
    }

    .input-item:focus-within {
      border-color: var(--ion-color-primary);
      --background: white;
    }

    .item-has-error {
      border-color: var(--ion-color-danger) !important;
    }

    .input-icon {
      color: var(--ion-color-primary);
      margin-right: 12px;
    }

    .error-text {
      font-size: 0.8rem;
      margin-top: -0.5rem;
      margin-bottom: 1rem;
      margin-left: 1rem;
    }

    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 1.5rem 0;
    }

    .remember-item {
      --padding-start: 0;
      --padding-end: 0;
      --min-height: auto;
    }

    .remember-label {
      margin-left: 8px;
      font-size: 0.9rem;
    }

    .login-button {
      --border-radius: 12px;
      --padding-top: 16px;
      --padding-bottom: 16px;
      font-weight: 600;
      font-size: 1rem;
      margin: 1.5rem 0;
      --background: var(--spazen-gradient-ocean);
    }

    .password-toggle {
      --padding-start: 8px;
      --padding-end: 8px;
    }

    .divider {
      text-align: center;
      margin: 2rem 0;
      position: relative;
      color: var(--ion-color-medium);
    }

    .divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--ion-color-light-shade);
    }

    .divider span {
      background: white;
      padding: 0 1rem;
      font-size: 0.9rem;
    }

    .social-login {
      margin-bottom: 1.5rem;
    }

    .social-login ion-button {
      --border-radius: 12px;
      --padding-top: 12px;
      --padding-bottom: 12px;
      font-weight: 500;
    }

    .register-link {
      text-align: center;
      margin-top: 1rem;
    }

    .demo-card {
      --border-radius: 16px;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      margin-bottom: 2rem;
    }

    .demo-card h4 {
      color: var(--spazen-ocean-deep);
      font-weight: 600;
      margin-bottom: 1rem;
    }

    .demo-card p {
      font-size: 0.9rem;
      margin: 0.5rem 0;
      color: var(--ion-color-dark);
    }

    @media (max-width: 768px) {
      .login-container {
        padding: 0.5rem;
      }
      
      .hero-section {
        padding: 1.5rem 0;
      }
      
      .logo-icon {
        font-size: 3rem;
      }
      
      .hero-section h1 {
        font-size: 2rem;
      }
      
      .form-options {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }
    }
  `]
})
export class LoginPage {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  
  loginForm: FormGroup;
  showPassword = false;
  isLoading = false;
  showToast = false;
  toastMessage = '';
  toastColor = 'success';

  constructor() {
    addIcons({ 
      eyeOutline, 
      eyeOffOutline, 
      mailOutline, 
      lockClosedOutline,
      personCircleOutline,
      logoGoogle,
      logoFacebook,
      arrowForwardOutline
    });

    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) {
        return 'Este campo es requerido';
      }
      if (field.errors['email']) {
        return 'Ingresa un email válido';
      }
      if (field.errors['minlength']) {
        return 'La contraseña debe tener al menos 6 caracteres';
      }
    }
    return '';
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  async onLogin() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      
      const { email, password } = this.loginForm.value;
      
      // Simulate API call
      setTimeout(() => {
        // Demo credentials check
        if (email === 'admin@spazen.com' && password === 'admin123') {
          this.showSuccessToast('¡Bienvenido a SpaZen!');
          setTimeout(() => {
            this.router.navigate(['/home']);
          }, 1000);
        } else {
          this.showErrorToast('Credenciales incorrectas');
        }
        this.isLoading = false;
      }, 2000);
    }
  }

  fillDemoCredentials() {
    this.loginForm.patchValue({
      email: 'admin@spazen.com',
      password: 'admin123'
    });
  }

  loginWithGoogle() {
    this.showInfoToast('Funcionalidad en desarrollo');
  }

  loginWithFacebook() {
    this.showInfoToast('Funcionalidad en desarrollo');
  }

  goToRegister() {
    this.router.navigate(['/auth/register']);
  }

  goToForgotPassword() {
    this.router.navigate(['/auth/forgot-password']);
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

  private showInfoToast(message: string) {
    this.toastMessage = message;
    this.toastColor = 'primary';
    this.showToast = true;
  }
}