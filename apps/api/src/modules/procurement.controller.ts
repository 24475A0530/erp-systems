import { Router } from 'express';
import { prisma } from '@erp/database';

export const procurementRouter = Router();

// GET /api/procurement/suppliers
procurementRouter.get('/suppliers', async (req, res, next) => {
  try {
    const suppliers = await prisma.supplier.findMany({
      include: { purchaseOrders: true },
    });
    return res.json({ success: true, data: suppliers });
  } catch (err) {
    next(err);
  }
});

// GET /api/procurement/purchase-orders
procurementRouter.get('/purchase-orders', async (req, res, next) => {
  try {
    const pos = await prisma.purchaseOrder.findMany({
      include: { supplier: true, lines: { include: { product: true } } },
      orderBy: { orderDate: 'desc' },
    });
    return res.json({ success: true, data: pos });
  } catch (err) {
    next(err);
  }
});
