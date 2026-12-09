import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Calendar,
  MapPin,
  ChevronDown,
  Briefcase,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { experiences } from '../data/portfolioData';

export default function ExperienceTimeline() {
  const [expandedId, setExpandedId] = useState(experiences[0].id);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-slate-50 dark:bg-[#060F1D] blueprint-grid"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career Trajectory"
          title="Professional Experience"
          subtitle="18+ years of progressive QA/QC leadership across international Oil & Gas, Highways, Substations, Railways, and High-Rise construction."
        />

        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-8 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-[#D4AF37] before:via-[#D4AF37]/40 before:to-transparent">
          {experiences.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="relative md:pl-20"
              >
                {/* Timeline node */}
                <div
                  className={`hidden md:flex absolute left-4 top-6 w-8 h-8 rounded-full items-center justify-center border-2 transition-colors ${
                    isOpen
                      ? 'bg-[#D4AF37] border-[#0A192F] text-[#0A192F] shadow-lg shadow-[#D4AF37]/30'
                      : 'bg-[#0A192F] border-[#D4AF37] text-[#E5C158]'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                </div>

                {/* Expandable Card */}
                <div
                  className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'border-[#D4AF37]/60 shadow-xl shadow-slate-900/5 dark:shadow-black/30'
                      : 'hover:border-[#D4AF37]/40 shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#0A192F] dark:bg-[#D4AF37]/20 text-[#E5C158] border border-[#D4AF37]/30">
                          {exp.period}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
                          {exp.country}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[#0A192F] dark:text-white flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-[#C9A227] shrink-0" />
                        <span>{exp.company}</span>
                      </h3>

                      <p className="text-sm sm:text-base font-semibold text-[#B88917] dark:text-[#E5C158]">
                        {exp.position}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {exp.clients.map((client) => (
                          <span
                            key={client}
                            className="text-xs px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
                          >
                            Client: {client}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.duration}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center border border-slate-200 dark:border-white/10 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 bg-[#D4AF37]/15 border-[#D4AF37]/40' : ''
                        }`}
                      >
                        <ChevronDown className="w-4 h-4 text-[#0A192F] dark:text-[#E5C158]" />
                      </div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-slate-200/80 dark:border-white/10 space-y-5">
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {exp.summary}
                          </p>

                          {/* Projects within role */}
                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#B88917] dark:text-[#E5C158] mb-3 flex items-center gap-1.5">
                              <Layers className="w-4 h-4" />
                              <span>Key Projects Executed</span>
                            </h4>
                            <div className="grid md:grid-cols-2 gap-3">
                              {exp.projects.map((proj) => (
                                <div
                                  key={proj.name}
                                  className="p-4 rounded-xl bg-white/80 dark:bg-[#0A192F]/80 border border-slate-200 dark:border-[#D4AF37]/20 space-y-1.5"
                                >
                                  <div className="font-bold text-sm text-[#0A192F] dark:text-white">
                                    {proj.name}
                                  </div>
                                  <div className="text-xs font-medium text-[#B88917] dark:text-[#E5C158]">
                                    {proj.type}
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400">
                                    Client: {proj.client} • Role: {proj.role}
                                  </div>
                                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                                    {proj.details}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Responsibilities */}
                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#B88917] dark:text-[#E5C158] mb-2.5">
                              Core Responsibilities
                            </h4>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((resp, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
