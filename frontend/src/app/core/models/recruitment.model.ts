export type RecruitmentStep =
  | 'PRE_SELECTION'
  | 'ENTRETIEN_RH'
  | 'TEST_TECHNIQUE'
  | 'ENTRETIEN_FINAL'
  | 'OFFRE';

export type ApplicationStatus = 'EN_ATTENTE' | 'SELECTIONNE' | 'REJETE';

export interface Job {
  id?: number;
  title: string;
  department?: string;
  description?: string;
  location?: string;
  status?: string;
  createdDate?: string;
}

export interface Application {
  id?: number;
  jobId: number;
  candidateId: number;
  currentStep?: RecruitmentStep;
  status?: ApplicationStatus;
  appliedDate?: string;
  notes?: string;
  recruiterUsername?: string;
  archived?: boolean;
}

export const RECRUITMENT_STEPS: RecruitmentStep[] = [
  'PRE_SELECTION',
  'ENTRETIEN_RH',
  'TEST_TECHNIQUE',
  'ENTRETIEN_FINAL',
  'OFFRE'
];

export const STEP_LABELS: Record<RecruitmentStep, string> = {
  PRE_SELECTION: 'Pré-sélection',
  ENTRETIEN_RH: 'Entretien RH',
  TEST_TECHNIQUE: 'Test technique',
  ENTRETIEN_FINAL: 'Entretien final',
  OFFRE: 'Offre'
};

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  EN_ATTENTE: 'En attente',
  SELECTIONNE: 'Sélectionné',
  REJETE: 'Rejeté'
};
