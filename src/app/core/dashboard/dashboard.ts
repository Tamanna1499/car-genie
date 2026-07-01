import { Component, signal } from '@angular/core';
import { AiThinkingComponent } from '../ai-thinking/ai-thinking';
import { QuestionnaireComponent } from '../questionnaire/questionnaire';
import { RecommendationsComponent } from '../recommendations/recommendations';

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
  isHovering = signal(false);

  startQuestionnaire(): void {
    this.screen.set('questionnaire');
  }

  showLanding(): void {
    this.screen.set('landing');
    this.isHovering.set(false);
  }

  showThinking(): void {
    this.screen.set('thinking');
  }

  showRecommendations(): void {
    this.screen.set('recommendations');
  }
}
