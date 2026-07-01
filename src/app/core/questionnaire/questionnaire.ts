import { Component, EventEmitter, Output, computed, signal } from '@angular/core';

interface QuestionnaireOption {
  id: string;
  icon: string;
  title: string;
  description: string;
}

interface QuestionnaireQuestion {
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
  @Output() complete = new EventEmitter<void>();
  private autoAdvanceTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly questions: QuestionnaireQuestion[] = [
    {
      eyebrow: 'Your driving life',
      title: 'What should your car fit best?',
      description: 'Choose the closest match.',
      context: 'About your driving life',
      options: [
        {
          id: 'city',
          icon: '🏙️',
          title: 'City',
          description: 'Easy daily drives',
        },
        {
          id: 'family',
          icon: '👨‍👩‍👧',
          title: 'Family',
          description: 'Space and safety',
        },
        {
          id: 'highway',
          icon: '🛣️',
          title: 'Highway',
          description: 'Long-drive comfort',
        },
        {
          id: 'first-car',
          icon: '✨',
          title: 'First car',
          description: 'Simple ownership',
        },
      ],
    },
    {
      eyebrow: 'Budget comfort',
      title: 'What price zone feels right?',
      description: 'A rough range is enough.',
      context: 'About your budget',
      options: [
        {
          id: 'budget',
          icon: '💸',
          title: 'Value',
          description: 'Keep it sensible',
        },
        {
          id: 'mid',
          icon: '⚖️',
          title: 'Balanced',
          description: 'Price meets comfort',
        },
        {
          id: 'premium',
          icon: '💎',
          title: 'Premium',
          description: 'More features',
        },
        {
          id: 'flexible',
          icon: '🧭',
          title: 'Flexible',
          description: 'Depends on value',
        },
      ],
    },
    {
      eyebrow: 'Must-have trait',
      title: 'What matters most every day?',
      description: 'Pick the deal-breaker.',
      context: 'About priorities',
      options: [
        {
          id: 'mileage',
          icon: '⛽',
          title: 'Mileage',
          description: 'Lower running cost',
        },
        {
          id: 'safety',
          icon: '🛡️',
          title: 'Safety',
          description: 'Confidence first',
        },
        {
          id: 'features',
          icon: '📱',
          title: 'Features',
          description: 'Tech and comfort',
        },
        {
          id: 'performance',
          icon: '⚡',
          title: 'Power',
          description: 'Fun to drive',
        },
      ],
    },
    {
      eyebrow: 'Ownership style',
      title: 'How do you want ownership to feel?',
      description: 'This helps shape the shortlist.',
      context: 'About ownership',
      options: [
        {
          id: 'reliable',
          icon: '✅',
          title: 'Reliable',
          description: 'Low fuss',
        },
        {
          id: 'easy-service',
          icon: '🔧',
          title: 'Easy service',
          description: 'Wide support',
        },
        {
          id: 'resale',
          icon: '📈',
          title: 'Resale',
          description: 'Holds value',
        },
        {
          id: 'standout',
          icon: '🌟',
          title: 'Standout',
          description: 'Feels special',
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
      this.complete.emit();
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
}
