import {
  Component,
  OnInit,
  OnDestroy,
  signal,
  HostListener,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { SITE_CONFIG } from '../../../core/config/site.config';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
      <header class="header" [class.header--scrolled]="scrolled()" [class.header--menu-open]="menuOpen()" [class.header--on-home]="isHome()">
      <div class="container header__inner">
        <!-- Logo -->
        <a routerLink="/" class="header__logo" aria-label="Inicio — Leopoldo Martens Abogado">
          <img
            src="assets/brand/logo-leopoldo-martens.svg"
            alt="Leopoldo Martens Abogado"
            width="150"
            height="60"
          />
        </a>

        <!-- Desktop nav -->
        <nav class="header__nav" aria-label="Navegación principal">
          <ul role="list">
            <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Inicio</a></li>
            <li class="has-dropdown">
              <a routerLink="/servicios" routerLinkActive="active">Servicios</a>
              <ul class="dropdown" role="list">
                <li><a routerLink="/servicios/derecho-de-seguros">Derecho de seguros</a></li>
                <li><a routerLink="/servicios/derecho-de-danos">Derecho de daños</a></li>
                <li><a routerLink="/servicios/accidentes-de-transito">Accidentes de tránsito</a></li>
                <li><a routerLink="/servicios/procesos-civiles">Procesos civiles</a></li>
                <li><a routerLink="/servicios/sucesiones">Sucesiones</a></li>
                <li><a routerLink="/servicios/incumplimientos-contractuales">Incumplimientos contractuales</a></li>
                <li><a routerLink="/servicios/reclamos-laborales">Reclamos laborales</a></li>
                <li><a routerLink="/servicios/reclamos-art">Reclamos ante ART</a></li>
              </ul>
            </li>
            <li><a routerLink="/sobre-mi" routerLinkActive="active">Sobre mí</a></li>
            <li><a routerLink="/contacto" routerLinkActive="active">Contacto</a></li>
          </ul>
        </nav>

        <!-- CTA desktop -->
        <a routerLink="/contacto" class="btn btn--primary header__cta">Solicitar consulta</a>

        <!-- Mobile toggle -->
        <button
          class="header__toggle"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-menu"
          aria-label="Abrir menú"
          (click)="toggleMenu()"
        >
          <span class="toggle-bar"></span>
          <span class="toggle-bar"></span>
          <span class="toggle-bar"></span>
        </button>
      </div>

      <!-- Mobile menu -->
      <nav
        id="mobile-menu"
        class="header__mobile"
        [class.open]="menuOpen()"
        aria-label="Menú móvil"
      >
        <ul role="list">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" (click)="closeMenu()">Inicio</a></li>
          <li><a routerLink="/servicios" routerLinkActive="active" (click)="closeMenu()">Servicios</a></li>
          <li class="mobile-sub">
            <a routerLink="/servicios/derecho-de-seguros" (click)="closeMenu()">Derecho de seguros</a>
            <a routerLink="/servicios/derecho-de-danos" (click)="closeMenu()">Derecho de daños</a>
            <a routerLink="/servicios/accidentes-de-transito" (click)="closeMenu()">Accidentes de tránsito</a>
            <a routerLink="/servicios/procesos-civiles" (click)="closeMenu()">Procesos civiles</a>
            <a routerLink="/servicios/sucesiones" (click)="closeMenu()">Sucesiones</a>
            <a routerLink="/servicios/incumplimientos-contractuales" (click)="closeMenu()">Incumplimientos contractuales</a>
            <a routerLink="/servicios/reclamos-laborales" (click)="closeMenu()">Reclamos laborales</a>
            <a routerLink="/servicios/reclamos-art" (click)="closeMenu()">Reclamos ante ART</a>
          </li>
          <li><a routerLink="/sobre-mi" routerLinkActive="active" (click)="closeMenu()">Sobre mí</a></li>
          <li><a routerLink="/contacto" routerLinkActive="active" (click)="closeMenu()">Contacto</a></li>
          <li><a routerLink="/contacto" class="btn btn--primary mobile-cta" (click)="closeMenu()">Solicitar consulta</a></li>
        </ul>
      </nav>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      transition: background var(--transition-base), box-shadow var(--transition-base), padding var(--transition-base);
      padding-block: 1.25rem;

      // Transparent state: solo en home y sin scroll
      &.header--on-home:not(.header--scrolled):not(.header--menu-open) {
        .header__logo img {
          filter: brightness(0) invert(1);
        }

        // Only top-level nav links — NOT dropdown links
        .header__nav > ul > li > a {
          color: rgba(255, 255, 255, 0.85);

          &:hover, &.active {
            color: var(--color-gold-light);
          }
        }

        .header__cta {
          border: 1px solid rgba(255,255,255,0.3);
          background: transparent;
          color: var(--color-white);

          &:hover {
            background: var(--color-gold-dark);
            border-color: var(--color-gold-dark);
            color: var(--color-black);
          }
        }

        .toggle-bar {
          background: var(--color-white) !important;
        }
      }

      &--scrolled {
        background: rgba(252, 251, 248, 0.95);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 1px 0 rgba(0,0,0,0.08);
        padding-block: 0.875rem;
      }

      &--menu-open {
        background: var(--color-warm-white);
      }
    }

    .header__inner {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .header__logo {
      flex-shrink: 0;
      img {
        height: 52px;
        width: auto;
        object-fit: contain;
      }
    }

    .header__nav {
      flex: 1;
      display: flex;
      justify-content: center;

      ul {
        display: flex;
        list-style: none;
        gap: 0.25rem;
        align-items: center;
      }

      a {
        display: block;
        padding: 0.5rem 0.875rem;
        font-size: 0.8125rem;
        font-weight: 500;
        letter-spacing: 0.03em;
        color: var(--color-charcoal);
        transition: color var(--transition-fast), background var(--transition-fast);
        white-space: nowrap;

        &:hover, &.active {
          color: var(--color-gold-dark);
        }
      }

      .has-dropdown {
        position: relative;

        &:hover .dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
        }
      }

      .dropdown {
        position: absolute;
        top: calc(100% + 1rem);
        left: 50%;
        transform: translateX(-50%) translateY(-6px);
        background: #111111;
        border-top: 2px solid var(--color-gold);
        min-width: 260px;
        padding: 0.75rem 0;
        box-shadow: 0 20px 60px rgba(0,0,0,0.35);
        opacity: 0;
        visibility: hidden;
        transition: all var(--transition-fast);
        display: flex;
        flex-direction: column;
        gap: 0;

        // Arrow pointer
        &::before {
          content: '';
          position: absolute;
          top: -8px;
          left: 50%;
          transform: translateX(-50%);
          border: 4px solid transparent;
          border-bottom-color: var(--color-gold);
        }

        li { display: block; }

        a {
          display: flex;
          align-items: center;
          padding: 0.75rem 1.5rem;
          font-size: 0.8125rem;
          font-weight: 400;
          letter-spacing: 0.02em;
          color: rgba(255,255,255,0.65) !important;
          width: 100%;
          transition: all var(--transition-fast);
          border-left: 2px solid transparent;
          gap: 0.625rem;

          &::before {
            content: '';
            display: block;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: var(--color-gold-dark);
            opacity: 0;
            transition: opacity var(--transition-fast);
            flex-shrink: 0;
          }

          &:hover {
            color: var(--color-gold-light) !important;
            background: rgba(199,164,90,0.07);
            border-left-color: var(--color-gold);
            padding-left: 1.75rem;

            &::before { opacity: 1; }
          }
        }
      }
    }

    .header__cta {
      padding: 0.625rem 1.5rem;
      font-size: 0.8125rem;
      flex-shrink: 0;
    }

    .header__toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
      min-width: 44px;
      min-height: 44px;
      align-items: center;
      justify-content: center;

      .toggle-bar {
        width: 22px;
        height: 1.5px;
        background: var(--color-black);
        transition: all var(--transition-base);
        display: block;
      }
    }

    .header__mobile {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: var(--color-warm-white);
      border-top: 1px solid var(--color-stone);
      padding: 1.5rem var(--container-padding) 2rem;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-8px);
      transition: all var(--transition-base);
      max-height: calc(100vh - 80px);
      overflow-y: auto;

      &.open {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      ul {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }

      a {
        display: block;
        padding: 0.75rem 0;
        font-size: 1rem;
        font-weight: 500;
        color: var(--color-charcoal);
        border-bottom: 1px solid transparent;
        transition: color var(--transition-fast);

        &:hover, &.active {
          color: var(--color-gold-dark);
        }
      }

      .mobile-sub {
        padding-left: 1rem;
        border-left: 2px solid var(--color-stone);
        margin-left: 0.5rem;

        a {
          font-size: 0.875rem;
          padding: 0.5rem 0;
          color: var(--color-text-muted);
        }
      }

      .mobile-cta {
        display: inline-flex;
        margin-top: 1rem;
        padding: 0.875rem 2rem;
        border-bottom: none !important;
      }
    }

    @media (max-width: 1023px) {
      .header__nav, .header__cta { display: none; }
      .header__toggle { display: flex; }
      .header__mobile { display: block; }
    }
  `]
})
export class AppHeaderComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  scrolled = signal(false);
  menuOpen = signal(false);
  isHome = signal(false);
  readonly siteConfig = SITE_CONFIG;
  private routerSub!: Subscription;

  ngOnInit(): void {
    this.onScroll();
    // Set initial value
    this.isHome.set(this.router.url === '/');
    // Track route changes
    this.routerSub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.isHome.set((e as NavigationEnd).urlAfterRedirects === '/');
        // Close menu on navigation
        this.closeMenu();
      });
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
    this.routerSub?.unsubscribe();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  toggleMenu(): void {
    const next = !this.menuOpen();
    this.menuOpen.set(next);
    document.body.style.overflow = next ? 'hidden' : '';
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }
}
