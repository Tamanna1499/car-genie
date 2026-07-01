import { Component, EventEmitter, Output, computed, signal } from '@angular/core';
import {
  BudgetRange,
  BuyerIntent,
  BuyerPriority,
  RecommendationPreferences,
  UsagePattern,
} from '../services/recommendation/recommendation.types';

type QuestionKey = keyof RecommendationPreferences;

interface QuestionnaireOption {
  id: string;
  icon: string;
  title: string;
  description: string;
}

interface QuestionnaireQuestion {
  key: QuestionKey;
  eyebrow: string;
  title: string;
  description: string;
  context: string;
  options: QuestionnaireOption[];
}

@Component({
  selector: 'app-questionnaire',
  standalone: true,
  imports: [],
  templateUrl: './questionnaire.html',
  styleUrls: ['./questionnaire.css'],
})
export class QuestionnaireComponent {
  @Output() back = new EventEmitter<void>();
  @Output() complete = new EventEmitter<RecommendationPreferences>();
  private autoAdvanceTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly questions: QuestionnaireQuestion[] = [
    {
      key: 'intent',
      eyebrow: 'Your driving life',
      title: 'What are you looking for?',
      description: 'Choose the closest match.',
      context: 'About your intent',
      options: [
        {
          id: 'first_car',
          icon: '🆕',
          title: 'First car',
          description: 'Simple ownership',
        },
        {
          id: 'family_car',
          icon: '👨‍👩‍👧',
          title: 'Family car',
          description: 'Space and safety',
        },
        {
          id: 'upgrade',
          icon: '🚗',
          title: 'Upgrade',
          description: 'More comfort',
        },
        {
          id: 'frequent_traveller',
          icon: '🛣️',
          title: 'Long travel',
          description: 'Highway comfort',
        },
      ],
    },
    {
      key: 'usage',
      eyebrow: 'Your routine',
      title: 'How will you use your car most?',
      description: 'Pick the most common use.',
      context: 'About your usage',
      options: [
        {
          id: 'daily_commute',
          icon: '🏙️',
          title: 'City drives',
          description: 'Daily commute',
        },
        {
          id: 'family_trips',
          icon: '👨‍👩‍👧',
          title: 'Family trips',
          description: 'Space and comfort',
        },
        {
          id: 'long_drives',
          icon: '🛣️',
          title: 'Highway',
          description: 'Long journeys',
        },
      ],
    },
    {
      key: 'budget',
      eyebrow: 'Budget comfort',
      title: "What's your comfortable budget?",
      description: 'A rough range is enough.',
      context: 'About your budget',
      options: [
        {
          id: 'under_10_lakh',
          icon: '💰',
          title: 'Under ₹10L',
          description: 'Value focused',
        },
        {
          id: 'between_10_20_lakh',
          icon: '⭐',
          title: '₹10-20L',
          description: 'Balanced range',
        },
        {
          id: 'above_20_lakh',
          icon: '👑',
          title: 'Above ₹20L',
          description: 'Premium picks',
        },
      ],
    },
    {
      key: 'priority',
      eyebrow: 'Must-have trait',
      title: 'What matters most when choosing?',
      description: 'Pick the deal-breaker.',
      context: 'About priorities',
      options: [
        {
          id: 'safety',
          icon: '🛡️',
          title: 'Safety',
          description: 'Confidence first',
        },
        {
          id: 'low_running_cost',
          icon: '⛽',
          title: 'Mileage',
          description: 'Lower running cost',
        },
        {
          id: 'comfort',
          icon: '✨',
          title: 'Comfort',
          description: 'Features and space',
        },
        {
          id: 'performance',
          icon: '⚡',
          title: 'Power',
          description: 'Fun to drive',
        },
      ],
    },
  ];

  protected readonly currentQuestionIndex = signal(0);
  protected readonly answers = signal<Record<number, string>>({});
  protected readonly questionCount = this.questions.length;
  protected readonly currentQuestionNumber = computed(() => this.currentQuestionIndex() + 1);
  protected readonly currentQuestion = computed(() => this.questions[this.currentQuestionIndex()]);
  protected readonly selectedOptionId = computed(() => this.answers()[this.currentQuestionIndex()] ?? null);
  protected readonly canContinue = computed(() => this.selectedOptionId() !== null);
  protected readonly isLastQuestion = computed(() => this.currentQuestionNumber() === this.questionCount);
  protected readonly progressWidth = computed(() => `${(this.currentQuestionNumber() / this.questionCount) * 100}%`);

  protected selectOption(optionId: string): void {
    this.answers.update((answers) => ({
      ...answers,
      [this.currentQuestionIndex()]: optionId,
    }));

    if (!this.isLastQuestion()) {
      this.scheduleAutoAdvance();
    }
  }

  protected goBack(): void {
    if (this.currentQuestionIndex() === 0) {
      this.back.emit();
      return;
    }

    this.moveToQuestion(this.currentQuestionIndex() - 1);
  }

  protected continue(): void {
    if (!this.canContinue()) {
      return;
    }

    this.clearAutoAdvance();

    if (this.isLastQuestion()) {
      this.complete.emit(this.getPreferences());
      return;
    }

    this.moveToQuestion(this.currentQuestionIndex() + 1);
  }

  private moveToQuestion(index: number): void {
    this.clearAutoAdvance();
    this.currentQuestionIndex.set(index);
  }

  private scheduleAutoAdvance(): void {
    this.clearAutoAdvance();

    this.autoAdvanceTimer = setTimeout(() => {
      if (this.canContinue() && !this.isLastQuestion()) {
        this.moveToQuestion(this.currentQuestionIndex() + 1);
      }
    }, 220);
  }

  private clearAutoAdvance(): void {
    if (!this.autoAdvanceTimer) {
      return;
    }

    clearTimeout(this.autoAdvanceTimer);
    this.autoAdvanceTimer = null;
  }

  private getPreferences(): RecommendationPreferences {
    return {
      intent: this.getAnswer('intent') as BuyerIntent,
      usage: this.getAnswer('usage') as UsagePattern,
      budget: this.getAnswer('budget') as BudgetRange,
      priority: this.getAnswer('priority') as BuyerPriority,
    };
  }

  private getAnswer(key: QuestionKey): string {
    const questionIndex = this.questions.findIndex((question) => question.key === key);
    return this.answers()[questionIndex];
  }
}
