import { Component, OnDestroy, ElementRef, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';

/**
 * GlobalSearchComponent
 * Buscador con debounce, sugerencias dropdown y navegación por teclado.
 */
@Component({
  selector: 'app-global-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './global-search.component.html',
  styleUrls: ['./global-search.component.scss']
})
export class GlobalSearchComponent implements OnDestroy {
  @ViewChild('searchInput') searchInput!: ElementRef;

  query = '';
  suggestions: Product[] = [];
  showSuggestions = false;
  selectedIndex = -1;

  private searchSubject = new Subject<string>();
  private sub = this.searchSubject.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(q => q.length >= 2 ? this.productService.searchProducts(q) : of([]))
  ).subscribe(results => {
    this.suggestions = results.slice(0, 6);
    this.showSuggestions = this.suggestions.length > 0;
    this.selectedIndex = -1;
  });

  constructor(
    private productService: ProductService,
    private router: Router,
    private elRef: ElementRef
  ) {}

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  /** Evento de input: emitir búsqueda */
  onInput(): void {
    this.searchSubject.next(this.query);
  }

  /** Navegación por teclado */
  onKeyDown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.selectedIndex = Math.min(this.selectedIndex + 1, this.suggestions.length - 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.selectedIndex = Math.max(this.selectedIndex - 1, -1);
        break;
      case 'Enter':
        event.preventDefault();
        if (this.selectedIndex >= 0) {
          this.selectProduct(this.suggestions[this.selectedIndex]);
        } else if (this.query.trim()) {
          this.search();
        }
        break;
      case 'Escape':
        this.showSuggestions = false;
        this.selectedIndex = -1;
        break;
    }
  }

  /** Seleccionar un producto de las sugerencias */
  selectProduct(product: Product): void {
    this.router.navigate(['/product', product.id]);
    this.showSuggestions = false;
    this.query = '';
  }

  /** Buscar y navegar al catálogo */
  search(): void {
    if (this.query.trim()) {
      this.router.navigate(['/catalog'], { queryParams: { search: this.query.trim() } });
      this.showSuggestions = false;
      this.query = '';
    }
  }

  /** Cerrar sugerencias al hacer click fuera */
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event): void {
    if (!this.elRef.nativeElement.contains(event.target)) {
      this.showSuggestions = false;
    }
  }
}
