import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, of, catchError, tap, map } from 'rxjs';
import { Product } from '../models/product.model';

/**
 * ProductService
 * Gestiona la obtención y filtrado de productos de calzado.
 * Incluye datos mock como fallback si la API no responde.
 */
@Injectable({ providedIn: 'root' })
export class ProductService {

  private readonly API = '/api/products';

  /** Cache de productos */
  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  /** Datos mock de fallback — 20 productos de calzado */
  private readonly MOCK_PRODUCTS: Product[] = [
    { id: 1,  name: 'Runner Pro X',          description: 'Zapatillas de running con amortiguación premium y suela antideslizante.',                price: 129.99, offerPrice: 99.99,  image: '/assets/images/example.jpg', category: 'zapatillas', familia: 'deportivo', stock: 25, featured: true },
    { id: 2,  name: 'Urban Classic',          description: 'Zapatillas urbanas de diseño minimalista para el día a día.',                            price: 89.99,                       image: '/assets/images/male1.jpg', category: 'zapatillas', familia: 'hombre',    stock: 40, featured: true },
    { id: 3,  name: 'Elegance Stiletto',      description: 'Zapatos de tacón elegantes para ocasiones especiales.',                                  price: 149.99, offerPrice: 119.99, image: '/assets/images/female1.jpg', category: 'elegantes',  familia: 'mujer',     stock: 15, featured: true },
    { id: 4,  name: 'Mountain Trek',          description: 'Botas de montaña resistentes al agua con agarre extremo.',                               price: 179.99,                      image: '/assets/images/male2.jpg', category: 'botas',      familia: 'hombre',    stock: 20, featured: true },
    { id: 5,  name: 'Flexi Comfort',          description: 'Mocasines ultraligeros con plantilla ergonómica.',                                       price: 69.99,  offerPrice: 54.99,  image: '/assets/images/male3.jpg', category: 'mocasines',  familia: 'hombre',    stock: 35, featured: false },
    { id: 6,  name: 'Beach Wave',             description: 'Sandalias de verano con suela flexible y diseño moderno.',                               price: 45.99,                       image: '/assets/images/female2.jpg', category: 'sandalias',  familia: 'mujer',     stock: 50, featured: false },
    { id: 7,  name: 'Sprint Junior',          description: 'Zapatillas deportivas para niños con cierre de velcro.',                                 price: 49.99,  offerPrice: 39.99,  image: '/assets/images/child1.jpg', category: 'deportivas', familia: 'infantil',  stock: 30, featured: true },
    { id: 8,  name: 'Chelsea Noir',           description: 'Botines Chelsea de piel sintética con acabado premium.',                                 price: 119.99,                      image: '/assets/images/female3.jpg', category: 'botas',      familia: 'mujer',     stock: 18, featured: true },
    { id: 9,  name: 'Court Ace',              description: 'Zapatillas de tenis con soporte lateral reforzado.',                                     price: 109.99, offerPrice: 89.99,  image: '/assets/images/sport1.jpg', category: 'deportivas', familia: 'deportivo', stock: 22, featured: false },
    { id: 10, name: 'Loafer Premium',         description: 'Mocasines de vestir con detalle de hebilla dorada.',                                     price: 99.99,                       image: '/assets/images/male4.jpg', category: 'mocasines',  familia: 'hombre',    stock: 28, featured: false },
    { id: 11, name: 'Trail Blazer',           description: 'Zapatillas de trail running con protección de roca.',                                    price: 159.99, offerPrice: 129.99, image: '/assets/images/sport2.jpg', category: 'deportivas', familia: 'deportivo', stock: 16, featured: true },
    { id: 12, name: 'Ballerina Rosa',         description: 'Bailarinas cómodas con lazo decorativo para niñas.',                                     price: 35.99,                       image: '/assets/images/child2.jpg', category: 'elegantes',  familia: 'infantil',  stock: 45, featured: false },
    { id: 13, name: 'Oxford Gentleman',       description: 'Zapatos Oxford clásicos de piel con cosido Goodyear.',                                   price: 189.99,                      image: '/assets/images/male5.jpg', category: 'elegantes',  familia: 'hombre',    stock: 12, featured: true },
    { id: 14, name: 'Platform Street',        description: 'Zapatillas con plataforma y diseño streetwear.',                                         price: 79.99,  offerPrice: 64.99,  image: '/assets/images/female4.jpg', category: 'zapatillas', familia: 'mujer',     stock: 33, featured: false },
    { id: 15, name: 'Sandalia Trekking',      description: 'Sandalias deportivas con cierre ajustable y suela Vibram.',                              price: 74.99,                       image: '/assets/images/sport3.jpg', category: 'sandalias',  familia: 'deportivo', stock: 27, featured: false },
    { id: 16, name: 'Sneaker Galaxy',         description: 'Zapatillas de edición limitada con detalles reflectantes.',                              price: 139.99, offerPrice: 109.99, image: '/assets/images/male6.jpg', category: 'zapatillas', familia: 'hombre',    stock: 10, featured: true },
    { id: 17, name: 'Bota Nevada',            description: 'Botas de invierno forradas con pelo sintético.',                                         price: 129.99,                      image: '/assets/images/female5.jpg', category: 'botas',      familia: 'mujer',     stock: 20, featured: false },
    { id: 18, name: 'Aventura Kids',          description: 'Botas de aventura para niños con puntera reforzada.',                                    price: 59.99,  offerPrice: 44.99,  image: '/assets/images/child3.jpg', category: 'botas',      familia: 'infantil',  stock: 38, featured: false },
    { id: 19, name: 'Fitness Pro',            description: 'Zapatillas de crossfit con suela plana y agarre máximo.',                                price: 119.99,                      image: '/assets/images/sport4.jpg', category: 'deportivas', familia: 'deportivo', stock: 24, featured: false },
    { id: 20, name: 'Mule Elegante',          description: 'Mules de tacón bajo con acabado en ante.',                                               price: 84.99,  offerPrice: 69.99,  image: '/assets/images/female6.jpg', category: 'elegantes',  familia: 'mujer',     stock: 19, featured: true },
  ];

  constructor(private http: HttpClient) {}

  // ───────── Obtener productos ─────────

  /**
   * Obtiene productos del servidor, con fallback a datos mock.
   * Soporta filtros opcionales via query params.
   */
  getProducts(filters?: {
    familia?: string;
    category?: string;
    search?: string;
    precioMin?: number;
    precioMax?: number;
    ofertas?: boolean;
    sort?: string;
  }): Observable<Product[]> {
    // Construir query params
    let params = new HttpParams();
    if (filters) {
      if (filters.familia)   params = params.set('familia', filters.familia);
      if (filters.category)  params = params.set('category', filters.category);
      if (filters.search)    params = params.set('search', filters.search);
      if (filters.precioMin) params = params.set('precioMin', filters.precioMin.toString());
      if (filters.precioMax) params = params.set('precioMax', filters.precioMax.toString());
      if (filters.ofertas)   params = params.set('ofertas', 'true');
      if (filters.sort)      params = params.set('sort', filters.sort);
    }

    return this.http.get<Product[]>(this.API, { params }).pipe(
      tap(products => this.productsSubject.next(products)),
      catchError(() => {
        // Fallback: filtrar datos mock localmente
        console.warn('API no disponible, usando datos mock');
        const filtered = this.filterMockProducts(filters);
        this.productsSubject.next(filtered);
        return of(filtered);
      })
    );
  }

  /**
   * Obtiene un producto por su ID.
   */
  getProductById(id: number): Observable<Product | undefined> {
    return this.getProducts().pipe(
      map(products => products.find(p => p.id === id))
    );
  }

  /**
   * Obtiene solo productos destacados.
   */
  getFeaturedProducts(): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.filter(p => p.featured))
    );
  }

  /**
   * Busca productos por nombre o descripción (para el buscador global).
   */
  searchProducts(query: string): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => {
        const q = query.toLowerCase();
        return products.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      })
    );
  }

  // ───────── Filtrado local (fallback mock) ─────────

  /**
   * Filtra los productos mock según los filtros proporcionados.
   */
  private filterMockProducts(filters?: {
    familia?: string;
    category?: string;
    search?: string;
    precioMin?: number;
    precioMax?: number;
    ofertas?: boolean;
    sort?: string;
  }): Product[] {
    let result = [...this.MOCK_PRODUCTS];

    if (!filters) return result;

    // Filtro por familia
    if (filters.familia) {
      result = result.filter(p => p.familia === filters.familia);
    }

    // Filtro por categoría
    if (filters.category) {
      const categories = filters.category.split(',');
      result = result.filter(p => categories.includes(p.category));
    }

    // Filtro por búsqueda
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Filtro por precio
    if (filters.precioMin) {
      result = result.filter(p => (p.offerPrice || p.price) >= filters.precioMin!);
    }
    if (filters.precioMax) {
      result = result.filter(p => (p.offerPrice || p.price) <= filters.precioMax!);
    }

    // Filtro por ofertas
    if (filters.ofertas) {
      result = result.filter(p => p.offerPrice !== undefined);
    }

    // Ordenamiento
    if (filters.sort) {
      switch (filters.sort) {
        case 'price-asc':
          result.sort((a, b) => (a.offerPrice || a.price) - (b.offerPrice || b.price));
          break;
        case 'price-desc':
          result.sort((a, b) => (b.offerPrice || b.price) - (a.offerPrice || a.price));
          break;
        case 'name-asc':
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name-desc':
          result.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case 'newest':
          result.sort((a, b) => b.id - a.id);
          break;
      }
    }

    return result;
  }
}
