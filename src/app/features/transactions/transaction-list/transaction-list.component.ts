import { Component, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import { CellValueChangedEvent, ColDef, GridOptions } from 'ag-grid-community';
import { Transaction, TransactionService } from '../../../core/services/transaction.service';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { themeAlpine, themeBalham, themeMaterial, themeQuartz } from 'ag-grid-community';
interface TransactionWithRisk extends Transaction {
  displayRisk: string;
}

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, FormsModule, AgGridAngular],
  templateUrl: './transaction-list.component.html',
  styleUrl: './transaction-list.component.css',
})
export class TransactionListComponent implements OnInit, OnDestroy {
  public theme = themeQuartz.withParams({
    backgroundColor: 'rgb(249, 245, 227)',
    foregroundColor: 'rgb(126, 46, 132)',
    headerTextColor: 'rgb(204, 245, 172)',
    headerBackgroundColor: 'rgb(209, 64, 129)',
    oddRowBackgroundColor: 'rgb(0, 0, 0, 0.03)',
    headerColumnResizeHandleColor: 'rgb(126, 46, 132)',
  });

  rowBuffer = 0;

  // Data Signal
  transactions = signal<TransactionWithRisk[]>([]);
  filteredTransactions = signal<TransactionWithRisk[]>([]);

  // Search Term
  searchTerm = '';
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  // Grid Configuration
  columnDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 300 },
    { field: 'merchant', headerName: 'Merchant', filter: true },
    { field: 'amount', headerName: 'Amount', filter: true },
    { field: 'category', headerName: 'Category' },
    { field: 'status', headerName: 'Status' },
    {
      field: 'displayRisk',
      headerName: 'Risk Score',
      width: 200,
    },
  ];

  defaultColDef: ColDef = {
    sortable: true,
    editable: true,
    filter: true,
    resizable: true,
    autoHeight: true,
    cellClass: 'ag-cell',
    cellStyle: {
      padding: '8px',
      fontSize: '14px',
    },
  };

  gridOptions: GridOptions = {
    rowHeight: 40,
    rowBuffer: 0,
    headerHeight: 40,
    defaultColDef: this.defaultColDef,
  };

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.loadData();
    this.setupSearchSubscription();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  onCellValueChanged(event: CellValueChangedEvent) {
    console.log('Cell value changed:', event.data);
  }

  private setupSearchSubscription(): void {
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((searchValue) => {
        this.performSearch(searchValue);
      });
  }

  loadData(): void {
    this.transactionService.getTransactions().subscribe((data) => {
      // Pre-calculate risk score once during load
      const enhancedData: TransactionWithRisk[] = data.map((t) => ({
        ...t,
        displayRisk: (t.amount * 0.05).toFixed(2),
      }));

      this.transactions.set(enhancedData);
      console.log(this.transactions());
      this.filteredTransactions.set(enhancedData);
    });
  }

  // Debounced Search Input
  onSearchChange(searchValue: string): void {
    this.searchTerm = searchValue;
    this.searchSubject.next(searchValue);
  }

  performSearch(searchValue: string): void {
    const lowerTerm = searchValue.toLowerCase();

    // Expensive filter operation on main thread
    const filtered = this.transactions().filter(
      (t) =>
        t.merchant.toLowerCase().includes(lowerTerm) ||
        t.category.toLowerCase().includes(lowerTerm) ||
        t.id.includes(lowerTerm)
    );

    this.filteredTransactions.set(filtered);
  }
}
