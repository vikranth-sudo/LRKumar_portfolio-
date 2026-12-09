import { motion } from 'framer-motion';
import { Trophy, Award, Medal } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { achievements } from '../data/portfolioData';

const icons = [Award, Trophy, Medal];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 bg-slate-50 dark:bg-[#060F1D] blueprint-grid"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Honors &amp; Recognition"
          title="Achievements &amp; Awards"
          subtitle="Client commendations from Shell Development of Oman and PDO, alongside state-level sporting excellence."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6 sm:p-7 relative overflow-hidden border border-[#D4AF37]/30 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/10 rounded-bl-full pointer-events-none" />
                <div>
                  <div className="w-12 h-12 rounded-2xl gold-shimmer-bg flex items-center justify-center text-[#0A192F] shadow-md mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B88917] dark:text-[#E5C158]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0A192F] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 text-xs font-semibold text-[#0A192F] dark:text-[#E5C158]">
                  {item.issuer}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
