import Link from 'next/link';
import { defaultBillingConfig } from '@airesume/shared';

export default function BillingPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <div className="card p-8">
        <h1 className="text-2xl font-semibold text-white">Billing</h1>
        <p className="text-slate-300">This is a scaffold. Integrate your billing provider via the BillingProvider interface in the API.</p>
        <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
          <p>Plan: Pro (trial)</p>
          <p>Trial ends: +{defaultBillingConfig.trialDays} days from activation</p>
          <p>Refund window: {defaultBillingConfig.refundWindowDays} days</p>
        </div>
        <div className="mt-6 flex items-center gap-3 text-sm text-slate-300">
          <Link className="btn-primary" href="/pricing">Change plan</Link>
          <button className="btn-ghost">Cancel renewal</button>
          <button className="btn-ghost">Request refund</button>
        </div>
      </div>
    </div>
  );
}
