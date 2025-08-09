import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAgentAi } from './view-agent-ai';

describe('ViewAgentAi', () => {
  let component: ViewAgentAi;
  let fixture: ComponentFixture<ViewAgentAi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAgentAi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAgentAi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
