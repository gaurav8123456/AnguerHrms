import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalaryProcess } from './salary-process';

describe('SalaryProcess', () => {
  let component: SalaryProcess;
  let fixture: ComponentFixture<SalaryProcess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalaryProcess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalaryProcess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
