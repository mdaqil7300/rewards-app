import { calculateRewards } from './reward.utils';

describe('Reward Calculation', () => {
    it('should return 90 for 120', () => {
        expect(calculateRewards(120)).toBe(90);
    });

    it('should return 25 for 75', () => {
        expect(calculateRewards(75)).toBe(25);
    });

    it('should return 0 for 40', () => {
        expect(calculateRewards(40)).toBe(0);
    });

    it('should handle decimal values', () => {
        expect(calculateRewards(120.5)).toBe(91);
    });

    it('should return 0 for negative value', () => {
        expect(calculateRewards(-20)).toBe(0);
    });

    it('should return 50 for 100', () => {
        expect(calculateRewards(100)).toBe(50);
    });
});
