import { motion } from 'framer-motion';
import {
  Settings,
  SearchCheck,
  PackageCheck,
  Microscope,
  FileWarning,
  Wrench,
  ClipboardList,
  UsersRound,
  HardHat,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { responsibilities } from '../data/portfolioData';

const icons = [
  Settings,
  SearchCheck,
  PackageCheck,
  Microscope,
  FileWarning,
  Wrench,
  ClipboardList,
  UsersRound,
  HardHat,
];

export default function Responsibilities() {
  return (
    <section id="responsibilities" className="py-20 sm:py-24 bg-white dark:bg-[#081528]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Operational Excellence"
          title="QA/QC Responsibilities"
          subtitle="Comprehensive quality governance, site supervision, testing validation, and HSE compliance across the project lifecycle."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {responsibilities.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="glass-card rounded-2xl p-6 hover:border-[#D4AF37]/50 transition-all group"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0A192F] dark:bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <span className="font-mono-tech text-xs font-bold text-slate-400 dark:text-slate-500">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#0A192F] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
