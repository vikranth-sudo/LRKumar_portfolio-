import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 bg-slate-50 dark:bg-[#060F1D] blueprint-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials &amp; Accreditations"
          title="Professional Certifications"
          subtitle="Internationally accredited quality auditing, competence assessment, and training qualifications."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between border-t-4 border-t-[#D4AF37] shadow-sm hover:shadow-xl transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl gold-shimmer-bg flex items-center justify-center text-[#0A192F] shadow-md">
                    <Award className="w-6 h-6" />
                  </div>
                  <BadgeCheck className="w-5 h-5 text-[#D4AF37]" />
                </div>

                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B88917] dark:text-[#E5C158]">
                  {cert.category}
                </span>

                <h3 className="mt-1.5 text-lg font-bold text-[#0A192F] dark:text-white leading-snug">
                  {cert.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 text-xs font-medium text-slate-500 dark:text-slate-400">
                {cert.issuer}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
