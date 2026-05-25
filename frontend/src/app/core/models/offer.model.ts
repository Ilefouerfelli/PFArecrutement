export interface EmploymentOffer {
  id?: number;
  candidateId: number;
  applicationId: number;
  salaryOffer?: number;
  positionTitle?: string;
  offerLetterContent?: string;
  status?: string;
  sentDate?: string;
  expirationDate?: string;
}
