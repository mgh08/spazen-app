import { Component } from '@angular/core';
import { PlaceholderPageComponent } from '../../../shared/components/placeholder-page/placeholder-page.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [PlaceholderPageComponent],
  template: `
    <app-placeholder-page 
      title="Registro" 
      description="Formulario de registro de nuevos usuarios">
    </app-placeholder-page>
  `
})
export class RegisterPage {}