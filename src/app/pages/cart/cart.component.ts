import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { CartItem } from '../../core/models/cart-item.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbComponent],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {
  items: CartItem[] = [];
  itemToRemove: CartItem | null = null;
  isLoggedIn = false;

  constructor(
    private cartService: CartService,
    private authService: AuthService
  ) {
    this.cartService.cart$.subscribe(items => this.items = items);
    this.authService.isLoggedIn$.subscribe(v => this.isLoggedIn = v);
  }

  get subtotal(): number {
    return this.items.reduce((sum, i) => sum + (i.offerPrice || i.price) * i.quantity, 0);
  }
  get shipping(): number { return this.subtotal >= 50 ? 0 : 4.99; }
  get total(): number { return this.subtotal + this.shipping; }

  incrementQty(item: CartItem): void { this.cartService.updateQuantity(item.productId, item.quantity + 1, item.size); }
  decrementQty(item: CartItem): void {
    if (item.quantity > 1) this.cartService.updateQuantity(item.productId, item.quantity - 1, item.size);
  }

  confirmRemove(item: CartItem): void {
    this.itemToRemove = item;
    const el = document.getElementById('removeModal');
    if (el) new (window as any).bootstrap.Modal(el).show();
  }
  removeItem(): void {
    if (this.itemToRemove) {
      this.cartService.removeFromCart(this.itemToRemove.productId, this.itemToRemove.size);
      this.itemToRemove = null;
      const el = document.getElementById('removeModal');
      if (el) (window as any).bootstrap.Modal.getInstance(el)?.hide();
    }
  }

  proceedToCheckout(): void {
    if (!this.isLoggedIn) { this.authService.triggerLoginModal(true); }
  }
}
