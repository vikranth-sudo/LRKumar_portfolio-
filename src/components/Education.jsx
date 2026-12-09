import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 bg-white dark:bg-[#081528]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education &amp; Qualifications"
          subtitle="Post-graduate structural engineering specialization built upon a full-time civil engineering degree."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-all shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0A192F] dark:bg-[#D4AF37]/15 text-[#E5C158] border border-[#D4AF37]/30">
                    {edu.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-semibold text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
                    {edu.year}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#112240] border border-slate-200 dark:border-[#D4AF37]/25 flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5 text-[#C9A227]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0A192F] dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {edu.fullTitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                {edu.institution}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
