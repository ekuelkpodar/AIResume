'use client';

import { Resume, ResumeSectionId, templates } from '@airesume/shared';
import clsx from 'clsx';

export function TemplatePreview({ resume }: { resume: Resume }) {
  const template = templates.find((t) => t.id === resume.templateId) ?? templates[0];
  const sections = Object.entries(resume.sections) as [ResumeSectionId, any][];

  return (
    <div className="h-full overflow-auto rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-900 shadow-inner" style={{ color: '#111', background: '#fff' }}>
      <div className="flex flex-col gap-4" style={{ gap: `${resume.design.spacing * 0.75}rem` }}>
        <header className="flex flex-col gap-1" style={{ borderBottom: `2px solid ${resume.design.accentColor}` }}>
          <h1 className="text-2xl font-bold" style={{ color: resume.design.accentColor }}>
            {[resume.sections.personal.firstName, resume.sections.personal.lastName].filter(Boolean).join(' ')}
          </h1>
          <p className="text-sm text-slate-700">{resume.sections.personal.title}</p>
          <p className="text-xs text-slate-500">{resume.sections.contact.email} • {resume.sections.contact.phone}</p>
        </header>
        {sections.map(([key, section]) => {
          if (!section?.enabled || key === 'personal' || key === 'contact') return null;
          return (
            <section key={key} className="space-y-1">
              <h3 className="text-sm font-semibold uppercase tracking-wide" style={{ color: resume.design.accentColor }}>{key}</h3>
              {renderSection(key, section)}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function renderSection(key: ResumeSectionId, section: any) {
  switch (key) {
    case 'summary':
      return <p className="text-sm text-slate-700">{section.text}</p>;
    case 'employment':
    case 'internships':
      return (
        <div className="space-y-2">
          {section.items.map((item: any) => (
            <div key={item.id} className="text-sm">
              <div className="flex items-center justify-between text-slate-900 font-semibold">
                <span>{item.role} · {item.company}</span>
                <span className="text-xs text-slate-500">{item.dateRange.start} - {item.dateRange.current ? 'Present' : item.dateRange.end}</span>
              </div>
              <ul className="ml-4 list-disc text-slate-700">
                {item.bullets.map((b: any) => (
                  <li key={b.id}>{b.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case 'education':
      return (
        <ul className="space-y-1 text-sm text-slate-700">
          {section.items.map((item: any) => (
            <li key={item.id}>
              <div className="font-semibold text-slate-900">{item.degree} · {item.school}</div>
              <div className="text-xs text-slate-500">{item.dateRange.start} - {item.dateRange.end}</div>
            </li>
          ))}
        </ul>
      );
    case 'skills':
    case 'languages':
      return (
        <div className="flex flex-wrap gap-2 text-xs text-slate-900">
          {section.items.map((item: any) => (
            <span key={item.id} className="rounded-full bg-slate-100 px-2 py-1">{item.name}{item.level ? ` · ${item.level}` : ''}</span>
          ))}
        </div>
      );
    case 'links':
      return (
        <ul className="text-sm text-blue-700">
          {section.items.map((item: any) => (
            <li key={item.id} className="underline">{item.label}</li>
          ))}
        </ul>
      );
    case 'custom':
      return (
        <div className="space-y-2 text-sm text-slate-700">
          {section.items.map((item: any) => (
            <div key={item.id}>
              <div className="font-semibold text-slate-900">{item.title}</div>
              <p>{item.content}</p>
            </div>
          ))}
        </div>
      );
    default:
      return <p className="text-sm text-slate-700">Not yet configured.</p>;
  }
}
