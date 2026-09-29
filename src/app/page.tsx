import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MindM8 — Your private space to reflect, track, and grow",
  description:
    "Check in with yourself between sessions. Private, gentle, and completely on your device. No data collected, no data sold.",
  openGraph: {
    title: "MindM8 — Your private space to reflect",
    description:
      "Check in with yourself between sessions. Everything stays on your device.",
    type: "website",
    url: "https://mindm8.app",
  },
};

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="bg-white text-slate-700" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      {/* NAV */}
      <nav className="fixed top-0 w-full px-6 py-4 flex justify-between items-center z-50 bg-white/90 backdrop-blur-md border-b border-black/5">
        <Link href="/" className="text-[22px] font-bold text-slate-900 no-underline tracking-tight">
          Mind<span className="text-mind-500">M8</span>
        </Link>
        <ul className="hidden sm:flex gap-7 items-center list-none">
          <li>
            <a href="#how-it-works" className="text-sm font-medium text-slate-500 no-underline hover:text-slate-900 transition-colors">
              How it works
            </a>
          </li>
          <li>
            <a href="#privacy" className="text-sm font-medium text-slate-500 no-underline hover:text-slate-900 transition-colors">
              Privacy
            </a>
          </li>
          <li>
            <a href="#counselors" className="text-sm font-medium text-slate-500 no-underline hover:text-slate-900 transition-colors">
              For counselors
            </a>
          </li>
          <li>
            <Link
              href="/app"
              className="text-sm font-semibold text-white bg-mind-500 px-5 py-2 rounded-lg no-underline hover:bg-mind-600 transition-colors"
            >
              Try MindM8
            </Link>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="pt-36 pb-20 px-6 max-w-[800px] mx-auto text-center">
        <div className="inline-block bg-mind-100 text-mind-700 px-4 py-1.5 rounded-full text-[13px] font-semibold mb-6 tracking-wide">
          Free to use. No account needed.
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold text-slate-900 leading-[1.15] tracking-tight mb-6">
          A private space to check in with yourself
        </h1>
        <p className="text-lg text-slate-500 max-w-[560px] mx-auto mb-10 leading-relaxed">
          MindM8 helps you reflect between sessions, notice patterns in how
          you&apos;re feeling, and stay connected to the strategies that work for you.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/app"
            className="inline-flex items-center gap-2 bg-mind-500 text-white px-8 py-3.5 rounded-xl text-base font-semibold no-underline hover:bg-mind-600 hover:-translate-y-0.5 hover:shadow-lg transition-all"
          >
            <ArrowIcon />
            Get started
          </Link>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 bg-transparent text-slate-700 px-8 py-3.5 rounded-xl text-base font-semibold no-underline border border-slate-200 hover:border-mind-500 hover:text-mind-500 transition-all"
          >
            See how it works
          </a>
        </div>
      </section>

      {/* PRIVACY STRIP */}
      <div className="bg-slate-50 border-y border-slate-200 py-8 px-6">
        <div className="max-w-[800px] mx-auto flex justify-center gap-12 flex-wrap">
          <div className="flex items-center gap-3 text-[15px] font-medium text-slate-700">
            <div className="w-9 h-9 bg-mind-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" fill="none" stroke="#3d736e" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            Everything stays on your device
          </div>
          <div className="flex items-center gap-3 text-[15px] font-medium text-slate-700">
            <div className="w-9 h-9 bg-mind-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" fill="none" stroke="#3d736e" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
              </svg>
            </div>
            No data collected or sold
          </div>
          <div className="flex items-center gap-3 text-[15px] font-medium text-slate-700">
            <div className="w-9 h-9 bg-mind-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" fill="none" stroke="#3d736e" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            No account required
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 px-6 max-w-[1000px] mx-auto">
        <p className="text-[13px] font-semibold text-mind-500 uppercase tracking-widest mb-3">
          How it works
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
          Simple, gentle, and built for you
        </h2>
        <p className="text-[17px] text-slate-500 max-w-[600px] leading-relaxed mb-12">
          MindM8 meets you where you are. No clinical jargon, no overwhelming
          features. Just a few minutes of reflection when you need it.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              num: "1",
              title: "Check in",
              desc: "Open MindM8 and tell it how you're doing. Use text or voice. There are no right answers, just honest ones.",
            },
            {
              num: "2",
              title: "Reflect",
              desc: "Gentle prompts help you notice patterns in how you're feeling and reconnect with coping strategies that work for you.",
            },
            {
              num: "3",
              title: "Grow",
              desc: "Over time, build self awareness and arrive at your next session more prepared to make the most of it.",
            },
          ].map((step) => (
            <div
              key={step.num}
              className="p-8 rounded-2xl border border-slate-200 hover:border-mind-400 hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-mind-100 text-mind-700 rounded-xl flex items-center justify-center font-bold text-base mb-4">
                {step.num}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-[15px] text-slate-500 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PRIVACY DEEP DIVE */}
      <div className="py-10" id="privacy">
        <div className="bg-slate-900 text-white rounded-3xl py-16 px-8 sm:px-12 mx-6 max-w-[1000px] sm:mx-auto">
          <p className="text-[13px] font-semibold text-mind-200 uppercase tracking-widest mb-3">
            Privacy first
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight mb-5">
            Your reflections belong to you. Period.
          </h2>
          <p className="text-[17px] text-white/60 max-w-[600px] leading-relaxed mb-12">
            We built MindM8 with a simple rule: if we never see your data, we
            can never misuse it.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="32" height="32" fill="none" stroke="#b0d8d3" strokeWidth="1.5" strokeLinecap="round" viewBox="0 0 24 24">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                ),
                title: "On device processing",
                desc: "Your reflections are processed and stored entirely on your own device. Nothing is sent to our servers. Nothing is stored in the cloud.",
              },
              {
                icon: (
                  <svg width="32" height="32" fill="none" stroke="#b0d8d3" strokeWidth="1.5" strokeLinecap="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                  </svg>
                ),
                title: "Nothing to harvest",
                desc: "No tracking, no analytics, no ad network, no third party data sharing. We took the simplest approach to privacy: we never see it in the first place.",
              },
              {
                icon: (
                  <svg width="32" height="32" fill="none" stroke="#b0d8d3" strokeWidth="1.5" strokeLinecap="round" viewBox="0 0 24 24">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                title: "No account needed",
                desc: "Start using MindM8 immediately. No email, no sign up, no personal information required. Your reflections are protected by a PIN you set.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white/[0.06] border border-white/10 rounded-2xl p-7"
              >
                <div className="mb-3">{card.icon}</div>
                <h3 className="text-[17px] font-semibold text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOR COUNSELORS / PROFESSIONALS */}
      <section id="counselors" className="bg-slate-50 py-20 px-6">
        <div className="max-w-[1000px] mx-auto">
          <p className="text-[13px] font-semibold text-mind-500 uppercase tracking-widest mb-3">
            For counseling professionals
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight tracking-tight mb-5">
            A bridge, not a replacement
          </h2>
          <p className="text-[17px] text-slate-500 max-w-[600px] leading-relaxed mb-12">
            MindM8 sits alongside your existing services. It keeps people
            engaged between sessions and helps them arrive more prepared.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="#4d908a" strokeWidth="1.5" strokeLinecap="round" viewBox="0 0 24 24">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                ),
                title: "Fills the gap between sessions",
                desc: "People who need support between appointments have somewhere to turn. Wait lists grow, but reflection does not need to wait.",
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="#4d908a" strokeWidth="1.5" strokeLinecap="round" viewBox="0 0 24 24">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                title: "Zero data liability",
                desc: "Nothing is collected, stored on servers, or sold. No vendor data processing agreements needed. There is nothing to breach because we never see it.",
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="#4d908a" strokeWidth="1.5" strokeLinecap="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                ),
                title: "Works on any device",
                desc: "Available as a web app and on Google Play. Use it on whatever you already have. No infrastructure required.",
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="#4d908a" strokeWidth="1.5" strokeLinecap="round" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                ),
                title: "Free pilot program",
                desc: "Try MindM8 with your community at no cost and no commitment. If it helps people stay engaged between sessions, great. If not, you have lost nothing.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white border border-slate-200 rounded-2xl p-8"
              >
                <div className="mb-3">{card.icon}</div>
                <h3 className="text-[17px] font-semibold text-slate-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="mailto:wale@techsanctum.org?subject=MindM8%20Pilot%20Interest"
              className="inline-flex items-center gap-2 bg-mind-500 text-white px-8 py-3.5 rounded-xl text-base font-semibold no-underline hover:bg-mind-600 hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              Talk to us about a pilot
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 px-6 max-w-[600px] mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
          Start reflecting today
        </h2>
        <p className="text-[17px] text-slate-500 mb-8">
          No account needed. No data collected. Just open it and check in with
          yourself.
        </p>
        <Link
          href="/app"
          className="inline-flex items-center gap-2 bg-mind-500 text-white px-8 py-3.5 rounded-xl text-base font-semibold no-underline hover:bg-mind-600 hover:-translate-y-0.5 hover:shadow-lg transition-all"
        >
          Open MindM8
          <ArrowIcon />
        </Link>
        <div className="flex gap-4 justify-center mt-6 flex-wrap">
          <a
            href="https://play.google.com/store/apps/details?id=app.mindm8.twa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-xl text-sm font-medium no-underline hover:bg-slate-700 hover:-translate-y-0.5 transition-all"
          >
            <svg width="20" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.04l2.302 1.327-2.865 1.659-2.394-2.394 2.957-2.592zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
            </svg>
            <div className="text-left">
              <small className="text-[11px] text-white/60 block font-normal">Get it on</small>
              Google Play
            </div>
          </a>
          <Link
            href="/app"
            className="inline-flex items-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-xl text-sm font-medium no-underline hover:bg-slate-700 hover:-translate-y-0.5 transition-all"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="4" />
              <line x1="21.17" y1="8" x2="12" y2="8" />
              <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
              <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
            </svg>
            <div className="text-left">
              <small className="text-[11px] text-white/60 block font-normal">Use in browser</small>
              Web App
            </div>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 py-10 px-6 text-center">
        <div className="max-w-[800px] mx-auto">
          <div className="flex gap-6 justify-center mb-4 flex-wrap">
            <Link href="/privacy" className="text-sm text-slate-500 no-underline hover:text-mind-500 transition-colors">
              Privacy Policy
            </Link>
            <a href="mailto:wale@techsanctum.org" className="text-sm text-slate-500 no-underline hover:text-mind-500 transition-colors">
              Contact
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=app.mindm8.twa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-500 no-underline hover:text-mind-500 transition-colors"
            >
              Google Play
            </a>
          </div>
          <p className="text-[13px] text-slate-500">
            MindM8 is a product of Tech Sanctum O&Uuml; &middot; Harju maakond, Tallinn, Estonia
          </p>
        </div>
      </footer>
    </div>
  );
}
