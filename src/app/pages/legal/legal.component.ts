import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-legal',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent],
  template: `
    <div class="container section-spacing">
      <app-breadcrumb></app-breadcrumb>
      <h1 class="section-title section-title--center">Avisos Legales</h1>
      <div class="row justify-content-center mt-4">
        <div class="col-lg-8">
          <div class="accordion" id="legalAccordion">
            <div class="accordion-item" *ngFor="let s of sections; let i = index">
              <h2 class="accordion-header">
                <button class="accordion-button" [class.collapsed]="openIndex !== i" (click)="toggle(i)">
                  <i class="bi {{s.icon}} me-2"></i>{{ s.title }}
                </button>
              </h2>
              <div [id]="s.id" class="accordion-collapse collapse" [class.show]="openIndex === i">
                <div class="accordion-body" [innerHTML]="s.content"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LegalComponent implements OnInit {
  openIndex = 0;
  sections = [
    { id: 'collapseTerms', icon: 'bi-file-text', title: 'Términos y Condiciones', content: '<p>Estos términos regulan el uso de ShoeVault.</p><p>Al usar la tienda aceptas estos términos. Los precios incluyen IVA y pueden cambiar sin previo aviso.</p>' },
    { id: 'collapsePrivacy', icon: 'bi-shield-lock', title: 'Política de Privacidad', content: '<p>Recopilamos nombre, email y dirección para gestionar pedidos. Puedes ejercer tus derechos enviando un email a privacy&#64;shoevault.com.</p>' },
    { id: 'collapseCookies', icon: 'bi-cookie', title: 'Política de Cookies', content: '<p>Usamos cookies esenciales (sesión, carrito), analíticas y de preferencias (dark mode). Puedes configurar tu navegador para rechazarlas.</p>' }
  ];
  constructor(private route: ActivatedRoute) {}
  ngOnInit(): void {
    const f = this.route.snapshot.fragment;
    if (f) { const i = this.sections.findIndex(s => s.id === f); if (i >= 0) this.openIndex = i; }
  }
  toggle(i: number): void { this.openIndex = this.openIndex === i ? -1 : i; }
}
