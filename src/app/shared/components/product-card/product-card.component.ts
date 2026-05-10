import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';

/**
 * ProductCardComponent
 * Tarjeta reutilizable de producto con imagen, precio, badge oferta y CTA.
 */
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;

  /** Indicador visual de "añadido" */
  added = false;

  constructor(private cartService: CartService) {}

  /** Calcula el porcentaje de descuento */
  get discountPercent(): number {
    if (!this.product.offerPrice) return 0;
    return Math.round((1 - this.product.offerPrice / this.product.price) * 100);
  }

  /** Añadir al carrito */
  addToCart(event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.cartService.addToCart({
      productId: this.product.id,
      name: this.product.name,
      image: this.product.image,
      price: this.product.price,
      offerPrice: this.product.offerPrice,
      quantity: 1,
      size: '42'
    });
    this.added = true;
    setTimeout(() => this.added = false, 1500);
  }
}
