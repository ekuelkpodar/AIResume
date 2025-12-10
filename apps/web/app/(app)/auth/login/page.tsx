import Link from 'next/link';
import { FcGoogle } from 'react-icons/fc';

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-8 px-6 py-12 text-center">
      <div className="card w-full p-10">
        <p className="text-sm text-emerald-300">Sign in</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Continue with Google</h1>
        <p className="mt-3 text-slate-300">We store your name, email, and avatar for personalization. Saving resumes requires sign-in unless restricted by region.</p>
        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 font-semibold text-ink">
          <FcGoogle /> Continue with Google
        </button>
        <p className="mt-4 text-xs text-slate-400">
          By continuing you agree to our <Link className="underline" href="/terms">Terms</Link> and <Link className="underline" href="/privacy">Privacy</Link>. Trials and billing are described on the pricing page.
        </p>
      </div>
    </div>
  );
}
