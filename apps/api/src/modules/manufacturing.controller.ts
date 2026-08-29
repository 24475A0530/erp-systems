import { Router } from 'express';
import { prisma } from '@erp/database';

export const manufacturingRouter = Router();

// GET /api/manufacturing/boms
manufacturingRouter.get('/boms', async (req, res, next) => {
  try {
    const boms = await prisma.billOfMaterials.findMany({
      include: { product: true, items: { include: { rawMaterial: true } } },
    });
    return res.json({ success: true, data: boms });
  } catch (err) {
    next(err);
  }
});

// GET /api/manufacturing/work-orders
manufacturingRouter.get('/work-orders', async (req, res, next) => {
  try {
    const workOrders = await prisma.workOrder.findMany({
      include: { bom: { include: { product: true } } },
      orderBy: { startDate: 'desc' },
    });
    return res.json({ success: true, data: workOrders });
  } catch (err) {
    next(err);
  }
});
