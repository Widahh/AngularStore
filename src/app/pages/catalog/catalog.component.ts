import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

/**
 * CatalogComponent
 * Catálogo con sidebar de filtros, grid de productos, y query params sincronizados.
 */
@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ProductCardComponent, BreadcrumbComponent],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss']
})
export class CatalogComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  loading = true;
  showMobileFilters = false;

  /** Filtros */
  filters = {
    search: '',
    familia: '',
    categories: [] as string[],
    precioMin: 0,
    precioMax: 300,
    ofertas: false,
    sort: ''
  };

  /** Categorías disponibles para checkbox */
  availableCategories = [
    { value: 'zapatillas', label: 'Zapatillas' },
    { value: 'botas', label: 'Botas' },
    { value: 'sandalias', label: 'Sandalias' },
    { value: 'mocasines', label: 'Mocasines' },
    { value: 'deportivas', label: 'Deportivas' },
    { value: 'elegantes', label: 'Elegantes' }
  ];

  private sub!: Subscription;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Leer query params y aplicar filtros
    this.sub = this.route.queryParams.subscribe(params => {
      this.filters.search = params['search'] || '';
      this.filters.familia = params['familia'] || '';
      this.filters.ofertas = params['ofertas'] === 'true';
      this.filters.sort = params['sort'] || '';
      if (params['category']) {
        this.filters.categories = params['category'].split(',');
      }
      if (params['precioMin']) this.filters.precioMin = +params['precioMin'];
      if (params['precioMax']) this.filters.precioMax = +params['precioMax'];
      this.loadProducts();
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    // Guardar última página del catálogo
    localStorage.setItem('lastShopPage', this.router.url);
  }

  /** Cargar productos con filtros actuales */
  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts({
      search: this.filters.search || undefined,
      familia: this.filters.familia || undefined,
      category: this.filters.categories.length > 0 ? this.filters.categories.join(',') : undefined,
      precioMin: this.filters.precioMin > 0 ? this.filters.precioMin : undefined,
      precioMax: this.filters.precioMax < 300 ? this.filters.precioMax : undefined,
      ofertas: this.filters.ofertas || undefined,
      sort: this.filters.sort || undefined
    }).subscribe(products => {
      this.products = products;
      this.loading = false;
    });
  }

  /** Aplicar filtros y actualizar query params */
  applyFilters(): void {
    const queryParams: any = {};
    if (this.filters.search) queryParams.search = this.filters.search;
    if (this.filters.familia) queryParams.familia = this.filters.familia;
    if (this.filters.categories.length) queryParams.category = this.filters.categories.join(',');
    if (this.filters.precioMin > 0) queryParams.precioMin = this.filters.precioMin;
    if (this.filters.precioMax < 300) queryParams.precioMax = this.filters.precioMax;
    if (this.filters.ofertas) queryParams.ofertas = 'true';
    if (this.filters.sort) queryParams.sort = this.filters.sort;

    this.router.navigate([], { queryParams, queryParamsHandling: '' });
    this.showMobileFilters = false;
  }

  /** Toggle categoría en los checkboxes */
  toggleCategory(cat: string): void {
    const idx = this.filters.categories.indexOf(cat);
    if (idx >= 0) {
      this.filters.categories.splice(idx, 1);
    } else {
      this.filters.categories.push(cat);
    }
    this.applyFilters();
  }

  /** Limpiar todos los filtros */
  clearFilters(): void {
    this.filters = { search: '', familia: '', categories: [], precioMin: 0, precioMax: 300, ofertas: false, sort: '' };
    this.applyFilters();
  }

  /** Comprobar si una categoría está seleccionada */
  isCategorySelected(cat: string): boolean {
    return this.filters.categories.includes(cat);
  }
}
