import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building2, UserCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { projects } from '../data/portfolioData';

const categories = [
  'All',
  'Oil & Gas Civil',
  'Roads & Highways',
  'Power & Industrial',
  'Residential',
  'Commercial & Industrial',
  'Rail & Bridges',
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-slate-50 dark:bg-[#060F1D] blueprint-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Portfolio"
          title="Major Engineering Projects"
          subtitle="Landmark civil, oil & gas, highway, substation, railway, and building projects delivered across 4 countries."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0A192F] dark:bg-[#D4AF37] text-white dark:text-[#0A192F] shadow-md'
                    : 'bg-white/80 dark:bg-[#112240]/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-[#D4AF37]/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#D4AF37]/50 transition-all flex flex-col"
            >
              {/* Visual */}
              <div className="relative h-48 bg-[#0A192F] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060F1D]/90 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0A192F]/85 text-[#E5C158] border border-[#D4AF37]/40 backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-xs font-medium text-white/90">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {project.location}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#0A192F] dark:text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.scope}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Building2 className="w-3.5 h-3.5 text-[#C9A227] shrink-0" />
                    <span className="truncate font-medium">{project.client}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <UserCheck className="w-3.5 h-3.5 text-[#C9A227] shrink-0" />
                    <span>Role: {project.role}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
