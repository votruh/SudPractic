export enum CourtLevel {
  Supreme = "ВС РФ (Supreme Court)",
  Cassation = "Кассация (Cassation Court)",
  Appeal = "Апелляция (Appeal Court)"
}

export interface CaseData {
  id: number;
  title: string;
  courtLevel: CourtLevel;
  courtName: string;
  caseNumber: string;
  date: string; // ISO format for sorting
  displayDate: string;
  parties: string;
  summary: string;
  keyPoint: string;
  outcome: string;
  tags: string[];
}