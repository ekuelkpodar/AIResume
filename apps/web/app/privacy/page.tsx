export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 space-y-4 text-slate-200">
      <h1 className="text-3xl font-bold text-white">Privacy</h1>
      <p>We store only necessary profile information (name, email, avatar) after you sign in with Google. Uploaded files are processed for parsing and AI suggestions and can be deleted on request.</p>
      <p>Disable analytics and third-party storage in production until configured. Sensitive fields should be encrypted at rest on your infrastructure.</p>
    </div>
  );
}
