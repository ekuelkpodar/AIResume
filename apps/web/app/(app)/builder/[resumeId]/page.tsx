'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { useResumeStore, templateOptions } from '@/lib/store';
import { TemplatePreview } from '@/components/template-preview';
import { AiOutlineBulb } from 'react-icons/ai';
import { useForm } from 'react-hook-form';
import { ResumeSectionId, aiPromptBuilders, atsKeywordGap, sampleJobDescription } from '@airesume/shared';
import { nanoid } from 'nanoid';
import { toast } from 'sonner';

const sections: { id: ResumeSectionId; label: string }[] = [
  { id: 'personal', label: 'Personal' },
  { id: 'contact', label: 'Contact' },
  { id: 'summary', label: 'Summary' },
  { id: 'employment', label: 'Employment' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'links', label: 'Links' },
];

export default function BuilderPage() {
  const { resumeId } = useParams();
  const { resume, updateSection, addItem, removeItem, setResume, completion } = useResumeStore();
  const [selected, setSelected] = useState<ResumeSectionId>('summary');
  const [jobDescription, setJobDescription] = useState(sampleJobDescription);

  useEffect(() => {
    // Load persisted draft if present
    const stored = localStorage.getItem(`resume-${resumeId}`);
    if (stored) setResume(JSON.parse(stored));
  }, [resumeId, setResume]);

  useEffect(() => {
    localStorage.setItem(`resume-${resumeId}`!, JSON.stringify(resume));
  }, [resume, resumeId]);

  const form = useForm({
    defaultValues: {
      summary: resume.sections.summary.text,
      role: '',
      skills: '',
      bullet: '',
    },
  });

  const missingKeywords = useMemo(() => atsKeywordGap(jobDescription, JSON.stringify(resume)), [jobDescription, resume]);

  const handleAiSummary = () => {
    const values = form.getValues();
    const prompt = aiPromptBuilders.summary({
      role: values.role,
      skills: values.skills.split(',').map((s) => s.trim()),
      achievements: 'Demo achievement',
    });
    toast.success('AI prompt prepared. Connect to API to fetch variants.', { description: prompt });
  };

  const handleAiBullet = () => {
    const values = form.getValues();
    const prompt = aiPromptBuilders.bullet({ text: values.bullet });
    toast.success('AI prompt ready. Replace with API response when connected.', { description: prompt });
  };

  const onSummarySave = form.handleSubmit((values) => {
    updateSection('summary', { text: values.summary });
  });

  return (
    <div className="grid min-h-screen grid-cols-1 gap-6 bg-slate-950 px-4 py-6 text-white md:grid-cols-[280px_1fr_420px]">
      <aside className="card h-full p-4">
        <div className="flex items-center justify-between text-sm text-slate-300">
          <span>Completion</span>
          <span className="font-semibold text-emerald-300">{completion}%</span>
        </div>
        <div className="mt-4 space-y-1">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelected(s.id)}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${selected === s.id ? 'bg-emerald-500/20 text-emerald-100' : 'hover:bg-white/5'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="mt-6 text-xs text-slate-400">
          Drag-and-drop ordering and advanced customization can be wired to Zustand actions shown in the store.
        </div>
      </aside>

      <main className="card h-full p-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">{resume.title}</h1>
            <p className="text-sm text-slate-400">Template: {resume.templateId}</p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <button className="btn-ghost" onClick={() => window.print()}>Export PDF</button>
            <button className="btn-primary">Save</button>
          </div>
        </header>

        <div className="mt-6 space-y-6">
          {selected === 'summary' && (
            <form onSubmit={onSummarySave} className="space-y-4">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Summary</span>
                <span className="flex items-center gap-1 text-emerald-200"><AiOutlineBulb /> AI Assist</span>
              </div>
              <textarea {...form.register('summary')} rows={4} placeholder="Write a crisp pitch" />
              <div className="grid gap-3 md:grid-cols-3">
                <input {...form.register('role')} placeholder="Target role" />
                <input {...form.register('skills')} placeholder="Top skills (comma separated)" />
                <input {...form.register('bullet')} placeholder="A bullet to improve" />
              </div>
              <div className="flex gap-2 text-sm">
                <button type="button" className="btn-ghost" onClick={handleAiSummary}>Generate options</button>
                <button type="button" className="btn-ghost" onClick={handleAiBullet}>Improve bullet</button>
                <button type="submit" className="btn-primary">Save summary</button>
              </div>
            </form>
          )}

          {selected === 'employment' && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Employment</h3>
                <button
                  className="btn-ghost"
                  onClick={() => addItem('employment', { company: 'New Co', role: 'Role', dateRange: { start: '2022', current: true }, bullets: [] })}
                >
                  Add role
                </button>
              </div>
              <div className="space-y-3">
                {resume.sections.employment.items.map((item) => (
                  <div key={item.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="font-semibold">{item.role} @ {item.company}</div>
                      <button className="text-slate-400" onClick={() => removeItem('employment', item.id)}>Remove</button>
                    </div>
                    <div className="mt-2 space-y-2">
                      {item.bullets.map((b) => (
                        <div key={b.id} className="flex items-center gap-2 text-sm text-slate-200">
                          <span>•</span>
                          <input
                            defaultValue={b.text}
                            onBlur={(e) => {
                              const updated = resume.sections.employment.items.map((emp) =>
                                emp.id === item.id ? { ...emp, bullets: emp.bullets.map((bl) => (bl.id === b.id ? { ...bl, text: e.target.value } : bl)) } : emp,
                              );
                              updateSection('employment', { items: updated });
                            }}
                          />
                        </div>
                      ))}
                      <button
                        className="btn-ghost text-xs"
                        onClick={() => {
                          const updated = resume.sections.employment.items.map((emp) =>
                            emp.id === item.id ? { ...emp, bullets: [...emp.bullets, { id: nanoid(6), text: 'New achievement' }] } : emp,
                          );
                          updateSection('employment', { items: updated });
                        }}
                      >
                        Add bullet
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {selected === 'skills' && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Skills</h3>
                <button className="btn-ghost" onClick={() => addItem('skills', { name: 'New skill', level: 'intermediate' })}>Add skill</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {resume.sections.skills.items.map((skill) => (
                  <span key={skill.id} className="rounded-full bg-white/10 px-3 py-1 text-sm">
                    {skill.name} · {skill.level}
                    <button className="ml-2 text-xs text-slate-400" onClick={() => removeItem('skills', skill.id)}>×</button>
                  </span>
                ))}
              </div>
            </section>
          )}

          {selected === 'contact' && (
            <section className="grid gap-3 md:grid-cols-2">
              <input
                defaultValue={resume.sections.contact.email}
                placeholder="Email"
                onBlur={(e) => updateSection('contact', { email: e.target.value })}
              />
              <input defaultValue={resume.sections.contact.phone} placeholder="Phone" onBlur={(e) => updateSection('contact', { phone: e.target.value })} />
              <input defaultValue={resume.sections.contact.city} placeholder="City" onBlur={(e) => updateSection('contact', { city: e.target.value })} />
              <input defaultValue={resume.sections.contact.country} placeholder="Country" onBlur={(e) => updateSection('contact', { country: e.target.value })} />
            </section>
          )}

          {selected === 'personal' && (
            <section className="grid gap-3 md:grid-cols-2">
              <input defaultValue={resume.sections.personal.firstName} placeholder="First name" onBlur={(e) => updateSection('personal', { firstName: e.target.value })} />
              <input defaultValue={resume.sections.personal.lastName} placeholder="Last name" onBlur={(e) => updateSection('personal', { lastName: e.target.value })} />
              <input className="md:col-span-2" defaultValue={resume.sections.personal.title} placeholder="Job title" onBlur={(e) => updateSection('personal', { title: e.target.value })} />
            </section>
          )}

          {selected === 'languages' && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Languages</h3>
                <button className="btn-ghost" onClick={() => addItem('languages', { name: 'Language', level: 'conversational' })}>Add language</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {resume.sections.languages.items.map((lang) => (
                  <span key={lang.id} className="rounded-full bg-white/10 px-3 py-1 text-sm">
                    {lang.name} · {lang.level}
                    <button className="ml-2 text-xs text-slate-400" onClick={() => removeItem('languages', lang.id)}>×</button>
                  </span>
                ))}
              </div>
            </section>
          )}

          {selected === 'links' && (
            <section className="space-y-2 text-sm">
              {resume.sections.links.items.map((link) => (
                <div key={link.id} className="flex items-center gap-2">
                  <input defaultValue={link.label} onBlur={(e) => updateSection('links', { items: resume.sections.links.items.map((l) => (l.id === link.id ? { ...l, label: e.target.value } : l)) })} />
                  <input defaultValue={link.url} onBlur={(e) => updateSection('links', { items: resume.sections.links.items.map((l) => (l.id === link.id ? { ...l, url: e.target.value } : l)) })} />
                  <button className="btn-ghost" onClick={() => removeItem('links', link.id)}>Remove</button>
                </div>
              ))}
              <button className="btn-ghost" onClick={() => addItem('links', { label: 'Portfolio', url: 'https://example.com' })}>Add link</button>
            </section>
          )}

          <section className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-white">ATS check:</span>
              {missingKeywords.slice(0, 8).map((kw) => (
                <span key={kw} className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-900">{kw}</span>
              ))}
            </div>
            <textarea
              className="mt-3"
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description for alignment"
            />
          </section>
        </div>
      </main>

      <section className="card h-full p-4">
        <div className="flex items-center justify-between text-sm text-slate-300">
          <span>Live preview</span>
          <select
            className="w-40 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-sm"
            value={resume.templateId}
            onChange={(e) => setResume({ ...resume, templateId: e.target.value })}
          >
            {templateOptions.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
        <div className="mt-3 h-[calc(100%-2.5rem)]">
          <TemplatePreview resume={resume} />
        </div>
      </section>
    </div>
  );
}
