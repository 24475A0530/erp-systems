import { Router } from 'express';
import { prisma } from '@erp/database';

export const hrmsRouter = Router();

// GET /api/hrms/employees
hrmsRouter.get('/employees', async (req, res, next) => {
  try {
    const employees = await prisma.employee.findMany({
      include: { department: true },
      orderBy: { employeeCode: 'asc' },
    });
    return res.json({ success: true, data: employees });
  } catch (err) {
    next(err);
  }
});

// POST /api/hrms/employees
hrmsRouter.post('/employees', async (req, res, next) => {
  try {
    const { firstName, lastName, email, designation, departmentId, baseSalary } = req.body;
    const company = await prisma.company.findFirst();
    if (!company) throw new Error('Company not initialized');

    const empCount = await prisma.employee.count();
    const code = `EMP-${(empCount + 1).toString().padStart(3, '0')}`;

    const employee = await prisma.employee.create({
      data: {
        companyId: company.id,
        employeeCode: code,
        firstName,
        lastName,
        email,
        designation,
        departmentId,
        baseSalary: Number(baseSalary),
        hireDate: new Date(),
      },
    });

    return res.status(201).json({ success: true, data: employee });
  } catch (err) {
    next(err);
  }
});

// GET /api/hrms/departments
hrmsRouter.get('/departments', async (req, res, next) => {
  try {
    const departments = await prisma.department.findMany({
      include: { _count: { select: { employees: true } } },
    });
    return res.json({ success: true, data: departments });
  } catch (err) {
    next(err);
  }
});

// GET /api/hrms/payroll
hrmsRouter.get('/payroll', async (req, res, next) => {
  try {
    const payrolls = await prisma.payroll.findMany({
      include: { employee: true },
      orderBy: { paymentDate: 'desc' },
    });
    return res.json({ success: true, data: payrolls });
  } catch (err) {
    next(err);
  }
});
