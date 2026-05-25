import { Check } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import { pricingPlans } from '@/lib/data';

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Simple, transparent
            <br />
            <span className="gradient-text">pricing for all</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg mb-8">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 card-glass rounded-full px-2 py-2">
            <button
              onClick={() => setYearly(false)}
              className={clsx(
                'px-5 py-2 rounded-full text-sm font-semibold transition-all',
                !yearly ? 'gradient-bg text-white' : 'text-slate-400 hover:text-white'
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={clsx(
                'px-5 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2',
                yearly ? 'gradient-bg text-white' : 'text-slate-400 hover:text-white'
              )}
            >
              Yearly
              <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-0.5 rounded-full font-bold">-20%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, i) => (
            <div
              key={i}
              className={clsx(
                'relative rounded-3xl p-8 flex flex-col transition-all duration-300',
                plan.highlighted
                  ? 'bg-gradient-to-b from-brand-600/30 to-brand-900/10 border border-brand-500/40 glow-brand scale-105'
                  : 'card-glass hover:bg-white/6'
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="gradient-bg text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <p className="text-slate-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-1">
                  <span className="text-5xl font-extrabold">
                    {plan.price === 0 ? 'Free' : `$${yearly ? plan.yearlyPrice : plan.price}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-slate-400 mb-2">/mo</span>
                  )}
                </div>
                {plan.price > 0 && yearly && (
                  <p className="text-emerald-400 text-sm mt-1 font-medium">
                    Save ${(plan.price - plan.yearlyPrice) * 12}/year
                  </p>
                )}
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <Check size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={clsx(
                  'text-center font-bold py-3.5 rounded-xl transition-all duration-200 text-sm',
                  plan.highlighted
                    ? 'gradient-bg text-white hover:opacity-90 glow-sm'
                    : 'bg-white/8 text-white hover:bg-white/12 border border-white/10'
                )}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 text-sm mt-10">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
