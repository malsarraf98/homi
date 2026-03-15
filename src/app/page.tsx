import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0E11] text-[#F1F5F9]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#1E2738] bg-[#0B0E11]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#3B82F6] flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="text-xl font-bold text-[#F1F5F9]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Homi
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[#94A3B8] hover:text-[#F1F5F9] transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#pricing" className="text-[#94A3B8] hover:text-[#F1F5F9] transition-colors text-sm font-medium">
              Pricing
            </a>
            <Link href="/login" className="text-[#94A3B8] hover:text-[#F1F5F9] transition-colors text-sm font-medium">
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 rounded-xl bg-[#3B82F6] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
            >
              Get Started
            </Link>
          </div>
          {/* Mobile nav */}
          <div className="md:hidden flex items-center gap-3">
            <Link href="/login" className="text-[#94A3B8] text-sm">Login</Link>
            <Link
              href="/signup"
              className="px-4 py-2 rounded-xl bg-[#3B82F6] text-white text-sm font-semibold"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1E2738] bg-[#141820] text-xs font-medium text-[#3B82F6] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse"></span>
            AI-Powered Lead Intelligence for Real Estate
          </div>
          <h1
            className="text-5xl md:text-7xl font-bold text-[#F1F5F9] leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Stop Chasing{" "}
            <span className="text-[#EF4444]">400 Leads.</span>
            <br />
            Close <span className="text-[#3B82F6]">40.</span>
          </h1>
          <p className="text-lg md:text-xl text-[#94A3B8] max-w-2xl mx-auto leading-relaxed mb-10">
            Homi uses behavioral AI to score and rank every lead in your pipeline, so you spend your time
            on buyers who are actually ready to close — not the ones who are just browsing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#3B82F6] text-white font-semibold text-base hover:bg-[#2563EB] transition-all hover:shadow-lg hover:shadow-blue-500/20"
            >
              Start Free — No Credit Card
            </Link>
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-[#1E2738] bg-[#141820] text-[#F1F5F9] font-semibold text-base hover:border-[#3B82F6] transition-colors"
            >
              See Demo Dashboard
            </Link>
          </div>
        </div>

        {/* Hero visual — mock score cards */}
        <div className="mx-auto max-w-3xl mt-20">
          <div className="rounded-2xl border border-[#1E2738] bg-[#141820] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-[#F1F5F9]">AI Top Picks Today</span>
              <span className="text-xs text-[#64748B]">Updated just now</span>
            </div>
            {[
              { name: "Sarah Chen", city: "Newton", score: 94, status: "Hot", budget: "$700K–$850K" },
              { name: "Marcus Webb", city: "Back Bay", score: 90, status: "Hot", budget: "$900K–$1.3M" },
              { name: "Robert Huang", city: "Arlington", score: 91, status: "Closed", budget: "$600K–$800K" },
            ].map((lead, i) => (
              <div
                key={lead.name}
                className="flex items-center gap-4 py-3 border-t border-[#1E2738] first:border-0"
              >
                <span className="text-[#64748B] text-sm w-4">{i + 1}</span>
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{
                    backgroundColor: lead.score >= 80 ? "#EF4444" : lead.score >= 60 ? "#F59E0B" : "#3B82F6",
                    boxShadow: lead.score >= 80
                      ? "0 0 12px 2px rgba(239,68,68,0.5)"
                      : lead.score >= 60
                      ? "0 0 12px 2px rgba(245,158,11,0.5)"
                      : "0 0 12px 2px rgba(59,130,246,0.4)",
                  }}
                >
                  {lead.score}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#F1F5F9] truncate">{lead.name}</p>
                  <p className="text-xs text-[#64748B]">{lead.city} · {lead.budget}</p>
                </div>
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-medium shrink-0"
                  style={{
                    backgroundColor: lead.status === "Hot" ? "#4a1515" : "#0f3328",
                    color: lead.status === "Hot" ? "#EF4444" : "#10B981",
                  }}
                >
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-12 border-y border-[#1E2738] bg-[#141820]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "2,400+", label: "Active Agents" },
              { value: "94%", label: "Score Accuracy" },
              { value: "$2.1B", label: "Pipeline Tracked" },
              { value: "3.2x", label: "Close Rate Lift" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-[#3B82F6]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {stat.value}
                </p>
                <p className="text-sm text-[#64748B] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-[#F1F5F9] mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Everything you need to close more deals
            </h2>
            <p className="text-[#94A3B8] max-w-xl mx-auto">
              Built specifically for real estate agents who have too many leads and not enough time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🧠",
                color: "#3B82F6",
                title: "AI Lead Scoring",
                desc: "Every lead gets a 0–100 score updated in real-time based on behavioral signals, financial indicators, timing, and engagement — so you always know who to call first.",
                points: ["Score updates as leads interact", "Behavioral signal tracking", "Custom score thresholds"],
              },
              {
                icon: "📊",
                color: "#8B5CF6",
                title: "Behavioral Intelligence",
                desc: "Know exactly what each lead is doing — which listings they viewed, how many times, what they saved, and how fast they respond to your outreach.",
                points: ["Listing view tracking", "Response time analysis", "Engagement pattern alerts"],
              },
              {
                icon: "📈",
                color: "#10B981",
                title: "Pipeline Analytics",
                desc: "Get a bird's-eye view of your entire pipeline with estimated revenue, status breakdowns, and weekly AI insights delivered straight to your dashboard.",
                points: ["Revenue forecasting", "Status funnel analysis", "Weekly AI summaries"],
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-[#1E2738] bg-[#141820] p-6 card-hover"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ backgroundColor: feature.color + "1a" }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-[#F1F5F9] mb-2">{feature.title}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">{feature.desc}</p>
                <ul className="space-y-2">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-[#64748B]">
                      <span style={{ color: feature.color }}>✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-[#141820]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold text-[#F1F5F9] mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Simple, transparent pricing
            </h2>
            <p className="text-[#94A3B8]">Start free. Scale when you are ready.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Free */}
            <div className="rounded-2xl border border-[#1E2738] bg-[#0B0E11] p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-[#F1F5F9] mb-1">Free</h3>
                <p className="text-[#64748B] text-sm">Perfect for getting started</p>
              </div>
              <div className="mb-6">
                <span className="text-5xl font-bold text-[#F1F5F9]" style={{ fontFamily: "'Playfair Display', serif" }}>$0</span>
                <span className="text-[#64748B] ml-2">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Up to 5 active leads",
                  "Basic AI scoring (0–100)",
                  "Status tracking",
                  "Email support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                    <span className="text-[#3B82F6]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block text-center px-6 py-3 rounded-xl border border-[#1E2738] text-[#F1F5F9] font-semibold hover:border-[#3B82F6] transition-colors"
              >
                Start Free
              </Link>
            </div>

            {/* Pro */}
            <div className="rounded-2xl border border-[#3B82F6] bg-[#0B0E11] p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-[#3B82F6] text-white text-xs font-semibold">
                  Most Popular
                </span>
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-[#F1F5F9] mb-1">Pro</h3>
                <p className="text-[#64748B] text-sm">For serious agents closing deals</p>
              </div>
              <div className="mb-6">
                <span className="text-5xl font-bold text-[#F1F5F9]" style={{ fontFamily: "'Playfair Display', serif" }}>$50</span>
                <span className="text-[#64748B] ml-2">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited leads",
                  "Full AI score breakdown",
                  "Behavioral signal tracking",
                  "AI insights per lead",
                  "Pipeline revenue analytics",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                    <span className="text-[#3B82F6]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block text-center px-6 py-3 rounded-xl bg-[#3B82F6] text-white font-semibold hover:bg-[#2563EB] transition-colors"
              >
                Start Pro — Free 14 Days
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#1E2738]">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#3B82F6] flex items-center justify-center">
              <span className="text-white font-bold text-xs">H</span>
            </div>
            <span className="text-lg font-bold text-[#F1F5F9]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Homi
            </span>
          </div>
          <p className="text-sm text-[#64748B]">
            © 2026 Homi. All rights reserved. Built for real estate agents who close.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-[#64748B] hover:text-[#F1F5F9] transition-colors">Privacy</a>
            <a href="#" className="text-sm text-[#64748B] hover:text-[#F1F5F9] transition-colors">Terms</a>
            <a href="#" className="text-sm text-[#64748B] hover:text-[#F1F5F9] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
