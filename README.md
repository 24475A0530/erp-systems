# Enterprise Resource Planning (ERP) System

A full-stack enterprise monorepo platform designed for multi-tenant organizations, covering 10 core business operational domains: Finance, HRMS, CRM, Sales, Procurement, Inventory, Manufacturing, Projects, Audit/Security, and Analytics.

---

## Features & Core Modules

- **Finance & Accounting**: Chart of Accounts, General Ledger posting, Tax rules, Accounts Payable/Receivable, Invoicing, Payment processing, Depreciation schedules.
- **Human Resource Management (HRMS)**: Employee directory, Shift attendance, Leave request state machine, Monthly Payroll engine.
- **CRM & Sales**: Lead pipeline conversion, Opportunity deals, Customer directory with credit risk evaluation, Price lists, Sales Orders.
- **Procurement & Supply Chain**: Supplier ratings, Purchase Requisitions, RFQs, Purchase Orders (PO), Goods Received Notes (GRN).
- **Inventory & Warehouses**: Multi-warehouse stock tracking, SKU valuation (AVCO/FIFO), Reorder metrics, Stock movements.
- **Manufacturing & Production**: Bill of Materials (BOM) explosion, Work Centers, MRP demand planning, Work Orders.
- **Project & Asset Management**: Critical Path Method (CPM) calculations, Earned Value Management (EVM), Maintenance schedules.
- **Security & Audit Logs**: Multi-tenant RBAC, JWT authentication, immutable audit trail.
- **Analytics & BI Dashboard**: Real-time KPI summary widgets, Revenue vs Expenses, Stock alerts.

---

## Dependencies

- **Node.js**: v18.0.0 or higher (v22 recommended)
- **npm**: v9.0.0 or higher
- **TypeScript**: v5.7+
- **Database**: SQLite (local zero-config dev) / PostgreSQL 16 (production)
- **ORMs & Tooling**: Prisma ORM v6+, Next.js 14, Express.js, Docker & Docker Compose

---

## Installation

1. **Clone or Extract Repository**:
   ```bash
   git clone <repository-url>
   cd erp-systems
   ```

2. **Install Node Dependencies**:
   ```bash
   npm install
   ```

3. **Initialize Database Schema & Seed Enterprise Data**:
   ```bash
   npx prisma generate --schema=packages/database/prisma/schema.prisma
   npx prisma db push --schema=packages/database/prisma/schema.prisma
   npx ts-node packages/database/prisma/seed.ts
   ```

---

## Build

Compile all workspace packages (`@erp/common`, `@erp/database`), API Gateway (`apps/api`), Web UI (`apps/web`), and Worker process (`apps/worker`):

```bash
npm run build
```

---

## Run

### Local Development Mode
Start the Web UI Dashboard and API Gateway concurrently:

```bash
npm run dev
```

- **Web Dashboard**: [http://localhost:3000](http://localhost:3000)
- **API Gateway**: [http://localhost:4000](http://localhost:4000)
- **API Health Check**: [http://localhost:4000/health](http://localhost:4000/health)

### Production Docker Container
Launch PostgreSQL, Redis, API, and Web UI via Docker Compose:

```bash
docker-compose up --build -d
```

---

## Testing

Run unit tests and generate test coverage reports:

```bash
npm run test
```

---

## Usage

- Access the **Executive Dashboard** at `http://localhost:3000` to monitor active business KPIs.
- Navigate to **Finance**, **HRMS**, **CRM**, **Inventory**, **Procurement**, **Manufacturing**, or **Projects** using the left navigation sidebar.
- Query REST API endpoints via `http://localhost:4000/api/analytics/dashboard-summary`, `http://localhost:4000/api/finance/invoices`, etc.
