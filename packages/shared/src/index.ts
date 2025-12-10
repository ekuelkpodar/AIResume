import { z } from 'zod';

export const resumeSectionIdSchema = z.union([
  z.literal('personal'),
  z.literal('contact'),
  z.literal('summary'),
  z.literal('employment'),
  z.literal('education'),
  z.literal('skills'),
  z.literal('internships'),
  z.literal('courses'),
  z.literal('languages'),
  z.literal('links'),
  z.literal('references'),
  z.literal('hobbies'),
  z.literal('custom'),
]);

export type ResumeSectionId = z.infer<typeof resumeSectionIdSchema>;

const dateRangeSchema = z.object({
  start: z.string().optional(),
  end: z.string().optional(),
  current: z.boolean().default(false),
});

const bulletSchema = z.object({
  id: z.string(),
  text: z.string(),
});

export const resumeSchema = z.object({
  id: z.string(),
  title: z.string().default('Untitled Resume'),
  templateId: z.string().default('clean-solo'),
  design: z.object({
    accentColor: z.string().default('#111827'),
    font: z.string().default('Inter, system-ui, sans-serif'),
    fontScale: z.number().default(1),
    spacing: z.number().default(1),
    layout: z.enum(['one-column', 'two-column']).default('one-column'),
  }),
  sections: z.object({
    personal: z.object({
      enabled: z.boolean().default(true),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      title: z.string().optional(),
      photoUrl: z.string().optional(),
    }),
    contact: z.object({
      enabled: z.boolean().default(true),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      city: z.string().optional(),
      country: z.string().optional(),
    }),
    summary: z.object({
      enabled: z.boolean().default(true),
      text: z.string().optional(),
    }),
    employment: z.object({
      enabled: z.boolean().default(true),
      items: z
        .array(
          z.object({
            id: z.string(),
            company: z.string(),
            role: z.string(),
            location: z.string().optional(),
            dateRange: dateRangeSchema,
            bullets: z.array(bulletSchema),
          }),
        )
        .default([]),
    }),
    education: z.object({
      enabled: z.boolean().default(true),
      items: z
        .array(
          z.object({
            id: z.string(),
            school: z.string(),
            degree: z.string(),
            field: z.string().optional(),
            dateRange: dateRangeSchema,
            bullets: z.array(bulletSchema),
          }),
        )
        .default([]),
    }),
    skills: z.object({
      enabled: z.boolean().default(true),
      items: z
        .array(
          z.object({
            id: z.string(),
            name: z.string(),
            level: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).optional(),
          }),
        )
        .default([]),
    }),
    internships: z.object({
      enabled: z.boolean().default(true),
      items: z
        .array(
          z.object({
            id: z.string(),
            company: z.string(),
            role: z.string(),
            dateRange: dateRangeSchema,
            bullets: z.array(bulletSchema),
          }),
        )
        .default([]),
    }),
    courses: z.object({
      enabled: z.boolean().default(true),
      items: z
        .array(
          z.object({
            id: z.string(),
            title: z.string(),
            issuer: z.string().optional(),
            dateRange: dateRangeSchema.partial(),
          }),
        )
        .default([]),
    }),
    languages: z.object({
      enabled: z.boolean().default(true),
      items: z
        .array(
          z.object({
            id: z.string(),
            name: z.string(),
            level: z.enum(['basic', 'conversational', 'fluent', 'native']).optional(),
          }),
        )
        .default([]),
    }),
    links: z.object({
      enabled: z.boolean().default(true),
      items: z
        .array(
          z.object({
            id: z.string(),
            label: z.string(),
            url: z.string(),
          }),
        )
        .default([]),
    }),
    references: z.object({
      enabled: z.boolean().default(false),
      items: z
        .array(
          z.object({
            id: z.string(),
            name: z.string(),
            contact: z.string().optional(),
            relation: z.string().optional(),
          }),
        )
        .default([]),
    }),
    hobbies: z.object({
      enabled: z.boolean().default(false),
      items: z
        .array(
          z.object({ id: z.string(), name: z.string(), description: z.string().optional() }),
        )
        .default([]),
    }),
    custom: z.object({
      enabled: z.boolean().default(false),
      items: z
        .array(
          z.object({
            id: z.string(),
            title: z.string(),
            content: z.string().optional(),
            bullets: z.array(bulletSchema),
          }),
        )
        .default([]),
    }),
  }),
});

export type Resume = z.infer<typeof resumeSchema>;

export const defaultResume = (id = 'local-draft'): Resume => ({
  id,
  title: 'Productive Resume',
  templateId: 'clean-solo',
  design: {
    accentColor: '#0F766E',
    font: 'Inter, system-ui, sans-serif',
    fontScale: 1,
    spacing: 1,
    layout: 'one-column',
  },
  sections: {
    personal: { enabled: true, firstName: 'Jordan', lastName: 'Avery', title: 'Product Designer' },
    contact: {
      enabled: true,
      email: 'jordan@example.com',
      phone: '+1 555 501 2020',
      address: '123 Mission St',
      city: 'San Francisco',
      country: 'USA',
    },
    summary: {
      enabled: true,
      text: 'Designer blending systems thinking with pragmatic shipping cadence. Comfortable leading discovery, systems, and handoff.',
    },
    employment: {
      enabled: true,
      items: [
        {
          id: 'emp-1',
          company: 'Atlas Systems',
          role: 'Senior Product Designer',
          location: 'Remote',
          dateRange: { start: '2021', end: 'Present', current: true },
          bullets: [
            { id: 'b1', text: 'Redesigned onboarding, lifting activation +18% while cutting support tickets by 23%.' },
            { id: 'b2', text: 'Built a design token pipeline that enabled 3 brands to ship in parallel.' },
          ],
        },
      ],
    },
    education: {
      enabled: true,
      items: [
        {
          id: 'edu-1',
          school: 'State University',
          degree: 'B.S. Human Computer Interaction',
          field: 'Design Systems',
          dateRange: { start: '2014', end: '2018', current: false },
          bullets: [{ id: 'eb1', text: 'Graduated magna cum laude' }],
        },
      ],
    },
    skills: {
      enabled: true,
      items: [
        { id: 'skill-1', name: 'Product discovery', level: 'expert' },
        { id: 'skill-2', name: 'Figma', level: 'advanced' },
        { id: 'skill-3', name: 'Design systems', level: 'expert' },
      ],
    },
    internships: { enabled: false, items: [] },
    courses: {
      enabled: true,
      items: [{ id: 'course-1', title: 'Data-driven UX', issuer: 'Coursera', dateRange: { start: '2020' } }],
    },
    languages: { enabled: true, items: [{ id: 'lang-1', name: 'English', level: 'native' }] },
    links: { enabled: true, items: [{ id: 'link-1', label: 'Portfolio', url: 'https://example.com' }] },
    references: { enabled: false, items: [] },
    hobbies: { enabled: false, items: [] },
    custom: { enabled: false, items: [] },
  },
});

export type TemplateMeta = {
  id: string;
  name: string;
  description: string;
  layout: 'one-column' | 'two-column';
  accent: string;
};

export const templates: TemplateMeta[] = [
  { id: 'clean-solo', name: 'Clean Solo', description: 'Minimal, ATS-first single column', layout: 'one-column', accent: '#0F766E' },
  { id: 'duo-balance', name: 'Duo Balance', description: 'Two column with bold header', layout: 'two-column', accent: '#1D4ED8' },
  { id: 'ledger', name: 'Ledger', description: 'Neutral typography, muted accents', layout: 'one-column', accent: '#111827' },
  { id: 'cardinal', name: 'Cardinal', description: 'Strong header, stacked sections', layout: 'two-column', accent: '#B91C1C' },
  { id: 'soft-grid', name: 'Soft Grid', description: 'Rounded corners and airy spacing', layout: 'two-column', accent: '#0EA5E9' },
  { id: 'mono', name: 'Mono', description: 'Monospace-inspired ATS safe', layout: 'one-column', accent: '#27272A' },
];

export type BillingConfig = {
  trialDays: number;
  refundWindowDays: number;
  autoRenew: boolean;
};

export const defaultBillingConfig: BillingConfig = {
  trialDays: 7,
  refundWindowDays: 7,
  autoRenew: true,
};

export const featuresFlags = {
  FEATURES_EU_LIMITS: (process.env.FEATURES_EU_LIMITS ?? 'false') === 'true',
};

export type AiSuggestionInput = {
  role?: string;
  years?: number;
  skills?: string[];
  achievements?: string;
  text?: string;
};

export const aiPromptBuilders = {
  summary: (input: AiSuggestionInput) =>
    `Write a crisp professional summary for a resume. Role: ${input.role ?? 'unspecified'}. Years: ${input.years ?? 'n/a'}. Skills: ${(input.skills ?? []).join(', ')}. Achievements: ${input.achievements ?? 'n/a'}. Return 2-4 bullet variants.`,
  bullet: (input: AiSuggestionInput) =>
    `Rewrite this bullet to be measurable and outcome-driven: ${input.text ?? ''}. Keep it concise and ATS-friendly.`,
  skills: (input: AiSuggestionInput) =>
    `Given a resume targeting ${input.role ?? 'a role'}, suggest 8-12 hard skills aligned to ATS keywords. Output as comma-separated.`
};

export const atsKeywordGap = (jobDescription: string, resumeText: string) => {
  const jdTokens = new Set(jobDescription.toLowerCase().split(/[^a-z0-9+]+/).filter(Boolean));
  const resumeTokens = new Set(resumeText.toLowerCase().split(/[^a-z0-9+]+/).filter(Boolean));
  const missing: string[] = [];
  jdTokens.forEach((token) => {
    if (!resumeTokens.has(token) && token.length > 3) missing.push(token);
  });
  return missing.slice(0, 30);
};

export const importParseHeuristic = (raw: string) => {
  const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean);
  const summary = lines.slice(0, 2).join(' ');
  const employmentLines = lines.filter((line) => /\d{4}/.test(line));
  return {
    summary,
    employment: employmentLines.slice(0, 3).map((line, idx) => ({
      id: `import-emp-${idx}`,
      company: line.split(' - ')[0] || 'Company',
      role: 'Role',
      location: undefined,
      dateRange: { start: '2019', end: '2021', current: false },
      bullets: [{ id: `import-b-${idx}`, text: line }],
    })),
  };
};

export const sampleJobDescription = `
We are looking for a product-minded engineer to improve onboarding and activation.
Key skills: TypeScript, React, Node.js, experimentation, analytics, data-informed decisions.
`;
