import dotenv from 'dotenv';
import { createApp } from './app';

dotenv.config();

const PORT = process.env.PORT || 4000;
const app = createApp();

app.listen(PORT, () => {
  console.log(`\n🚀 Enterprise ERP API Gateway running at http://localhost:${PORT}`);
  console.log(`👉 Health check: http://localhost:${PORT}/health`);
  console.log(`📊 Analytics Dashboard API: http://localhost:${PORT}/api/analytics/dashboard-summary\n`);
});
