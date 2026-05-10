import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

/**
 * CookiesBannerComponent
 * Banner fijo en la parte inferior para aceptar/rechazar cookies.
 * Se oculta si el usuario ya ha tomado una decisión (localStorage).
 */
@Component({
  selector: 'app-cookies-banner',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="cookies-banner" *ngIf="showBanner" role="alert" id="cookies-banner">
      <div class="container">
        <div class="cookies-content">
          <div class="cookies-text">
            <i class="bi bi-shield-lock-fill me-2"></i>
            <span>
              Utilizamos cookies para mejorar tu experiencia. Consulta nuestra
              <a routerLink="/legal" fragment="collapseCookies">política de cookies</a>.
            </span>
          </div>
          <div class="cookies-actions">
            <button class="btn btn-shoe-outline btn-sm" (click)="reject()">Rechazar</button>
            <button class="btn btn-shoe-primary btn-sm" (click)="accept()">Aceptar</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cookies-banner {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: var(--dark);
      color: #c9bfb3;
      padding: 1rem 0;
      z-index: 1060;
      box-shadow: 0 -4px 20px rgba(0,0,0,0.2);
      animation: fadeInUp 0.4s ease-out;
    }
    .cookies-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      flex-wrap: wrap;
    }
    .cookies-text {
      flex: 1;
      font-size: 0.9rem;
      a { color: var(--primary); }
    }
    .cookies-actions {
      display: flex;
      gap: 0.5rem;
      flex-shrink: 0;
    }
    .btn-sm {
      padding: 0.4rem 1.25rem;
      font-size: 0.85rem;
    }
    @media (max-width: 576px) {
      .cookies-content { flex-direction: column; text-align: center; }
      .cookies-actions { width: 100%; justify-content: center; }
    }
  `]
})
export class CookiesBannerComponent implements OnInit {
  showBanner = false;

  ngOnInit(): void {
    this.showBanner = !localStorage.getItem('cookiesConsent');
  }

  accept(): void {
    localStorage.setItem('cookiesConsent', 'accepted');
    this.showBanner = false;
  }

  reject(): void {
    localStorage.setItem('cookiesConsent', 'rejected');
    this.showBanner = false;
  }
}
