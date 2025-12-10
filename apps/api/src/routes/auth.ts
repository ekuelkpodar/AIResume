import { Router } from 'express';

export const router = Router();

router.get('/providers', (_req, res) => {
  res.json({ providers: ['google'] });
});

router.post('/session', (req, res) => {
  // Wire to NextAuth/Auth0; this stub echoes payload
  res.json({ session: { user: req.body?.user ?? { email: 'demo@example.com' } } });
});
