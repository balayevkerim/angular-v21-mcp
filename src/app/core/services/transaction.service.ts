
import { Injectable, signal } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface Transaction {
  id: string;
  date: Date;
  amount: number;
  currency: string;
  status: 'Pending' | 'Completed' | 'Failed';
  merchant: string;
  category: string;
  riskScore: number; // For calculation bottleneck
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  
  // Large dataset for performance testing
  private mockData: Transaction[] = [];

  constructor() {
    this.generateMockData(50000); // 50k rows
  }

  private generateMockData(count: number): void {
    const statuses: Transaction['status'][] = ['Pending', 'Completed', 'Failed'];
    const merchants = ['Amazon', 'Uber', 'Netflix', 'Starbucks', 'Apple', 'Google', 'Airbnb'];
    const categories = ['Shopping', 'Transport', 'Entertainment', 'Dining', 'Electronics'];

    for (let i = 0; i < count; i++) {
      this.mockData.push({
        id: crypto.randomUUID(),
        date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)),
        amount: parseFloat((Math.random() * 1000).toFixed(2)),
        currency: 'USD',
        status: statuses[Math.floor(Math.random() * statuses.length)],
        merchant: merchants[Math.floor(Math.random() * merchants.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        riskScore: Math.random() // Initial score
      });
    }
  }

  getTransactions(): Observable<Transaction[]> {
    // Simulate network delay
    return of(this.mockData).pipe(delay(500));
  }
}
