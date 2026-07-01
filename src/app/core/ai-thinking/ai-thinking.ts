import { Component, EventEmitter, OnDestroy, OnInit, Output, computed, signal } from '@angular/core';

const STAGE_DELAY_MS = 1800;  // time the car takes to travel between checkpoints
const READY_DELAY_MS = 1300;  // pause at the final checkpoint before "ready"

@Component({
  selector: 'app-ai-thinking',
  standalone: true,
  imports: [],
  templateUrl: './ai-thinking.html',
  styleUrl: './ai-thinking.css',
})
export class AiThinkingComponent implements OnInit, OnDestroy {
  @Output() ready = new EventEmitter<void>();
  private readonly timers: ReturnType<typeof setTimeout>[] = [];

  protected readonly stages = [
    'Understanding your lifestyle',
    'Comparing cars by fit',
    'Evaluating safety and mileage',
    'Ranking recommendations',
  ];

  // number of checkpoints fully completed (0 -> stages.length)
  protected readonly completedCount = signal(0);
  protected readonly isReady = signal(false);

  // car position along the route, expressed as a % matching checkpoint positions
  protected readonly fillPercent = computed(() => {
    const denom = this.stages.length - 1;
    const pct = (this.completedCount() / denom) * 100;
    return Math.min(pct, 100);
  });

  protected readonly headline = computed(() =>
    this.isReady() ? 'Your shortlist is ready' : 'Mapping the road to your car'
  );

  ngOnInit(): void {
    this.stages.forEach((_, index) => {
      this.timers.push(
        setTimeout(() => {
          this.completedCount.set(index + 1);
        }, (index + 1) * STAGE_DELAY_MS)
      );
    });

    this.timers.push(
      setTimeout(() => {
        this.isReady.set(true);
        this.ready.emit();
      }, this.stages.length * STAGE_DELAY_MS + READY_DELAY_MS)
    );
  }

  ngOnDestroy(): void {
    this.timers.forEach((timer) => clearTimeout(timer));
  }
}
