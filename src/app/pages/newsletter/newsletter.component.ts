import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { NewsletterService } from '../../core/services/newsletter.service';

/** Página de Newsletter */
@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [CommonModule, FormsModule, BreadcrumbComponent],
  template: `
    <div class="container section-spacing">
      <app-breadcrumb></app-breadcrumb>
      <div class="text-center mb-5">
        <h1 class="section-title section-title--center">Newsletter</h1>
        <p class="text-muted" style="max-width:500px;margin:0 auto">Suscríbete para recibir ofertas exclusivas, novedades y descuentos especiales.</p>
      </div>
      <!-- Benefits cards -->
      <div class="row g-4 mb-5">
        <div class="col-md-4" *ngFor="let b of benefits; let i = index">
          <div class="card-shoe p-4 text-center h-100" [style.animation-delay]="(i * 0.15) + 's'" style="animation: fadeInUp 0.5s ease-out both">
            <i class="bi {{b.icon}} display-4" style="color:var(--primary)"></i>
            <h5 class="mt-3">{{ b.title }}</h5>
            <p class="text-muted mb-0">{{ b.desc }}</p>
          </div>
        </div>
      </div>
      <!-- Formularios -->
      <div class="row g-4 justify-content-center">
        <!-- Form 1: Solo email -->
        <div class="col-md-5">
          <div class="card-shoe p-4">
            <h5><i class="bi bi-envelope-heart me-2" style="color:var(--primary)"></i>Suscripción rápida</h5>
            <div class="alert alert-success mt-3" *ngIf="msg1"><i class="bi bi-check-circle me-1"></i>{{ msg1 }}</div>
            <div class="mt-3" *ngIf="!msg1">
              <input type="email" class="form-control mb-2" [(ngModel)]="email1" placeholder="tu@email.com" />
              <button class="btn btn-shoe-primary w-100" (click)="subscribe1()" [disabled]="loading1">Suscribirme</button>
            </div>
          </div>
        </div>
        <!-- Form 2: Email + nombre -->
        <div class="col-md-5">
          <div class="card-shoe p-4">
            <h5><i class="bi bi-person-heart me-2" style="color:var(--primary)"></i>Suscripción personalizada</h5>
            <div class="alert alert-success mt-3" *ngIf="msg2"><i class="bi bi-check-circle me-1"></i>{{ msg2 }}</div>
            <div class="mt-3" *ngIf="!msg2">
              <input type="text" class="form-control mb-2" [(ngModel)]="name2" placeholder="Tu nombre" />
              <input type="email" class="form-control mb-2" [(ngModel)]="email2" placeholder="tu@email.com" />
              <button class="btn btn-shoe-primary w-100" (click)="subscribe2()" [disabled]="loading2">Suscribirme</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`.alert-success{background:rgba(47,143,107,0.1);color:var(--success);border-color:rgba(47,143,107,0.2)}`]
})
export class NewsletterComponent {
  email1 = ''; msg1 = ''; loading1 = false;
  name2 = ''; email2 = ''; msg2 = ''; loading2 = false;
  benefits = [
    { icon: 'bi-percent', title: 'Descuentos Exclusivos', desc: 'Accede a ofertas especiales solo para suscriptores.' },
    { icon: 'bi-bell', title: 'Novedades Primero', desc: 'Sé el primero en conocer las nuevas colecciones.' },
    { icon: 'bi-gift', title: 'Regalos Sorpresa', desc: 'Sorteos mensuales exclusivos para suscriptores.' }
  ];

  constructor(private newsletterService: NewsletterService) {}

  subscribe1(): void {
    if (!this.email1 || !this.email1.includes('@')) return;
    this.loading1 = true;
    this.newsletterService.subscribe({ email: this.email1 }).subscribe({
      next: (r: any) => { this.loading1 = false; this.msg1 = r.message; },
      error: (e) => { this.loading1 = false; this.msg1 = e.error?.error || 'Error'; }
    });
  }

  subscribe2(): void {
    if (!this.email2 || !this.email2.includes('@')) return;
    this.loading2 = true;
    this.newsletterService.subscribe({ email: this.email2, name: this.name2 }).subscribe({
      next: (r: any) => { this.loading2 = false; this.msg2 = r.message; },
      error: (e) => { this.loading2 = false; this.msg2 = e.error?.error || 'Error'; }
    });
  }
}
