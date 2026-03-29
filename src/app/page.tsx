import Link from "next/link";
export default function Home() {
  return (
    <div className="bg-gray-950">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.12),transparent_70%)]" />
        <div className="relative text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-8">Effortless Productivity</span>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white mb-6">Zen Your <span className="text-teal-400">To-Do List</span></h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">Simplify your day, one task at a time, with ZenList's minimalist design.</p>
          <div className="flex gap-4 justify-center">
            <Link href="/app" className="bg-teal-500 hover:bg-teal-400 text-gray-950 font-semibold px-8 py-3.5 rounded-xl text-lg transition shadow-lg shadow-teal-500/20">Get Started</Link>
          </div>
        </div>
      </section>
      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Features</h2>
          <p className="text-gray-400 text-center mb-12">Experience productivity like never before</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 hover:border-teal-500/30 transition">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center text-lg mb-4">+</div>
              <h3 className="text-lg font-semibold text-white mb-2">Task Addition</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Quickly add tasks without disrupting your workflow.</p>
            </div>
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 hover:border-teal-500/30 transition">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center text-lg mb-4">✓</div>
              <h3 className="text-lg font-semibold text-white mb-2">Task Completion</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Mark tasks as complete with a single click and feel accomplished.</p>
            </div>
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 hover:border-teal-500/30 transition">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center text-lg mb-4">✖</div>
              <h3 className="text-lg font-semibold text-white mb-2">Task Deletion</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Easily delete tasks to keep your list uncluttered and relevant.</p>
            </div>
          </div>
        </div>
      </section>
      {/* Pricing */}
      <section className="py-24 px-6 bg-gray-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-12">Pricing</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-lg font-semibold text-white mb-2">Free</h3>
              <div className="text-4xl font-bold text-white mb-6">$0</div>
              <ul className="text-gray-400 text-sm space-y-2 mb-8 text-left">
                <li>• Task addition, completion, and deletion</li>
              </ul>
              <Link href="/app" className="block text-center bg-gray-800 hover:bg-gray-700 text-white py-2.5 rounded-xl transition">Get Started</Link>
            </div>
            <div className="bg-teal-500/5 border border-teal-500/20 rounded-2xl p-8">
              <h3 className="text-lg font-semibold text-white mb-2">Pro</h3>
              <div className="text-4xl font-bold text-white mb-6">$2.99<span className="text-lg text-gray-400">/mo</span></div>
              <ul className="text-gray-400 text-sm space-y-2 mb-8 text-left">
                <li>• Everything in Free</li>
                <li>• Dark Mode</li>
                <li>• Priority Support</li>
              </ul>
              <Link href="/app" className="block text-center bg-teal-500 hover:bg-teal-400 text-gray-950 font-semibold py-2.5 rounded-xl transition">Start Free Trial</Link>
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Focus?</h2>
          <p className="text-gray-400 text-lg mb-8">Join ZenList and revolutionize the way you manage tasks.</p>
          <Link href="/app" className="inline-block bg-teal-500 hover:bg-teal-400 text-gray-950 font-semibold px-10 py-4 rounded-xl text-lg transition shadow-lg shadow-teal-500/20">Open App</Link>
        </div>
      </section>
      <footer className="border-t border-gray-800/50 py-8 px-6 text-center text-sm text-gray-500">Built with ZenList</footer>
    </div>
  );
}