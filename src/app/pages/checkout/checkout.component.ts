import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { CartItem } from '../../core/models/cart-item.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule, BreadcrumbComponent],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  items: CartItem[] = [];
  checkoutForm!: FormGroup;
  promoCode = '';
  promoApplied = false;
  promoError = '';
  discount = 0;
  showSuccessModal = false;
  processing = false;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => this.items = items);

    const user = this.authService.currentUser;
    this.checkoutForm = this.fb.group({
      fullName: [user?.name || '', [Validators.required, Validators.minLength(3)]],
      email: [user?.email || '', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{9,}$/)]],
      address: ['', [Validators.required, Validators.minLength(5)]],
      city: ['', Validators.required],
      postalCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
      province: ['', Validators.required],
      notes: ['']
    });
  }

  get subtotal(): number { return this.items.reduce((s, i) => s + (i.offerPrice || i.price) * i.quantity, 0); }
  get shipping(): number { return this.subtotal >= 50 ? 0 : 4.99; }
  get total(): number { return Math.max(0, this.subtotal + this.shipping - this.discount); }

  applyPromo(): void {
    if (this.promoCode.toUpperCase() === 'SNEAK5') {
      this.discount = +(this.subtotal * 0.05).toFixed(2);
      this.promoApplied = true;
      this.promoError = '';
    } else {
      this.promoError = 'Código no válido';
      this.promoApplied = false;
      this.discount = 0;
    }
  }

  placeOrder(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }
    this.processing = true;
    // Simular procesamiento
    setTimeout(() => {
      this.processing = false;
      this.showSuccessModal = true;
      const el = document.getElementById('successModal');
      if (el) new (window as any).bootstrap.Modal(el).show();
    }, 1500);
  }

  finishOrder(): void {
    this.cartService.clearCart();
    const el = document.getElementById('successModal');
    if (el) (window as any).bootstrap.Modal.getInstance(el)?.hide();
    this.router.navigate(['/']);
  }

  isInvalid(field: string): boolean {
    const control = this.checkoutForm.get(field);
    return !!(control?.invalid && control?.touched);
  }
}
