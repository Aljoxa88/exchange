import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentCreateFormComponent } from './payment-create-form.component';

describe('PaymentCreateFormComponent', () => {
  let component: PaymentCreateFormComponent;
  let fixture: ComponentFixture<PaymentCreateFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentCreateFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentCreateFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
