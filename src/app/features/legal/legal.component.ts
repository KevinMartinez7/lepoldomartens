import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-legal',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="legal-page page-enter">
      <section class="page-hero" aria-label="Encabezado de página">
        <div class="page-hero__bg" aria-hidden="true"></div>
        <div class="container page-hero__content">
          <nav aria-label="Miga de pan">
            <ol class="breadcrumbs">
              <li><a routerLink="/">Inicio</a></li>
              <li aria-current="page">{{ pageTitle }}</li>
            </ol>
          </nav>
          <h1>{{ pageTitle }}</h1>
          <div class="gold-divider"></div>
        </div>
      </section>

      <section class="section">
        <div class="container legal__content">
          @if (pageType === 'aviso-legal') {
            <article>
              <h2>Aviso legal</h2>
              <p>
                El presente sitio web es propiedad de Leopoldo Martens, Abogado (en adelante,
                "el titular"). El acceso y uso de este sitio implica la aceptación de las
                condiciones aquí establecidas.
              </p>
              <h3>Objeto</h3>
              <p>
                Este sitio tiene como finalidad informar sobre los servicios jurídicos ofrecidos
                por el titular. La información aquí contenida tiene carácter meramente informativo
                y no constituye asesoramiento jurídico específico ni genera relación profesional alguna.
              </p>
              <h3>Propiedad intelectual</h3>
              <p>
                Los contenidos, diseño y elementos de este sitio son propiedad del titular o de
                terceros que han autorizado su uso. Queda prohibida su reproducción total o
                parcial sin autorización expresa.
              </p>
              <h3>Responsabilidad</h3>
              <p>
                El titular no se responsabiliza por daños derivados del acceso o uso del sitio,
                ni por la veracidad de información proveniente de fuentes externas enlazadas.
                La información de este sitio no reemplaza la consulta con un profesional habilitado.
              </p>
              <h3>Contacto</h3>
              <p>
                Para cualquier consulta relacionada con este aviso legal, puede comunicarse a
                través del formulario de contacto disponible en este sitio.
              </p>
            </article>
          } @else {
            <article>
              <h2>Política de privacidad</h2>
              <p>
                En cumplimiento de la normativa vigente en materia de protección de datos
                personales, se informa sobre el tratamiento de los datos recabados a través
                de este sitio web.
              </p>
              <h3>Responsable del tratamiento</h3>
              <p>
                Leopoldo Martens, Abogado. Los datos de contacto se encuentran disponibles
                en la sección "Contacto" de este sitio.
              </p>
              <h3>Datos recabados</h3>
              <p>
                A través del formulario de contacto se recaban: nombre, correo electrónico,
                teléfono (opcional), área de consulta y descripción del caso. Estos datos
                se utilizan exclusivamente para responder a la consulta del usuario.
              </p>
              <h3>Finalidad del tratamiento</h3>
              <p>
                Los datos son utilizados para gestionar la comunicación con el usuario y
                brindar el asesoramiento solicitado. No se utilizan para fines comerciales
                ni se ceden a terceros salvo obligación legal.
              </p>
              <h3>Conservación de datos</h3>
              <p>
                Los datos se conservan durante el tiempo necesario para gestionar la consulta
                y, en su caso, durante el plazo legalmente exigido.
              </p>
              <h3>Derechos del usuario</h3>
              <p>
                El usuario puede ejercer sus derechos de acceso, rectificación, supresión y
                oposición al tratamiento de sus datos enviando una solicitud a través del
                formulario de contacto o por los medios indicados en la sección "Contacto".
              </p>
              <h3>Seguridad</h3>
              <p>
                Se adoptan medidas técnicas y organizativas adecuadas para garantizar la
                seguridad de los datos personales y prevenir su alteración, pérdida o acceso
                no autorizado.
              </p>
            </article>
          }
          <div class="legal__back">
            <a routerLink="/" class="btn btn--outline-dark">Volver al inicio</a>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .page-hero {
      position: relative; padding: calc(88px + var(--space-xl)) 0 var(--space-xl); overflow: hidden;
    }
    .page-hero__bg {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, #111111 0%, #242424 100%);
    }
    .page-hero__content {
      position: relative; z-index: 1; color: white;
      h1 { color: white; margin-top: 0.5rem; }
      .gold-divider { margin-block: 1.5rem; }
    }
    .breadcrumbs {
      display: flex; list-style: none; gap: 0.5rem; align-items: center;
      font-size: 0.8125rem; color: rgba(255,255,255,0.4); margin-bottom: 1.5rem;
      li:not(:last-child)::after { content: '/'; margin-left: 0.5rem; }
      a { color: rgba(255,255,255,0.5); &:hover { color: var(--color-gold-light); } }
    }

    .legal__content {
      max-width: 760px;

      article {
        h2 { font-size: clamp(1.5rem, 3vw, 2rem); margin-bottom: 1.5rem; }
        h3 { font-size: 1.125rem; margin: 2rem 0 0.75rem; color: var(--color-black); }
        p { color: var(--color-text-muted); margin-bottom: 1rem; line-height: 1.8; }
      }
    }

    .legal__back { margin-top: 3rem; }
  `]
})
export class LegalComponent implements OnInit {
  private route = inject(ActivatedRoute);
  pageType = 'aviso-legal';

  get pageTitle(): string {
    return this.pageType === 'aviso-legal' ? 'Aviso legal' : 'Política de privacidad';
  }

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.pageType = data['pageType'] ?? 'aviso-legal';
    });
  }
}
