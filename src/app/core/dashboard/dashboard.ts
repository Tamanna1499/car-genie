import { Component, signal } from '@angular/core';
import { AiThinkingComponent } from '../ai-thinking/ai-thinking';
import { QuestionnaireComponent } from '../questionnaire/questionnaire';
import { RecommendationsComponent } from '../recommendations/recommendations';
import { RecommendationPreferences } from '../services/recommendation/recommendation.types';

type DashboardScreen = 'landing' | 'questionnaire' | 'thinking' | 'recommendations';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AiThinkingComponent, QuestionnaireComponent, RecommendationsComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  screen = signal<DashboardScreen>('landing');
  preferences = signal<RecommendationPreferences | null>(null);
  isHovering = signal(false);

  startQuestionnaire(): void {
    this.screen.set('questionnaire');
  }

  showLanding(): void {
    this.screen.set('landing');
    this.preferences.set(null);
    this.isHovering.set(false);
  }

  showThinking(preferences: RecommendationPreferences): void {
    this.preferences.set(preferences);
    this.screen.set('thinking');
  }

  showRecommendations(): void {
    this.screen.set('recommendations');
  }
}
