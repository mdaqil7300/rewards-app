import { Component } from '@angular/core';
import { Transaction } from './models/transaction.model';
import { TransactionService } from './services/transaction.service';
import { CommonModule } from '@angular/common';
import { FiltersComponent } from './components/filters/filters.component';
import { TransactionTableComponent } from './components/transaction-table/transaction-table.component';
import { RewardsSummaryComponent } from './components/rewards-summary/rewards-summary.component';
import { CustomerListComponent } from './components/customer-list/customer-list.component';
import { RewardService } from './services/reward.service';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FiltersComponent,
    TransactionTableComponent,
    RewardsSummaryComponent,
    CustomerListComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'rewards-app';

  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  loading = false;
  error = false;
  customers: any[] = [];
  selectedCustomerId = 0;
  selectedMonth = 'ALL';
  selectedYear = 2025;

  constructor(
    private transactionService: TransactionService,
    private rewardService: RewardService,
  ) { }

  ngOnInit(): void {
    this.fetchTransactions();
  }

  fetchTransactions(): void {
    this.loading = true;

    this.transactionService.getTransactions().subscribe({
      next: (data) => {
        this.transactions = data.map((transaction) => ({
          ...transaction,
          rewardPoints: this.rewardService.getRewardPoints(transaction.amount),
        }));

        this.applyFilters();
        this.customers = this.getUniqueCustomers(this.transactions);
        this.loading = false;
      },

      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }

  onFilterChange(filterData: any): void {
    this.selectedMonth = filterData.month;
    this.selectedYear = filterData.year;
    this.applyFilters();
  }

  getUniqueCustomers(data: Transaction[]) {
    const uniqueMap = new Map();

    data.forEach((transaction) => {
      if (!uniqueMap.has(transaction.customerId)) {
        uniqueMap.set(transaction.customerId, {
          customerId: transaction.customerId,

          customerName: transaction.customerName,
        });
      }
    });

    return Array.from(uniqueMap.values());
  }

  applyFilters(): void {
    const recentMonths = ['JAN', 'FEB', 'MAR'];

    this.filteredTransactions = this.transactions.filter((transaction) => {
      const date = new Date(transaction.date);
      const year = date.getFullYear();
      const month = date
        .toLocaleString('default', { month: 'short' })
        .toUpperCase();

      let monthMatch = false;

      if (this.selectedMonth === 'ALL') {
        monthMatch = recentMonths.includes(month);
      } else {
        monthMatch = month === this.selectedMonth;
      }

      const yearMatch = year === Number(this.selectedYear);

      const customerMatch = this.selectedCustomerId
        ? transaction.customerId === this.selectedCustomerId
        : true;

      return monthMatch && yearMatch && customerMatch;
    });
  }

  onCustomerSelected(customerId: number): void {
    this.selectedCustomerId = customerId;
    this.applyFilters();
  }
}
