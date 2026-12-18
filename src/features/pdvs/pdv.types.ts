export type ComplianceStatus = 'not-done' | 'pending' | 'approved' | 'rejected';

export interface Pdv {
  id: string;
  number: number;
  name: string;
  address: string;
  city: string;
}

export interface PdvProgress {
  completed: number;
  total: number;
}
