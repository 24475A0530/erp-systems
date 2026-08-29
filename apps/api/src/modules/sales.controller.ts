import { Router } from 'express';
import { prisma } from '@erp/database';

export const salesRouter = Router();

// GET /api/sales/orders
salesRouter.get('/orders', async (req, res, next) => {
  try {
    const orders = await prisma.salesOrder.findMany({
      include: { customer: true, lines: { include: { product: true } } },
      orderBy: { orderDate: 'desc' },
    });
    return res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
});

// GET /api/sales/quotations
salesRouter.get('/quotations', async (req, res, next) => {
  try {
    const quotations = await prisma.quotation.findMany({
      include: { customer: true },
      orderBy: { date: 'desc' },
    });
    return res.json({ success: true, data: quotations });
  } catch (err) {
    next(err);
  }
});
