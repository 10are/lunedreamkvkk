import Link from "next/link";

export const metadata = { title: "Support — Lune Dream" };

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-16">
      <article className="max-w-2xl w-full">
        <Link href="/" className="text-sm mb-8 block" style={{ color: "var(--text-secondary)" }}>← Back</Link>
        <h1 className="text-3xl font-bold mb-6">Support</h1>

        <div className="space-y-6 text-sm leading-7" style={{ color: "var(--text-secondary)" }}>
          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">Contact Us</h2>
            <p>For any questions, issues, or feedback about Lune Dream, reach out to us:</p>
            <p className="mt-2"><strong className="text-white">Email:</strong> <a href="mailto:support@lunedream.com">support@lunedream.com</a></p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2 text-white">FAQ</h2>

            <div className="space-y-4 mt-3">
              <div>
                <p className="font-medium text-white">How does AI Sleep Coaching work?</p>
                <p>Each evening you fill out a quick survey about your habits. We play a personalized sleep sound. In the morning, you rate your sleep. Our AI analyzes both surveys and gives you personalized tips.</p>
              </div>

              <div>
                <p className="font-medium text-white">Is my data secure?</p>
                <p>Yes. We use anonymous authentication — no email or password required. All data is encrypted in transit and stored on secure Firebase servers.</p>
              </div>

              <div>
                <p className="font-medium text-white">Can I delete my data?</p>
                <p>Yes. Contact us at support@lunedream.com and we will permanently delete all your data.</p>
              </div>

              <div>
                <p className="font-medium text-white">Is the AI analysis medical advice?</p>
                <p>No. All AI-generated content is for informational and entertainment purposes only. Please consult a healthcare professional for medical concerns.</p>
              </div>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
