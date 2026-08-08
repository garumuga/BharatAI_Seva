import express from 'express';

const app = express();
import aiRoutes from "./modules/ai/routes/aiRoutes.js";

app.use(express.json());

app.use('/ai', aiRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

export default app;
