import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';

/** Página de FAQ con accordion y apertura por hash */
@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent],
  template: `
    <div class="container section-spacing">
      <app-breadcrumb></app-breadcrumb>
      <h1 class="section-title section-title--center">Preguntas Frecuentes</h1>
      <div class="row justify-content-center mt-4">
        <div class="col-lg-8">
          <div class="accordion" id="faqAccordion">
            <div class="accordion-item" *ngFor="let faq of faqs; let i = index">
              <h2 class="accordion-header" [id]="'faqHead' + i">
                <button class="accordion-button" [class.collapsed]="openIndex !== i" type="button" (click)="toggle(i)" [attr.aria-expanded]="openIndex === i">
                  {{ faq.question }}
                </button>
              </h2>
              <div [id]="'faq' + i" class="accordion-collapse collapse" [class.show]="openIndex === i">
                <div class="accordion-body">{{ faq.answer }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class FaqComponent implements OnInit {
  openIndex = 0;

  faqs = [
    { question: '¿Cuánto tarda el envío?', answer: 'Los envíos estándar tardan entre 2-5 días laborables. El envío express llega en 24-48h.' },
    { question: '¿Puedo devolver un producto?', answer: 'Sí, aceptamos devoluciones en los 30 días posteriores a la compra. El producto debe estar sin usar y en su embalaje original.' },
    { question: '¿Cómo elijo mi talla?', answer: 'Cada producto incluye una guía de tallas. Si tienes dudas, te recomendamos elegir media talla más.' },
    { question: '¿Qué métodos de pago aceptan?', answer: 'Aceptamos Visa, Mastercard, PayPal, transferencia bancaria y pago a contrarreembolso.' },
    { question: '¿Los productos tienen garantía?', answer: 'Sí, todos nuestros productos tienen una garantía de 2 años contra defectos de fabricación.' },
    { question: '¿Hacen envíos internacionales?', answer: 'Actualmente realizamos envíos a toda la Unión Europea. Consulta gastos de envío para tu país.' },
    { question: '¿Cómo puedo contactar con atención al cliente?', answer: 'Puedes contactarnos por email (info@shoevault.com), teléfono (+34 91 123 45 67) o a través del chatbot de la web.' },
    { question: '¿Tienen tienda física?', answer: 'Sí, nuestra tienda está en Calle Gran Vía 42, Madrid. Horario: L-V 9:00-18:00, S 10:00-14:00.' }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Abrir sección por hash
    const fragment = this.route.snapshot.fragment;
    if (fragment?.startsWith('faq')) {
      const idx = parseInt(fragment.replace('faq', ''), 10);
      if (!isNaN(idx) && idx < this.faqs.length) this.openIndex = idx;
    }
  }

  toggle(index: number): void { this.openIndex = this.openIndex === index ? -1 : index; }
}
