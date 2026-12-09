import { motion } from 'framer-motion';
import { Globe2, Shield, Compass, ClipboardCheck, Languages, Laptop, Car } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { profileData } from '../data/portfolioData';

const pillars = [
  {
    icon: Shield,
    title: 'Quality Assurance & Control',
    desc: 'End-to-end QA/QC governance, ITP execution, and strict compliance with contract specs and international codes.',
  },
  {
    icon: Compass,
    title: 'Structural, Civil & Infrastructure',
    desc: 'Deep field expertise across Oil & Gas well pads, asphalt highways, box culverts, substations, rail sidings & high-rises.',
  },
  {
    icon: ClipboardCheck,
    title: 'Site Inspections & Lab Testing',
    desc: 'Independent lab test witnessing, equipment calibration audits, engineered backfilling, and concrete quality verification.',
  },
  {
    icon: Globe2,
    title: 'International Experience',
    desc: 'Proven leadership across Oman (PDO, SDO), Dubai UAE (DEWA), Saudi Arabia (KFUPM), and major Indian infrastructure.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white dark:bg-[#081528]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Executive Profile"
          title="About Me"
          subtitle="Over 18 years of engineering confidence, quality leadership, and international construction delivery."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            {profileData.summary.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {/* Technical Tools, Languages & Permits */}
            <div className="pt-4 mt-4 border-t border-slate-200 dark:border-white/10 grid sm:grid-cols-3 gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B88917] dark:text-[#E5C158] mb-2">
                  <Laptop className="w-4 h-4" />
                  <span>Software Tools</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profileData.softwareTools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-[#112240] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B88917] dark:text-[#E5C158] mb-2">
                  <Languages className="w-4 h-4" />
                  <span>Languages</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profileData.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-[#112240] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10"
                    >
                      {lang.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B88917] dark:text-[#E5C158] mb-2">
                  <Car className="w-4 h-4" />
                  <span>Field Permits</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Oman, Saudi Arabia &amp; Indian Licenses + PDO Defensive Driving Permit (Graded &amp; Black Top).
                </p>
              </div>
            </div>
          </motion.div>

          {/* 4 Pillars */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-card rounded-2xl p-5 flex items-start gap-4 hover:border-[#D4AF37]/50 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0A192F] dark:bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#0A192F] dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
