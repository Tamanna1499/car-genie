import { Injectable, inject } from '@angular/core';

import { Car, Review } from '../dataset/dataset.types';
import { DatasetService } from '../dataset/dataset.service';
import {
  BuyerIntent,
  BuyerPriority,
  BudgetRange,
  CarRecommendation,
  RecommendationPreferences,
  UsagePattern,
} from './recommendation.types';

type ScoreField =
  | 'price_lakh_inr'
  | 'global_ncap_safety_rating'
  | 'airbags'
  | 'esc'
  | 'reliability_score'
  | 'seating_capacity'
  | 'boot_space_litres'
  | 'power_bhp'
  | 'torque_nm'
  | 'mileage_kmpl'
  | 'range_km'
  | 'avg_service_cost_index'
  | 'sunroof'
  | 'touchscreen_infotainment_inches'
  | 'cruise_control'
  | 'review_rating';

type RecommendationWeights = Partial<Record<ScoreField, number>>;

const MAX_FIELD_VALUES: Record<ScoreField, number> = {
  price_lakh_inr: 31.4,
  global_ncap_safety_rating: 5,
  airbags: 6,
  esc: 1,
  reliability_score: 5,
  seating_capacity: 7,
  boot_space_litres: 600,
  power_bhp: 200,
  torque_nm: 350,
  mileage_kmpl: 35,
  range_km: 500,
  avg_service_cost_index: 1,
  sunroof: 1,
  touchscreen_infotainment_inches: 10,
  cruise_control: 1,
  review_rating: 5,
};

@Injectable({
  providedIn: 'root',
})
export class RecommendationService {
  private readonly datasetService = inject(DatasetService);

  getRecommendations(preferences: RecommendationPreferences, limit = 3): CarRecommendation[] {
    const budgetFilteredCars = this.filterCarsByBudget(this.datasetService.getCars(), preferences.budget);
    const weights = this.generateWeights(preferences);
    const reviews = this.datasetService.getReviews();

    return budgetFilteredCars
      .map((car) => this.scoreCar(car, weights, reviews, preferences))
      .sort((left, right) => right.score - left.score || left.car.price_lakh_inr - right.car.price_lakh_inr)
      .slice(0, limit);
  }

  private filterCarsByBudget(cars: readonly Car[], budget: BudgetRange): readonly Car[] {
    return cars.filter((car) => {
      if (budget === 'under_10_lakh') {
        return car.price_lakh_inr < 10;
      }

      if (budget === 'between_10_20_lakh') {
        return car.price_lakh_inr >= 10 && car.price_lakh_inr <= 20;
      }

      return car.price_lakh_inr > 20;
    });
  }

  private generateWeights(preferences: RecommendationPreferences): RecommendationWeights {
    return this.mergeWeights(
      this.getIntentWeights(preferences.intent),
      this.getUsageWeights(preferences.usage),
      this.getPriorityWeights(preferences.priority),
      {
        reliability_score: 1,
        review_rating: 1,
      }
    );
  }

  private scoreCar(
    car: Car,
    weights: RecommendationWeights,
    reviews: readonly Review[],
    preferences: RecommendationPreferences
  ): CarRecommendation {
    const weightedScores = Object.entries(weights).map(([field, weight]) => {
      const scoreField = field as ScoreField;
      return this.getNormalizedFieldScore(car, scoreField, reviews) * weight;
    });
    const totalWeight = Object.values(weights).reduce((total, weight) => total + weight, 0);
    const score = totalWeight ? weightedScores.reduce((total, value) => total + value, 0) / totalWeight : 0;
    const matchPercent = Math.round(score * 100);

    return {
      car,
      score,
      matchPercent,
      reasons: this.getReasons(car, weights, reviews, preferences),
    };
  }

  private getIntentWeights(intent: BuyerIntent): RecommendationWeights {
    if (intent === 'first_car') {
      return {
        global_ncap_safety_rating: 2,
        airbags: 1,
        esc: 1,
        reliability_score: 2,
        price_lakh_inr: 2,
      };
    }

    if (intent === 'family_car') {
      return {
        global_ncap_safety_rating: 2,
        seating_capacity: 1,
        boot_space_litres: 2,
      };
    }

    if (intent === 'upgrade') {
      return {
        power_bhp: 1,
        torque_nm: 1,
        touchscreen_infotainment_inches: 1,
        sunroof: 1,
        cruise_control: 1,
        reliability_score: 1,
      };
    }

    return {
      boot_space_litres: 2,
      mileage_kmpl: 1,
      range_km: 1,
      power_bhp: 1,
      cruise_control: 1,
    };
  }

  private getUsageWeights(usage: UsagePattern): RecommendationWeights {
    if (usage === 'daily_commute') {
      return {
        mileage_kmpl: 2,
        range_km: 2,
        avg_service_cost_index: 1,
        reliability_score: 1,
      };
    }

    if (usage === 'family_trips') {
      return {
        seating_capacity: 1,
        boot_space_litres: 2,
        global_ncap_safety_rating: 2,
      };
    }

    return {
      cruise_control: 1,
      boot_space_litres: 1,
      power_bhp: 1,
      torque_nm: 1,
    };
  }

  private getPriorityWeights(priority: BuyerPriority): RecommendationWeights {
    if (priority === 'safety') {
      return {
        global_ncap_safety_rating: 3,
        airbags: 2,
        esc: 2,
      };
    }

    if (priority === 'low_running_cost') {
      return {
        mileage_kmpl: 3,
        range_km: 3,
        avg_service_cost_index: 2,
      };
    }

    if (priority === 'comfort') {
      return {
        seating_capacity: 1,
        boot_space_litres: 1,
        sunroof: 1,
        touchscreen_infotainment_inches: 1,
        cruise_control: 1,
      };
    }

    return {
      power_bhp: 3,
      torque_nm: 3,
    };
  }

  private mergeWeights(...weightGroups: RecommendationWeights[]): RecommendationWeights {
    return weightGroups.reduce<RecommendationWeights>((merged, weightGroup) => {
      Object.entries(weightGroup).forEach(([field, weight]) => {
        const scoreField = field as ScoreField;
        merged[scoreField] = (merged[scoreField] ?? 0) + weight;
      });

      return merged;
    }, {});
  }

  private getNormalizedFieldScore(car: Car, field: ScoreField, reviews: readonly Review[]): number {
    if (field === 'price_lakh_inr') {
      return 1 - this.normalize(car.price_lakh_inr, MAX_FIELD_VALUES.price_lakh_inr);
    }

    if (field === 'avg_service_cost_index') {
      return this.getServiceCostScore(car.avg_service_cost_index);
    }

    if (field === 'review_rating') {
      return this.normalize(this.getAverageReviewRating(car, reviews), MAX_FIELD_VALUES.review_rating);
    }

    if (field === 'mileage_kmpl' && car.fuel_type === 'EV') {
      return 0;
    }

    if (field === 'range_km' && car.fuel_type !== 'EV') {
      return 0;
    }

    const value = car[field];

    if (typeof value === 'boolean') {
      return value ? 1 : 0;
    }

    if (typeof value !== 'number') {
      return 0;
    }

    return this.normalize(value, MAX_FIELD_VALUES[field]);
  }

  private getReasons(
    car: Car,
    weights: RecommendationWeights,
    reviews: readonly Review[],
    preferences: RecommendationPreferences
  ): string[] {
    return Object.entries(weights)
      .map(([field, weight]) => {
        const scoreField = field as ScoreField;
        const normalizedScore = this.getNormalizedFieldScore(car, scoreField, reviews);
        return {
          field: scoreField,
          normalizedScore,
          contribution: normalizedScore * weight,
        };
      })
      .sort((left, right) => right.contribution - left.contribution)
      .map(({ field, normalizedScore }) => this.getReasonForField(car, field, normalizedScore, reviews, preferences))
      .filter((reason, index, reasons) => reasons.indexOf(reason) === index)
      .slice(0, 3);
  }

  private getReasonForField(
    car: Car,
    field: ScoreField,
    normalizedScore: number,
    reviews: readonly Review[],
    preferences: RecommendationPreferences
  ): string {
    if (field === 'price_lakh_inr') {
      return this.getBudgetReason(preferences.budget, normalizedScore);
    }

    if (field === 'global_ncap_safety_rating') {
      return this.getSafetyReason(normalizedScore);
    }

    if (field === 'airbags') {
      return this.getProtectionReason(normalizedScore);
    }

    if (field === 'esc') {
      return car.esc
        ? this.getControlReason(normalizedScore)
        : 'Keeps things predictable and easy to handle';
    }

    if (field === 'reliability_score') {
      return this.getReliabilityReason(normalizedScore);
    }

    if (field === 'seating_capacity') {
      return this.getSpaceReason(normalizedScore, car.seating_capacity > 4 ? 'people' : 'daily use');
    }

    if (field === 'boot_space_litres') {
      return this.getLuggageReason(normalizedScore);
    }

    if (field === 'power_bhp') {
      return this.getPerformanceReason(normalizedScore);
    }

    if (field === 'torque_nm') {
      return this.getDriveFeelReason(normalizedScore);
    }

    if (field === 'mileage_kmpl') {
      return this.getRunningCostReason(normalizedScore, 'fuel');
    }

    if (field === 'range_km') {
      return this.getRunningCostReason(normalizedScore, 'charging');
    }

    if (field === 'avg_service_cost_index') {
      return this.getRunningCostReason(normalizedScore, 'service');
    }

    if (field === 'sunroof') {
      return car.sunroof ? 'Adds a more premium feel inside the cabin' : 'Keeps the cabin focused on the essentials';
    }

    if (field === 'touchscreen_infotainment_inches') {
      return car.touchscreen_infotainment_inches
        ? 'Makes the cabin feel more modern and easy to use'
        : 'Keeps the dashboard simple and straightforward';
    }

    if (field === 'cruise_control') {
      return car.cruise_control ? 'Helps make longer drives feel more relaxed' : 'Stays focused on everyday simplicity';
    }

    return this.getReviewReason(car, reviews, normalizedScore);
  }

  private getBudgetReason(budget: RecommendationPreferences['budget'], normalizedScore: number): string {
    if (budget === 'under_10_lakh') {
      return normalizedScore >= 0.6 ? 'Leaves room in a tighter budget' : 'Still keeps spending under control';
    }

    if (budget === 'between_10_20_lakh') {
      return normalizedScore >= 0.6 ? 'Sits comfortably inside your planned budget' : 'Uses more of your budget for added value';
    }

    return normalizedScore >= 0.6 ? 'Makes sense if you want to spend on a richer package' : 'Keeps the price in the premium range you chose';
  }

  private getSafetyReason(normalizedScore: number): string {
    if (normalizedScore >= 0.8) {
      return 'Gives you strong peace of mind on safety';
    }

    if (normalizedScore >= 0.5) {
      return 'Offers a reassuring safety setup';
    }

    return 'Still keeps safety at a sensible level';
  }

  private getProtectionReason(normalizedScore: number): string {
    if (normalizedScore >= 0.8) {
      return 'Adds extra protection for everyday driving';
    }

    if (normalizedScore >= 0.5) {
      return 'Helps you feel more secure on the road';
    }

    return 'Keeps protection in line with a practical pick';
  }

  private getControlReason(normalizedScore: number): string {
    if (normalizedScore >= 0.8) {
      return 'Helps the car stay composed in tricky moments';
    }

    if (normalizedScore >= 0.5) {
      return 'Adds a useful layer of confidence behind the wheel';
    }

    return 'Gives you a little extra confidence on the road';
  }

  private getReliabilityReason(normalizedScore: number): string {
    if (normalizedScore >= 0.8) {
      return 'Looks like a dependable choice for the long run';
    }

    if (normalizedScore >= 0.5) {
      return 'Should be a sensible choice for regular ownership';
    }

    return 'Still looks fine for everyday use';
  }

  private getSpaceReason(normalizedScore: number, focus: 'people' | 'daily use'): string {
    if (normalizedScore >= 0.8) {
      return focus === 'people' ? 'Leaves enough room for family or friends' : 'Feels easy to live with every day';
    }

    if (normalizedScore >= 0.5) {
      return focus === 'people' ? 'Works well when you need to carry a few people' : 'Keeps daily use comfortable';
    }

    return focus === 'people' ? 'Still gives you usable space for passengers' : 'Keeps things practical without wasting space';
  }

  private getLuggageReason(normalizedScore: number): string {
    if (normalizedScore >= 0.8) {
      return 'Gives you plenty of room for bags and weekend plans';
    }

    if (normalizedScore >= 0.5) {
      return 'Leaves useful space for regular errands and trips';
    }

    return 'Still offers enough room for everyday needs';
  }

  private getPerformanceReason(normalizedScore: number): string {
    if (normalizedScore >= 0.8) {
      return 'Should feel quick and confident when you need it';
    }

    if (normalizedScore >= 0.5) {
      return 'Feels balanced for normal road use';
    }

    return 'Keeps driving smooth and easy';
  }

  private getDriveFeelReason(normalizedScore: number): string {
    if (normalizedScore >= 0.8) {
      return 'Should feel responsive when you press on';
    }

    if (normalizedScore >= 0.5) {
      return 'Adds a comfortable, easy driving feel';
    }

    return 'Keeps the car relaxed in everyday traffic';
  }

  private getRunningCostReason(normalizedScore: number, kind: 'fuel' | 'charging' | 'service'): string {
    if (normalizedScore >= 0.8) {
      if (kind === 'fuel') {
        return 'Can help keep fuel spending lower';
      }

      if (kind === 'charging') {
        return 'Can help reduce charging stops';
      }

      return 'Should be easier to own over time';
    }

    if (normalizedScore >= 0.5) {
      if (kind === 'fuel') {
        return 'Helps keep day-to-day running costs reasonable';
      }

      if (kind === 'charging') {
        return 'Gives you a practical range for longer drives';
      }

      return 'Keeps ownership costs at a sensible level';
    }

    if (kind === 'fuel') {
      return 'Still stays usable for regular driving';
    }

    if (kind === 'charging') {
      return 'Still gives you a workable range';
    }

    return 'Still looks manageable to own';
  }

  private getReviewReason(car: Car, reviews: readonly Review[], normalizedScore: number): string {
    const averageReview = this.getAverageReviewRating(car, reviews);

    if (normalizedScore >= 0.8) {
      return averageReview ? 'Gets strong feedback from owners' : 'Looks well liked by similar buyers';
    }

    if (normalizedScore >= 0.5) {
      return averageReview ? 'Has solid owner feedback' : 'Seems to fit what many buyers want';
    }

    return averageReview ? 'Still has enough positive feedback to stand out' : 'Still looks like a safe, practical pick';
  }

  private normalize(value: number, maxValue: number): number {
    return Math.min(Math.max(value / maxValue, 0), 1);
  }

  private getServiceCostScore(serviceCostIndex: string): number {
    if (serviceCostIndex === 'Low') {
      return 1;
    }

    if (serviceCostIndex === 'Medium') {
      return 0.6;
    }

    return 0.3;
  }

  private getAverageReviewRating(car: Car, reviews: readonly Review[]): number {
    const carReviews = reviews.filter((review) => review.make === car.make && review.model === car.model);

    if (!carReviews.length) {
      return 0;
    }

    return carReviews.reduce((total, review) => total + review.rating, 0) / carReviews.length;
  }
}
