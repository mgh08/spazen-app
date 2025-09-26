import { Component } from '@angular/core';
import { PlaceholderPageComponent } from '../../../shared/components/placeholder-page/placeholder-page.component';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [PlaceholderPageComponent],
  template: `
    <app-placeholder-page 
      title="Restablecer Contraseña" 
      description="Formulario para crear nueva contraseña">
    </app-placeholder-page>
  `
})
export class ResetPasswordPage {}