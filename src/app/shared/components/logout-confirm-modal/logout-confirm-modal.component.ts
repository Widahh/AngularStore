import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

/**
 * LogoutConfirmModalComponent
 * Modal de confirmación para cerrar sesión.
 */
@Component({
  selector: 'app-logout-confirm-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal fade" id="logoutModal" tabindex="-1" aria-labelledby="logoutModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-sm">
        <div class="modal-content text-center">
          <div class="modal-body py-4">
            <i class="bi bi-box-arrow-right logout-icon"></i>
            <h5 id="logoutModalLabel" class="mt-3 mb-2">¿Cerrar sesión?</h5>
            <p class="text-muted mb-4">Se cerrará tu sesión en ShoeVault</p>
            <div class="d-flex gap-2 justify-content-center">
              <button class="btn btn-shoe-outline" data-bs-dismiss="modal" (click)="cancel()">Cancelar</button>
              <button class="btn btn-shoe-primary" (click)="confirmLogout()" [disabled]="loading">
                <span *ngIf="loading" class="spinner-border spinner-border-sm me-1"></span>
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .logout-icon { font-size: 3rem; color: var(--primary); }
    h5 { font-family: var(--font-title); color: var(--text); }
  `]
})
export class LogoutConfirmModalComponent implements OnInit, OnDestroy {
  loading = false;
  private sub!: Subscription;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.sub = this.authService.openLogoutModal$.subscribe(open => {
      if (open) this.openModal();
    });
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }

  openModal(): void {
    const el = document.getElementById('logoutModal');
    if (el) new (window as any).bootstrap.Modal(el).show();
  }

  closeModal(): void {
    const el = document.getElementById('logoutModal');
    if (el) (window as any).bootstrap.Modal.getInstance(el)?.hide();
    this.authService.triggerLogoutModal(false);
  }

  cancel(): void {
    this.authService.triggerLogoutModal(false);
  }

  confirmLogout(): void {
    this.loading = true;
    this.authService.logout().subscribe(() => {
      this.loading = false;
      this.closeModal();
    });
  }
}
