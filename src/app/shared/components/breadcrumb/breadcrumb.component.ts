import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { Subscription, filter } from 'rxjs';

interface BreadcrumbItem { label: string; url: string; }

/**
 * BreadcrumbComponent
 * Genera migas de pan dinámicas según la ruta activa.
 */
@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav aria-label="Breadcrumb" *ngIf="breadcrumbs.length > 0">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a routerLink="/"><i class="bi bi-house-fill"></i> Inicio</a></li>
        <li class="breadcrumb-item" *ngFor="let item of breadcrumbs; let last = last" [class.active]="last">
          <a *ngIf="!last" [routerLink]="item.url">{{ item.label }}</a>
          <span *ngIf="last">{{ item.label }}</span>
        </li>
      </ol>
    </nav>
  `,
  styles: [`:host { display: block; }`]
})
export class BreadcrumbComponent implements OnInit, OnDestroy {
  breadcrumbs: BreadcrumbItem[] = [];
  private sub!: Subscription;

  /** Mapa de rutas a labels legibles */
  private routeLabels: Record<string, string> = {
    'catalog': 'Catálogo',
    'product': 'Producto',
    'detail-product': 'Producto',
    'cart': 'Carrito',
    'checkout': 'Checkout',
    'register': 'Registro',
    'recover-password': 'Recuperar Contraseña',
    'contact': 'Contacto',
    'about-us': 'Sobre Nosotros',
    'services': 'Servicios',
    'newsletter': 'Newsletter',
    'media': 'Media',
    'faq': 'FAQ',
    'legal': 'Avisos Legales',
    'coming-soon': 'Próximamente'
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.sub = this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe(() => this.buildBreadcrumbs());
    this.buildBreadcrumbs();
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }

  private buildBreadcrumbs(): void {
    const urlParts = this.router.url.split('?')[0].split('/').filter(p => p);
    this.breadcrumbs = urlParts.map((part, i) => ({
      label: this.routeLabels[part] || part,
      url: '/' + urlParts.slice(0, i + 1).join('/')
    }));
  }
}
