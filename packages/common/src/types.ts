export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
  error?: string;
}

export interface UserContext {
  userId: string;
  email: string;
  role: string;
  companyId: string;
  isSuperAdmin: boolean;
}

export interface DashboardSummary {
  totalRevenue: number;
  totalExpenses: number;
  netIncome: number;
  activeEmployees: number;
  openOpportunitiesValue: number;
  pendingPurchaseOrdersCount: number;
  lowStockItemsCount: number;
  activeProjectsCount: number;
}
