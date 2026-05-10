import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

/**
 * HomeComponent
 * Página principal con hero carousel, categorías, productos destacados,
 * opiniones de clientes y banner promocional.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  promoCopied = false;

  /** Slides del hero carousel */
  heroSlides = [
    { title: 'Nueva Colección', subtitle: 'Primavera-Verano 2026', cta: 'Ver Catálogo', link: '/catalog', image: '/assets/images/new.jpg' },
    { title: 'Hasta -30%', subtitle: 'En calzado deportivo seleccionado', cta: 'Ver Ofertas', link: '/catalog', linkParams: { ofertas: true }, image: '/assets/images/discounts.jpg' },
    { title: 'Edición Limitada', subtitle: 'Sneakers exclusivos para ti', cta: 'Descubrir', link: '/catalog', linkParams: { category: 'zapatillas' }, image: '/assets/images/limited.jpg' }
  ];

  /** Categorías */
  categories = [
    { name: 'Hombre', icon: 'bi-person-standing', familia: 'hombre', image: '/assets/images/male.jpg' },
    { name: 'Mujer', icon: 'bi-person-standing-dress', familia: 'mujer', image: '/assets/images/female.jpg' },
    { name: 'Infantil', icon: 'bi-emoji-smile', familia: 'infantil', image: '/assets/images/child.jpg' },
    { name: 'Deportivo', icon: 'bi-lightning', familia: 'deportivo', image: '/assets/images/sport.jpg' }
  ];

  /** Opiniones */
  reviews = [
    { name: 'Carlos M.', rating: 5, text: 'Increíble calidad y el envío fue rapidísimo. Las zapatillas son exactamente como se ven en la foto.', avatar: 'C' },
    { name: 'Laura G.', rating: 5, text: 'Me encanta la variedad. Ya he comprado 3 pares y todos son cómodos y con un diseño precioso.', avatar: 'L' },
    { name: 'Diego R.', rating: 4, text: 'Gran experiencia de compra. El servicio al cliente me ayudó con la talla perfecta.', avatar: 'D' },
    { name: 'Ana P.', rating: 5, text: 'Las botas Chelsea son una maravilla. Material de primera y un estilo que combina con todo.', avatar: 'A' },
    { name: 'Miguel S.', rating: 5, text: 'Precios muy competitivos para la calidad que ofrecen. Totalmente recomendable.', avatar: 'M' },
    { name: 'Sofía L.', rating: 4, text: 'Compré unas sandalias para el verano y estoy encantada. Muy cómodas y bonitas.', avatar: 'S' }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getFeaturedProducts().subscribe(products => {
      this.featuredProducts = products;
    });
  }

  /** Copiar código promocional al clipboard */
  copyPromoCode(): void {
    navigator.clipboard.writeText('SNEAK5').then(() => {
      this.promoCopied = true;
      setTimeout(() => this.promoCopied = false, 2000);
    });
  }

  /** Generar estrellas para las reviews */
  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}
