import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiThinkingComponent } from './ai-thinking';

describe('AiThinkingComponent', () => {
  let component: AiThinkingComponent;
  let fixture: ComponentFixture<AiThinkingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiThinkingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AiThinkingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the first reasoning message', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Understanding your lifestyle');
  });
});
