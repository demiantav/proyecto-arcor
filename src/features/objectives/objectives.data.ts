import type { Evidence } from '@/features/visits/evidence.types';
import mostradorUrl from '@/assets/demo/evidencia-mostrador.svg';
import gondolaUrl from '@/assets/demo/evidencia-gondola.svg';
import type { Objective } from './objective.types';

function evidence(photoDataUrl: string, detail: string, note: string, submittedAt: string): Evidence {
  return { photoDataUrl, detail, note, submittedAt };
}

const mostrador = (detail: string, note: string, submittedAt: string): Evidence =>
  evidence(mostradorUrl, detail, note, submittedAt);

const gondola = (detail: string, note: string, submittedAt: string): Evidence =>
  evidence(gondolaUrl, detail, note, submittedAt);

function emptyObjective(
  id: string,
  pdvId: string,
  campaignId: string | null,
  order: number,
  title: string,
  description: string,
): Objective {
  return {
    id,
    pdvId,
    campaignId,
    order,
    title,
    description,
    status: 'not-done',
    rejectionReason: null,
    evidence: null,
  };
}

export const demoObjectives: Objective[] = [
  // Kiosco El Trébol — mezcla de estados
  {
    id: 'obj-001-1',
    pdvId: 'pdv-001',
    campaignId: null,
    order: 1,
    title: 'Mostrador principal',
    description: 'Exhibir golosinas y chocolates en el mostrador de atención.',
    status: 'approved',
    rejectionReason: null,
    evidence: mostrador(
      'Exhibición completa en el mostrador',
      'Productos visibles y precios actualizados.',
      '2026-12-15T10:30:00.000Z',
    ),
  },
  {
    id: 'obj-001-2',
    pdvId: 'pdv-001',
    campaignId: null,
    order: 2,
    title: 'Precios visibles',
    description: 'Colocar los carteles de precio junto a cada producto del exhibidor.',
    status: 'pending',
    rejectionReason: null,
    evidence: gondola(
      'Carteles colocados en toda la góndola',
      'Queda pendiente la validación de la evidencia.',
      '2026-12-15T10:42:00.000Z',
    ),
  },
  {
    id: 'obj-001-3',
    pdvId: 'pdv-001',
    campaignId: null,
    order: 3,
    title: 'Material de campaña',
    description: 'Ubicar el material promocional vigente en el frente del comercio.',
    status: 'rejected',
    rejectionReason: 'El material no era visible desde el ingreso al comercio.',
    evidence: mostrador(
      'Material promocional en el frente',
      'Se ubicó detrás del mostrador.',
      '2026-12-15T10:50:00.000Z',
    ),
  },
  emptyObjective(
    'obj-001-4',
    'pdv-001',
    null,
    4,
    'Stock en góndola',
    'Completar el frente de góndola con al menos seis productos.',
  ),

  // Almacén La Esquina — todo aprobado
  {
    id: 'obj-002-1',
    pdvId: 'pdv-002',
    campaignId: null,
    order: 1,
    title: 'Exhibidor de dulces',
    description: 'Armar el exhibidor de dulces en el acceso al salón.',
    status: 'approved',
    rejectionReason: null,
    evidence: gondola(
      'Exhibidor armado en el acceso',
      'Se ve completo desde la entrada.',
      '2026-12-14T09:15:00.000Z',
    ),
  },
  {
    id: 'obj-002-2',
    pdvId: 'pdv-002',
    campaignId: null,
    order: 2,
    title: 'Precios actualizados',
    description: 'Verificar que todos los productos exhibidos tengan su precio visible.',
    status: 'approved',
    rejectionReason: null,
    evidence: mostrador(
      'Precios colocados en el mostrador',
      'Sin observaciones.',
      '2026-12-14T09:22:00.000Z',
    ),
  },
  {
    id: 'obj-002-3',
    pdvId: 'pdv-002',
    campaignId: null,
    order: 3,
    title: 'Material de campaña',
    description: 'Colocar el material de la campaña vigente en el frente del comercio.',
    status: 'approved',
    rejectionReason: null,
    evidence: mostrador(
      'Material de campaña en el frente',
      'Quedó visible junto a la caja.',
      '2026-12-14T09:30:00.000Z',
    ),
  },
  {
    id: 'obj-002-4',
    pdvId: 'pdv-002',
    campaignId: null,
    order: 4,
    title: 'Stock completo',
    description: 'Completar el frente de góndola con al menos seis productos.',
    status: 'approved',
    rejectionReason: null,
    evidence: gondola(
      'Góndola completa',
      'Se completaron los espacios vacíos.',
      '2026-12-14T09:38:00.000Z',
    ),
  },

  // Heladería Polar — con rechazo
  {
    id: 'obj-003-1',
    pdvId: 'pdv-003',
    campaignId: null,
    order: 1,
    title: 'Mostrador de heladería',
    description: 'Exhibir los productos de la marca junto al mostrador de atención.',
    status: 'approved',
    rejectionReason: null,
    evidence: gondola(
      'Productos exhibidos junto al mostrador',
      'Buena visibilidad desde afuera.',
      '2026-12-13T16:05:00.000Z',
    ),
  },
  {
    id: 'obj-003-2',
    pdvId: 'pdv-003',
    campaignId: null,
    order: 2,
    title: 'Cartelería promocional',
    description: 'Ubicar la cartelería vigente en un lugar visible para el público.',
    status: 'rejected',
    rejectionReason: 'La cartelería estaba desactualizada.',
    evidence: mostrador(
      'Cartelería ubicada junto a la caja',
      'Se había colocado la pieza del mes anterior.',
      '2026-12-13T16:15:00.000Z',
    ),
  },
  {
    id: 'obj-003-3',
    pdvId: 'pdv-003',
    campaignId: null,
    order: 3,
    title: 'Exhibición de dulces',
    description: 'Agregar una exhibición de dulces en el sector de espera.',
    status: 'pending',
    rejectionReason: null,
    evidence: mostrador(
      'Exhibición en el sector de espera',
      'Pendiente de revisión.',
      '2026-12-13T16:25:00.000Z',
    ),
  },

  // Librería Papelitos — en curso
  {
    id: 'obj-004-1',
    pdvId: 'pdv-004',
    campaignId: null,
    order: 1,
    title: 'Mostrador principal',
    description: 'Exhibir golosinas y chocolates en el mostrador de atención.',
    status: 'approved',
    rejectionReason: null,
    evidence: mostrador(
      'Exhibición en el mostrador',
      'Productos ordenados por tipo.',
      '2026-12-12T11:40:00.000Z',
    ),
  },
  {
    id: 'obj-004-2',
    pdvId: 'pdv-004',
    campaignId: null,
    order: 2,
    title: 'Precios visibles',
    description: 'Colocar los carteles de precio junto a cada producto del exhibidor.',
    status: 'approved',
    rejectionReason: null,
    evidence: gondola(
      'Precios visibles en la góndola',
      'Sin observaciones.',
      '2026-12-12T11:48:00.000Z',
    ),
  },
  emptyObjective(
    'obj-004-3',
    'pdv-004',
    null,
    3,
    'Material de campaña',
    'Ubicar el material promocional vigente en el frente del comercio.',
  ),
  emptyObjective(
    'obj-004-4',
    'pdv-004',
    null,
    4,
    'Stock en góndola',
    'Completar el frente de góndola con al menos seis productos.',
  ),

  // Kiosco Luna — sin iniciar
  emptyObjective(
    'obj-005-1',
    'pdv-005',
    null,
    1,
    'Mostrador principal',
    'Exhibir golosinas y chocolates en el mostrador de atención.',
  ),
  emptyObjective(
    'obj-005-2',
    'pdv-005',
    null,
    2,
    'Precios visibles',
    'Colocar los carteles de precio junto a cada producto del exhibidor.',
  ),
  emptyObjective(
    'obj-005-3',
    'pdv-005',
    null,
    3,
    'Material de campaña',
    'Ubicar el material promocional vigente en el frente del comercio.',
  ),

  // Campaña activa — Temporada Dulce 2026
  {
    id: 'camp-001-1',
    pdvId: 'pdv-001',
    campaignId: 'camp-001',
    order: 1,
    title: 'Isla de dulces',
    description: 'Armar una isla con los productos de la campaña en un extremo del salón.',
    status: 'approved',
    rejectionReason: null,
    evidence: mostrador(
      'Isla de dulces armada',
      'Buen volumen de productos de la campaña.',
      '2026-12-15T11:05:00.000Z',
    ),
  },
  {
    id: 'camp-001-2',
    pdvId: 'pdv-001',
    campaignId: 'camp-001',
    order: 2,
    title: 'Dinámica de degustación',
    description: 'Ofrecer una degustación de los productos de la campaña durante la visita.',
    status: 'rejected',
    rejectionReason: 'No se observó la degustación activa durante la visita.',
    evidence: gondola(
      'Mesa de degustación preparada',
      'La mesa estaba montada pero no había personal presente.',
      '2026-12-15T11:15:00.000Z',
    ),
  },
  {
    id: 'camp-001-3',
    pdvId: 'pdv-002',
    campaignId: 'camp-001',
    order: 1,
    title: 'Isla de dulces',
    description: 'Armar una isla con los productos de la campaña en un extremo del salón.',
    status: 'approved',
    rejectionReason: null,
    evidence: mostrador(
      'Isla de dulces completa',
      'Productos de la campaña visibles desde el ingreso.',
      '2026-12-14T10:00:00.000Z',
    ),
  },
  {
    id: 'camp-001-4',
    pdvId: 'pdv-002',
    campaignId: 'camp-001',
    order: 2,
    title: 'Cartel de campaña',
    description: 'Colocar el cartel de la campaña en la vidriera principal.',
    status: 'approved',
    rejectionReason: null,
    evidence: gondola(
      'Cartel colocado en la vidriera',
      'Sin observaciones.',
      '2026-12-14T10:08:00.000Z',
    ),
  },
  {
    id: 'camp-001-5',
    pdvId: 'pdv-003',
    campaignId: 'camp-001',
    order: 1,
    title: 'Cartel de campaña',
    description: 'Colocar el cartel de la campaña en la vidriera principal.',
    status: 'pending',
    rejectionReason: null,
    evidence: mostrador(
      'Cartel ubicado en la vidriera',
      'Pendiente de revisión.',
      '2026-12-13T17:00:00.000Z',
    ),
  },
  emptyObjective(
    'camp-001-6',
    'pdv-003',
    'camp-001',
    2,
    'Dinámica de degustación',
    'Ofrecer una degustación de los productos de la campaña durante la visita.',
  ),
];
