import { ArrowRight, Play } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [videoHovered, setVideoHovered] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg pt-16">
      {/* Background Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20 animate-pulse-glow"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full opacity-10 animate-float"
          style={{ background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #818cf8 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 card-glass rounded-full px-4 py-2 mb-8 animate-slide-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-slate-300">Now with AI Co-Pilot — 10x your team's output</span>
          <ArrowRight size={12} className="text-slate-400" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6 animate-slide-up delay-100">
          Build Faster.
          <br />
          <span className="gradient-text">Ship Smarter.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up delay-200">
          NexaFlow is the all-in-one platform that unifies your team's workflows, automates the repetitive, and surfaces insights that drive real growth.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up delay-300">
          <a
            href="#pricing"
            className="gradient-bg glow-brand text-white font-bold px-8 py-4 rounded-2xl text-base hover:opacity-90 transition-all duration-200 flex items-center gap-2 group w-full sm:w-auto justify-center"
          >
            Start for Free
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <button
            onMouseEnter={() => setVideoHovered(true)}
            onMouseLeave={() => setVideoHovered(false)}
            className="flex items-center gap-3 card-glass text-white font-semibold px-8 py-4 rounded-2xl text-base hover:bg-white/10 transition-all duration-200 w-full sm:w-auto justify-center"
          >
            <span className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${videoHovered ? 'gradient-bg' : 'bg-white/10'}`}>
              <Play size={14} className="ml-0.5" />
            </span>
            Watch Demo
          </button>
        </div>

        {/* Social Proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500 animate-slide-up delay-400">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {['SC', 'MR', 'PN', 'JO', 'LF'].map((initials, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full gradient-bg border-2 border-[#0a0a0f] flex items-center justify-center text-xs font-bold text-white"
                >
                  {initials[0]}
                </div>
              ))}
            </div>
            <span>Trusted by <strong className="text-slate-300">50,000+</strong> teams</span>
          </div>
          <span className="hidden sm:block w-px h-4 bg-white/10" />
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400">★</span>
            ))}
            <span className="ml-1"><strong className="text-slate-300">4.9</strong> on G2 & Capterra</span>
          </div>
          <span className="hidden sm:block w-px h-4 bg-white/10" />
          <span>No credit card required</span>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 relative animate-float">
          <div className="card-glass rounded-3xl p-1 glow-brand max-w-4xl mx-auto">
            <div className="rounded-2xl overflow-hidden bg-[#0d0d18] aspect-video flex items-center justify-center">
              <DashboardMockup />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="w-full h-full p-6 flex flex-col gap-4">
      {/* Top bar */}
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-red-500/70" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <div className="w-3 h-3 rounded-full bg-green-500/70" />
        <div className="flex-1 h-6 bg-white/5 rounded-lg ml-2" />
      </div>
      {/* Content grid */}
      <div className="flex-1 grid grid-cols-3 gap-4">
        {/* Sidebar */}
        <div className="flex flex-col gap-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`h-8 rounded-lg ${i === 1 ? 'gradient-bg opacity-80' : 'bg-white/5'}`} />
          ))}
        </div>
        {/* Main content */}
        <div className="col-span-2 flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { color: 'from-brand-500/30 to-brand-600/10', label: '2.4B', sub: 'Tasks' },
              { color: 'from-emerald-500/30 to-emerald-600/10', label: '99.99%', sub: 'Uptime' },
              { color: 'from-accent-500/30 to-accent-600/10', label: '+70%', sub: 'Velocity' },
            ].map((card, i) => (
              <div key={i} className={`rounded-xl bg-gradient-to-br ${card.color} p-3 border border-white/5`}>
                <p className="text-white font-bold text-lg">{card.label}</p>
                <p className="text-slate-400 text-xs">{card.sub}</p>
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-xl bg-white/3 border border-white/5 p-3">
            <div className="flex items-end gap-2 h-20">
              {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm gradient-bg opacity-70"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
