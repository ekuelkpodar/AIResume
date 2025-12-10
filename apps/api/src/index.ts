import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { router as resumeRouter } from './routes/resume';
import { router as aiRouter } from './routes/ai';
import { router as billingRouter } from './routes/billing';
import { router as authRouter } from './routes/auth';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/resume', resumeRouter);
app.use('/api/ai', aiRouter);
app.use('/api/billing', billingRouter);
app.use('/api/auth', authRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API ready on http://localhost:${port}`);
});
