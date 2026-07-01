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
    expect(compiled.textContent).toContain('What are you looking for?');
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
    component.showThinking({
      intent: 'family_car',
      usage: 'family_trips',
      budget: 'between_10_20_lakh',
      priority: 'safety',
    });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-ai-thinking')).toBeTruthy();
    expect(compiled.textContent).toContain('CarGenie is thinking');
  });

  it('should render recommendations screen when AI thinking completes', () => {
    component.preferences.set({
      intent: 'family_car',
      usage: 'family_trips',
      budget: 'between_10_20_lakh',
      priority: 'safety',
    });
    component.showRecommendations();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-recommendations')).toBeTruthy();
    expect(compiled.textContent).toContain('Best overall fit');
  });

  it('should reset preferences when returning to landing', () => {
    component.showThinking({
      intent: 'family_car',
      usage: 'family_trips',
      budget: 'between_10_20_lakh',
      priority: 'safety',
    });

    component.showLanding();

    expect(component.preferences()).toBeNull();
    expect(component.screen()).toBe('landing');
  });
});
