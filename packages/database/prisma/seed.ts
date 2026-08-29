import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🚀 Starting Enterprise ERP Database Seeding...');

  // Clean existing tables in order
  await prisma.notification.deleteMany();
  await prisma.systemSetting.deleteMany();
  await prisma.asset.deleteMany();
  await prisma.projectTask.deleteMany();
  await prisma.project.deleteMany();
  await prisma.workOrder.deleteMany();
  await prisma.workCenter.deleteMany();
  await prisma.bOMItem.deleteMany();
  await prisma.billOfMaterials.deleteMany();
  await prisma.stockMovement.deleteMany();
  await prisma.salesOrderLine.deleteMany();
  await prisma.salesOrder.deleteMany();
  await prisma.quotation.deleteMany();
  await prisma.opportunity.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.goodsReceipt.deleteMany();
  await prisma.purchaseOrderLine.deleteMany();
  await prisma.purchaseOrder.deleteMany();
  await prisma.purchaseRequisition.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.product.deleteMany();
  await prisma.productCategory.deleteMany();
  await prisma.warehouse.deleteMany();
  await prisma.payroll.deleteMany();
  await prisma.leaveRequest.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.department.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.invoiceLine.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.journalLine.deleteMany();
  await prisma.journalEntry.deleteMany();
  await prisma.account.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.user.deleteMany();
  await prisma.company.deleteMany();

  // 1. Create Main Enterprise Tenant
  const company = await prisma.company.create({
    data: {
      name: 'Global Enterprise Solutions Corp',
      taxId: 'US-987654321-TAX',
      currency: 'USD',
      email: 'contact@globalenterprise.com',
      phone: '+1 (800) 555-0199',
      address: '100 Innovation Boulevard, Tech City, CA 94016, USA',
      website: 'https://globalenterprise.com',
    },
  });
  console.log(`✅ Tenant Company Created: ${company.name}`);

  // 2. Create Core Admin & Executive Users
  const adminUser = await prisma.user.create({
    data: {
      companyId: company.id,
      email: 'admin@globalenterprise.com',
      passwordHash: '$2b$10$EpRnTzVlqHNP0.fKbX26D.7aJ0wZ/Xy4A3d5hB6c7e8f9g0h1i2j3', // demo hashed pass
      firstName: 'Alexander',
      lastName: 'Vance',
      role: 'ADMIN',
      isSuperAdmin: true,
    },
  });

  const accountantUser = await prisma.user.create({
    data: {
      companyId: company.id,
      email: 'finance@globalenterprise.com',
      passwordHash: '$2b$10$EpRnTzVlqHNP0.fKbX26D.7aJ0wZ/Xy4A3d5hB6c7e8f9g0h1i2j3',
      firstName: 'Elena',
      lastName: 'Rostova',
      role: 'ACCOUNTANT',
    },
  });

  console.log(`✅ Users Created: Admin (${adminUser.email}), Accountant (${accountantUser.email})`);

  // Audit Log Entry
  await prisma.auditLog.create({
    data: {
      userId: adminUser.id,
      action: 'SYSTEM_INITIALIZATION',
      entity: 'Company',
      entityId: company.id,
      payload: JSON.stringify({ message: 'ERP Core Seeding Completed' }),
    },
  });

  // 3. Finance & General Ledger Chart of Accounts
  const coaData = [
    { code: '1010', name: 'Cash and Cash Equivalents', type: 'ASSET' },
    { code: '1020', name: 'Accounts Receivable', type: 'ASSET', isControl: true },
    { code: '1030', name: 'Inventory Asset', type: 'ASSET' },
    { code: '1510', name: 'Property, Plant & Equipment', type: 'ASSET' },
    { code: '2010', name: 'Accounts Payable', type: 'LIABILITY', isControl: true },
    { code: '2020', name: 'Accrued Payroll', type: 'LIABILITY' },
    { code: '3010', name: 'Common Stock', type: 'EQUITY' },
    { code: '3020', name: 'Retained Earnings', type: 'EQUITY' },
    { code: '4010', name: 'Sales Revenue', type: 'REVENUE' },
    { code: '4020', name: 'Services Revenue', type: 'REVENUE' },
    { code: '5010', name: 'Cost of Goods Sold (COGS)', type: 'EXPENSE' },
    { code: '5020', name: 'Salaries & Wages Expense', type: 'EXPENSE' },
    { code: '5030', name: 'Office Rent & Utilities', type: 'EXPENSE' },
  ];

  const accountsMap: Record<string, string> = {};
  for (const item of coaData) {
    const acc = await prisma.account.create({
      data: {
        companyId: company.id,
        code: item.code,
        name: item.name,
        type: item.type,
        isControl: item.isControl || false,
        balance: 50000.0,
      },
    });
    accountsMap[item.code] = acc.id;
  }
  console.log(`✅ Chart of Accounts Seeded (${coaData.length} Accounts)`);

  // Journal Entries
  const je1 = await prisma.journalEntry.create({
    data: {
      companyId: company.id,
      entryNumber: 'JE-2026-001',
      description: 'Initial Capital Injection & Cash Balance',
      status: 'POSTED',
      lines: {
        create: [
          { accountId: accountsMap['1010'], debit: 500000.0, credit: 0 },
          { accountId: accountsMap['3010'], debit: 0, credit: 500000.0 },
        ],
      },
    },
  });

  // 4. Human Resource Management (HRMS)
  const depts = [
    { code: 'ENG', name: 'Engineering & Technology', budget: 1500000 },
    { code: 'FIN', name: 'Finance & Accounting', budget: 500000 },
    { code: 'HR', name: 'Human Resources', budget: 300000 },
    { code: 'SALES', name: 'Sales & Marketing', budget: 1200000 },
    { code: 'OPS', name: 'Operations & Supply Chain', budget: 900000 },
  ];

  const deptMap: Record<string, string> = {};
  for (const d of depts) {
    const dept = await prisma.department.create({
      data: { companyId: company.id, code: d.code, name: d.name, budget: d.budget },
    });
    deptMap[d.code] = dept.id;
  }

  const sampleEmployees = [
    { code: 'EMP-001', first: 'Marcus', last: 'Brody', dept: 'ENG', desig: 'VP of Engineering', salary: 180000 },
    { code: 'EMP-002', first: 'Sophia', last: 'Chen', dept: 'ENG', desig: 'Senior Lead Software Architect', salary: 145000 },
    { code: 'EMP-003', first: 'David', last: 'Miller', dept: 'SALES', desig: 'Global Sales Director', salary: 135000 },
    { code: 'EMP-004', first: 'Emily', last: 'Watson', dept: 'HR', desig: 'Head of Human Capital', salary: 115000 },
    { code: 'EMP-005', first: 'Carlos', last: 'Mendoza', dept: 'OPS', desig: 'Supply Chain Operations Manager', salary: 110000 },
  ];

  const empList = [];
  for (const e of sampleEmployees) {
    const emp = await prisma.employee.create({
      data: {
        companyId: company.id,
        departmentId: deptMap[e.dept],
        employeeCode: e.code,
        firstName: e.first,
        lastName: e.last,
        email: `${e.first.toLowerCase()}.${e.last.toLowerCase()}@globalenterprise.com`,
        designation: e.desig,
        hireDate: new Date('2024-01-15'),
        baseSalary: e.salary,
      },
    });
    empList.push(emp);

    // Attendance records
    await prisma.attendance.create({
      data: {
        employeeId: emp.id,
        date: new Date(),
        checkIn: new Date(new Date().setHours(9, 0, 0)),
        checkOut: new Date(new Date().setHours(17, 30, 0)),
        hoursWorked: 8.5,
        status: 'PRESENT',
      },
    });

    // Payroll record
    await prisma.payroll.create({
      data: {
        employeeId: emp.id,
        period: '2026-08',
        baseSalary: e.salary / 12,
        bonus: 1000.0,
        deductions: 500.0,
        netSalary: e.salary / 12 + 500.0,
        paymentDate: new Date(),
        status: 'PAID',
      },
    });
  }
  console.log(`✅ HRMS Departments & ${sampleEmployees.length} Employees Seeded`);

  // 5. CRM & Customers
  const customer1 = await prisma.customer.create({
    data: {
      companyId: company.id,
      code: 'CUST-1001',
      name: 'Acme Mega Corp',
      companyName: 'Acme Mega International',
      email: 'procurement@acme.com',
      phone: '+1 (555) 012-3456',
      address: '500 Enterprise Way, Suite 300, New York, NY 10001',
      creditLimit: 250000.0,
    },
  });

  const customer2 = await prisma.customer.create({
    data: {
      companyId: company.id,
      code: 'CUST-1002',
      name: 'Starlight Industries',
      companyName: 'Starlight Defense & Aerospace',
      email: 'bids@starlight.io',
      phone: '+1 (555) 098-7654',
      address: '77 Nebula Boulevard, Austin, TX 78701',
      creditLimit: 500000.0,
    },
  });

  const lead1 = await prisma.lead.create({
    data: {
      companyId: company.id,
      title: 'Enterprise ERP Implementation 2026',
      contactName: 'Robert Langdon',
      email: 'rlangdon@harvard-tech.edu',
      phone: '+1 (555) 234-5678',
      source: 'WEBSITE',
      status: 'QUALIFIED',
      estimatedValue: 120000.0,
    },
  });

  const opp1 = await prisma.opportunity.create({
    data: {
      companyId: company.id,
      leadId: lead1.id,
      title: 'Full Suite ERP Contract - Harvard Tech',
      value: 120000.0,
      stage: 'PROPOSAL',
      probability: 75,
      closeDate: new Date(new Date().setDate(new Date().getDate() + 30)),
    },
  });
  console.log(`✅ CRM Customers, Leads & Opportunities Seeded`);

  // 6. Warehouses & Inventory
  const whMain = await prisma.warehouse.create({
    data: {
      companyId: company.id,
      code: 'WH-MAIN',
      name: 'Primary Logistics Hub',
      location: 'Building A, 100 Enterprise Logistics Park, Chicago, IL',
      capacity: 50000.0,
    },
  });

  const catHardware = await prisma.productCategory.create({
    data: {
      companyId: company.id,
      name: 'Enterprise Hardware',
      description: 'Servers, Storage Arrays, Networking Racks',
    },
  });

  const prod1 = await prisma.product.create({
    data: {
      companyId: company.id,
      categoryId: catHardware.id,
      sku: 'SKU-SERVER-R750',
      name: 'Rack Server PowerEdge R750 Enterprise',
      description: '2U Dual Socket Intel Xeon Platinum, 256GB RAM, 8TB NVMe SSD',
      unitOfMeasure: 'PCS',
      unitPrice: 8500.0,
      costPrice: 5200.0,
      stockQuantity: 45.0,
      reorderLevel: 10.0,
    },
  });

  const prod2 = await prisma.product.create({
    data: {
      companyId: company.id,
      categoryId: catHardware.id,
      sku: 'SKU-SWITCH-100G',
      name: '100G Core Fiber Switch 48-Port',
      description: 'Managed Datacenter Core Switch with redundant power supplies',
      unitOfMeasure: 'PCS',
      unitPrice: 4200.0,
      costPrice: 2400.0,
      stockQuantity: 80.0,
      reorderLevel: 15.0,
    },
  });

  await prisma.stockMovement.create({
    data: {
      companyId: company.id,
      productId: prod1.id,
      warehouseId: whMain.id,
      type: 'INBOUND',
      quantity: 45.0,
      reference: 'INIT-STOCK-IMPORT',
    },
  });
  console.log(`✅ Inventory & Stock Movements Seeded`);

  // 7. Sales & Distribution
  const quote1 = await prisma.quotation.create({
    data: {
      companyId: company.id,
      customerId: customer1.id,
      quoteNumber: 'QT-2026-0089',
      validUntil: new Date(new Date().setDate(new Date().getDate() + 15)),
      subtotal: 17000.0,
      taxTotal: 1700.0,
      total: 18700.0,
      status: 'ACCEPTED',
    },
  });

  const salesOrder1 = await prisma.salesOrder.create({
    data: {
      companyId: company.id,
      customerId: customer1.id,
      quotationId: quote1.id,
      orderNumber: 'SO-2026-0042',
      totalAmount: 18700.0,
      status: 'PROCESSING',
      lines: {
        create: [
          { productId: prod1.id, quantity: 2, unitPrice: 8500.0, lineTotal: 17000.0 },
        ],
      },
    },
  });

  const salesInvoice = await prisma.invoice.create({
    data: {
      companyId: company.id,
      customerId: customer1.id,
      type: 'SALES',
      invoiceNumber: 'INV-2026-9011',
      issueDate: new Date(),
      dueDate: new Date(new Date().setDate(new Date().getDate() + 30)),
      subtotal: 17000.0,
      taxTotal: 1700.0,
      total: 18700.0,
      amountPaid: 18700.0,
      status: 'PAID',
      lines: {
        create: [
          { description: 'Rack Server PowerEdge R750 Enterprise (x2)', quantity: 2, unitPrice: 8500.0, lineTotal: 17000.0 },
        ],
      },
    },
  });

  await prisma.payment.create({
    data: {
      companyId: company.id,
      invoiceId: salesInvoice.id,
      paymentNumber: 'PAY-2026-041',
      amount: 18700.0,
      method: 'BANK_TRANSFER',
      reference: 'WIRE-ACME-9871',
    },
  });
  console.log(`✅ Sales Orders & Paid Invoices Seeded`);

  // 8. Procurement & Purchasing
  const supplier1 = await prisma.supplier.create({
    data: {
      companyId: company.id,
      code: 'SUP-9001',
      name: 'Intel Semiconductor Components Direct',
      contactName: 'Hans Gruber',
      email: 'b2b-sales@intel-direct.com',
      phone: '+49 89 123456',
      address: 'Intel High Tech Park, Munich, Germany',
      rating: 4.9,
    },
  });

  const po1 = await prisma.purchaseOrder.create({
    data: {
      companyId: company.id,
      supplierId: supplier1.id,
      poNumber: 'PO-2026-0312',
      totalAmount: 52000.0,
      status: 'ISSUED',
      lines: {
        create: [
          { productId: prod1.id, quantity: 10, unitPrice: 5200.0, lineTotal: 52000.0 },
        ],
      },
    },
  });
  console.log(`✅ Procurement & Purchase Orders Seeded`);

  // 9. Manufacturing & BOM
  const bom1 = await prisma.billOfMaterials.create({
    data: {
      companyId: company.id,
      productId: prod1.id,
      bomNumber: 'BOM-SERVER-R750',
      name: 'Standard PowerEdge R750 Assembly Recipe',
      totalCost: 4800.0,
      items: {
        create: [
          { rawMaterialId: prod2.id, quantity: 1, unitCost: 2400.0 },
        ],
      },
    },
  });

  const wc1 = await prisma.workCenter.create({
    data: {
      companyId: company.id,
      code: 'WC-ASM-01',
      name: 'High Tech Assembly Line Alpha',
      hourlyRate: 75.0,
      capacityHrs: 80.0,
    },
  });

  const wo1 = await prisma.workOrder.create({
    data: {
      companyId: company.id,
      bomId: bom1.id,
      orderNumber: 'WO-2026-0012',
      quantityToProduce: 10.0,
      status: 'IN_PROGRESS',
      startDate: new Date(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 7)),
    },
  });
  console.log(`✅ Manufacturing BOM & Work Orders Seeded`);

  // 10. Projects & Assets
  const project1 = await prisma.project.create({
    data: {
      companyId: company.id,
      code: 'PRJ-2026-CLOUD',
      name: 'Next-Gen Cloud Datacenter Migration',
      status: 'IN_PROGRESS',
      budget: 350000.0,
      startDate: new Date('2026-06-01'),
      endDate: new Date('2026-12-31'),
    },
  });

  await prisma.projectTask.create({
    data: {
      projectId: project1.id,
      assignedToId: adminUser.id,
      title: 'Infrastructure Capacity Planning & Procurement',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      hoursLogged: 42.5,
    },
  });

  const asset1 = await prisma.asset.create({
    data: {
      companyId: company.id,
      assetTag: 'AST-2026-001',
      name: 'High Performance Datacenter Fiber Array',
      purchaseDate: new Date('2026-01-10'),
      cost: 75000.0,
      currentValuation: 68000.0,
      status: 'OPERATIONAL',
    },
  });

  console.log(`✅ Projects, Tasks & Assets Seeded`);

  // System Settings & Notifications
  await prisma.systemSetting.createMany({
    data: [
      { companyId: company.id, key: 'SYSTEM_NAME', value: 'Enterprise ERP Suite v2.5' },
      { companyId: company.id, key: 'DEFAULT_LANGUAGE', value: 'en-US' },
      { companyId: company.id, key: 'FISCAL_YEAR_START', value: '01-01' },
      { companyId: company.id, key: 'AUTO_LOCK_INVOICES', value: 'true' },
    ],
  });

  await prisma.notification.create({
    data: {
      userId: adminUser.id,
      title: 'Welcome to Enterprise ERP',
      message: 'System database successfully seeded with all 10 core enterprise modules.',
    },
  });

  console.log('\n🎉 ALL 10 ENTERPRISE ERP MODULES SUCCESSFULLY SEEDED!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
