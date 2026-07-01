import { Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';

import { RecommendationService } from '../services/recommendation/recommendation.service';
import { CarRecommendation, RecommendationPreferences } from '../services/recommendation/recommendation.types';

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [],
  templateUrl: './recommendations.html',
  styleUrl: './recommendations.css',
})
export class RecommendationsComponent implements OnChanges {
  @Input({ required: true }) preferences!: RecommendationPreferences;
  @Output() startOver = new EventEmitter<void>();

  private readonly recommendationService = inject(RecommendationService);

  protected recommendations: CarRecommendation[] = [];

  ngOnChanges(): void {
    this.recommendations = this.recommendationService.getRecommendations(this.preferences);
  }

  protected get heroRecommendation(): CarRecommendation | undefined {
    return this.recommendations[0];
  }

  protected get alternatives(): CarRecommendation[] {
    return this.recommendations.slice(1, 3);
  }

  protected getCarName(recommendation: CarRecommendation): string {
    return `${recommendation.car.make} ${recommendation.car.model} ${recommendation.car.variant_tier}`;
  }

  protected restart(): void {
    this.startOver.emit();
  }
}
