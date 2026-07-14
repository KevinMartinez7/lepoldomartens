import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-loading-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loading-screen" [class.fade-out]="fadingOut" role="status" aria-label="Cargando sitio">

      <!-- Decorative corner lines -->
      <span class="corner corner--tl" aria-hidden="true"></span>
      <span class="corner corner--tr" aria-hidden="true"></span>
      <span class="corner corner--bl" aria-hidden="true"></span>
      <span class="corner corner--br" aria-hidden="true"></span>

      <div class="loading-inner">

        <!-- Top label -->
        <p class="loading-label" aria-hidden="true">Estudio Jurídico</p>

        <!-- Logo -->
        <div class="loading-logo">
          <img
            src="assets/brand/logo-leopoldo-martens.svg"
            alt="Leopoldo Martens Abogado"
            width="220"
            height="95"
          />
        </div>

        <!-- Gold rule + progress -->
        <div class="loading-rule" aria-hidden="true">
          <span class="loading-rule__line loading-rule__line--left"></span>
          <span class="loading-rule__diamond"></span>
          <span class="loading-rule__line loading-rule__line--right"></span>
        </div>

        <!-- Progress bar -->
        <div class="loading-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100">
          <div class="loading-bar__track">
            <div class="loading-bar__fill"></div>
          </div>
          <span class="loading-bar__pct" aria-hidden="true">{{ pct() }}%</span>
        </div>

        <!-- Tagline -->
        <p class="loading-tagline" aria-hidden="true">
          Asesoramiento jurídico claro y personalizado
        </p>

      </div>
    </div>
  `,
  styles: [`
    .loading-screen {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: var(--color-warm-white);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 700ms cubic-bezier(0.22, 1, 0.36, 1);
      opacity: 1;

      &.fade-out {
        opacity: 0;
        pointer-events: none;
      }
    }

    // Corner decorations
    .corner {
      position: absolute;
      width: 28px;
      height: 28px;
      opacity: 0;
      animation: cornerReveal 600ms cubic-bezier(0.22, 1, 0.36, 1) 200ms both;

      &--tl { top: 2rem; left: 2rem; border-top: 1px solid var(--color-gold); border-left: 1px solid var(--color-gold); }
      &--tr { top: 2rem; right: 2rem; border-top: 1px solid var(--color-gold); border-right: 1px solid var(--color-gold); }
      &--bl { bottom: 2rem; left: 2rem; border-bottom: 1px solid var(--color-gold); border-left: 1px solid var(--color-gold); }
      &--br { bottom: 2rem; right: 2rem; border-bottom: 1px solid var(--color-gold); border-right: 1px solid var(--color-gold); }
    }

    @keyframes cornerReveal {
      from { opacity: 0; transform: scale(0.6); }
      to   { opacity: 1; transform: scale(1); }
    }

    // Inner container
    .loading-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.75rem;
      text-align: center;
    }

    // Top label
    .loading-label {
      font-family: var(--font-sans);
      font-size: 0.625rem;
      font-weight: 600;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--color-gold);
      opacity: 0;
      animation: fadeUp 700ms cubic-bezier(0.22, 1, 0.36, 1) 100ms both;
    }

    // Logo
    .loading-logo {
      opacity: 0;
      animation: fadeUp 800ms cubic-bezier(0.22, 1, 0.36, 1) 300ms both;

      img { object-fit: contain; }
    }

    // Gold ornamental rule
    .loading-rule {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      width: 200px;
      opacity: 0;
      animation: fadeIn 600ms ease 700ms both;
    }

    .loading-rule__line {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--color-gold));

      &--right {
        background: linear-gradient(90deg, var(--color-gold), transparent);
      }
    }

    .loading-rule__diamond {
      width: 5px;
      height: 5px;
      background: var(--color-gold);
      transform: rotate(45deg);
      flex-shrink: 0;
    }

    // Progress bar
    .loading-bar {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      opacity: 0;
      animation: fadeIn 500ms ease 800ms both;
    }

    .loading-bar__track {
      width: 160px;
      height: 1px;
      background: var(--color-stone);
      overflow: hidden;
      position: relative;
    }

    .loading-bar__fill {
      position: absolute;
      top: 0; left: 0;
      height: 100%;
      width: 0;
      background: linear-gradient(90deg, var(--color-gold-dark), var(--color-gold-light), var(--color-gold-dark));
      background-size: 200% 100%;
      animation:
        loadBar 2200ms cubic-bezier(0.4, 0, 0.2, 1) forwards,
        shimmer 1500ms linear 800ms infinite;
    }

    @keyframes loadBar {
      0%   { width: 0%; }
      40%  { width: 55%; }
      70%  { width: 78%; }
      90%  { width: 92%; }
      100% { width: 100%; }
    }

    @keyframes shimmer {
      0%   { background-position: 200% center; }
      100% { background-position: -200% center; }
    }

    .loading-bar__pct {
      font-family: var(--font-sans);
      font-size: 0.625rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      color: var(--color-gold-dark);
      min-width: 2.5rem;
      text-align: center;
      transition: none;
    }

    // Tagline
    .loading-tagline {
      font-family: var(--font-serif);
      font-size: 0.875rem;
      font-style: italic;
      color: var(--color-text-muted);
      letter-spacing: 0.04em;
      opacity: 0;
      animation: fadeUp 700ms cubic-bezier(0.22, 1, 0.36, 1) 1000ms both;
    }

    // Base animations
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    // Reduced motion
    @media (prefers-reduced-motion: reduce) {
      .loading-label, .loading-logo, .loading-rule,
      .loading-bar, .loading-tagline, .corner {
        animation: none;
        opacity: 1;
      }
      .loading-bar__fill {
        animation: none;
        width: 100%;
      }
    }
  `]
})
export class LoadingScreenComponent implements OnInit {
  private loadingService = inject(LoadingService);
  fadingOut = false;
  pct = signal(0);

  private readonly TOTAL = 2600;
  private interval: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.interval = setInterval(() => {
      const current = this.pct();
      if (current < 99) {
        const step = current < 50 ? 3 : current < 80 ? 2 : 1;
        this.pct.set(Math.min(99, current + step));
      }
    }, 60);

    setTimeout(() => {
      if (this.interval) clearInterval(this.interval);
      this.pct.set(100);
      setTimeout(() => {
        this.fadingOut = true;
        setTimeout(() => this.loadingService.hide(), 750);
      }, 300);
    }, this.TOTAL);
  }
}

