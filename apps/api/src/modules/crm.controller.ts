import { Router } from 'express';
import { prisma } from '@erp/database';

export const crmRouter = Router();

// GET /api/crm/customers
crmRouter.get('/customers', async (req, res, next) => {
  try {
    const customers = await prisma.customer.findMany({
      include: { invoices: true, salesOrders: true },
      orderBy: { createdAt: 'desc' },
    });
    return res.json({ success: true, data: customers });
  } catch (err) {
    next(err);
  }
});

// GET /api/crm/leads
crmRouter.get('/leads', async (req, res, next) => {
  try {
    const leads = await prisma.lead.findMany({
      include: { opportunities: true },
      orderBy: { createdAt: 'desc' },
    });
    return res.json({ success: true, data: leads });
  } catch (err) {
    next(err);
  }
});

// GET /api/crm/opportunities
crmRouter.get('/opportunities', async (req, res, next) => {
  try {
    const opportunities = await prisma.opportunity.findMany({
      include: { lead: true },
      orderBy: { value: 'desc' },
    });
    return res.json({ success: true, data: opportunities });
  } catch (err) {
    next(err);
  }
});
