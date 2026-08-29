import { prisma } from '@erp/database';

console.log('⚙️ Enterprise ERP Background Task Worker Starting...');

async function runScheduledTasks() {
  try {
    const unreadNotifications = await prisma.notification.count({ where: { isRead: false } });
    console.log(`[Worker - ${new Date().toISOString()}] Health check OK. Unread Notifications: ${unreadNotifications}`);
  } catch (err) {
    console.error('Worker task error:', err);
  }
}

setInterval(runScheduledTasks, 60000);
runScheduledTasks();
