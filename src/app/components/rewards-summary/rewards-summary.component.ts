import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges } from '@angular/core';
import { Transaction } from '../../models/transaction.model';
import { RewardService } from '../../services/reward.service';

@Component({
  selector: 'app-rewards-summary',
  imports: [CommonModule],
  templateUrl: './rewards-summary.component.html',
  styleUrl: './rewards-summary.component.css',
})
export class RewardsSummaryComponent implements OnChanges {
  @Input() transactions: Transaction[] = [];
  totalPoints = 0;
  monthlyRewards: any = {};

  constructor(private rewardService: RewardService) { }

  ngOnChanges(): void {
    this.calculateRewards();
  }

  calculateRewards(): void {
    this.totalPoints = 0;

    this.monthlyRewards = {};

    this.transactions.forEach((transaction) => {
      const points = this.rewardService.getRewardPoints(transaction.amount);

      const month = new Date(transaction.date).toLocaleString('default', {
        month: 'long',
      });

      if (!this.monthlyRewards[month]) {
        this.monthlyRewards[month] = 0;
      }

      this.monthlyRewards[month] += points;

      this.totalPoints += points;
    });
  }
}
