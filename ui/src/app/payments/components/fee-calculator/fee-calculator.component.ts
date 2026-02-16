import { Component, computed, effect, inject, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { PaymentsApiService } from '../../payments.api';
import { SupportedCurrency } from '../../payments.model';

@Component({
  selector: 'app-fee-calculator',
  imports: [CommonModule, TranslateModule],
  templateUrl: './fee-calculator.component.html',
  styleUrl: './fee-calculator.component.scss'
})
export class FeeCalculatorComponent {
  amount = input.required<number>();
  currency = input.required<SupportedCurrency>();

  private paymentsApi = inject(PaymentsApiService);
  private translate = inject(TranslateService);

  loading = signal(false);
  calculatedFee = signal<number | null>(null);
  error = signal(false);

  currencySymbol = computed(() => {
    return this.translate.instant('symbol.' + this.currency());
  });

  totalAmount = computed(() => {
    return this.amount() + (this.calculatedFee() || 0);
  });

  constructor() {
    effect(() => {
      this.calculateFee();
    });
  }

  private calculateFee(): void {
    const currentAmount = this.amount();
    const currentCurrency = this.currency();

    if (!currentAmount || currentAmount <= 0 || !currentCurrency) {
      this.calculatedFee.set(null);
      this.loading.set(false);
      return;
    }

    this.loading.set(true);
    this.error.set(false);

    this.paymentsApi.calculateFee(currentAmount, currentCurrency).subscribe({
      next: (fee) => {
        this.calculatedFee.set(fee);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error calculating fee:', err);
        this.error.set(true);
        this.calculatedFee.set(null);
        this.loading.set(false);
      }
    });
  }
}
