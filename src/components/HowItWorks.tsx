import { steps } from '@/lib/data';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-white/2">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-3">How It Works</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Up and running
            <br />
            <span className="gradient-text">in three steps</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            No lengthy onboarding. No consultants. Just connect, configure, and ship.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector lines (desktop) */}
          <div className="hidden md:block absolute top-14 left-1/3 right-1/3 h-px bg-gradient-to-r from-brand-500/50 to-accent-500/50" />

          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center relative">
              <div className="w-28 h-28 rounded-2xl card-glass flex flex-col items-center justify-center mb-6 glow-sm">
                <span className="text-3xl font-black gradient-text">{step.number}</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 gradient-bg glow-brand text-white font-bold px-8 py-4 rounded-2xl hover:opacity-90 transition-opacity"
          >
            Start Your Free Trial
          </a>
        </div>
      </div>
    </section>
  );
}
