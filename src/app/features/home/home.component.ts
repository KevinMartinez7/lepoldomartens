import {
  Component,
  OnInit,
  AfterViewInit,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { ServicesDataService } from '../../core/services/services-data.service';
import { SITE_CONFIG } from '../../core/config/site.config';
import { Service } from '../../core/models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgSwitch, NgSwitchCase, NgSwitchDefault],
  template: `
    <div class="home page-enter">

      <!-- ===== HERO ===== -->
      <section class="hero" aria-label="Presentación principal">
        <div class="hero__bg" aria-hidden="true">
          <div class="hero__bg-gradient"></div>
          <div class="hero__bg-pattern"></div>
          <div class="hero__monogram" aria-hidden="true">LM</div>
        </div>
        <div class="container hero__content">
          <div class="hero__text">
            <span class="section-label">Abogado — Buenos Aires</span>
            <h1 class="hero__title">
              Asesoramiento jurídico<br>
              <em class="hero__title-italic">claro, estratégico</em><br>
              y personalizado.
            </h1>
            <div class="gold-divider"></div>
            <p class="hero__subtitle">
              Defensa de sus derechos con atención profesional, compromiso
              y criterio en cada etapa del proceso.
            </p>
            <div class="hero__cta">
              <a routerLink="/contacto" class="btn btn--primary">Solicitar una consulta</a>
              <a routerLink="/servicios" class="btn btn--outline">Conocer servicios</a>
            </div>
          </div>
        </div>
        <div class="hero__scroll" aria-hidden="true">
          <span></span>
        </div>
      </section>

      <!-- ===== INTRO ===== -->
      <section class="intro section" aria-labelledby="intro-heading">
        <div class="container intro__inner">
          <div class="intro__text reveal">
            <span class="section-label">El estudio</span>
            <h2 id="intro-heading">Asesoramiento jurídico<br>con atención personalizada</h2>
            <div class="gold-divider"></div>
            <p>
              Cada situación jurídica es distinta y merece una evaluación responsable e
              individualizada. El objetivo es brindar claridad sobre sus derechos, analizar
              las alternativas disponibles y acompañarlo en cada decisión con información
              precisa y criterio profesional.
            </p>
            <p>
              La comunicación directa y el compromiso con cada caso son valores centrales
              de este estudio jurídico.
            </p>
            <a routerLink="/sobre-mi" class="btn btn--outline-dark">Conocer más</a>
          </div>
          <div class="intro__image reveal reveal-delay-2">
            <div class="intro__photo-placeholder" role="img" aria-label="Fotografía profesional del Dr. Leopoldo Martens">
              <div class="intro__photo-inner">
                <span class="section-label">Dr. Leopoldo Martens</span>
                <p>Abogado</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== SERVICES ===== -->
      <section class="services-section section" style="background: var(--color-ivory);" aria-labelledby="services-heading">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-label">Áreas de práctica</span>
            <h2 id="services-heading">Servicios jurídicos</h2>
            <div class="gold-divider gold-divider--center"></div>
            <p class="section-subtitle">
              Representación y asesoramiento en las siguientes materias del derecho.
            </p>
          </div>
          <div class="services-grid">
            @for (service of services; track service.id; let i = $index) {
              <article
                class="service-card reveal"
                [style.transition-delay]="(i % 4) * 80 + 'ms'"
              >
                <div class="service-card__icon" aria-hidden="true">
                  <ng-container [ngSwitch]="service.icon">
                    <svg *ngSwitchCase="'shield'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    <svg *ngSwitchCase="'gavel'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 14l-4-4m0 0L3 17l4 4 7-7m0 0l4-4-3-3-4 4m8-8l2-2-2-2-2 2 2 2z"/></svg>
                    <svg *ngSwitchCase="'car'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-2m-1 0a2 2 0 11-4 0 2 2 0 014 0zm-8 0a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                    <svg *ngSwitchCase="'scale'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v18M3 9l9-6 9 6M5 9l-2 7h4L5 9zm14 0l2 7h-4l2-7z"/></svg>
                    <svg *ngSwitchCase="'document'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></svg>
                    <svg *ngSwitchCase="'contract'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/><path d="M9 12h6M9 16h4"/></svg>
                    <svg *ngSwitchCase="'briefcase'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
                    <svg *ngSwitchCase="'medical'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    <svg *ngSwitchDefault viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/></svg>
                  </ng-container>
                </div>
                <div class="service-card__number" aria-hidden="true">{{ '0' + service.id }}</div>
                <h3 class="service-card__title">{{ service.title }}</h3>
                <p class="service-card__desc">{{ service.shortDescription }}</p>
                <a [routerLink]="['/servicios', service.slug]" class="service-card__link" [attr.aria-label]="'Ver servicio: ' + service.title">
                  Ver servicio
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </article>
            }
          </div>
          <div class="services-cta reveal">
            <a routerLink="/servicios" class="btn btn--outline-dark">Ver todos los servicios</a>
          </div>
        </div>
      </section>

      <!-- ===== PROCESS ===== -->
      <section class="process section" aria-labelledby="process-heading">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-label">Metodología</span>
            <h2 id="process-heading">Cómo trabajamos</h2>
            <div class="gold-divider gold-divider--center"></div>
            <p class="section-subtitle">
              Cada situación requiere evaluación individual. Este es el proceso habitual.
            </p>
          </div>
          <div class="process__steps">
            <div class="process__step reveal">
              <div class="process__step-num" aria-hidden="true">01</div>
              <div class="process__step-line" aria-hidden="true"></div>
              <h3>Primera consulta</h3>
              <p>Conversación inicial para comprender su situación, responder inquietudes y orientar sobre las opciones disponibles.</p>
            </div>
            <div class="process__step reveal reveal-delay-1">
              <div class="process__step-num" aria-hidden="true">02</div>
              <div class="process__step-line" aria-hidden="true"></div>
              <h3>Análisis del caso</h3>
              <p>Estudio detallado de la situación, antecedentes, documentación y marco legal aplicable a cada caso particular.</p>
            </div>
            <div class="process__step reveal reveal-delay-2">
              <div class="process__step-num" aria-hidden="true">03</div>
              <div class="process__step-line" aria-hidden="true"></div>
              <h3>Estrategia jurídica</h3>
              <p>Definición de la estrategia más adecuada según el análisis realizado, con información clara sobre plazos y expectativas reales.</p>
            </div>
            <div class="process__step reveal reveal-delay-3">
              <div class="process__step-num" aria-hidden="true">04</div>
              <div class="process__step-line" aria-hidden="true"></div>
              <h3>Seguimiento personalizado</h3>
              <p>Acompañamiento permanente en cada etapa del proceso, con comunicación directa y actualización constante sobre el avance del caso.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== TRUST HIGHLIGHTS ===== -->
      <section class="trust section" style="background: var(--color-ivory);" aria-labelledby="trust-heading">
        <div class="container">
          <h2 id="trust-heading" class="sr-only">Por qué elegirnos</h2>
          <div class="trust__grid">
            <div class="trust__item reveal">
              <div class="trust__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
              </div>
              <h3>Atención clara y directa</h3>
              <p>Comunicación honesta y comprensible, sin tecnicismos innecesarios. Su situación merece claridad.</p>
            </div>
            <div class="trust__item reveal reveal-delay-1">
              <div class="trust__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
              </div>
              <h3>Estrategia adaptada</h3>
              <p>Cada caso es único. La estrategia se diseña en función de los hechos y los objetivos reales de cada cliente.</p>
            </div>
            <div class="trust__item reveal reveal-delay-2">
              <div class="trust__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <h3>Seguimiento profesional</h3>
              <p>Presencia activa en cada etapa del proceso, con información actualizada y respuestas oportunas.</p>
            </div>
            <div class="trust__item reveal reveal-delay-3">
              <div class="trust__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3>Confidencialidad y responsabilidad</h3>
              <p>Manejo reservado y responsable de cada situación, con el compromiso ético que la profesión exige.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== PREMIUM CTA ===== -->
      <section class="premium-cta" aria-labelledby="cta-heading">
        <div class="premium-cta__bg" aria-hidden="true"></div>
        <div class="container premium-cta__content reveal">
          <span class="section-label" style="color: var(--color-gold-light);">Consulta profesional</span>
          <h2 id="cta-heading">
            Cada situación jurídica requiere<br>
            una evaluación responsable.
          </h2>
          <div class="gold-divider gold-divider--center"></div>
          <p>
            Solicite una consulta para analizar su caso de manera personalizada
            y sin compromiso.
          </p>
          <div class="premium-cta__btns">
            <a
              [href]="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary"
              aria-label="Contactar por WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Contactar por WhatsApp
            </a>
            <a routerLink="/contacto" class="btn btn--outline">Enviar consulta</a>
          </div>
        </div>
      </section>

    </div>
  `,
  styles: [`
    // Hero
    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      overflow: hidden;
      margin-top: -88px;
      padding-top: 88px;
    }

    .hero__bg {
      position: absolute;
      inset: 0;
      z-index: 0;
    }

    .hero__bg-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, #111111 0%, #242424 60%, #1a1a1a 100%);
    }

    .hero__bg-pattern {
      position: absolute;
      inset: 0;
      opacity: 0.03;
      background-image: repeating-linear-gradient(
        45deg,
        rgba(199,164,90,0.5) 0px,
        rgba(199,164,90,0.5) 1px,
        transparent 1px,
        transparent 60px
      );
    }

    .hero__monogram {
      position: absolute;
      right: -2rem;
      top: 50%;
      transform: translateY(-50%);
      font-family: var(--font-serif);
      font-size: clamp(12rem, 25vw, 22rem);
      font-weight: 700;
      color: transparent;
      -webkit-text-stroke: 1px rgba(199,164,90,0.08);
      line-height: 1;
      pointer-events: none;
      user-select: none;
      letter-spacing: -0.05em;
    }

    .hero__content {
      position: relative;
      z-index: 1;
      padding-block: var(--space-3xl);
    }

    .hero__text {
      max-width: 680px;

      .section-label { color: var(--color-gold); }
    }

    .hero__title {
      color: var(--color-white);
      font-size: clamp(2.5rem, 5.5vw, 4.5rem);
      line-height: 1.1;
      margin-top: 0.75rem;

      em {
        font-style: italic;
        color: var(--color-gold-light);
      }
    }

    .gold-divider { margin-block: 1.75rem; }

    .hero__subtitle {
      color: rgba(255,255,255,0.65);
      font-size: clamp(1rem, 1.5vw, 1.125rem);
      max-width: 520px;
      line-height: 1.8;
    }

    .hero__cta {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      margin-top: 2.5rem;
    }

    .hero__scroll {
      position: absolute;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 1;

      span {
        display: block;
        width: 1px;
        height: 60px;
        background: linear-gradient(to bottom, transparent, rgba(199,164,90,0.6));
        margin: 0 auto;
        animation: scrollPulse 2s ease-in-out infinite;
      }
    }

    @keyframes scrollPulse {
      0%, 100% { opacity: 0.3; transform: scaleY(0.5); transform-origin: top; }
      50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
    }

    // Intro
    .intro__inner {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;

      @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
    }

    .intro__text {
      h2 { margin-bottom: 0.5rem; }
      p { color: var(--color-text-muted); margin-bottom: 1rem; }
      .btn { margin-top: 0.5rem; }
    }

    .intro__photo-placeholder {
      aspect-ratio: 4/5;
      background: linear-gradient(135deg, var(--color-stone) 0%, var(--color-ivory) 100%);
      display: flex;
      align-items: flex-end;
      padding: 2rem;
      position: relative;
      overflow: hidden;

      &::before {
        content: 'LM';
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-serif);
        font-size: 8rem;
        font-weight: 700;
        color: rgba(199,164,90,0.12);
        pointer-events: none;
      }
    }

    .intro__photo-inner {
      background: rgba(255,255,255,0.9);
      padding: 1.25rem 1.5rem;
      width: 100%;

      .section-label { display: block; margin-bottom: 0.25rem; }
      p { font-size: 0.875rem; color: var(--color-text-muted); margin: 0; }
    }

    // Services Grid
    .section-header {
      text-align: center;
      max-width: 560px;
      margin: 0 auto var(--space-xl);

      h2 { margin-bottom: 0.5rem; }
    }

    .section-subtitle {
      color: var(--color-text-muted);
      margin-top: 1rem;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
      margin-bottom: var(--space-lg);

      @media (max-width: 1100px) { grid-template-columns: repeat(2, 1fr); }
      @media (max-width: 600px) { grid-template-columns: 1fr; }
    }

    .service-card {
      background: var(--color-white);
      padding: 2rem 1.75rem;
      border: 1px solid var(--color-stone);
      transition: all var(--transition-base);
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 0;
        height: 2px;
        background: linear-gradient(90deg, var(--color-gold-dark), var(--color-gold-light));
        transition: width var(--transition-base);
      }

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 40px rgba(0,0,0,0.08);
        border-color: transparent;

        &::after { width: 100%; }

        .service-card__link { color: var(--color-gold-dark); gap: 0.75rem; }
      }
    }

    .service-card__icon {
      width: 40px;
      height: 40px;
      color: var(--color-gold);
      margin-bottom: 1.25rem;

      svg { width: 100%; height: 100%; }
    }

    .service-card__number {
      font-family: var(--font-serif);
      font-size: 0.75rem;
      color: var(--color-stone);
      letter-spacing: 0.1em;
      margin-bottom: 0.75rem;
    }

    .service-card__title {
      font-size: 1.0625rem;
      font-weight: 600;
      margin-bottom: 0.875rem;
      color: var(--color-black);
    }

    .service-card__desc {
      font-size: 0.875rem;
      color: var(--color-text-muted);
      line-height: 1.7;
      margin-bottom: 1.5rem;
    }

    .service-card__link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.8125rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: var(--color-charcoal);
      transition: all var(--transition-fast);
    }

    .services-cta {
      text-align: center;
      padding-top: var(--space-md);
    }

    // Process
    .process__steps {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2rem;

      @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
      @media (max-width: 500px) { grid-template-columns: 1fr; }
    }

    .process__step {
      position: relative;

      h3 {
        font-size: 1.0625rem;
        margin-bottom: 0.75rem;
        color: var(--color-black);
      }

      p {
        font-size: 0.875rem;
        color: var(--color-text-muted);
        line-height: 1.7;
      }
    }

    .process__step-num {
      font-family: var(--font-serif);
      font-size: 3rem;
      font-weight: 700;
      color: var(--color-stone);
      line-height: 1;
      margin-bottom: 1rem;
    }

    .process__step-line {
      width: 40px;
      height: 2px;
      background: linear-gradient(90deg, var(--color-gold-dark), var(--color-gold-light));
      margin-bottom: 1.25rem;
    }

    // Trust
    .trust__grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2rem;

      @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
      @media (max-width: 500px) { grid-template-columns: 1fr; }
    }

    .trust__item {
      h3 {
        font-size: 1.0625rem;
        margin-bottom: 0.75rem;
      }
      p { font-size: 0.875rem; color: var(--color-text-muted); line-height: 1.7; }
    }

    .trust__icon {
      width: 44px;
      height: 44px;
      color: var(--color-gold);
      margin-bottom: 1.25rem;
      svg { width: 100%; height: 100%; }
    }

    // Premium CTA
    .premium-cta {
      position: relative;
      padding-block: var(--space-3xl);
      text-align: center;
      color: var(--color-white);
      overflow: hidden;
    }

    .premium-cta__bg {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, #111111 0%, #242424 100%);

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse at 50% 100%, rgba(199,164,90,0.12) 0%, transparent 70%);
      }
    }

    .premium-cta__content {
      position: relative;
      z-index: 1;

      h2 {
        color: var(--color-white);
        margin-top: 1rem;
      }

      p {
        color: rgba(255,255,255,0.6);
        max-width: 480px;
        margin: 1.25rem auto 0;
      }
    }

    .premium-cta__btns {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 2.5rem;
    }
  `]
})
export class HomeComponent implements AfterViewInit {
  private platformId = inject(PLATFORM_ID);
  readonly services: Service[];
  readonly siteConfig = SITE_CONFIG;

  constructor(private servicesData: ServicesDataService) {
    this.services = this.servicesData.getAll();
  }

  get whatsappUrl(): string {
    const num = this.siteConfig.whatsappNumber;
    const msg = encodeURIComponent(this.siteConfig.whatsappMessage);
    if (num === 'PENDIENTE_DE_COMPLETAR') return '#';
    return `https://wa.me/${num}?text=${msg}`;
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initReveal();
    }
  }

  private initReveal(): void {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }
}
