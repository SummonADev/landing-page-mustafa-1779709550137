import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div
          className="w-[600px] h-[400px] rounded-full opacity-30 animate-pulse-glow"
          style={{ background: 'radial-gradient(ellipse, #6366f1 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 card-glass rounded-full px-4 py-2 mb-8">
          <Sparkles size={14} className="text-yellow-400" />
          <span className="text-xs font-medium text-slate-300">14-day free trial · No credit card required</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Ready to transform
          <br />
          <span className="gradient-text">how you work?</span>
        </h2>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Join 50,000+ teams already shipping faster with NexaFlow. Set up takes under 5 minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="gradient-bg glow-brand text-white font-bold px-10 py-4 rounded-2xl text-lg hover:opacity-90 transition-all duration-200 flex items-center gap-2 group w-full sm:w-auto justify-center"
          >
            Get Started Free
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#features"
            className="card-glass text-white font-semibold px-10 py-4 rounded-2xl text-lg hover:bg-white/10 transition-all duration-200 w-full sm:w-auto text-center"
          >
            Explore Features
          </a>
        </div>
      </div>
    </section>
  );
}
