import Link from 'next/link';
import { ArrowRight, CheckCircle, UploadCloud, Sparkles, Shield } from 'lucide-react';

const steps = [
  { title: 'Describe your role', body: 'Tell us about your target role and background.' },
  { title: 'Edit with AI', body: 'Tweak sections with live suggestions and ATS hints.' },
  { title: 'Export cleanly', body: 'One-click PDF exports that pass most ATS scanners.' },
];

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-12">
      <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-10 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400 text-ink font-black">F</div>
            <div>
              <p className="text-sm text-slate-300">ForgeCV</p>
              <h1 className="text-3xl font-bold text-white">Build job-ready, ATS-friendly resumes with AI.</h1>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-200">
            <Link className="btn-ghost" href="/pricing">Pricing</Link>
            <Link className="btn-ghost" href="/auth/login">Login</Link>
            <Link className="btn-primary" href="/start">Start free</Link>
          </div>
        </div>
        <p className="max-w-3xl text-lg text-slate-200">
          Real-time editing with live preview, AI bullet improvements, ATS keyword alignment, and clean exports. Build new or improve an existing resume without losing your voice.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link className="btn-primary" href="/start">Create new resume</Link>
          <Link className="btn-ghost" href="/start#upload">Improve existing</Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {["Real-time preview", "AI-powered suggestions", "Fully customizable"].map((label) => (
            <div key={label} className="card flex items-center gap-3 p-4 text-sm text-slate-200">
              <Sparkles className="h-4 w-4 text-emerald-300" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </header>

      <section className="grid gap-6 rounded-3xl border border-white/5 bg-white/5 p-10 md:grid-cols-3">
        {steps.map((step, idx) => (
          <div key={step.title} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-6">
            <span className="text-sm text-emerald-300">Step {idx + 1}</span>
            <h3 className="text-xl font-semibold text-white">{step.title}</h3>
            <p className="text-slate-300">{step.body}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="card p-8">
          <div className="mb-4 flex items-center gap-2 text-sm text-emerald-200"><Shield className="h-4 w-4" /> ATS friendly</div>
          <h3 className="text-2xl font-semibold text-white">Structured, scannable layouts</h3>
          <p className="mt-2 text-slate-300">Templates are typography-first, export cleanly to PDF, and avoid decorative elements that trip scanners. Keyword alignment shows what hiring systems expect.</p>
          <ul className="mt-4 space-y-2 text-slate-200">
            {['Black & white mode', 'One & two column options', 'Drag-and-drop sections', 'Live completion score'].map((item) => (
              <li key={item} className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-300" /> {item}</li>
            ))}
          </ul>
        </div>
        <div className="card p-8">
          <div className="mb-4 flex items-center gap-2 text-sm text-emerald-200"><UploadCloud className="h-4 w-4" /> Improve what you have</div>
          <h3 className="text-2xl font-semibold text-white">Upload and polish</h3>
          <p className="mt-2 text-slate-300">Drop a PDF or DOCX to parse text, map it into sections, and approve the import before editing. AI helps rewrite bullets and summaries with your approval.</p>
          <div className="mt-6 flex items-center gap-3">
            <Link className="btn-primary" href="/start#upload">Upload a resume</Link>
            <Link className="btn-ghost" href="/builder/demo">See builder</Link>
          </div>
        </div>
      </section>

      <section className="card p-8">
        <h3 className="text-2xl font-semibold text-white">Testimonials</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {['Avery - PM', 'Kai - Designer', 'Maya - SWE'].map((name) => (
            <div key={name} className="rounded-xl border border-white/5 bg-white/5 p-4 text-sm text-slate-200">
              <p className="text-slate-100">“I shipped applications faster and landed more interviews.”</p>
              <p className="mt-3 text-slate-400">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-slate-300">
        <p>© {new Date().getFullYear()} ForgeCV</p>
        <div className="flex items-center gap-4">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="mailto:hello@forgecv.app">Contact</Link>
        </div>
      </footer>
    </main>
  );
}
