import { Injectable } from '@angular/core';
import { Service } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ServicesDataService {
  private readonly services: Service[] = [
    {
      id: '1',
      slug: 'derecho-de-seguros',
      title: 'Derecho de Seguros',
      shortDescription:
        'Reclamaciones ante aseguradoras por coberturas denegadas, liquidaciones insuficientes o conflictos derivados de pólizas.',
      fullDescription:
        'El derecho de seguros regula la relación entre asegurados y compañías aseguradoras. Cuando una aseguradora niega o limita indebidamente una cobertura, el asegurado tiene derecho a reclamar. Brindo asesoramiento integral para defender sus intereses ante situaciones de incumplimiento contractual por parte de las aseguradoras.',
      situations: [
        'Rechazo o demora injustificada en el pago de una póliza.',
        'Liquidación de siniestro por un monto inferior al correspondiente.',
        'Conflictos por interpretación de cláusulas contractuales.',
        'Exclusiones de cobertura aplicadas de manera cuestionable.',
        'Rescisión arbitraria de pólizas.',
      ],
      icon: 'shield',
      metaDescription:
        'Asesoramiento jurídico en derecho de seguros: coberturas denegadas, liquidaciones insuficientes y conflictos con aseguradoras.',
    },
    {
      id: '2',
      slug: 'derecho-de-danos',
      title: 'Derecho de Daños',
      shortDescription:
        'Reclamos por daños patrimoniales y extrapatrimoniales sufridos por acción u omisión de terceros.',
      fullDescription:
        'El derecho de daños comprende todo reclamo por perjuicios causados por la conducta de terceros, ya sea por negligencia, impericia o dolo. Analizo cada situación para evaluar la procedencia de la acción y la extensión del daño resarcible, buscando una reparación integral y justa.',
      situations: [
        'Daños causados por productos defectuosos.',
        'Responsabilidad civil de profesionales.',
        'Daños sufridos en establecimientos comerciales o públicos.',
        'Perjuicios por incumplimiento de obligaciones.',
        'Daño moral y daño psicológico acreditables.',
      ],
      icon: 'gavel',
      metaDescription:
        'Reclamos por daños patrimoniales y extrapatrimoniales. Asesoramiento en derecho de daños para defender su derecho a una reparación integral.',
    },
    {
      id: '3',
      slug: 'accidentes-de-transito',
      title: 'Accidentes de Tránsito',
      shortDescription:
        'Representación y asesoramiento en reclamos por lesiones, daños materiales y fallecimiento derivados de accidentes viales.',
      fullDescription:
        'Los accidentes de tránsito pueden generar consecuencias físicas, económicas y emocionales graves. Brindo representación legal para tramitar los reclamos correspondientes frente a aseguradoras, conductores responsables y otros involucrados, buscando la indemnización que corresponda en cada caso.',
      situations: [
        'Lesiones físicas o incapacidad como consecuencia de un accidente.',
        'Daños materiales al vehículo u otros bienes.',
        'Fallecimiento de un familiar y reclamo por daño material y moral.',
        'Demoras o rechazos injustificados por parte de la aseguradora.',
        'Accidentes con vehículos sin seguro.',
      ],
      icon: 'car',
      metaDescription:
        'Reclamos por accidentes de tránsito: lesiones, daños materiales y fallecimiento. Asesoramiento frente a aseguradoras y responsables.',
    },
    {
      id: '4',
      slug: 'procesos-civiles',
      title: 'Procesos Civiles',
      shortDescription:
        'Representación en litigios civiles: cobro de deudas, cumplimiento de contratos, disputas patrimoniales y más.',
      fullDescription:
        'Los procesos civiles abarcan una amplia variedad de conflictos entre particulares. Asisto a mis clientes en todas las etapas del proceso judicial, desde la evaluación inicial hasta la ejecución de sentencia, con estrategia clara y comunicación permanente.',
      situations: [
        'Cobro de deudas y honorarios impagos.',
        'Cumplimiento o resolución de contratos.',
        'Conflictos por derechos reales sobre inmuebles.',
        'Disputas sobre la propiedad o posesión de bienes.',
        'Acciones posesorias y reivindicatorias.',
      ],
      icon: 'scale',
      metaDescription:
        'Representación en procesos civiles: cobro de deudas, contratos, disputas patrimoniales y litigios entre particulares.',
    },
    {
      id: '5',
      slug: 'sucesiones',
      title: 'Sucesiones',
      shortDescription:
        'Trámites sucesorios, declaratoria de herederos, adjudicación de bienes y resolución de conflictos hereditarios.',
      fullDescription:
        'El proceso sucesorio puede ser complejo, especialmente cuando existen múltiples herederos, bienes de diversa naturaleza o desacuerdos entre las partes. Asesoro y represento a herederos en todas las etapas del proceso, buscando una resolución ordenada y justa del patrimonio.',
      situations: [
        'Apertura del proceso sucesorio tras el fallecimiento de un familiar.',
        'Declaratoria de herederos con o sin testamento.',
        'Conflictos entre coherederos sobre la partición de bienes.',
        'Impugnación de testamentos.',
        'Administración provisional del patrimonio durante el proceso.',
      ],
      icon: 'document',
      metaDescription:
        'Asesoramiento en sucesiones: declaratoria de herederos, adjudicación de bienes y resolución de conflictos hereditarios.',
    },
    {
      id: '6',
      slug: 'incumplimientos-contractuales',
      title: 'Incumplimientos Contractuales',
      shortDescription:
        'Defensa ante incumplimientos de contratos: resolución, cumplimiento forzado, daños y perjuicios.',
      fullDescription:
        'Cuando una de las partes no cumple con sus obligaciones contractuales, existen mecanismos legales para reclamar el cumplimiento, la resolución del contrato o la indemnización por los daños causados. Analizo cada contrato y situación para definir la estrategia más adecuada.',
      situations: [
        'Incumplimiento de contratos de compraventa.',
        'Obras o servicios no ejecutados correctamente.',
        'Rescisión unilateral sin causa justificada.',
        'Cláusulas abusivas en contratos de adhesión.',
        'Reclamos por seña o arras en operaciones inmobiliarias.',
      ],
      icon: 'contract',
      metaDescription:
        'Asesoramiento en incumplimientos contractuales: resolución, cumplimiento forzado e indemnización por daños y perjuicios.',
    },
    {
      id: '7',
      slug: 'reclamos-laborales',
      title: 'Reclamos Laborales',
      shortDescription:
        'Defensa de los derechos del trabajador ante despidos, liquidaciones incorrectas, accidentes laborales y otros conflictos.',
      fullDescription:
        'El derecho laboral protege al trabajador frente a situaciones de abuso, despido injustificado o condiciones de trabajo irregulares. Asesoro sobre los derechos que corresponden en cada situación y represento a los trabajadores en las instancias administrativas y judiciales necesarias.',
      situations: [
        'Despidos sin causa justa o con liquidación incorrecta.',
        'Reclamos por horas extra, vacaciones o licencias no abonadas.',
        'Acoso laboral o condiciones de trabajo irregulares.',
        'Trabajo no registrado o registración deficiente.',
        'Conflictos durante la relación laboral.',
      ],
      icon: 'briefcase',
      metaDescription:
        'Reclamos laborales: despidos, liquidaciones, accidentes y derechos del trabajador. Asesoramiento y representación legal.',
    },
    {
      id: '8',
      slug: 'reclamos-art',
      title: 'Reclamos ante ART',
      shortDescription:
        'Reclamos por accidentes de trabajo y enfermedades profesionales ante aseguradoras de riesgos del trabajo.',
      fullDescription:
        'Las Aseguradoras de Riesgos del Trabajo (ART) deben cubrir las consecuencias de los accidentes laborales y enfermedades profesionales. Cuando una ART niega una prestación, otorga una indemnización insuficiente o desconoce el nexo causal con el trabajo, el trabajador tiene derecho a reclamar judicial o extrajudicialmente.',
      situations: [
        'Rechazo o demora en el reconocimiento de un accidente laboral.',
        'Incapacidades laborales sin la prestación correspondiente.',
        'Enfermedades profesionales no reconocidas.',
        'Indemnizaciones insuficientes o incompletas.',
        'Alta médica prematura sin recuperación real.',
      ],
      icon: 'medical',
      metaDescription:
        'Reclamos ante ART por accidentes de trabajo y enfermedades profesionales. Defensa de los derechos del trabajador frente a las aseguradoras.',
    },
  ];

  getAll(): Service[] {
    return this.services;
  }

  getBySlug(slug: string): Service | undefined {
    return this.services.find((s) => s.slug === slug);
  }
}
