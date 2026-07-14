import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../../core/config/site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer" role="contentinfo">
      <div class="container footer__inner">
        <!-- Col 1: Brand -->
        <div class="footer__brand">
          <a routerLink="/" aria-label="Inicio">
            <img
              src="assets/brand/logo-leopoldo-martens.svg"
              alt="Leopoldo Martens Abogado"
              width="140"
              height="60"
              loading="lazy"
            />
          </a>
          <p class="footer__tagline">
            Asesoramiento jurídico claro,<br>estratégico y personalizado.
          </p>
        </div>

        <!-- Col 2: Navigation -->
        <nav class="footer__nav" aria-label="Pie de página navegación">
          <h3 class="footer__heading">Navegación</h3>
          <ul role="list">
            <li><a routerLink="/">Inicio</a></li>
            <li><a routerLink="/servicios">Servicios</a></li>
            <li><a routerLink="/sobre-mi">Sobre mí</a></li>
            <li><a routerLink="/contacto">Contacto</a></li>
          </ul>
        </nav>

        <!-- Col 3: Services -->
        <nav class="footer__nav" aria-label="Áreas de práctica">
          <h3 class="footer__heading">Áreas de práctica</h3>
          <ul role="list">
            <li><a routerLink="/servicios/derecho-de-seguros">Derecho de seguros</a></li>
            <li><a routerLink="/servicios/derecho-de-danos">Derecho de daños</a></li>
            <li><a routerLink="/servicios/accidentes-de-transito">Accidentes de tránsito</a></li>
            <li><a routerLink="/servicios/procesos-civiles">Procesos civiles</a></li>
            <li><a routerLink="/servicios/sucesiones">Sucesiones</a></li>
            <li><a routerLink="/servicios/incumplimientos-contractuales">Incumplimientos contractuales</a></li>
            <li><a routerLink="/servicios/reclamos-laborales">Reclamos laborales</a></li>
            <li><a routerLink="/servicios/reclamos-art">Reclamos ante ART</a></li>
          </ul>
        </nav>

        <!-- Col 4: Contact -->
        <div class="footer__contact">
          <h3 class="footer__heading">Contacto</h3>
          <address>
            @if (siteConfig.phone !== 'PENDIENTE_DE_COMPLETAR') {
              <p>
                <span class="footer__contact-label">Teléfono</span>
                <a [href]="'tel:' + siteConfig.phone">{{ siteConfig.phone }}</a>
              </p>
            }
            @if (siteConfig.email !== 'PENDIENTE_DE_COMPLETAR') {
              <p>
                <span class="footer__contact-label">Email</span>
                <a [href]="'mailto:' + siteConfig.email">{{ siteConfig.email }}</a>
              </p>
            }
            @if (siteConfig.city !== 'PENDIENTE_DE_COMPLETAR') {
              <p>
                <span class="footer__contact-label">Ubicación</span>
                {{ siteConfig.city }}, {{ siteConfig.province }}
              </p>
            }
          </address>
          <a
            [href]="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--primary footer__wa"
            aria-label="Consultar por WhatsApp"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Consultar por WhatsApp
          </a>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="footer__bottom">
        <div class="container footer__bottom-inner">
          <p class="footer__copyright">
            &copy; {{ currentYear }} Leopoldo Martens — Abogado. Todos los derechos reservados.
          </p>
          <nav aria-label="Legal">
            <a routerLink="/aviso-legal">Aviso legal</a>
            <span aria-hidden="true">·</span>
            <a routerLink="/politica-de-privacidad">Política de privacidad</a>
          </nav>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, #111111 0%, #242424 100%);
      color: rgba(255,255,255,0.7);
      padding-top: var(--space-3xl);
    }

    .footer__inner {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1.2fr 1.5fr;
      gap: 3rem;
      padding-bottom: var(--space-xl);
      border-bottom: 1px solid rgba(255,255,255,0.08);

      @media (max-width: 1024px) {
        grid-template-columns: 1fr 1fr;
        gap: 2.5rem;
      }

      @media (max-width: 600px) {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }

    .footer__brand {
      img { margin-bottom: 1.25rem; filter: brightness(0) invert(1); opacity: 0.9; }
    }

    .footer__tagline {
      font-size: 0.875rem;
      line-height: 1.75;
      color: rgba(255,255,255,0.5);
    }

    .footer__heading {
      font-family: var(--font-sans);
      font-size: 0.6875rem;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-gold);
      margin-bottom: 1.25rem;
    }

    .footer__nav ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.625rem;

      a {
        font-size: 0.875rem;
        color: rgba(255,255,255,0.6);
        transition: color var(--transition-fast);

        &:hover { color: var(--color-gold-light); }
      }
    }

    .footer__contact {
      address {
        font-style: normal;
        display: flex;
        flex-direction: column;
        gap: 0.875rem;
        margin-bottom: 1.5rem;
      }

      p {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
        font-size: 0.875rem;
        color: rgba(255,255,255,0.6);
      }

      a {
        color: rgba(255,255,255,0.6);
        transition: color var(--transition-fast);
        &:hover { color: var(--color-gold-light); }
      }
    }

    .footer__contact-label {
      font-size: 0.6875rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--color-gold);
    }

    .footer__wa {
      font-size: 0.8125rem;
      padding: 0.75rem 1.5rem;
    }

    .footer__bottom {
      padding-block: 1.5rem;
    }

    .footer__bottom-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;

      nav {
        display: flex;
        align-items: center;
        gap: 0.75rem;

        a {
          font-size: 0.8125rem;
          color: rgba(255,255,255,0.4);
          transition: color var(--transition-fast);
          &:hover { color: rgba(255,255,255,0.7); }
        }

        span { color: rgba(255,255,255,0.2); }
      }
    }

    .footer__copyright {
      font-size: 0.8125rem;
      color: rgba(255,255,255,0.35);
    }
  `]
})
export class AppFooterComponent {
  readonly siteConfig = SITE_CONFIG;
  readonly currentYear = new Date().getFullYear();

  get whatsappUrl(): string {
    const num = this.siteConfig.whatsappNumber;
    const msg = encodeURIComponent(this.siteConfig.whatsappMessage);
    if (num === 'PENDIENTE_DE_COMPLETAR') return '#';
    return `https://wa.me/${num}?text=${msg}`;
  }
}
