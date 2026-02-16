import { Routes } from '@angular/router';
import { PaymentTableComponent } from './payments/components/payment-table/payment-table.component';
import { PaymentCreateFormComponent } from './payments/components/payment-create-form/payment-create-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'new', pathMatch: 'full' },
  { path: 'new', component: PaymentCreateFormComponent },
  { path: 'history', component: PaymentTableComponent },
  { path: '**', redirectTo: 'history' },
];
