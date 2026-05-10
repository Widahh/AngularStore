import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, tap, catchError, map } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { AuthService } from './auth.service';

/**
 * CartService
 * Gestiona el carrito de compras.
 * - Guest: usa localStorage
 * - Logueado: sincroniza con el servidor via HTTP
 * - Merge: al hacer login, fusiona carrito guest con el del servidor
 */
@Injectable({ providedIn: 'root' })
export class CartService {

  private readonly API = '/api/cart';
  private readonly STORAGE_KEY = 'cart';

  /** Estado reactivo del carrito */
  private cartSubject = new BehaviorSubject<CartItem[]>(this.getStoredCart());
  cart$ = this.cartSubject.asObservable();

  /** Contador de items en el carrito */
  cartCount$ = this.cart$.pipe(
    map(items => items.reduce((sum, item) => sum + item.quantity, 0))
  );

  /** Total del carrito */
  cartTotal$ = this.cart$.pipe(
    map(items => items.reduce((sum, item) => {
      const price = item.offerPrice || item.price;
      return sum + (price * item.quantity);
    }, 0))
  );

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {
    // Escuchar cambios de autenticación para sincronizar carrito
    this.authService.isLoggedIn$.subscribe(isLoggedIn => {
      if (isLoggedIn) {
        this.mergeAndSyncCart();
      }
    });
  }

  // ───────── Getters ─────────

  get cart(): CartItem[] {
    return this.cartSubject.value;
  }

  // ───────── Añadir al carrito ─────────

  /**
   * Añade un producto al carrito.
   * Si ya existe, incrementa la cantidad.
   */
  addToCart(item: CartItem): void {
    const currentCart = [...this.cart];
    const existingIndex = currentCart.findIndex(
      ci => ci.productId === item.productId && ci.size === item.size
    );

    if (existingIndex >= 0) {
      // Incrementar cantidad
      currentCart[existingIndex].quantity += item.quantity;
    } else {
      // Nuevo item
      currentCart.push({ ...item });
    }

    this.updateCart(currentCart);
  }

  // ───────── Actualizar cantidad ─────────

  /**
   * Actualiza la cantidad de un item en el carrito.
   */
  updateQuantity(productId: number, quantity: number, size?: string): void {
    const currentCart = [...this.cart];
    const index = currentCart.findIndex(
      ci => ci.productId === productId && ci.size === size
    );

    if (index >= 0) {
      if (quantity <= 0) {
        currentCart.splice(index, 1);
      } else {
        currentCart[index].quantity = quantity;
      }
      this.updateCart(currentCart);
    }
  }

  // ───────── Eliminar del carrito ─────────

  /**
   * Elimina un item del carrito por productId y talla.
   */
  removeFromCart(productId: number, size?: string): void {
    const currentCart = this.cart.filter(
      ci => !(ci.productId === productId && ci.size === size)
    );
    this.updateCart(currentCart);
  }

  // ───────── Vaciar carrito ─────────

  /** Vacía completamente el carrito */
  clearCart(): void {
    this.updateCart([]);
  }

  // ───────── Sincronización ─────────

  /**
   * Obtiene el carrito del servidor (para usuario logueado).
   */
  fetchServerCart(): Observable<CartItem[]> {
    const user = this.authService.currentUser;
    if (!user) return of([]);

    return this.http.get<CartItem[]>(`${this.API}?user=${user.email}`).pipe(
      tap(items => {
        this.cartSubject.next(items);
        this.saveToStorage(items);
      }),
      catchError(() => of(this.cart))
    );
  }

  /**
   * Envía el carrito actual al servidor.
   */
  private syncToServer(cart: CartItem[]): void {
    const user = this.authService.currentUser;
    if (!user) return;

    this.http.post(this.API, { user: user.email, items: cart }).pipe(
      catchError(err => {
        console.error('Error sincronizando carrito:', err);
        return of(null);
      })
    ).subscribe();
  }

  /**
   * Merge del carrito guest con el del servidor al hacer login.
   */
  private mergeAndSyncCart(): void {
    const guestCart = this.getStoredCart();
    if (guestCart.length === 0) {
      // Sin carrito guest, obtener del servidor
      this.fetchServerCart().subscribe();
      return;
    }

    // Merge: el carrito guest tiene prioridad
    this.fetchServerCart().subscribe(serverCart => {
      const merged = [...serverCart];
      for (const guestItem of guestCart) {
        const existing = merged.findIndex(
          si => si.productId === guestItem.productId && si.size === guestItem.size
        );
        if (existing >= 0) {
          merged[existing].quantity += guestItem.quantity;
        } else {
          merged.push(guestItem);
        }
      }
      this.updateCart(merged);
    });
  }

  // ───────── Helpers privados ─────────

  /** Actualiza el carrito en memoria, localStorage y servidor */
  private updateCart(cart: CartItem[]): void {
    this.cartSubject.next(cart);
    this.saveToStorage(cart);

    // Sincronizar con servidor si logueado
    if (this.authService.isLoggedIn) {
      this.syncToServer(cart);
    }
  }

  /** Guarda en localStorage */
  private saveToStorage(cart: CartItem[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
  }

  /** Lee de localStorage */
  private getStoredCart(): CartItem[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }
}
