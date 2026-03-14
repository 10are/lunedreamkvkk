import Link from "next/link";

export const metadata = { title: "Terms of Use — Lune Dream" };

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-16">
      <article className="max-w-2xl w-full">
        <Link href="/" className="text-sm mb-8 block" style={{ color: "var(--text-secondary)" }}>← Back</Link>
        <h1 className="text-3xl font-bold mb-6">Terms of Use</h1>
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Last updated: March 15, 2026</p>

        <div className="space-y-6 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">1. Acceptance</h2>
            <p>By using Lune Dream, you agree to these terms. If you do not agree, do not use the app.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">2. Service Description</h2>
            <p>Lune Dream provides AI-powered sleep coaching, dream journaling, binaural frequency sounds, and breathing exercises. The app is designed for general wellness purposes only.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">3. Medical Disclaimer</h2>
            <p>Lune Dream is NOT a medical device or service. AI-generated sleep analysis and dream interpretations are for informational and entertainment purposes only. They do not constitute medical advice, diagnosis, or treatment. Consult a healthcare professional for sleep disorders or mental health concerns.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">4. User Content</h2>
            <p>You retain ownership of content you create (dream entries, survey responses). By using the app, you grant us a limited license to process this data for providing the service (AI analysis, progress tracking).</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">5. Subscriptions</h2>
            <p>Some features may require a paid subscription. Subscriptions auto-renew unless cancelled at least 24 hours before the end of the current period. Manage subscriptions through your App Store account settings.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">6. Limitation of Liability</h2>
            <p>Lune Dream is provided "as is" without warranties. We are not liable for any damages resulting from the use of the app or reliance on AI-generated content.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">7. Changes</h2>
            <p>We may update these terms at any time. Continued use of the app constitutes acceptance of updated terms.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">8. Contact</h2>
            <p>Questions? Contact us at <a href="mailto:support@lunedream.com">support@lunedream.com</a>.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
