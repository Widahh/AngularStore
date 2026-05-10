import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, BreadcrumbComponent],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  form!: FormGroup;
  showPassword = false;
  errorMsg = '';
  loading = false;
  /** Captcha numérico */
  captchaA = 0; captchaB = 0;
  captchaAnswer = 0;

  constructor(private fb: FormBuilder, public authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.generateCaptcha();
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      captcha: ['', Validators.required]
    });
  }

  generateCaptcha(): void {
    this.captchaA = Math.floor(Math.random() * 10) + 1;
    this.captchaB = Math.floor(Math.random() * 10) + 1;
    this.captchaAnswer = this.captchaA + this.captchaB;
  }

  register(): void {
    this.errorMsg = '';
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { name, email, password, confirmPassword, captcha } = this.form.value;
    if (password !== confirmPassword) { this.errorMsg = 'Las contraseñas no coinciden'; return; }
    if (+captcha !== this.captchaAnswer) { this.errorMsg = 'Captcha incorrecto'; this.generateCaptcha(); return; }

    this.loading = true;
    this.authService.register({ name, email, password }).subscribe({
      next: () => { this.loading = false; this.router.navigate(['/']); },
      error: (err) => { this.loading = false; this.errorMsg = err.error?.error || 'Error al registrarse'; }
    });
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!(c?.invalid && c?.touched);
  }
}
