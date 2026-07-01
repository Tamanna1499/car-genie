import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionnaireComponent } from './questionnaire';

describe('QuestionnaireComponent', () => {
  let component: QuestionnaireComponent;
  let fixture: ComponentFixture<QuestionnaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionnaireComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(QuestionnaireComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should disable continue until an option is selected', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const continueButton = compiled.querySelector('.btn-primary') as HTMLButtonElement;

    expect(continueButton.disabled).toBe(true);
  });

  it('should enable continue after selecting an option', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const option = compiled.querySelector('.option-card') as HTMLButtonElement;

    option.click();
    fixture.detectChanges();

    const continueButton = compiled.querySelector('.btn-primary') as HTMLButtonElement;
    expect(continueButton.disabled).toBe(false);
  });

  it('should move to the next hard-coded question after continuing', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const option = compiled.querySelector('.option-card') as HTMLButtonElement;

    option.click();
    fixture.detectChanges();

    const continueButton = compiled.querySelector('.btn-primary') as HTMLButtonElement;
    continueButton.click();
    fixture.detectChanges();

    expect(compiled.textContent).toContain('Question 2 of 4');
    expect(compiled.textContent).toContain('How will you use your car most?');
  });

  it('should auto-advance after selecting an option', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const option = compiled.querySelector('.option-card') as HTMLButtonElement;

    option.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 230));
    fixture.detectChanges();

    expect(compiled.textContent).toContain('Question 2 of 4');
    expect(compiled.textContent).toContain('How will you use your car most?');
  });

  it('should emit complete from the final question', async () => {
    const completeSpy = vi.fn();
    component.complete.subscribe(completeSpy);
    const compiled = fixture.nativeElement as HTMLElement;

    for (let index = 0; index < 3; index++) {
      const option = compiled.querySelector('.option-card') as HTMLButtonElement;
      option.click();
      fixture.detectChanges();
      await new Promise((resolve) => setTimeout(resolve, 230));
      fixture.detectChanges();
    }

    const finalOption = compiled.querySelector('.option-card') as HTMLButtonElement;
    finalOption.click();
    fixture.detectChanges();

    const seeMatchesButton = compiled.querySelector('.btn-primary') as HTMLButtonElement;
    seeMatchesButton.click();

    expect(completeSpy).toHaveBeenCalledOnce();
    expect(completeSpy).toHaveBeenCalledWith({
      intent: 'first_car',
      usage: 'daily_commute',
      budget: 'under_10_lakh',
      priority: 'safety',
    });
  });
});
