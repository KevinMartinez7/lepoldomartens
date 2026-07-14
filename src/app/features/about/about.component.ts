import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../core/config/site.config';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="about page-enter">
      <!-- Hero -->
      <section class="page-hero" aria-label="Sobre mí">
        <div class="page-hero__bg" aria-hidden="true"></div>
        <div class="container page-hero__content">
          <nav aria-label="Miga de pan">
            <ol class="breadcrumbs">
              <li><a routerLink="/">Inicio</a></li>
              <li aria-current="page">Sobre mí</li>
            </ol>
          </nav>
          <span class="section-label">El estudio</span>
          <h1>Leopoldo Martens</h1>
          <div class="gold-divider"></div>
          <p class="page-hero__subtitle">Abogado dedicado a brindar asesoramiento jurídico claro, estratégico y personalizado.</p>
        </div>
      </section>

      <!-- About content -->
      <section class="section">
        <div class="container about__layout">
          <!-- Photo -->
          <div class="about__photo">
            <div class="about__photo-placeholder" role="img" aria-label="Fotografía profesional del Dr. Leopoldo Martens">
              <span class="about__photo-monogram" aria-hidden="true">LM</span>
              <div class="about__photo-tag">
                <span class="section-label">Dr. Leopoldo Martens</span>
                <p>Abogado</p>
              </div>
            </div>
          </div>

          <!-- Text -->
          <div class="about__text">
            <span class="section-label">Presentación</span>
            <h2>Compromiso y criterio<br>en cada caso</h2>
            <div class="gold-divider"></div>

            <p>
              El ejercicio del derecho requiere no solo conocimiento técnico, sino también
              la capacidad de escuchar, comprender cada situación y comunicar con claridad
              las opciones disponibles para cada persona.
            </p>
            <p>
              Mi trabajo se orienta a defender los derechos de mis clientes con
              responsabilidad, transparencia y compromiso real con cada caso.
            </p>
            <p>
              Cada situación jurídica es distinta. Por eso, el análisis y la estrategia
              se diseñan de forma individual, sin soluciones genéricas ni promesas que
              no puedo garantizar.
            </p>

            @if (siteConfig.registration !== 'PENDIENTE_DE_COMPLETAR') {
              <div class="about__registration">
                <span class="section-label">Matrícula</span>
                <p>{{ siteConfig.registration }}</p>
              </div>
            }

            <a routerLink="/contacto" class="btn btn--primary" style="margin-top: 1rem;">Solicitar una consulta</a>
          </div>
        </div>
      </section>

      <!-- Values -->
      <section class="section" style="background: var(--color-ivory);" aria-labelledby="values-heading">
        <div class="container">
          <div class="section-header" style="text-align:center; max-width:560px; margin:0 auto var(--space-xl);">
            <span class="section-label">Valores</span>
            <h2 id="values-heading">Principios de trabajo</h2>
            <div class="gold-divider gold-divider--center"></div>
          </div>
          <div class="values-grid">
            <div class="value-item">
              <div class="value-item__num" aria-hidden="true">01</div>
              <h3>Claridad</h3>
              <p>Información precisa y comprensible en cada etapa, sin tecnicismos innecesarios.</p>
            </div>
            <div class="value-item">
              <div class="value-item__num" aria-hidden="true">02</div>
              <h3>Responsabilidad</h3>
              <p>Compromiso real con cada caso, evaluando de manera honesta las posibilidades y los riesgos.</p>
            </div>
            <div class="value-item">
              <div class="value-item__num" aria-hidden="true">03</div>
              <h3>Discreción</h3>
              <p>Manejo reservado y confidencial de cada situación, con el respeto que merece cada persona.</p>
            </div>
            <div class="value-item">
              <div class="value-item__num" aria-hidden="true">04</div>
              <h3>Criterio</h3>
              <p>Análisis fundado de cada caso para definir la estrategia más adecuada a cada situación real.</p>
            </div>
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
      position: relative; z-index: 1; color: white;
      .section-label { color: var(--color-gold); }
      h1 { color: white; margin-top: 0.5rem; }
      .gold-divider { margin-block: 1.5rem; }
    }
    .page-hero__subtitle { color: rgba(255,255,255,0.6); max-width: 480px; }

    .breadcrumbs {
      display: flex; list-style: none; gap: 0.5rem; align-items: center;
      font-size: 0.8125rem; color: rgba(255,255,255,0.4); margin-bottom: 1.5rem;
      li:not(:last-child)::after { content: '/'; margin-left: 0.5rem; }
      a { color: rgba(255,255,255,0.5); &:hover { color: var(--color-gold-light); } }
    }

    .about__layout {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 5rem;
      align-items: start;

      @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
    }

    .about__photo-placeholder {
      aspect-ratio: 3/4;
      background: linear-gradient(135deg, var(--color-stone) 0%, var(--color-ivory) 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    .about__photo-monogram {
      font-family: var(--font-serif);
      font-size: 8rem;
      font-weight: 700;
      color: rgba(199,164,90,0.15);
      line-height: 1;
    }

    .about__photo-tag {
      position: absolute;
      bottom: 1.5rem;
      left: 1.5rem;
      right: 1.5rem;
      background: rgba(255,255,255,0.92);
      padding: 1rem 1.25rem;
      .section-label { display: block; margin-bottom: 0.2rem; }
      p { font-size: 0.875rem; color: var(--color-text-muted); margin: 0; }
    }

    .about__text {
      h2 { margin-bottom: 0.5rem; }
      p { color: var(--color-text-muted); margin-bottom: 1rem; }
    }

    .about__registration {
      margin-top: 1.5rem;
      padding: 1.25rem 1.5rem;
      background: var(--color-ivory);
      border-left: 3px solid var(--color-gold);
      .section-label { display: block; margin-bottom: 0.35rem; }
      p { font-size: 0.9375rem; color: var(--color-charcoal); margin: 0; }
    }

    .values-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2rem;

      @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
      @media (max-width: 500px) { grid-template-columns: 1fr; }
    }

    .value-item {
      h3 { font-size: 1.125rem; margin-bottom: 0.75rem; }
      p { font-size: 0.875rem; color: var(--color-text-muted); line-height: 1.7; }
    }

    .value-item__num {
      font-family: var(--font-serif);
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--color-stone);
      line-height: 1;
      margin-bottom: 1rem;
    }
  `]
})
export class AboutComponent {
  readonly siteConfig = SITE_CONFIG;
}
