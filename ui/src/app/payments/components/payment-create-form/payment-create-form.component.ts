import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { PaymentsApiService } from '../../payments.api';
import {
  CreatePaymentRequest,
  SupportedCurrency
} from '../../payments.model';
import { FeeCalculatorComponent } from '../fee-calculator/fee-calculator.component';
import { InputComponent } from '../../../common/components/input/input.component';
import { NumberInputComponent } from '../../../common/components/number-input/number-input.component';

interface ValidationErrorItem {
  field: string;
  message: string;
  translatedMessage?: string;
}

@Component({
  selector: 'app-payment-create-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FeeCalculatorComponent,
    TranslateModule,
    InputComponent,
    NumberInputComponent
  ],
  templateUrl: './payment-create-form.component.html',
  styleUrl: './payment-create-form.component.scss'
})
export class PaymentCreateFormComponent {
  private fb = inject(FormBuilder);
  private api = inject(PaymentsApiService);
  private translate = inject(TranslateService);

  paymentForm = this.fb.nonNullable.group({
    recipient: ['', [Validators.required, Validators.maxLength(255)]],
    recipientIban: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]{15,34}$/)]],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    currency: [SupportedCurrency.USD, [Validators.required]]
  });

  supportedCurrencies = signal<Array<{ value: SupportedCurrency; label: string; symbol: string }>>([]);

  loading = signal(false);
  success = signal(false);
  validationErrors = signal<ValidationErrorItem[]>([]);

  constructor() {
    this.api.getSupportedCurrencies().subscribe({
      next: (currencies) => {
        this.supportedCurrencies.set(
          currencies.map(c => ({
            value: c.code as SupportedCurrency,
            label: `${c.code} (${this.translate.instant('currency.' + c.code)})`,
            symbol: c.symbol
          }))
        );
      }
    });
  }

  onSubmit() {
    if (this.paymentForm.invalid) {
      Object.values(this.paymentForm.controls).forEach(c => c.markAsTouched());
      return;
    }

    this.loading.set(true);
    this.validationErrors.set([]);
    this.success.set(false);

    const v = this.paymentForm.getRawValue();

    const request: CreatePaymentRequest = {
      recipient: v.recipient.trim(),
      recipientIban: v.recipientIban.trim().toUpperCase(),
      amount: Number(v.amount),
      currency: v.currency
    };

    this.api.createPayment(request).subscribe({
      next: () => {
        this.success.set(true);
        this.loading.set(false);
        this.resetForm();
        setTimeout(() => this.success.set(false), 3000);
      },
      error: (errorResponse) => {
        this.loading.set(false);
        this.handleBackendErrors(errorResponse);
      }
    });
  }

  private handleBackendErrors(errorResponse: any) {
    if (errorResponse.error && errorResponse.error.validationErrors) {
      const errors: ValidationErrorItem[] = errorResponse.error.validationErrors.map((err: any) => {
        const translatedMessage = this.tryTranslateError(err.message);
        return {
          field: err.field,
          message: err.message,
          translatedMessage: translatedMessage || err.message
        };
      });
      this.validationErrors.set(errors);
    } else {
      this.validationErrors.set([{
        field: 'general',
        message: 'An error occurred',
        translatedMessage: this.translate.instant('payment.error')
      }]);
    }
  }

  private tryTranslateError(messageKey: string): string | null {
    const paths = [
      `error.${messageKey}`,
      messageKey
    ];

    for (const path of paths) {
      const translated = this.translate.instant(path);
      if (translated !== path) {
        return translated;
      }
    }

    return null;
  }

  resetForm() {
    this.paymentForm.reset({
      recipient: '',
      recipientIban: '',
      amount: 0,
      currency: SupportedCurrency.USD
    });
    this.validationErrors.set([]);
  }

  dismissError(index: number) {
    this.validationErrors.update(errors => errors.filter((_, i) => i !== index));
  }
}
