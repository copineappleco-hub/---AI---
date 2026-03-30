export type Screen = 'overview' | 'q1' | 'q2' | 'result';

export interface WeeklyMetrics {
  budget: number;
  startDate: string;
  endDate: string;
  customers: number;
  navigationClicks: number;
  calls: number;
  favorites: number;
}

export interface UserAnswers {
  spending: 'low' | 'mid' | 'high' | 'unsure' | null;
  spendingNote: string;
  loyalty: 'oneoff' | 'some' | 'loyal' | 'dontknow' | null;
  loyaltyNote: string;
}
