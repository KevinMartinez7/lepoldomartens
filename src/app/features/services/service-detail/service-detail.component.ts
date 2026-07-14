import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { ServicesDataService } from '../../../core/services/services-data.service';
import { Service } from '../../../core/models/models';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (service) {
      <div class="service-detail page-enter">
        <!-- Hero -->
        <section class="page-hero" aria-label="Encabezado del servicio">
          <div class="page-hero__bg" aria-hidden="true"></div>
          <div class="container page-hero__content">
            <nav aria-label="Miga de pan">
              <ol class="breadcrumbs">
                <li><a routerLink="/">Inicio</a></li>
                <li><a routerLink="/servicios">Servicios</a></li>
                <li aria-current="page">{{ service.title }}</li>
              </ol>
            </nav>
            <span class="section-label">Área de práctica</span>
            <h1>{{ service.title }}</h1>
            <div class="gold-divider"></div>
            <p class="page-hero__subtitle">{{ service.shortDescription }}</p>
          </div>
        </section>

        <!-- Content -->
        <section class="section">
          <div class="container sd__layout">

            <!-- Main -->
            <article class="sd__main">
              <h2>Sobre este servicio</h2>
              <p class="sd__full-desc">{{ service.fullDescription }}</p>

              <h3>Situaciones frecuentes</h3>
              <ul class="sd__situations" role="list">
                @for (situation of service.situations; track situation) {
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>
                    {{ situation }}
                  </li>
                }
              </ul>

              <div class="sd__disclaimer">
                <p>
                  <strong>Importante:</strong> La descripción de situaciones frecuentes tiene carácter
                  orientativo. Cada caso requiere una evaluación individual para determinar los derechos
                  y acciones disponibles.
                </p>
              </div>
            </article>

            <!-- Sidebar -->
            <aside class="sd__sidebar" aria-label="Contacto rápido">
              <div class="sd__cta-card">
                <h3>¿Su caso encaja aquí?</h3>
                <p>Solicite una consulta para que podamos analizar su situación de manera personalizada.</p>
                <a routerLink="/contacto" class="btn btn--primary" style="width:100%; justify-content: center;">
                  Solicitar consulta
                </a>
                <a
                  [href]="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn--outline-dark wa-btn"
                  style="width:100%; justify-content: center; margin-top: 0.75rem;"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  Consultar por WhatsApp
                </a>
              </div>

              <div class="sd__other-services">
                <h4>Otras áreas de práctica</h4>
                <ul role="list">
                  @for (s of otherServices; track s.id) {
                    <li>
                      <a [routerLink]="['/servicios', s.slug]">{{ s.title }}</a>
                    </li>
                  }
                </ul>
              </div>
            </aside>

          </div>
        </section>
      </div>
    }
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
      max-width: 560px;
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
      a { color: rgba(255,255,255,0.5); &:hover { color: var(--color-gold-light); } }
    }

    .sd__layout {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 4rem;
      align-items: start;

      @media (max-width: 1024px) {
        grid-template-columns: 1fr;
      }
    }

    .sd__main {
      h2 { font-size: clamp(1.5rem, 2.5vw, 2rem); margin-bottom: 1.25rem; }
      h3 { font-size: 1.25rem; margin: 2.5rem 0 1.25rem; }
    }

    .sd__full-desc {
      font-size: 1.0625rem;
      color: var(--color-text-muted);
      line-height: 1.8;
    }

    .sd__situations {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.875rem;

      li {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        font-size: 0.9375rem;
        color: var(--color-charcoal);
        line-height: 1.6;

        svg {
          flex-shrink: 0;
          margin-top: 3px;
          color: var(--color-gold);
        }
      }
    }

    .sd__disclaimer {
      margin-top: 2.5rem;
      padding: 1.25rem 1.5rem;
      background: var(--color-ivory);
      border-left: 3px solid var(--color-gold);

      p { font-size: 0.875rem; color: var(--color-text-muted); line-height: 1.7; margin: 0; }
      strong { color: var(--color-charcoal); }
    }

    .sd__cta-card {
      background: var(--color-black);
      padding: 2rem;
      color: white;
      margin-bottom: 2rem;

      h3 { color: white; font-size: 1.25rem; margin-bottom: 0.875rem; }
      p { color: rgba(255,255,255,0.6); font-size: 0.875rem; line-height: 1.7; margin-bottom: 1.5rem; }
    }

    .sd__other-services {
      border: 1px solid var(--color-stone);
      padding: 1.5rem;

      h4 {
        font-family: var(--font-sans);
        font-size: 0.6875rem;
        font-weight: 600;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--color-gold);
        margin-bottom: 1rem;
      }

      ul {
        list-style: none;
        display: flex;
        flex-direction: column;
      }

      li { border-bottom: 1px solid var(--color-stone); &:last-child { border-bottom: none; } }

      a {
        display: block;
        padding: 0.625rem 0;
        font-size: 0.875rem;
        color: var(--color-charcoal);
        transition: color var(--transition-fast);
        &:hover { color: var(--color-gold-dark); }
      }
    }
  `]
})
export class ServiceDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private servicesData = inject(ServicesDataService);
  readonly siteConfig = SITE_CONFIG;

  service: Service | undefined;
  otherServices: Service[] = [];

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const slug = params['slug'];
      this.service = this.servicesData.getBySlug(slug);
      if (!this.service) {
        this.router.navigate(['/404']);
        return;
      }
      this.otherServices = this.servicesData
        .getAll()
        .filter((s) => s.slug !== slug)
        .slice(0, 5);
    });
  }

  get whatsappUrl(): string {
    const num = this.siteConfig.whatsappNumber;
    const msg = encodeURIComponent(this.siteConfig.whatsappMessage);
    if (num === 'PENDIENTE_DE_COMPLETAR') return '#';
    return `https://wa.me/${num}?text=${msg}`;
  }
}
