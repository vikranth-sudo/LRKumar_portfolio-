import { motion } from 'framer-motion';
import {
  ShieldCheck,
  FileSpreadsheet,
  TrendingUp,
  Sliders,
  Users,
  CheckSquare,
  FlaskConical,
  HardHat,
  Building,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { skills } from '../data/portfolioData';

const iconList = [
  ShieldCheck,
  FileSpreadsheet,
  TrendingUp,
  Sliders,
  Users,
  CheckSquare,
  FlaskConical,
  HardHat,
  Building,
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 bg-white dark:bg-[#081528]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core Competencies"
          title="Engineering &amp; Leadership Skills"
          subtitle="Specialized technical, auditing, and management capabilities honed across 18+ years of major civil projects."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, idx) => {
            const Icon = iconList[idx % iconList.length];
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6 shadow-sm hover:border-[#D4AF37]/60 transition-all group"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0A192F] dark:bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                    {skill.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0A192F] dark:text-white">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {skill.description}
                </p>

                {/* Animated proficiency bar */}
                <div className="mt-5">
                  <div className="flex justify-between text-xs font-mono-tech font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                    <span>Proficiency</span>
                    <span className="text-[#B88917] dark:text-[#E5C158]">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-[#0A192F] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + idx * 0.04, ease: 'easeOut' }}
                      className="h-full rounded-full gold-shimmer-bg"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
