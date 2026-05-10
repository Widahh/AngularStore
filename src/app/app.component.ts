import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { CookiesBannerComponent } from './shared/components/cookies-banner/cookies-banner.component';
import { ChatbotWidgetComponent } from './shared/components/chatbot-widget/chatbot-widget.component';
import { LoginModalComponent } from './shared/components/login-modal/login-modal.component';
import { LogoutConfirmModalComponent } from './shared/components/logout-confirm-modal/logout-confirm-modal.component';

/**
 * AppComponent — Layout principal
 * Estructura: Header + main (router-outlet) + Footer
 * Componentes globales: CookiesBanner, ChatbotWidget, LoginModal, LogoutConfirmModal
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    CookiesBannerComponent,
    ChatbotWidgetComponent,
    LoginModalComponent,
    LogoutConfirmModalComponent
  ],
  template: `
    <!-- Header con navbar -->
    <app-header></app-header>

    <!-- Contenido principal -->
    <main class="main-content" id="main-content" role="main">
      <router-outlet></router-outlet>
    </main>

    <!-- Footer -->
    <app-footer></app-footer>

    <!-- Componentes globales -->
    <app-cookies-banner></app-cookies-banner>
    <app-chatbot-widget></app-chatbot-widget>
    <app-login-modal></app-login-modal>
    <app-logout-confirm-modal></app-logout-confirm-modal>
  `,
  styles: [`
    .main-content {
      min-height: calc(100vh - 200px);
    }
  `]
})
export class AppComponent {
  title = 'ShoeVault';
}
