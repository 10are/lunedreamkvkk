import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      {/* Hero */}
      <main className="max-w-xl w-full text-center py-20">
        <Image
          src="/logo.png"
          alt="Lune Dream"
          width={80}
          height={80}
          className="mx-auto mb-6 rounded-2xl"
        />
        <h1 className="text-4xl font-bold mb-3 tracking-tight">Lune Dream</h1>
        <p className="text-lg mb-8" style={{ color: "var(--text-secondary)" }}>
          Better sleep, better you
        </p>
        <p className="text-base leading-7 mb-10" style={{ color: "var(--text-secondary)" }}>
          AI-powered sleep coaching, dream analysis, binaural beats, and breathing exercises.
          Track your habits, improve your sleep quality every night.
        </p>

        {/* App Store badge placeholder */}
        <div className="flex gap-4 justify-center mb-16">
          <a
            href="https://apps.apple.com/app/id6760595562"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl font-semibold text-sm"
            style={{ background: "var(--primary)", color: "#fff" }}
          >
            Download on App Store
          </a>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 text-left mb-16">
          {[
            { title: "AI Sleep Coach", desc: "Nightly surveys, personalized sound, morning analysis", icon: "🌙" },
            { title: "Dream Journal", desc: "Write your dreams and get AI-powered interpretations", icon: "📖" },
            { title: "Night Frequencies", desc: "Binaural beats designed for deep sleep", icon: "🎧" },
            { title: "Breathing", desc: "Science-backed breathing exercises", icon: "🍃" },
          ].map((f) => (
            <div
              key={f.title}
              className="p-4 rounded-xl border"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
            >
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-xl pb-10 pt-6 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="flex flex-wrap justify-center gap-6 text-sm" style={{ color: "var(--text-secondary)" }}>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          <Link href="/kvkk">KVKK</Link>
          <Link href="/support">Support</Link>
        </div>
        <p className="text-center text-xs mt-4" style={{ color: "var(--text-secondary)" }}>
          &copy; {new Date().getFullYear()} Lune Dream. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
