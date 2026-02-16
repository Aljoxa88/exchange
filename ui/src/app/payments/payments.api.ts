import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Payment,
  PaymentPage,
  CreatePaymentRequest,
  SupportedCurrency,
  FeeCalculationRequest,
  CurrencyInfo
} from './payments.model';
import {PageResponse} from '../shared/models/page-response';
import {PageRequest} from '../shared/models/page-request';

@Injectable({
  providedIn: 'root'
})
export class PaymentsApiService {
  private readonly apiUrl = 'http://localhost:8080/api/payments';

  constructor(private http: HttpClient) {}

  fetchPayments(pageRequest: PageRequest): Observable<PageResponse<Payment>> {
    const params = new HttpParams()
      .set('page', pageRequest.page.toString())
      .set('size', pageRequest.size.toString())
      .set('sort', `${pageRequest.sortBy},${pageRequest.direction}`);

    return this.http.get<PageResponse<Payment>>(this.apiUrl, { params });
  }

  createPayment(request: CreatePaymentRequest): Observable<Payment> {
    return this.http.post<Payment>(this.apiUrl, request);
  }

  calculateFee(amount: number, currency: SupportedCurrency): Observable<number> {
    const params = new HttpParams()
      .set('amount', amount.toString())
      .set('currency', currency);

    return this.http.get<number>(`${this.apiUrl}/calculate-fee`, { params });
  }

  getSupportedCurrencies(): Observable<CurrencyInfo[]> {
    return this.http.get<CurrencyInfo[]>(`${this.apiUrl}/supported-currencies`);
  }
}
