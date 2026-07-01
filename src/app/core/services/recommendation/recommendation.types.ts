import { Car } from '../dataset/dataset.types';

export type BuyerIntent = 'first_car' | 'family_car' | 'upgrade' | 'frequent_traveller';
export type UsagePattern = 'daily_commute' | 'family_trips' | 'long_drives';
export type BudgetRange = 'under_10_lakh' | 'between_10_20_lakh' | 'above_20_lakh';
export type BuyerPriority = 'safety' | 'low_running_cost' | 'comfort' | 'performance';

export interface RecommendationPreferences {
  intent: BuyerIntent;
  usage: UsagePattern;
  budget: BudgetRange;
  priority: BuyerPriority;
}

export interface CarRecommendation {
  car: Car;
  matchPercent: number;
  score: number;
  reasons: string[];
}
