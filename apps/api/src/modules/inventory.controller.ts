import { Router } from 'express';
import { prisma } from '@erp/database';

export const inventoryRouter = Router();

// GET /api/inventory/products
inventoryRouter.get('/products', async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { name: 'asc' },
    });
    return res.json({ success: true, data: products });
  } catch (err) {
    next(err);
  }
});

// GET /api/inventory/warehouses
inventoryRouter.get('/warehouses', async (req, res, next) => {
  try {
    const warehouses = await prisma.warehouse.findMany({
      include: { stockMovements: { take: 10 } },
    });
    return res.json({ success: true, data: warehouses });
  } catch (err) {
    next(err);
  }
});

// GET /api/inventory/stock-movements
inventoryRouter.get('/stock-movements', async (req, res, next) => {
  try {
    const movements = await prisma.stockMovement.findMany({
      include: { product: true, warehouse: true },
      orderBy: { date: 'desc' },
    });
    return res.json({ success: true, data: movements });
  } catch (err) {
    next(err);
  }
});
