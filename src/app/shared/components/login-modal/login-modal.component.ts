import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

/**
 * LoginModalComponent
 * Modal de Bootstrap para login con email/password,
 * toggle de visibilidad de contraseña, y links a registro/recuperación.
 */
@Component({
  selector: 'app-login-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login-modal.component.html',
  styleUrls: ['./login-modal.component.scss']
})
export class LoginModalComponent implements OnInit, OnDestroy {
  email = '';
  password = '';
  showPassword = false;
  errorMsg = '';
  loading = false;

  private sub!: Subscription;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Escuchar evento para abrir modal
    this.sub = this.authService.openLoginModal$.subscribe(open => {
      if (open) this.openModal();
    });
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }

  /** Abrir modal usando Bootstrap API */
  openModal(): void {
    const modalEl = document.getElementById('loginModal');
    if (modalEl) {
      const bsModal = new (window as any).bootstrap.Modal(modalEl);
      bsModal.show();
    }
  }

  /** Cerrar modal */
  closeModal(): void {
    const modalEl = document.getElementById('loginModal');
    if (modalEl) {
      const bsModal = (window as any).bootstrap.Modal.getInstance(modalEl);
      bsModal?.hide();
    }
    this.authService.triggerLoginModal(false);
  }

  /** Toggle visibilidad de contraseña */
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  /** Intentar login */
  login(): void {
    this.errorMsg = '';
    if (!this.email || !this.password) {
      this.errorMsg = 'Completa todos los campos';
      return;
    }
    this.loading = true;
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.loading = false;
        this.closeModal();
        this.resetForm();
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err.error?.error || 'Error al iniciar sesión';
      }
    });
  }

  private resetForm(): void {
    this.email = '';
    this.password = '';
    this.errorMsg = '';
  }
}
