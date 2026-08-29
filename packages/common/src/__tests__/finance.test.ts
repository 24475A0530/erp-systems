import { FinanceCalculator2 } from '../finance/FinanceEngine_Sub2';

describe('Finance Engine Submodule 2 Tests', () => {
  test('Straight Line Depreciation Schedule', () => {
    const calc = new FinanceCalculator2();
    const schedule = calc.calculateStraightLineDepreciation(10000, 2000, 4);
    expect(schedule.length).toBe(4);
    expect(schedule[3]).toBe(2000);
  });
});
