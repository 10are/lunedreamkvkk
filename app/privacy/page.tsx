import Link from "next/link";

export const metadata = { title: "Privacy Policy — Lune Dream" };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-16">
      <article className="max-w-2xl w-full">
        <Link href="/" className="text-sm mb-8 block" style={{ color: "var(--text-secondary)" }}>← Back</Link>
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Last updated: March 15, 2026</p>

        <div className="space-y-6 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">1. Information We Collect</h2>
            <p>Lune Dream collects the following data to provide its services:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Account data:</strong> Anonymous authentication identifier (no email or personal info required)</li>
              <li><strong>Sleep data:</strong> Survey responses about sleep habits, bedtime/wake time, sleep quality ratings</li>
              <li><strong>Dream entries:</strong> Text content you write in the dream journal</li>
              <li><strong>App usage:</strong> Feature interaction data for improving the experience</li>
              <li><strong>Device token:</strong> Push notification token for sending reminders (optional)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">2. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide personalized sleep coaching and AI analysis</li>
              <li>Generate dream interpretations using AI (Google Gemini)</li>
              <li>Track your sleep progress over time</li>
              <li>Send optional push notifications and reminders</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">3. Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Firebase (Google):</strong> Authentication, database, and storage</li>
              <li><strong>Google Gemini AI:</strong> Dream analysis and sleep coaching insights</li>
              <li><strong>Expo:</strong> App distribution and push notifications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">4. Data Storage & Security</h2>
            <p>Your data is stored securely on Firebase servers. We use anonymous authentication — no email, password, or personal identity is required. All data is transmitted over encrypted HTTPS connections.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">5. Data Retention</h2>
            <p>Your data is retained as long as you use the app. You can request deletion of your data at any time by contacting us at support@lunedream.com.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">6. Children</h2>
            <p>Lune Dream is not directed at children under 13. We do not knowingly collect data from children.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">7. Contact</h2>
            <p>For questions about this policy, contact us at <a href="mailto:support@lunedream.com">support@lunedream.com</a>.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
