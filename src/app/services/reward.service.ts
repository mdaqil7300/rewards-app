import { Injectable } from '@angular/core';
import { calculateRewards } from '../utils/reward.utils';

@Injectable({
  providedIn: 'root',
})
export class RewardService {
  constructor() { }

  getRewardPoints(amount: number): number {
    return calculateRewards(amount);
  }
}
