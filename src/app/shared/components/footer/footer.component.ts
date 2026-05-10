import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NewsletterService } from '../../../core/services/newsletter.service';

/**
 * FooterComponent
 * Pie de página con 4 columnas, links, newsletter rápido y redes sociales.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  newsletterEmail = '';
  newsletterMsg = '';
  currentYear = new Date().getFullYear();

  constructor(private newsletterService: NewsletterService) {}

  /** Suscripción rápida al newsletter */
  quickSubscribe(): void {
    if (!this.newsletterEmail || !this.newsletterEmail.includes('@')) {
      this.newsletterMsg = 'Introduce un email válido';
      return;
    }
    this.newsletterService.subscribe({ email: this.newsletterEmail }).subscribe({
      next: () => {
        this.newsletterMsg = '¡Suscrito correctamente!';
        this.newsletterEmail = '';
        setTimeout(() => this.newsletterMsg = '', 3000);
      },
      error: (err) => {
        this.newsletterMsg = err.error?.error || 'Error al suscribirse';
      }
    });
  }
}
