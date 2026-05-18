export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#30363d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl tracking-tight">TypeLit</span>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-lg text-sm hover:bg-[#79b8ff] transition-colors"
        >
          Start Free Trial
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Classic Literature × Typing Mastery
        </div>
        <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">
          Type Through the<br />
          <span className="text-[#58a6ff]">Greatest Novels Ever Written</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Turn typing practice into an adventure. Work through Dickens, Austen, and Hemingway while tracking your WPM, earning achievements, and watching your skills grow chapter by chapter.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-4 rounded-xl text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Start Typing for $9/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-4 rounded-xl text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-xl mx-auto">
          {[
            { value: "50+", label: "Classic Novels" },
            { value: "Real-time", label: "WPM Tracking" },
            { value: "100+", label: "Achievements" }
          ].map((s) => (
            <div key={s.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{s.value}</div>
              <div className="text-xs text-[#8b949e] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Everything You Need to Master Typing</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: "⌨️", title: "Real-time WPM", desc: "See your words per minute and accuracy update live as you type through each passage." },
            { icon: "📚", title: "Classic Library", desc: "50+ public domain novels from Austen, Twain, Dickens, Hemingway, and more." },
            { icon: "🏆", title: "Achievements", desc: "Unlock badges for speed milestones, accuracy streaks, and chapters completed." },
            { icon: "📈", title: "Progress Charts", desc: "Visualize your improvement over time with detailed session history and trends." },
            { icon: "🎯", title: "Adaptive Difficulty", desc: "Passages are selected based on your current skill level to keep you in the flow state." },
            { icon: "🔥", title: "Daily Streaks", desc: "Build a daily practice habit with streak tracking and gentle reminders." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-[#58a6ff] transition-colors">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple, Honest Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. Cancel anytime.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$9</div>
          <div className="text-[#8b949e] text-sm mb-8">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Access to all 50+ novels",
              "Real-time WPM & accuracy tracking",
              "Full achievements system",
              "Progress history & charts",
              "Daily streak tracking",
              "New books added monthly"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-4 rounded-xl text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Get Started — $9/mo
          </a>
          <p className="text-[#8b949e] text-xs mt-4">7-day free trial. No credit card required to start.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Do I need to be a fast typist to start?",
              a: "Not at all. TypeLit adapts to your current skill level. Whether you type 20 WPM or 120 WPM, you'll find passages that challenge you just enough to keep improving."
            },
            {
              q: "What books are available?",
              a: "We have 50+ classic novels including Pride and Prejudice, The Adventures of Tom Sawyer, A Tale of Two Cities, The Old Man and the Sea, and many more. New titles are added every month."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes, absolutely. You can cancel at any time from your account settings. You'll retain access until the end of your billing period with no questions asked."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} TypeLit. Built for readers who want to type faster.</p>
      </footer>
    </main>
  )
}
