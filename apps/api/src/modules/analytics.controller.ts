import { Router } from 'express';
import { prisma } from '@erp/database';

export const analyticsRouter = Router();

// GET /api/analytics/dashboard-summary
analyticsRouter.get('/dashboard-summary', async (req, res, next) => {
  try {
    const totalInvoices = await prisma.invoice.aggregate({
      where: { type: 'SALES', status: 'PAID' },
      _sum: { total: true },
    });

    const totalExpenses = await prisma.invoice.aggregate({
      where: { type: 'PURCHASE', status: 'PAID' },
      _sum: { total: true },
    });

    const activeEmployees = await prisma.employee.count({
      where: { status: 'ACTIVE' },
    });

    const openOpportunities = await prisma.opportunity.aggregate({
      where: { stage: { notIn: ['WON', 'LOST'] } },
      _sum: { value: true },
    });

    const pendingPO = await prisma.purchaseOrder.count({
      where: { status: 'ISSUED' },
    });

    const lowStockCount = await prisma.product.count({
      where: { stockQuantity: { lte: 15 } },
    });

    const activeProjectsCount = await prisma.project.count({
      where: { status: 'IN_PROGRESS' },
    });

    return res.json({
      success: true,
      data: {
        totalRevenue: totalInvoices._sum.total || 0,
        totalExpenses: totalExpenses._sum.total || 0,
        netIncome: (totalInvoices._sum.total || 0) - (totalExpenses._sum.total || 0),
        activeEmployees,
        openOpportunitiesValue: openOpportunities._sum.value || 0,
        pendingPurchaseOrdersCount: pendingPO,
        lowStockItemsCount: lowStockCount,
        activeProjectsCount,
      },
    });
  } catch (err) {
    next(err);
  }
});
