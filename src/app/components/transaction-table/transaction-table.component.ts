import { Component, Input, OnChanges } from '@angular/core';
import { Transaction } from '../../models/transaction.model';
import { RewardService } from '../../services/reward.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transaction-table',
  imports: [CommonModule],
  templateUrl: './transaction-table.component.html',
  styleUrl: './transaction-table.component.css',
})
export class TransactionTableComponent implements OnChanges {
  @Input() transactions: Transaction[] = [];
  currentPage = 1;
  itemsPerPage = 5;

  constructor(private rewardService: RewardService) { }

  ngOnChanges(): void {
    this.currentPage = 1;
  }

  get totalPages(): number {
    return Math.ceil(this.transactions.length / this.itemsPerPage) || 1;
  }

  get totalRecords(): number {
    return this.transactions.length;
  }

  get startRecord(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endRecord(): number {
    const end = this.currentPage * this.itemsPerPage;

    return end > this.totalRecords ? this.totalRecords : end;
  }

  get paginatedTransactions() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;

    return this.transactions.slice(startIndex, startIndex + this.itemsPerPage);
  }
}
