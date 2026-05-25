import { Zap, Users, BarChart3, Shield, Plug, Cpu } from 'lucide-react';
import clsx from 'clsx';
import { features } from '@/lib/data';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Zap,
  Users,
  BarChart3,
  Shield,
  Plug,
  Cpu,
};

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-3">Features</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Everything your team needs
            <br />
            <span className="gradient-text">in one platform</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Stop juggling tools. NexaFlow brings automation, collaboration, and analytics together so you can focus on what matters.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={i}
                className="card-glass rounded-2xl p-6 hover:bg-white/8 transition-all duration-300 group"
              >
                <div className={clsx(
                  'w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300',
                )}>
                  {Icon && <Icon size={22} className={feature.color} />}
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
