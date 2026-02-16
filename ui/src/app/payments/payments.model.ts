export enum SupportedCurrency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  JPY = 'JPY',
  CNY = 'CNY',
  AUD = 'AUD',
  CAD = 'CAD',
  CHF = 'CHF',
  INR = 'INR',
  RUB = 'RUB',
  BRL = 'BRL',
  MXN = 'MXN',
  KRW = 'KRW',
  SGD = 'SGD',
  HKD = 'HKD',
  NOK = 'NOK',
  SEK = 'SEK',
  NZD = 'NZD',
  TRY = 'TRY',
  ZAR = 'ZAR'
}

export interface CurrencyInfo {
  code: string;
  symbol: string;
  name: string;
}

export interface Payment {
  id: number;
  createdAt: string;
  recipient: string;
  iban: string;
  amount: number;
  currency: SupportedCurrency;
  currencySymbol: string;
  fee: number;
  totalAmount: number;
}

export interface CreatePaymentRequest {
  recipient: string;
  recipientIban: string;
  amount: number;
  currency: SupportedCurrency;
}

export interface Sort {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

export interface Pageable {
  offset: number;
  pageNumber: number;
  pageSize: number;
  paged: boolean;
  sort: Sort;
  unpaged: boolean;
}

export interface Page<T> {
  content: T[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  pageable: Pageable;
  size: number;
  sort: Sort;
  totalElements: number;
  totalPages: number;
}

export interface PaymentPage extends Page<Payment> {}

export interface FeeCalculationRequest {
  amount: number;
  currency: SupportedCurrency;
}
