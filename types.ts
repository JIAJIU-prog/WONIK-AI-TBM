export enum SiteLocation {
  CHEONAN = '천안',
  PYEONGTAEK = '평택',
  HWASEONG = '화성',
  ICHEON = '이천',
  CHEONGJU = '청주',
}

export enum JobGrade {
  GENERAL = '일반작업',
  DANGEROUS = '위험작업',
}

export enum Season {
  GENERAL = '일반',
  WINTER = '동절기',
  SUMMER = '하절기',
}

export interface TBMData {
  leader: string;
  attendees: number;
  site: SiteLocation;
  date: string; // ISO String
  jobGrade: JobGrade;
  jobDetails: string;
  season: Season;
  riskAnalysis?: AIRiskAnalysis;
}

export interface AIRiskAnalysis {
  risks: string[];
  measures: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number; // 0-3
  explanation: string;
}

export interface AccidentCase {
  title: string;
  date: string;
  cause: string;
  measure: string;
}

export const EMERGENCY_CONTACTS: Record<SiteLocation, string> = {
  [SiteLocation.CHEONAN]: '041-925-1119',
  [SiteLocation.PYEONGTAEK]: '031-6191-1119',
  [SiteLocation.HWASEONG]: '031-208-1119',
  [SiteLocation.ICHEON]: '031-5185-9999',
  [SiteLocation.CHEONGJU]: '043-907-9999',
};