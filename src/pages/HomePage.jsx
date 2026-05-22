import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function HomePage() {
  const { user } = useAuth();
  if (user) return <Navigate to="/browse" replace />;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20 text-center overflow-hidden">
        {/* Background blobs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #437f43, transparent)' }} />
        <div className="absolute -bottom-10 -right-20 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, #d1b36a, transparent)' }} />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-forest-100 text-forest-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-forest-200 animate-fade-in">
            <span className="w-2 h-2 bg-forest-500 rounded-full animate-pulse" />
            The community swap marketplace
          </div>

          <h1 className="font-display font-black text-5xl sm:text-7xl text-forest-950 leading-[1.05] mb-6 animate-fade-up">
            Trade what you have.<br />
            <em className="text-forest-600">Get what you need.</em>
          </h1>

          <p className="text-forest-400 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed animate-fade-up stagger-2" style={{ animationFillMode: 'forwards', opacity: 0 }}>
            SwapIt connects people who want to exchange items — no money, no waste, just community-driven trading.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-up stagger-3" style={{ animationFillMode: 'forwards', opacity: 0 }}>
            <Link to="/register" className="inline-flex items-center justify-center gap-2 bg-forest-800 text-cream-100 px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-forest-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Start Swapping Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link to="/login" className="inline-flex items-center justify-center gap-2 bg-cream-200 text-forest-800 px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-cream-300 transition-all border border-cream-300">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '📚', name: 'Books', desc: 'Textbooks, fiction, guides' },
            { icon: '👕', name: 'Clothes', desc: 'Fashion, accessories' },
            { icon: '💻', name: 'Electronics', desc: 'Gadgets, devices' },
            { icon: '🎁', name: 'Others', desc: 'Furniture, sports, misc' },
          ].map((cat, i) => (
            <div key={cat.name} className={`bg-white rounded-2xl border border-cream-200 p-5 hover:border-forest-300 hover:shadow-md transition-all cursor-default opacity-0 animate-fade-up stagger-${i+1}`} style={{ animationFillMode: 'forwards' }}>
              <div className="text-3xl mb-3">{cat.icon}</div>
              <h3 className="font-display font-bold text-forest-900 text-lg mb-1">{cat.name}</h3>
              <p className="text-forest-400 text-xs">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-forest-900 py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-cream-100 mb-12">How SwapIt works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { n: '01', title: 'List your item', desc: 'Take a photo, add a description, and pick your category.' },
              { n: '02', title: 'Browse & propose', desc: 'Find something you want and offer one of your items in return.' },
              { n: '03', title: 'Swap & enjoy', desc: 'Accept the deal, coordinate the exchange, and enjoy your new item.' },
            ].map(step => (
              <div key={step.n} className="flex flex-col items-center">
                <div className="w-12 h-12 bg-forest-700 rounded-2xl flex items-center justify-center text-amber-400 font-display font-bold text-lg mb-4 border border-forest-600">
                  {step.n}
                </div>
                <h3 className="font-display font-bold text-xl text-cream-100 mb-2">{step.title}</h3>
                <p className="text-forest-400 text-sm leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="font-display font-black text-4xl text-forest-900 mb-4">Ready to start swapping?</h2>
        <p className="text-forest-400 mb-8">Join the community — it's free, always.</p>
        <Link to="/register" className="inline-flex items-center gap-2 bg-forest-800 text-cream-100 px-10 py-4 rounded-xl font-semibold text-base hover:bg-forest-700 transition-all shadow-lg">
          Create your free account
        </Link>
      </section>
    </div>
  );
}
