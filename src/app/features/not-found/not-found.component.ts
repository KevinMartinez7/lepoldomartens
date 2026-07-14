import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found page-enter" role="main">
      <div class="not-found__bg" aria-hidden="true">
        <span class="not-found__number">404</span>
      </div>
      <div class="container not-found__content">
        <span class="section-label">Página no encontrada</span>
        <h1>La página que busca<br>no existe.</h1>
        <div class="gold-divider"></div>
        <p>
          Es posible que la dirección haya cambiado o que el contenido
          ya no esté disponible.
        </p>
        <div class="not-found__actions">
          <a routerLink="/" class="btn btn--primary">Volver al inicio</a>
          <a routerLink="/contacto" class="btn btn--outline-dark">Ir a contacto</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found {
      min-height: calc(100vh - 88px);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      background: var(--color-warm-white);
    }

    .not-found__bg {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }

    .not-found__number {
      font-family: var(--font-serif);
      font-size: clamp(10rem, 25vw, 22rem);
      font-weight: 700;
      color: transparent;
      -webkit-text-stroke: 1px rgba(199,164,90,0.12);
      line-height: 1;
      user-select: none;
    }

    .not-found__content {
      position: relative;
      z-index: 1;
      text-align: center;
      padding-block: var(--space-3xl);

      h1 { margin-top: 0.75rem; }
      p { color: var(--color-text-muted); max-width: 420px; margin: 1.25rem auto 0; }

      .gold-divider { margin-inline: auto; margin-block: 1.5rem; }
    }

    .not-found__actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 2.5rem;
    }
  `]
})
export class NotFoundComponent {}
