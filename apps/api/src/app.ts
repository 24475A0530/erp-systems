import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { authRouter } from './modules/auth.controller';
import { financeRouter } from './modules/finance.controller';
import { hrmsRouter } from './modules/hrms.controller';
import { crmRouter } from './modules/crm.controller';
import { salesRouter } from './modules/sales.controller';
import { procurementRouter } from './modules/procurement.controller';
import { inventoryRouter } from './modules/inventory.controller';
import { manufacturingRouter } from './modules/manufacturing.controller';
import { projectsRouter } from './modules/projects.controller';
import { analyticsRouter } from './modules/analytics.controller';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: '*' }));
  app.use(express.json());
  app.use(morgan('dev'));

  // Health Check Endpoint
  app.get('/health', (req, res) => {
    res.json({
      status: 'OK',
      system: 'Enterprise ERP Modular API',
      timestamp: new Date().toISOString(),
      modulesLoaded: 10,
    });
  });

  // ERP API Routes for 10 Core Modules
  app.use('/api/auth', authRouter);
  app.use('/api/finance', financeRouter);
  app.use('/api/hrms', hrmsRouter);
  app.use('/api/crm', crmRouter);
  app.use('/api/sales', salesRouter);
  app.use('/api/procurement', procurementRouter);
  app.use('/api/inventory', inventoryRouter);
  app.use('/api/manufacturing', manufacturingRouter);
  app.use('/api/projects', projectsRouter);
  app.use('/api/analytics', analyticsRouter);

  // Global Error Handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('API Error:', err);
    res.status(err.status || 500).json({
      success: false,
      error: err.message || 'Internal Enterprise Server Error',
    });
  });

  return app;
}
