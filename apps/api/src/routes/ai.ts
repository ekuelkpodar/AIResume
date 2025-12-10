import { Router } from 'express';
import { aiPromptBuilders } from '@airesume/shared';

export const router = Router();

router.post('/summary', (req, res) => {
  const prompt = aiPromptBuilders.summary(req.body ?? {});
  res.json({ prompt, suggestions: ['Example summary #1', 'Example summary #2'] });
});

router.post('/bullet', (req, res) => {
  const prompt = aiPromptBuilders.bullet(req.body ?? {});
  res.json({ prompt, suggestions: ['Improved bullet statement'] });
});

router.post('/skills', (req, res) => {
  const prompt = aiPromptBuilders.skills(req.body ?? {});
  res.json({ prompt, skills: ['TypeScript', 'React', 'Node.js'] });
});
