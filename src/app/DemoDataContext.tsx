/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import { demoPdvs } from '@/features/pdvs/pdvs.data';
import type { Pdv } from '@/features/pdvs/pdv.types';
import { demoCampaigns } from '@/features/campaigns/campaigns.data';
import type { Campaign } from '@/features/campaigns/campaign.types';
import { demoObjectives } from '@/features/objectives/objectives.data';
import type { Objective } from '@/features/objectives/objective.types';
import { demoStarPhotos } from '@/features/star-photo/starPhoto.data';
import type { StarPhoto } from '@/features/star-photo/starPhoto.types';
import type {
  EvidenceSubmission,
  SaveEvidenceResult,
} from '@/features/visits/evidence.types';

const DEMO_DATA_KEY = 'ruta-arcor:demo-data:v1';

interface DemoDataState {
  objectives: Objective[];
  campaigns: Campaign[];
  starPhotos: StarPhoto[];
}

export interface DemoDataContextValue extends DemoDataState {
  pdvs: Pdv[];
  activeCampaign: Campaign | null;
  submitEvidence: (submission: EvidenceSubmission) => SaveEvidenceResult;
  resetDemoData: () => void;
}

const initialDemoData: DemoDataState = {
  objectives: demoObjectives,
  campaigns: demoCampaigns,
  starPhotos: demoStarPhotos,
};

function isDemoDataState(value: unknown): value is DemoDataState {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    Array.isArray(candidate.objectives) &&
    Array.isArray(candidate.campaigns) &&
    Array.isArray(candidate.starPhotos)
  );
}

function loadDemoData(): DemoDataState {
  try {
    const raw = window.localStorage.getItem(DEMO_DATA_KEY);
    if (!raw) {
      return initialDemoData;
    }

    const parsed: unknown = JSON.parse(raw);
    return isDemoDataState(parsed) ? parsed : initialDemoData;
  } catch {
    return initialDemoData;
  }
}

function persistDemoData(state: DemoDataState): boolean {
  try {
    window.localStorage.setItem(DEMO_DATA_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

const DemoDataContext = createContext<DemoDataContextValue | null>(null);

export interface DemoDataProviderProps {
  children: ReactNode;
}

export function DemoDataProvider({ children }: DemoDataProviderProps) {
  const [data, setData] = useState<DemoDataState>(loadDemoData);

  function submitEvidence(submission: EvidenceSubmission): SaveEvidenceResult {
    let nextData: DemoDataState;

    if (submission.scope === 'star-photo') {
      const currentStarPhoto = data.starPhotos.find((item) => item.pdvId === submission.pdvId);
      if (!currentStarPhoto) {
        return { ok: false, message: 'No encontramos el comercio para guardar la Foto Estrella.' };
      }

      if (currentStarPhoto.status === 'pending' || currentStarPhoto.status === 'approved') {
        return { ok: false, message: 'Esta evidencia ya está en revisión o aprobada.' };
      }

      nextData = {
        ...data,
        starPhotos: data.starPhotos.map((item) =>
          item.pdvId === submission.pdvId
            ? {
                ...item,
                status: 'pending',
                rejectionReason: null,
                evidence: {
                  detail: submission.detail.trim(),
                  note: submission.note.trim(),
                  photoDataUrl: submission.photoDataUrl,
                  submittedAt: submission.submittedAt,
                },
              }
            : item,
        ),
      };
    } else {
      const targetId = submission.targetId;
      const currentObjective = data.objectives.find(
        (objective) => objective.id === targetId && objective.pdvId === submission.pdvId,
      );

      if (!currentObjective) {
        return { ok: false, message: 'No encontramos el objetivo que querés relevar.' };
      }

      const scopeMatches =
        (submission.scope === 'campaign' && currentObjective.campaignId !== null) ||
        (submission.scope === 'objective' && currentObjective.campaignId === null);

      if (!scopeMatches) {
        return { ok: false, message: 'El objetivo no pertenece a esta sección.' };
      }

      if (currentObjective.status === 'pending' || currentObjective.status === 'approved') {
        return { ok: false, message: 'Este objetivo ya está en revisión o aprobado.' };
      }

      nextData = {
        ...data,
        objectives: data.objectives.map((objective) =>
          objective.id === currentObjective.id
            ? {
                ...objective,
                status: 'pending',
                rejectionReason: null,
                evidence: {
                  detail: submission.detail.trim(),
                  note: submission.note.trim(),
                  photoDataUrl: submission.photoDataUrl,
                  submittedAt: submission.submittedAt,
                },
              }
            : objective,
        ),
      };
    }

    if (!persistDemoData(nextData)) {
      return {
        ok: false,
        message:
          'No pudimos guardar la evidencia porque el almacenamiento del navegador está lleno. Probá con una foto más liviana o restablecé los datos de la demo.',
      };
    }

    setData(nextData);
    return { ok: true, message: null };
  }

  function resetDemoData(): void {
    persistDemoData(initialDemoData);
    setData(initialDemoData);
  }

  const activeCampaign = data.campaigns.find((campaign) => campaign.active) ?? null;

  return (
    <DemoDataContext.Provider
      value={{
        pdvs: demoPdvs,
        objectives: data.objectives,
        campaigns: data.campaigns,
        starPhotos: data.starPhotos,
        activeCampaign,
        submitEvidence,
        resetDemoData,
      }}
    >
      {children}
    </DemoDataContext.Provider>
  );
}

export function useDemoData(): DemoDataContextValue {
  const context = useContext(DemoDataContext);
  if (!context) {
    throw new Error('useDemoData debe usarse dentro de DemoDataProvider.');
  }
  return context;
}
