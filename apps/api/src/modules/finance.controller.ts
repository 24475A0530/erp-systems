import { Router } from 'express';
import { prisma } from '@erp/database';

export const financeRouter = Router();

// GET /api/finance/accounts
financeRouter.get('/accounts', async (req, res, next) => {
  try {
    const accounts = await prisma.account.findMany({
      orderBy: { code: 'asc' },
    });
    return res.json({ success: true, data: accounts });
  } catch (err) {
    next(err);
  }
});

// GET /api/finance/invoices
financeRouter.get('/invoices', async (req, res, next) => {
  try {
    const invoices = await prisma.invoice.findMany({
      include: { customer: true, supplier: true, lines: true, payments: true },
      orderBy: { issueDate: 'desc' },
    });
    return res.json({ success: true, data: invoices });
  } catch (err) {
    next(err);
  }
});

// POST /api/finance/invoices
financeRouter.post('/invoices', async (req, res, next) => {
  try {
    const { customerId, supplierId, type, dueDate, lines } = req.body;
    const company = await prisma.company.findFirst();
    if (!company) throw new Error('Company not initialized');

    const subtotal = lines.reduce((acc: number, line: any) => acc + line.quantity * line.unitPrice, 0);
    const taxTotal = subtotal * 0.1; // 10% tax
    const total = subtotal + taxTotal;
    const invNumber = `${type === 'SALES' ? 'INV' : 'PINV'}-${Date.now().toString().slice(-6)}`;

    const invoice = await prisma.invoice.create({
      data: {
        companyId: company.id,
        customerId,
        supplierId,
        type,
        invoiceNumber: invNumber,
        issueDate: new Date(),
        dueDate: new Date(dueDate || Date.now() + 30 * 86400000),
        subtotal,
        taxTotal,
        total,
        lines: {
          create: lines.map((l: any) => ({
            description: l.description,
            quantity: l.quantity,
            unitPrice: l.unitPrice,
            lineTotal: l.quantity * l.unitPrice,
          })),
        },
      },
      include: { lines: true },
    });

    return res.status(201).json({ success: true, data: invoice });
  } catch (err) {
    next(err);
  }
});

// GET /api/finance/journal-entries
financeRouter.get('/journal-entries', async (req, res, next) => {
  try {
    const entries = await prisma.journalEntry.findMany({
      include: { lines: { include: { account: true } } },
      orderBy: { date: 'desc' },
    });
    return res.json({ success: true, data: entries });
  } catch (err) {
    next(err);
  }
});
