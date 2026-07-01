import { TestBed } from '@angular/core/testing';

import { RecommendationService } from './recommendation.service';
import { RecommendationPreferences } from './recommendation.types';

describe('RecommendationService', () => {
  let service: RecommendationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecommendationService);
  });

  it('should return top recommendations for selected preferences', () => {
    const preferences: RecommendationPreferences = {
      intent: 'family_car',
      usage: 'family_trips',
      budget: 'between_10_20_lakh',
      priority: 'safety',
    };

    const recommendations = service.getRecommendations(preferences);

    expect(recommendations.length).toBe(3);
    expect(recommendations[0].matchPercent).toBeGreaterThan(0);
    expect(recommendations[0].reasons.length).toBe(3);
    expect(
      recommendations[0].reasons.every(
        (reason) => !/(bhp|nm|kmpl|airbags|esc|touchscreen|boot space|service cost index|review rating)/i.test(reason)
      )
    ).toBe(true);
  });

  it('should filter recommendations by budget', () => {
    const preferences: RecommendationPreferences = {
      intent: 'first_car',
      usage: 'daily_commute',
      budget: 'under_10_lakh',
      priority: 'low_running_cost',
    };

    const recommendations = service.getRecommendations(preferences, 10);

    expect(recommendations.length).toBeGreaterThan(0);
    expect(recommendations.every((recommendation) => recommendation.car.price_lakh_inr < 10)).toBe(true);
  });

  it('should order equal scores by lower price first', () => {
    const preferences: RecommendationPreferences = {
      intent: 'family_car',
      usage: 'family_trips',
      budget: 'between_10_20_lakh',
      priority: 'safety',
    };

    const recommendations = service.getRecommendations(preferences, 20);

    for (let index = 1; index < recommendations.length; index++) {
      const previous = recommendations[index - 1];
      const current = recommendations[index];

      if (previous.score === current.score) {
        expect(previous.car.price_lakh_inr).toBeLessThanOrEqual(current.car.price_lakh_inr);
      }
    }
  });
});
