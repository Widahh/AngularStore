import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';

/**
 * ProductDetailComponent
 * Detalle del producto con imagen, precios, selector de talla, CTA y beneficios.
 * Compatible con /product/:id y /detail-product?id=...
 */
@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbComponent],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  selectedSize = '42';
  added = false;
  loading = true;

  sizes = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    // Soportar ambas rutas: /product/:id y /detail-product?id=...
    const routeId = this.route.snapshot.paramMap.get('id');
    const queryId = this.route.snapshot.queryParamMap.get('id');
    const id = routeId || queryId;

    if (id) {
      this.productService.getProductById(+id).subscribe(p => {
        this.product = p || null;
        this.loading = false;
      });
    } else {
      this.loading = false;
    }
  }

  get discountPercent(): number {
    if (!this.product?.offerPrice) return 0;
    return Math.round((1 - this.product.offerPrice / this.product.price) * 100);
  }

  selectSize(size: string): void { this.selectedSize = size; }

  addToCart(): void {
    if (!this.product) return;
    this.cartService.addToCart({
      productId: this.product.id,
      name: this.product.name,
      image: this.product.image,
      price: this.product.price,
      offerPrice: this.product.offerPrice,
      quantity: 1,
      size: this.selectedSize
    });
    this.added = true;
    setTimeout(() => this.added = false, 2000);
  }
}
