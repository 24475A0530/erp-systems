import { FinanceCalculator1 } from '../../packages/common/src/finance/FinanceEngine_Sub1';
import { HrmsCalculator1 } from '../../packages/common/src/hrms/HrmsEngine_Sub1';
import { InventoryCalculator1 } from '../../packages/common/src/inventory/InventoryEngine_Sub1';

describe('Enterprise ERP Subsystems Unit Test Suite', () => {
  let financeCalc: FinanceCalculator1;
  let hrmsCalc: HrmsCalculator1;
  let invCalc: InventoryCalculator1;

  beforeEach(() => {
    financeCalc = new FinanceCalculator1();
    hrmsCalc = new HrmsCalculator1();
    invCalc = new InventoryCalculator1();
  });

  test('Finance Engine: Compound Interest Calculation', () => {
    const result = financeCalc.calculateCompoundInterest(1000, 0.05, 12, 5);
    expect(result).toBeGreaterThan(1200);
  });

  test('Finance Engine: General Ledger Balance Verification', () => {
    const isBalanced = financeCalc.validateGeneralLedgerPosting([100, 250, 50], [400]);
    expect(isBalanced).toBe(true);
  });

  test('HRMS Engine: Attendance Rate Calculation', () => {
    const rate = hrmsCalc.calculateAttendanceRate([
      { status: 'PRESENT' },
      { status: 'PRESENT' },
      { status: 'LATE' },
      { status: 'ABSENT' },
    ]);
    expect(rate).toBe(75);
  });

  test('Inventory Engine: Weighted Average Cost (AVCO)', () => {
    const newCost = invCalc.calculateWeightedAverageCost(10, 100, 10, 200);
    expect(newCost).toBe(150);
  });
});
