import { CircleCheck, CircleDashed, CircleX, Clock3 } from 'lucide-react';
import { StatusPill } from '@/shared/ui/StatusPill/StatusPill';
import { OBJECTIVE_STATUS, PDV_STATUS, STAR_STATUS } from '../status';
import type { ComplianceStatus } from '../pdv.types';

export type StatusSubject = 'objective' | 'pdv' | 'star';

export interface ComplianceStatusPillProps {
  status: ComplianceStatus;
  subject: StatusSubject;
  onColor?: boolean;
}

function StatusIcon({ status }: { status: ComplianceStatus }) {
  if (status === 'approved') {
    return <CircleCheck size={15} aria-hidden="true" />;
  }
  if (status === 'rejected') {
    return <CircleX size={15} aria-hidden="true" />;
  }
  if (status === 'pending') {
    return <Clock3 size={15} aria-hidden="true" />;
  }
  return <CircleDashed size={15} aria-hidden="true" />;
}

export function ComplianceStatusPill({ status, subject, onColor = false }: ComplianceStatusPillProps) {
  const map = subject === 'objective' ? OBJECTIVE_STATUS : subject === 'star' ? STAR_STATUS : PDV_STATUS;
  const presentation = map[status];

  return (
    <StatusPill
      tone={presentation.tone}
      label={presentation.label}
      icon={<StatusIcon status={status} />}
      onColor={onColor}
    />
  );
}
