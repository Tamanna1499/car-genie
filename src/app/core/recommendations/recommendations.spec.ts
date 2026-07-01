import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecommendationsComponent } from './recommendations';

describe('RecommendationsComponent', () => {
  let component: RecommendationsComponent;
  let fixture: ComponentFixture<RecommendationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecommendationsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RecommendationsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('preferences', {
      intent: 'family_car',
      usage: 'family_trips',
      budget: 'between_10_20_lakh',
      priority: 'safety',
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render hero recommendation and alternatives', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Best overall fit');
    expect(compiled.querySelectorAll('.match-pill').length).toBe(3);
    expect(compiled.querySelectorAll('.reason-list li').length).toBe(9);
  });

  it('should emit start over when clicked', () => {
    const startOverSpy = vi.fn();
    component.startOver.subscribe(startOverSpy);
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('.start-over') as HTMLButtonElement;

    button.click();

    expect(startOverSpy).toHaveBeenCalledOnce();
  });
});
