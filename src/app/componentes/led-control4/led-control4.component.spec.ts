import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LedControl4Component } from './led-control4.component';

describe('LedControl4Component', () => {
  let component: LedControl4Component;
  let fixture: ComponentFixture<LedControl4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LedControl4Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LedControl4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
