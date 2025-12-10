'use client';

import { defaultResume, Resume, templates, resumeSectionIdSchema, ResumeSectionId } from '@airesume/shared';
import { create } from 'zustand';
import { nanoid } from 'nanoid';

export type ResumeState = {
  resume: Resume;
  setResume: (resume: Resume) => void;
  updateSection: (section: ResumeSectionId, payload: any) => void;
  addItem: (section: ResumeSectionId, item: any) => void;
  removeItem: (section: ResumeSectionId, id: string) => void;
  reorderSections: (order: ResumeSectionId[]) => void;
  completion: number;
};

export const useResumeStore = create<ResumeState>((set, get) => ({
  resume: defaultResume(),
  setResume: (resume) => set({ resume }),
  updateSection: (section, payload) =>
    set((state) => ({
      resume: {
        ...state.resume,
        sections: { ...state.resume.sections, [section]: { ...state.resume.sections[section], ...payload } },
      },
    })),
  addItem: (section, item) =>
    set((state) => {
      const sec = state.resume.sections[section] as any;
      const items = [...(sec.items ?? []), { id: nanoid(6), ...item }];
      return { resume: { ...state.resume, sections: { ...state.resume.sections, [section]: { ...sec, items } } } };
    }),
  removeItem: (section, id) =>
    set((state) => {
      const sec = state.resume.sections[section] as any;
      const items = (sec.items ?? []).filter((i: any) => i.id !== id);
      return { resume: { ...state.resume, sections: { ...state.resume.sections, [section]: { ...sec, items } } } };
    }),
  reorderSections: (order) =>
    set((state) => {
      const sections: Partial<Resume['sections']> = {};
      order.forEach((id) => {
        sections[id] = state.resume.sections[id];
      });
      return { resume: { ...state.resume, sections: sections as Resume['sections'] } };
    }),
  get completion() {
    const resume = get().resume;
    const filled = [
      resume.sections.personal.firstName,
      resume.sections.personal.lastName,
      resume.sections.contact.email,
      resume.sections.summary.text,
      resume.sections.employment.items.length,
    ].filter(Boolean).length;
    return Math.min(100, Math.round((filled / 5) * 100));
  },
}));

export const templateOptions = templates;
