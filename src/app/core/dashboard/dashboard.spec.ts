import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the landing CTA initially', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Start your journey');
    expect(compiled.querySelector('app-questionnaire')).toBeNull();
  });

  it('should render questionnaire after clicking start', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const startButton = compiled.querySelector('.btn-primary') as HTMLButtonElement;

    startButton.click();
    fixture.detectChanges();

    expect(compiled.querySelector('app-questionnaire')).toBeTruthy();
    expect(compiled.textContent).toContain('What should your car fit best?');
  });

  it('should return to the landing screen when questionnaire emits back', () => {
    component.startQuestionnaire();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const backButton = compiled.querySelector('.btn-ghost') as HTMLButtonElement;

    backButton.click();
    fixture.detectChanges();

    expect(compiled.textContent).toContain('Start your journey');
    expect(compiled.querySelector('app-questionnaire')).toBeNull();
  });

  it('should render AI thinking screen when questionnaire completes', () => {
    component.showThinking();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-ai-thinking')).toBeTruthy();
    expect(compiled.textContent).toContain('CarGenie is thinking');
  });

  it('should render recommendations screen when AI thinking completes', () => {
    component.showRecommendations();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-recommendations')).toBeTruthy();
    expect(compiled.textContent).toContain('Hyundai Creta SX Tech');
  });
});
