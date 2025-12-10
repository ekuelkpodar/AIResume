import Link from 'next/link';
import { defaultBillingConfig } from '@airesume/shared';

const tiers = [
  { name: 'Starter', price: '$0', desc: 'Create and export locally', features: ['Local drafts', 'One PDF export', 'ATS check (basic)'] },
  {
    name: 'Pro',
    price: '$14/mo',
    desc: 'Full editor with templates and AI assistants.',
    features: ['Unlimited resumes', 'AI suggestions', 'Cloud save & versions', 'PDF + DOCX exports'],
  },
  { name: 'Team', price: 'Talk to us', desc: 'Hiring teams and career coaches', features: ['Shared templates', 'Bulk exports', 'Priority support'] },
];

export default function PricingPage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-2 text-center">
        <p className="text-sm text-emerald-300">Pricing</p>
        <h1 className="text-4xl font-bold text-white">Simple plans with a paid trial.</h1>
        <p className="text-slate-300">{defaultBillingConfig.trialDays}-day trial. Refund window of {defaultBillingConfig.refundWindowDays} days. Auto-renew is {defaultBillingConfig.autoRenew ? 'enabled' : 'disabled'} by default.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((tier) => (
          <div key={tier.name} className="card flex flex-col gap-4 p-6">
            <h3 className="text-2xl font-semibold text-white">{tier.name}</h3>
            <p className="text-3xl font-bold text-emerald-200">{tier.price}</p>
            <p className="text-sm text-slate-300">{tier.desc}</p>
            <ul className="space-y-2 text-sm text-slate-200">
              {tier.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <Link className="btn-primary mt-auto" href="/auth/login">Start trial</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
