import type { FaqItem, HelpResource } from './help.types';

export const demoHelpResources: HelpResource[] = [
  {
    id: 'resource-video',
    title: 'Video tutorial',
    description: 'En esta demo no hay un video disponible. El recorrido se explica en las preguntas frecuentes.',
    kind: 'tutorial',
  },
  {
    id: 'resource-support',
    title: 'Contactar soporte',
    description: 'No hay un canal de soporte real conectado. Todos los datos de esta demo son ficticios.',
    kind: 'support',
  },
];

export const demoFaqItems: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Qué significa cada estado de un objetivo?',
    answer:
      'No realizado indica que todavía no hay evidencia. Pendiente significa que la foto se envió y espera validación. Aprobado indica que la evidencia cumple el objetivo. Rechazado indica que necesita una nueva carga.',
  },
  {
    id: 'faq-2',
    question: '¿Puedo modificar una evidencia ya enviada?',
    answer:
      'No. Las evidencias pendientes o aprobadas se muestran en modo lectura. Si un objetivo fue rechazado, vas a ver el motivo y podrás cargar una nueva foto.',
  },
  {
    id: 'faq-3',
    question: '¿Por qué no veo la opción Campañas?',
    answer:
      'La opción aparece solo cuando hay una campaña activa. En esta demo, Temporada Dulce 2026 está activa; si se desactiva, el acceso desaparece del inicio.',
  },
  {
    id: 'faq-4',
    question: '¿Dónde se guardan las fotos y los cambios?',
    answer:
      'Esta demo no tiene backend: la sesión, los estados y las evidencias se guardan en el almacenamiento local de tu navegador. Las fotos se comprimen antes de guardarse.',
  },
  {
    id: 'faq-5',
    question: '¿Los comercios y las personas existen?',
    answer:
      'No. Todos los nombres, direcciones, objetivos, evidencias y métricas son ficticios y se usan únicamente para mostrar el recorrido de la aplicación.',
  },
  {
    id: 'faq-6',
    question: '¿Cómo puedo volver al estado inicial?',
    answer:
      'Desde esta misma pantalla podés restablecer los datos de la demo. Eso borra los cambios guardados en el navegador y vuelve a los comercios y evidencias de ejemplo.',
  },
];
