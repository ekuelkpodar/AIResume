'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import { defaultResume } from '@airesume/shared';
import { useRouter } from 'next/navigation';
import { useLocalStorage } from 'react-use';

export default function StartPage() {
  const router = useRouter();
  const [drafts, setDrafts] = useLocalStorage('forgecv-drafts', [defaultResume()]);
  const [fileName, setFileName] = useState<string>('');
  const euLimited = process.env.NEXT_PUBLIC_FEATURES_EU_LIMITS === 'true';

  useEffect(() => {
    if (!drafts || drafts.length === 0) setDrafts([defaultResume()]);
  }, [drafts, setDrafts]);

  const handleUpload = () => {
    alert('Upload parsing is stubbed in this offline demo. Connect to API /api/resume/import.');
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3">
        <p className="text-sm text-emerald-300">Start</p>
        <h1 className="text-3xl font-bold text-white">Create, improve, or continue a resume.</h1>
        <p className="max-w-2xl text-slate-300">Signed-in users get cloud save & versioning. Anonymous users are stored locally with limited retention.</p>
        {euLimited && <p className="text-sm text-amber-300">Account-required features are limited in your region. You can still create and export locally.</p>}
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="card flex flex-col justify-between gap-3 p-6">
          <div>
            <h3 className="text-xl font-semibold text-white">Create brand new</h3>
            <p className="text-sm text-slate-300">Guided flow with default sections and AI assistants.</p>
          </div>
          <Link className="btn-primary" href="/builder/new">Start from scratch</Link>
        </div>
        <div id="upload" className="card flex flex-col justify-between gap-3 p-6">
          <div>
            <h3 className="text-xl font-semibold text-white">Improve existing</h3>
            <p className="text-sm text-slate-300">Upload PDF/DOCX. We parse text and let you confirm mapping.</p>
          </div>
          <label className="btn-ghost cursor-pointer items-center gap-2"><Upload className="h-4 w-4" />
            <input type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
            {fileName || 'Upload resume'}
          </label>
          <button className="btn-primary" onClick={handleUpload}>Parse & continue</button>
        </div>
        <div className="card flex flex-col justify-between gap-3 p-6">
          <div>
            <h3 className="text-xl font-semibold text-white">Continue draft</h3>
            <p className="text-sm text-slate-300">Available when signed in. Local drafts show here as well.</p>
          </div>
          <div className="rounded-lg border border-white/5 bg-white/5 p-3 text-sm text-slate-200">
            {(drafts ?? []).map((draft) => (
              <button
                key={draft.id}
                onClick={() => router.push(`/builder/${draft.id}`)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left hover:bg-white/5"
              >
                <span>{draft.title}</span>
                <span className="text-xs text-slate-400">local</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
