import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentsApiService } from '../../payments.api';
import { Payment } from '../../payments.model';
import {PageRequest} from '../../../shared/models/page-request';
import {PageResponse} from '../../../shared/models/page-response';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-payment-table',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './payment-table.component.html',
  styleUrl: './payment-table.component.scss'
})
export class PaymentTableComponent {
  private api = inject(PaymentsApiService);

  private defaultRequest: PageRequest = {
    page: 0,
    size: 10,
    sortBy: 'createdAt',
    direction: 'DESC'
  };

  pageRequest = signal<PageRequest>(this.defaultRequest);
  pageResponse = signal<PageResponse<Payment> | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  private refreshTick = signal(0);

  constructor() {
    effect(() => {
      const request = this.pageRequest();
      this.refreshTick();

      this.loading.set(true);
      this.error.set(null);

      this.api.fetchPayments(request).subscribe({
        next: (res) => {
          this.pageResponse.set(res);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Failed to load payments.');
          this.loading.set(false);
        }
      });
    });
  }

  onPageChange(page: number) {
    this.pageRequest.update(r => ({ ...r, page }));
  }

  onPageSizeChange(size: number) {
    this.pageRequest.update(r => ({ ...r, size: +size, page: 0 }));
  }

  formatDate(date: string) {
    return new Date(date).toLocaleString();
  }

  payments = computed(() => this.pageResponse()?.content ?? []);
  totalPages = computed(() => this.pageResponse()?.totalPages ?? 0);
  totalElements = computed(() => this.pageResponse()?.totalElements ?? 0);

  currentPage = computed(() => this.pageRequest().page);

  pageNumbers = computed(() => {
    const result: number[] = [];
    const current = this.currentPage();
    const total = this.totalPages();

    const start = Math.max(0, current - 2);
    const end = Math.min(total - 1, current + 2);

    for (let i = start; i <= end; i++) result.push(i);
    return result;
  });
}
