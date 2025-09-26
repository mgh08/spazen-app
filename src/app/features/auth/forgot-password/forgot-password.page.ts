import { Component } from '@angular/core';
import { PlaceholderPageComponent } from '../../../shared/components/placeholder-page/placeholder-page.component';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [PlaceholderPageComponent],
  template: `
    <app-placeholder-page 
      title="Recuperar Contraseña" 
      description="Formulario para solicitar restablecimiento de contraseña">
    </app-placeholder-page>
  `
})
export class ForgotPasswordPage {}