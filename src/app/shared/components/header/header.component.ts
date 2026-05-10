import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { GlobalSearchComponent } from '../global-search/global-search.component';

/**
 * HeaderComponent
 * Navbar principal con logo, navegación, offcanvas mobile,
 * botón login con estado, badge carrito, toggle dark mode.
 * Barra secundaria con familias y buscador (solo en catálogo).
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, GlobalSearchComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  /** Estado de autenticación */
  isLoggedIn = false;
  userName = '';

  /** Contador de items en carrito */
  cartCount = 0;

  /** Dark mode */
  isDarkMode = false;

  /** Mostrar barra secundaria (solo en /catalog) */
  showSecondaryBar = false;

  /** Familia activa en la barra secundaria */
  activeFamilia = '';

  private subs: Subscription[] = [];

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Suscribirse al estado de autenticación
    this.subs.push(
      this.authService.isLoggedIn$.subscribe(isLogged => {
        this.isLoggedIn = isLogged;
      }),
      this.authService.currentUser$.subscribe(user => {
        this.userName = user?.name || '';
      }),
      // Suscribirse al contador del carrito
      this.cartService.cartCount$.subscribe(count => {
        this.cartCount = count;
      }),
      // Detectar ruta para mostrar/ocultar barra secundaria
      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe((event: any) => {
        this.showSecondaryBar = event.urlAfterRedirects.startsWith('/catalog');
      })
    );

    // Inicializar dark mode desde localStorage
    this.isDarkMode = localStorage.getItem('darkMode') === 'true';
    this.applyDarkMode();
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  /** Toggle dark mode */
  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('darkMode', String(this.isDarkMode));
    this.applyDarkMode();
  }

  /** Aplicar dark mode al document */
  private applyDarkMode(): void {
    document.documentElement.setAttribute(
      'data-theme',
      this.isDarkMode ? 'dark' : 'light'
    );
  }

  /** Abrir modal de login */
  openLogin(): void {
    if (this.isLoggedIn) {
      this.authService.triggerLogoutModal(true);
    } else {
      this.authService.triggerLoginModal(true);
    }
  }

  /** Navegar al catálogo filtrando por familia */
  filterByFamilia(familia: string): void {
    this.activeFamilia = familia;
    this.router.navigate(['/catalog'], { queryParams: { familia } });
  }
}
