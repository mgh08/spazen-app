import { Component } from '@angular/core';
import { PlaceholderPageComponent } from '../../../shared/components/placeholder-page/placeholder-page.component';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [PlaceholderPageComponent],
  template: `
    <app-placeholder-page 
      title="Detalle del Servicio" 
      description="Información detallada del servicio seleccionado">
    </app-placeholder-page>
  `
})
export class ServiceDetailPage {}