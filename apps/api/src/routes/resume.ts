import { Router } from 'express';
import multer from 'multer';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import { defaultResume, importParseHeuristic, resumeSchema } from '@airesume/shared';

const upload = multer({ dest: 'uploads/', limits: { fileSize: 4 * 1024 * 1024 } });
export const router = Router();

const resumeStore: Record<string, any> = {};

router.get('/:id', (req, res) => {
  const resume = resumeStore[req.params.id] ?? defaultResume(req.params.id);
  res.json(resume);
});

router.post('/', (req, res) => {
  const parsed = resumeSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  resumeStore[parsed.data.id] = parsed.data;
  res.status(201).json(parsed.data);
});

router.post('/import', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'file_required' });
  const { mimetype, path: filePath } = req.file;
  let text = '';
  if (mimetype.includes('pdf')) {
    const data = await pdf(undefined, { file: filePath } as any);
    text = data.text;
  } else if (mimetype.includes('wordprocessingml') || mimetype.includes('msword')) {
    const data = await mammoth.extractRawText({ path: filePath });
    text = data.value;
  } else {
    return res.status(400).json({ error: 'unsupported_type' });
  }
  const mapped = importParseHeuristic(text);
  const resume = defaultResume(`import-${Date.now()}`);
  resume.sections.summary.text = mapped.summary;
  resume.sections.employment.items = mapped.employment;
  resumeStore[resume.id] = resume;
  res.json({ resume, raw: text });
});

router.post('/:id/export/pdf', (req, res) => {
  // Stub - connect puppeteer/playwright here
  const resume = resumeStore[req.params.id];
  if (!resume) return res.status(404).json({ error: 'not_found' });
  res.json({ url: `https://storage.local/${req.params.id}.pdf`, note: 'Wire to Puppeteer export' });
});
