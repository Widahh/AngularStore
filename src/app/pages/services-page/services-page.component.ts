import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';

/** Página de Servicios */
@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent],
  template: `
    <div class="container section-spacing">
      <app-breadcrumb></app-breadcrumb>
      <h1 class="section-title section-title--center">Nuestros Servicios</h1>
      <p class="text-center text-muted mb-5" style="max-width:600px;margin:0 auto">En ShoeVault no solo vendemos calzado. Ofrecemos una experiencia completa.</p>
      <div class="row g-4">
        <div class="col-lg-4 col-md-6" *ngFor="let s of services">
          <div class="card-shoe p-4 h-100 text-center service-card">
            <div class="service-icon"><i class="bi {{s.icon}}"></i></div>
            <h5 class="mt-3">{{ s.title }}</h5>
            <p class="text-muted">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .service-card { transition: all var(--transition); }
    .service-card:hover { transform: translateY(-6px); }
    .service-icon {
      width: 70px; height: 70px; border-radius: 50%; background: var(--primary-light);
      display: flex; align-items: center; justify-content: center; margin: 0 auto;
      i { font-size: 1.75rem; color: var(--primary); }
    }
  `]
})
export class ServicesPageComponent {
  services = [
    { icon: 'bi-truck', title: 'Envío Express', desc: 'Recibe tu pedido en 24-48h. Envío gratuito en pedidos superiores a 50€.' },
    { icon: 'bi-arrow-return-left', title: 'Devoluciones Fáciles', desc: '30 días para devolver sin preguntas. Recogemos en tu domicilio sin coste.' },
    { icon: 'bi-palette', title: 'Personalización', desc: 'Personaliza tus zapatillas con colores, iniciales y diseños exclusivos.' },
    { icon: 'bi-shield-check', title: 'Garantía de Calidad', desc: 'Todos nuestros productos pasan rigurosos controles de calidad.' },
    { icon: 'bi-gift', title: 'Tarjetas Regalo', desc: 'Regala calzado de calidad con nuestras tarjetas regalo digitales.' },
    { icon: 'bi-headset', title: 'Atención 24/7', desc: 'Nuestro equipo de soporte está disponible para ayudarte en cualquier momento.' }
  ];
}
