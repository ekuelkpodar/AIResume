import { Router } from 'express';
import { defaultBillingConfig } from '@airesume/shared';

export const router = Router();

export interface BillingProvider {
  createCheckoutSession(userId: string, plan: string): Promise<{ url: string }>;
  cancel(userId: string): Promise<void>;
  refund(userId: string): Promise<void>;
}

export class StripeBillingAdapter implements BillingProvider {
  async createCheckoutSession(userId: string, plan: string) {
    return { url: `https://billing.example.com/checkout?user=${userId}&plan=${plan}` };
  }
  async cancel(_userId: string) { return; }
  async refund(_userId: string) { return; }
}

const billingProvider: BillingProvider = new StripeBillingAdapter();

router.get('/config', (_req, res) => {
  res.json(defaultBillingConfig);
});

router.post('/checkout', async (req, res) => {
  const { userId, plan } = req.body ?? {};
  const session = await billingProvider.createCheckoutSession(userId, plan);
  res.json(session);
});
