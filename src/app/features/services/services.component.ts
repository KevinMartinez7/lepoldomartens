import { Component, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { ServicesDataService } from '../../core/services/services-data.service';
import { Service } from '../../core/models/models';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, NgSwitch, NgSwitchCase, NgSwitchDefault],
  template: `
    <div class="services-page page-enter">
      <!-- Page Hero -->
      <section class="page-hero" aria-label="Encabezado de página">
        <div class="page-hero__bg" aria-hidden="true"></div>
        <div class="container page-hero__content">
          <nav aria-label="Miga de pan">
            <ol class="breadcrumbs">
              <li><a routerLink="/">Inicio</a></li>
              <li aria-current="page">Servicios</li>
            </ol>
          </nav>
          <span class="section-label">Áreas de práctica</span>
          <h1>Servicios jurídicos</h1>
          <div class="gold-divider"></div>
          <p class="page-hero__subtitle">
            Representación y asesoramiento legal en las siguientes materias del derecho.
          </p>
        </div>
      </section>

      <!-- Services list -->
      <section class="section" aria-label="Lista de servicios">
        <div class="container">
          <div class="services-list">
            @for (service of services; track service.id; let i = $index) {
              <article class="service-row reveal" [class.service-row--alt]="i % 2 !== 0">
                <div class="service-row__icon" aria-hidden="true">
                  <ng-container [ngSwitch]="service.icon">
                    <svg *ngSwitchCase="'shield'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    <svg *ngSwitchCase="'gavel'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M14 14l-4-4m0 0L3 17l4 4 7-7m0 0l4-4-3-3-4 4m8-8l2-2-2-2-2 2 2 2z"/></svg>
                    <svg *ngSwitchCase="'car'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-2m-1 0a2 2 0 11-4 0 2 2 0 014 0zm-8 0a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                    <svg *ngSwitchCase="'scale'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 3v18M3 9l9-6 9 6M5 9l-2 7h4L5 9zm14 0l2 7h-4l2-7z"/></svg>
                    <svg *ngSwitchCase="'document'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                    <svg *ngSwitchCase="'contract'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/><path d="M9 12h6M9 16h4"/></svg>
                    <svg *ngSwitchCase="'briefcase'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
                    <svg *ngSwitchCase="'medical'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    <svg *ngSwitchDefault viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="12" cy="12" r="10"/></svg>
                  </ng-container>
                </div>
                <div class="service-row__body">
                  <span class="service-row__num" aria-hidden="true">{{ ('0' + service.id) }}</span>
                  <h2 class="service-row__title">{{ service.title }}</h2>
                  <p class="service-row__desc">{{ service.shortDescription }}</p>
                  <a [routerLink]="['/servicios', service.slug]" class="btn btn--outline-dark" [attr.aria-label]="'Ver detalles de ' + service.title">
                    Ver servicio
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </a>
                </div>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="svc-cta section" style="background: var(--color-ivory);">
        <div class="container svc-cta__inner reveal">
          <div>
            <h2>¿Necesita asesoramiento?</h2>
            <p>Consulte sin compromiso. Cada caso es analizado de manera individual.</p>
          </div>
          <div class="svc-cta__btns">
            <a routerLink="/contacto" class="btn btn--primary">Solicitar consulta</a>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .page-hero {
      position: relative;
      padding: calc(88px + var(--space-xl)) 0 var(--space-xl);
      overflow: hidden;
    }

    .page-hero__bg {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, #111111 0%, #242424 100%);
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse at 80% 50%, rgba(199,164,90,0.08) 0%, transparent 60%);
      }
    }

    .page-hero__content {
      position: relative;
      z-index: 1;
      color: white;

      .section-label { color: var(--color-gold); }
      h1 { color: white; margin-top: 0.5rem; }

      .gold-divider { margin-block: 1.5rem; }
    }

    .page-hero__subtitle {
      color: rgba(255,255,255,0.6);
      max-width: 480px;
    }

    .breadcrumbs {
      display: flex;
      list-style: none;
      gap: 0.5rem;
      align-items: center;
      font-size: 0.8125rem;
      color: rgba(255,255,255,0.4);
      margin-bottom: 1.5rem;

      li:not(:last-child)::after { content: '/'; margin-left: 0.5rem; }
      a {
        color: rgba(255,255,255,0.5);
        &:hover { color: var(--color-gold-light); }
      }
    }

    .services-list {
      display: flex;
      flex-direction: column;
      gap: 1px;
      background: var(--color-stone);
      border: 1px solid var(--color-stone);
    }

    .service-row {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 3rem;
      padding: 3rem;
      background: var(--color-white);
      align-items: start;
      transition: background var(--transition-fast);

      &--alt { background: var(--color-warm-white); }
      &:hover { background: var(--color-ivory); }

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 1.5rem;
        padding: 2rem 1.5rem;
      }
    }

    .service-row__icon {
      width: 64px;
      height: 64px;
      color: var(--color-gold);
      padding: 1rem;
      border: 1px solid var(--color-stone);
      flex-shrink: 0;
      svg { width: 100%; height: 100%; }
    }

    .service-row__num {
      display: block;
      font-family: var(--font-serif);
      font-size: 0.75rem;
      color: var(--color-stone);
      letter-spacing: 0.12em;
      margin-bottom: 0.5rem;
    }

    .service-row__title {
      font-size: clamp(1.25rem, 2vw, 1.75rem);
      margin-bottom: 0.875rem;
    }

    .service-row__desc {
      font-size: 0.9375rem;
      color: var(--color-text-muted);
      line-height: 1.75;
      max-width: 600px;
      margin-bottom: 1.5rem;
    }

    .svc-cta__inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      flex-wrap: wrap;

      h2 { margin-bottom: 0.5rem; }
      p { color: var(--color-text-muted); }
    }
  `]
})
export class ServicesComponent implements AfterViewInit {
  private platformId = inject(PLATFORM_ID);
  readonly services: Service[];

  constructor(private servicesData: ServicesDataService) {
    this.services = this.servicesData.getAll();
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const elements = document.querySelectorAll('.reveal');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); }
          });
        },
        { threshold: 0.1 }
      );
      elements.forEach((el) => observer.observe(el));
    }
  }
}
