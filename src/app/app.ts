import { Component, inject, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingScreenComponent } from './shared/components/loading-screen/loading-screen.component';
import { AppHeaderComponent } from './shared/components/header/header.component';
import { AppFooterComponent } from './shared/components/footer/footer.component';
import { WhatsappFloatingButtonComponent } from './shared/components/whatsapp-button/whatsapp-button.component';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    LoadingScreenComponent,
    AppHeaderComponent,
    AppFooterComponent,
    WhatsappFloatingButtonComponent,
  ],
  template: `
    @if (loadingService.isLoading()) {
      <app-loading-screen />
    }
    <app-header />
    <main id="main-content" class="main-content" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
    <app-whatsapp-button />
  `,
  styles: [`
    .main-content {
      min-height: 100vh;
      padding-top: 88px;

      &:focus { outline: none; }
    }
  `]
})
export class App {
  readonly loadingService = inject(LoadingService);
}
