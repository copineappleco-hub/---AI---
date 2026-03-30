import { WeeklyMetrics } from "./types";

export const WEEKLY_METRICS: WeeklyMetrics = {
  budget: 2000,
  startDate: "3月24日",
  endDate: "3月30日",
  customers: 8,
  navigationClicks: 12,
  calls: 6,
  favorites: 18,
};

export const SPENDING_OPTIONS = [
  { id: 'low', label: '20 元以下' },
  { id: 'mid', label: '20 – 30 元' },
  { id: 'high', label: '30 元以上' },
  { id: 'unsure', label: '不太固定' },
] as const;

export const LOYALTY_OPTIONS = [
  { id: 'oneoff', label: '来买一次就走，下次很少再见到' },
  { id: 'some', label: '会有一些眼熟的顾客再来，但不算很多' },
  { id: 'loyal', label: '有不少固定会回来的老客' },
  { id: 'dontknow', label: '说不准，我没有特别留意' },
] as const;
