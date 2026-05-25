import { stats } from '@/lib/data';

export default function StatsBar() {
  return (
    <section className="border-y border-white/5 bg-white/2">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-white/5">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col items-center text-center md:px-8">
            <p className="text-4xl font-extrabold gradient-text">
              {stat.value}{stat.suffix}
            </p>
            <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
