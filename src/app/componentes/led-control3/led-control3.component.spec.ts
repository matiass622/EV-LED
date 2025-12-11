import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LedControl3Component } from './led-control3.component';

describe('LedControl3Component', () => {
  let component: LedControl3Component;
  let fixture: ComponentFixture<LedControl3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LedControl3Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LedControl3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
