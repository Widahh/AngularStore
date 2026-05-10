import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';

/** Página de Media — Galería de imágenes */
@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent],
  template: `
    <div class="container section-spacing">
      <app-breadcrumb></app-breadcrumb>
      <h1 class="section-title section-title--center">Media</h1>
      <p class="text-center text-muted mb-4">Galería de imágenes de ShoeVault</p>
      <div class="row g-3">
        <div class="col-lg-4 col-md-6 col-6" *ngFor="let img of images; let i = index">
          <div class="gallery-item card-shoe" (click)="openLightbox(i)">
            <img [src]="img" alt="Galería ShoeVault" loading="lazy" />
            <div class="gallery-overlay"><i class="bi bi-zoom-in"></i></div>
          </div>
        </div>
      </div>
    </div>
    <!-- Lightbox -->
    <div class="lightbox" *ngIf="lightboxOpen" (click)="closeLightbox()">
      <button class="lightbox-close" (click)="closeLightbox()"><i class="bi bi-x-lg"></i></button>
      <button class="lightbox-prev" (click)="prev($event)"><i class="bi bi-chevron-left"></i></button>
      <img [src]="images[lightboxIndex]" alt="Vista ampliada" (click)="$event.stopPropagation()" />
      <button class="lightbox-next" (click)="next($event)"><i class="bi bi-chevron-right"></i></button>
    </div>
  `,
  styles: [`
    .gallery-item { position: relative; overflow: hidden; cursor: pointer;
      img { width: 100%; aspect-ratio: 1; object-fit: cover; transition: transform 0.4s; }
      &:hover img { transform: scale(1.1); }
    }
    .gallery-overlay {
      position: absolute; inset: 0; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.3s; color: #fff; font-size: 2rem;
    }
    .gallery-item:hover .gallery-overlay { opacity: 1; }
    .lightbox {
      position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,0.9); display: flex; align-items: center; justify-content: center;
      img { max-width: 90vw; max-height: 90vh; object-fit: contain; border-radius: 8px; }
    }
    .lightbox-close { position: absolute; top: 20px; right: 20px; background: none; border: none; color: #fff; font-size: 2rem; cursor: pointer; }
    .lightbox-prev, .lightbox-next { position: absolute; top: 50%; transform: translateY(-50%); background: none; border: none; color: #fff; font-size: 2.5rem; cursor: pointer; }
    .lightbox-prev { left: 20px; }
    .lightbox-next { right: 20px; }
  `]
})
export class MediaComponent {
  images = Array(12).fill('/assets/images/example.jpg');
  lightboxOpen = false;
  lightboxIndex = 0;

  openLightbox(i: number): void { this.lightboxIndex = i; this.lightboxOpen = true; }
  closeLightbox(): void { this.lightboxOpen = false; }
  prev(e: Event): void { e.stopPropagation(); this.lightboxIndex = (this.lightboxIndex - 1 + this.images.length) % this.images.length; }
  next(e: Event): void { e.stopPropagation(); this.lightboxIndex = (this.lightboxIndex + 1) % this.images.length; }
}
