
import { Routes } from '@angular/router';
import { TransactionListComponent } from './transaction-list/transaction-list.component';

export const TRANSACTION_ROUTES: Routes = [
  {
    path: '',
    component: TransactionListComponent
  }
];
