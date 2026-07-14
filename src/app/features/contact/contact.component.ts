import { Component, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SITE_CONFIG } from '../../core/config/site.config';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  template: `
    <div class="contact-page page-enter">
      <!-- Hero -->
      <section class="page-hero" aria-label="Contacto">
        <div class="page-hero__bg" aria-hidden="true"></div>
        <div class="container page-hero__content">
          <nav aria-label="Miga de pan">
            <ol class="breadcrumbs">
              <li><a routerLink="/">Inicio</a></li>
              <li aria-current="page">Contacto</li>
            </ol>
          </nav>
          <span class="section-label">Consultas</span>
          <h1>Contacto</h1>
          <div class="gold-divider"></div>
          <p class="page-hero__subtitle">
            Consulte sin compromiso. Analizamos su situación de manera personalizada.
          </p>
        </div>
      </section>

      <!-- Contact layout -->
      <section class="section">
        <div class="container contact__layout">

          <!-- Form -->
          <div class="contact__form-wrap">
            <h2>Envíe su consulta</h2>
            <p class="contact__form-intro">
              Complete el formulario y lo redirigiremos a WhatsApp con el mensaje
              armado para que lo envíe con un solo clic.
            </p>

            @if (sent()) {
              <div class="contact__success" role="alert">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <div>
                  <strong>¡Redirigiendo a WhatsApp!</strong>
                  <p>Se abrirá WhatsApp con su consulta lista para enviar.</p>
                </div>
              </div>
            } @else {
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate class="contact__form" aria-label="Formulario de contacto">
                <!-- Name -->
                <div class="form-group" [class.has-error]="isInvalid('name')">
                  <label for="name">Nombre y apellido <span aria-hidden="true">*</span></label>
                  <input
                    id="name"
                    type="text"
                    formControlName="name"
                    autocomplete="name"
                    [attr.aria-invalid]="isInvalid('name') ? 'true' : null"
                    aria-describedby="name-error"
                    placeholder="Su nombre completo"
                  />
                  @if (isInvalid('name')) {
                    <span id="name-error" class="form-error" role="alert">
                      Ingrese su nombre y apellido.
                    </span>
                  }
                </div>

                <!-- Email -->
                <div class="form-group" [class.has-error]="isInvalid('email')">
                  <label for="email">Correo electrónico <span aria-hidden="true">*</span></label>
                  <input
                    id="email"
                    type="email"
                    formControlName="email"
                    autocomplete="email"
                    [attr.aria-invalid]="isInvalid('email') ? 'true' : null"
                    aria-describedby="email-error"
                    placeholder="su@email.com"
                  />
                  @if (isInvalid('email')) {
                    <span id="email-error" class="form-error" role="alert">
                      Ingrese un correo electrónico válido.
                    </span>
                  }
                </div>

                <!-- Phone -->
                <div class="form-group">
                  <label for="phone">Teléfono</label>
                  <input
                    id="phone"
                    type="tel"
                    formControlName="phone"
                    autocomplete="tel"
                    placeholder="Su número de contacto"
                  />
                </div>

                <!-- Subject -->
                <div class="form-group" [class.has-error]="isInvalid('subject')">
                  <label for="subject">Asunto <span aria-hidden="true">*</span></label>
                  <select
                    id="subject"
                    formControlName="subject"
                    [attr.aria-invalid]="isInvalid('subject') ? 'true' : null"
                    aria-describedby="subject-error"
                  >
                    <option value="">Seleccione un área</option>
                    <option value="Derecho de seguros">Derecho de seguros</option>
                    <option value="Derecho de daños">Derecho de daños</option>
                    <option value="Accidentes de tránsito">Accidentes de tránsito</option>
                    <option value="Procesos civiles">Procesos civiles</option>
                    <option value="Sucesiones">Sucesiones</option>
                    <option value="Incumplimientos contractuales">Incumplimientos contractuales</option>
                    <option value="Reclamos laborales">Reclamos laborales</option>
                    <option value="Reclamos ante ART">Reclamos ante ART</option>
                    <option value="Otro">Otro</option>
                  </select>
                  @if (isInvalid('subject')) {
                    <span id="subject-error" class="form-error" role="alert">
                      Seleccione el área de su consulta.
                    </span>
                  }
                </div>

                <!-- Message -->
                <div class="form-group form-group--full" [class.has-error]="isInvalid('message')">
                  <label for="message">Descripción del caso <span aria-hidden="true">*</span></label>
                  <textarea
                    id="message"
                    formControlName="message"
                    rows="5"
                    [attr.aria-invalid]="isInvalid('message') ? 'true' : null"
                    aria-describedby="message-error"
                    placeholder="Describa brevemente su situación. No incluya datos sensibles en este formulario."
                  ></textarea>
                  @if (isInvalid('message')) {
                    <span id="message-error" class="form-error" role="alert">
                      Ingrese la descripción de su caso.
                    </span>
                  }
                </div>

                <!-- Privacy -->
                <div class="form-group form-group--full form-group--check" [class.has-error]="isInvalid('privacy')">
                  <label class="check-label">
                    <input
                      type="checkbox"
                      formControlName="privacy"
                      [attr.aria-invalid]="isInvalid('privacy') ? 'true' : null"
                      aria-describedby="privacy-error"
                    />
                    <span>
                      He leído y acepto la
                      <a routerLink="/politica-de-privacidad" target="_blank">política de privacidad</a>.
                      <span aria-hidden="true"> *</span>
                    </span>
                  </label>
                  @if (isInvalid('privacy')) {
                    <span id="privacy-error" class="form-error" role="alert">
                      Debe aceptar la política de privacidad.
                    </span>
                  }
                </div>

                <div class="form-group--full">
                  <button
                    type="submit"
                    class="btn btn--primary btn--wa-submit"
                    [disabled]="submitting()"
                    [attr.aria-busy]="submitting()"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    @if (submitting()) {
                      Abriendo WhatsApp...
                    } @else {
                      Enviar por WhatsApp
                    }
                  </button>
                  <p class="form-note">* Campos obligatorios. Al enviar se abrirá WhatsApp con su consulta lista para enviar.</p>
                </div>
              </form>
            }
          </div>

          <!-- Sidebar info -->
          <aside class="contact__info" aria-label="Información de contacto">
            <div class="contact__info-block">
              <h3>Información de contacto</h3>
              <div class="contact__info-items">
                @if (siteConfig.phone !== 'PENDIENTE_DE_COMPLETAR') {
                  <div class="contact__info-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.03 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/></svg>
                    <div>
                      <span>Teléfono</span>
                      <a [href]="'tel:' + siteConfig.phone">{{ siteConfig.phone }}</a>
                    </div>
                  </div>
                }
                @if (siteConfig.email !== 'PENDIENTE_DE_COMPLETAR') {
                  <div class="contact__info-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    <div>
                      <span>Email</span>
                      <a [href]="'mailto:' + siteConfig.email">{{ siteConfig.email }}</a>
                    </div>
                  </div>
                }
                @if (siteConfig.address !== 'PENDIENTE_DE_COMPLETAR') {
                  <div class="contact__info-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    <div>
                      <span>Dirección</span>
                      <p>{{ siteConfig.address }}, {{ siteConfig.city }}, {{ siteConfig.province }}</p>
                    </div>
                  </div>
                }
              </div>
            </div>

            <div class="contact__wa-card">
              <h4>Respuesta rápida</h4>
              <p>Para consultas urgentes, puede comunicarse por WhatsApp.</p>
              <a
                [href]="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--primary"
                style="width:100%; justify-content:center;"
                aria-label="Consultar por WhatsApp"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                Consultar por WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
      <!-- Map -->
      <section class="contact__map" aria-label="Ubicación en el mapa">
        <div class="contact__map-header container">
          <span class="section-label">Ubicación</span>
          <h2>Dónde encontrarnos</h2>
          <div class="gold-divider"></div>
          <p class="contact__map-address">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            Sarmiento 46, Tandil, Buenos Aires
          </p>
        </div>
        <div class="contact__map-embed">
          <iframe
            [src]="mapUrl"
            width="100%"
            height="480"
            style="border:0;"
            allowfullscreen
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            title="Ubicación de Leopoldo Martens Abogado — Sarmiento 46, Tandil"
          ></iframe>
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
      position: absolute; inset: 0;
      background: linear-gradient(135deg, #111111 0%, #242424 100%);
      &::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 80% 50%, rgba(199,164,90,0.08) 0%, transparent 60%); }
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

    .contact__layout {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 4rem;
      align-items: start;

      @media (max-width: 1024px) { grid-template-columns: 1fr; }
    }

    .contact__form-wrap {
      h2 { margin-bottom: 0.75rem; }
    }
    .contact__form-intro { color: var(--color-text-muted); margin-bottom: 2rem; }

    .contact__success {
      display: flex; align-items: flex-start; gap: 1rem;
      padding: 1.5rem; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-md);
      svg { color: #16a34a; flex-shrink: 0; margin-top: 2px; }
      strong { display: block; color: var(--color-black); margin-bottom: 0.25rem; }
      p { color: var(--color-text-muted); font-size: 0.875rem; margin: 0; }
    }

    .contact__form {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;

      @media (max-width: 600px) { grid-template-columns: 1fr; }
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;

      &--full { grid-column: 1 / -1; }

      &--check { flex-direction: row; align-items: flex-start; gap: 0; }

      &.has-error {
        label { color: #dc2626; }
        input:not([type=checkbox]), textarea, select { border-color: #dc2626; }
      }

      label {
        font-size: 0.8125rem;
        font-weight: 600;
        color: var(--color-charcoal);
        letter-spacing: 0.02em;
        span[aria-hidden] { color: var(--color-gold-dark); margin-left: 2px; }
      }

      input:not([type=checkbox]), textarea, select {
        padding: 0.75rem 1rem;
        border: 1px solid var(--color-stone);
        background: var(--color-white);
        font-size: 0.9375rem;
        color: var(--color-charcoal);
        transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
        appearance: none;
        outline: none;
        font-family: var(--font-sans);
        width: 100%;

        &::placeholder { color: var(--color-stone); }
        &:focus { border-color: var(--color-gold); box-shadow: 0 0 0 3px rgba(199,164,90,0.12); }
      }

      input[type=checkbox] {
        width: 18px;
        height: 18px;
        min-width: 18px;
        flex-shrink: 0;
        cursor: pointer;
        accent-color: var(--color-gold-dark);
        margin: 0;
      }

      textarea { resize: vertical; min-height: 120px; }
    }

    .check-label {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      cursor: pointer;
      font-size: 0.875rem;
      color: var(--color-charcoal);
      font-weight: 400 !important;

      a { color: var(--color-gold-dark); text-decoration: underline; }
    }

    .form-error {
      font-size: 0.8rem;
      color: #dc2626;
      display: block;
    }

    .form-note {
      font-size: 0.8rem;
      color: var(--color-text-muted);
      margin-top: 0.75rem;
    }

    .btn--wa-submit {
      gap: 0.625rem;
    }

    .contact__info-block {
      border: 1px solid var(--color-stone);
      padding: 1.75rem;
      margin-bottom: 1.5rem;

      h3 { font-size: 1.125rem; margin-bottom: 1.25rem; }
    }

    .contact__info-items {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .contact__info-item {
      display: flex;
      align-items: flex-start;
      gap: 0.875rem;

      svg { width: 20px; height: 20px; flex-shrink: 0; margin-top: 2px; color: var(--color-gold); }

      div {
        span {
          display: block;
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-gold);
          margin-bottom: 0.2rem;
        }

        a, p {
          font-size: 0.9rem;
          color: var(--color-charcoal);
          margin: 0;
          transition: color var(--transition-fast);
        }

        a:hover { color: var(--color-gold-dark); }
      }
    }

    .contact__wa-card {
      background: var(--color-black);
      padding: 1.75rem;
      color: white;

      h4 { color: white; font-size: 1rem; margin-bottom: 0.625rem; }
      p { color: rgba(255,255,255,0.6); font-size: 0.875rem; line-height: 1.7; margin-bottom: 1.25rem; }
    }

    // Map
    .contact__map {
      padding-bottom: 0;
    }

    .contact__map-header {
      padding-block: var(--space-xl) var(--space-lg);

      h2 { margin-bottom: 0.5rem; }
    }

    .contact__map-address {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9375rem;
      color: var(--color-text-muted);
      margin-top: 1rem;

      svg { color: var(--color-gold); flex-shrink: 0; }
    }

    .contact__map-embed {
      width: 100%;
      line-height: 0;
      border-top: 2px solid var(--color-gold);

      iframe {
        display: block;
        width: 100%;
        filter: grayscale(15%) contrast(1.02);
      }
    }
  `]
})
export class ContactComponent {
  private platformId = inject(PLATFORM_ID);
  private sanitizer = inject(DomSanitizer);
  readonly siteConfig = SITE_CONFIG;
  sent = signal(false);
  submitting = signal(false);

  readonly mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.7460222957748!2d-59.14640225151329!3d-37.327789773910965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95911f9c65562caf%3A0xc97cfa52537ce418!2sSarmiento%2046%2C%20B7000%20Tandil%2C%20Provincia%20de%20Buenos%20Aires!5e1!3m2!1ses!2sar!4v1784002584023!5m2!1ses!2sar'
  );

  contactForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20)]],
      privacy: [false, Validators.requiredTrue],
    });
  }

  get whatsappUrl(): string {
    const num = this.siteConfig.whatsappNumber;
    const msg = encodeURIComponent(this.siteConfig.whatsappMessage);
    if (num === 'PENDIENTE_DE_COMPLETAR') return '#';
    return `https://wa.me/${num}?text=${msg}`;
  }

  isInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  private buildWhatsappMessage(): string {
    const v = this.contactForm.value;
    const lines = [
      `Hola Dr. Leopoldo Martens, le escribo desde su sitio web.`,
      ``,
      `*Nombre:* ${v.name}`,
      `*Email:* ${v.email}`,
      v.phone ? `*Teléfono:* ${v.phone}` : null,
      v.subject ? `*Área de consulta:* ${v.subject}` : null,
      ``,
      `*Descripción del caso:*`,
      v.message,
    ];
    return lines.filter((l) => l !== null).join('\n');
  }

  onSubmit(): void {
    this.contactForm.markAllAsTouched();
    if (this.contactForm.invalid) return;

    const num = this.siteConfig.whatsappNumber;
    if (num === 'PENDIENTE_DE_COMPLETAR') return;

    this.submitting.set(true);
    const text = encodeURIComponent(this.buildWhatsappMessage());
    const url = `https://wa.me/${num}?text=${text}`;

    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        window.open(url, '_blank', 'noopener,noreferrer');
        this.submitting.set(false);
        this.sent.set(true);
        this.contactForm.reset();
      }, 400);
    }
  }
}
