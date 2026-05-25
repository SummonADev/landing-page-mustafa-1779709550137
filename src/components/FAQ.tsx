import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { faqs } from '@/lib/data';
import { useFAQ } from '@/hooks/useFAQ';

export default function FAQ() {
  const { openIndex, toggle } = useFAQ();

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Got <span className="gradient-text">questions?</span>
          </h2>
          <p className="text-slate-400 text-lg">We've got answers. If you don't see yours, chat with our team.</p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="card-glass rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/4 transition-colors"
              >
                <span className="font-semibold text-sm md:text-base pr-4">{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={clsx(
                    'flex-shrink-0 text-slate-400 transition-transform duration-300',
                    openIndex === i && 'rotate-180'
                  )}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5">
                  <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
