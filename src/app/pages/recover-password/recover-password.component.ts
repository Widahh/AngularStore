import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { AuthService } from '../../core/services/auth.service';

/** Página de recuperación de contraseña */
@Component({
  selector: 'app-recover-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BreadcrumbComponent],
  template: `
    <div class="container section-spacing">
      <app-breadcrumb></app-breadcrumb>
      <div class="row justify-content-center">
        <div class="col-lg-5 col-md-7">
          <div class="card-shoe p-4 p-md-5 text-center">
            <i class="bi bi-key-fill" style="font-size:3rem;color:var(--primary)"></i>
            <h2 class="mt-3 mb-2">Recuperar Contraseña</h2>
            <p class="text-muted mb-4">Introduce tu email y te enviaremos instrucciones para restablecer tu contraseña.</p>
            <div class="alert alert-success" *ngIf="successMsg"><i class="bi bi-check-circle me-1"></i>{{ successMsg }}</div>
            <div class="alert alert-danger" *ngIf="errorMsg">{{ errorMsg }}</div>
            <form [formGroup]="form" (ngSubmit)="submit()" *ngIf="!successMsg">
              <div class="mb-3 text-start">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" formControlName="email" placeholder="tu@email.com" />
              </div>
              <button class="btn btn-shoe-primary w-100" type="submit" [disabled]="loading">
                <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                Enviar instrucciones
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`.alert-success{background:rgba(47,143,107,0.1);color:var(--success);border-color:rgba(47,143,107,0.2)}.alert-danger{background:rgba(217,75,75,0.1);color:var(--error);border-color:rgba(217,75,75,0.2)}`]
})
export class RecoverPasswordComponent {
  form: FormGroup;
  successMsg = '';
  errorMsg = '';
  loading = false;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.authService.recoverPassword(this.form.value.email).subscribe({
      next: (res: any) => { this.loading = false; this.successMsg = res.message; },
      error: (err) => { this.loading = false; this.errorMsg = err.error?.error || 'Error al enviar'; }
    });
  }
}
