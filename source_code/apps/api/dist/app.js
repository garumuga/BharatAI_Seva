import express from 'express';
import aiRoutes from './modules/ai/routes/aiRoutes.js';
import cors from 'cors';
const app = express();
app.use(cors());
app.use(express.json());
app.use('/ai', aiRoutes);
app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
});
export default app;
//# sourceMappingURL=app.js.map