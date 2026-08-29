import { Router } from 'express';
import { prisma } from '@erp/database';

export const projectsRouter = Router();

// GET /api/projects
projectsRouter.get('/', async (req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      include: { tasks: { include: { assignedTo: true } } },
      orderBy: { startDate: 'desc' },
    });
    return res.json({ success: true, data: projects });
  } catch (err) {
    next(err);
  }
});
