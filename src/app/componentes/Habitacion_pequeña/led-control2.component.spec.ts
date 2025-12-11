import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LedControl2Component } from './led-control2.component';

describe('LedControl2Component', () => {
  let component: LedControl2Component;
  let fixture: ComponentFixture<LedControl2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LedControl2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LedControl2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
