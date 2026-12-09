import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  Mail,
  Award,
  MapPin,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import LinkedInIcon from './LinkedInIcon';
import { profileData } from '../data/portfolioData';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1400;
    const stepTime = 30;
    const steps = Math.ceil(duration / stepTime);
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden blueprint-grid bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#060F1D] dark:via-[#0A192F] dark:to-[#112240]"
    >
      {/* Decorative ambient glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#1B365D]/15 dark:bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A192F]/5 dark:bg-[#D4AF37]/15 border border-[#0A192F]/15 dark:border-[#D4AF37]/30 text-xs sm:text-sm font-semibold text-[#0A192F] dark:text-[#E5C158]">
              <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
              <span>IRCA ISO 9001:2015 Lead Auditor</span>
              <span className="text-slate-400">•</span>
              <span>18+ Years International QA/QC</span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A192F] dark:text-white leading-[1.1]">
                {profileData.name}
              </h1>
              <p className="mt-2 text-xl sm:text-2xl lg:text-3xl font-bold gold-gradient-text">
                {profileData.title}
              </p>
            </div>

            <p className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200 italic border-l-4 border-[#D4AF37] pl-4 py-1">
              “{profileData.tagline}”
            </p>

            <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Senior Civil &amp; Structural QA/QC Leader delivering zero-defect infrastructure,
              Oil &amp; Gas civil works, asphalt highways, high-voltage substations, and high-rise
              developments across <strong className="text-[#0A192F] dark:text-white">Oman, UAE, Saudi Arabia, and India</strong>.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={profileData.cvUrl}
                download={profileData.cvFileName}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-[#0A192F] dark:bg-[#D4AF37] text-white dark:text-[#0A192F] hover:bg-[#112240] dark:hover:bg-[#E5C158] shadow-lg shadow-[#0A192F]/20 dark:shadow-[#D4AF37]/20 transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-white dark:bg-[#112240] text-[#0A192F] dark:text-white border border-slate-300 dark:border-[#D4AF37]/35 hover:border-[#D4AF37] shadow-sm transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-[#C9A227]" />
                <span>Contact Me</span>
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-[#0A66C2]/10 dark:bg-[#0A66C2]/20 text-[#0A66C2] dark:text-sky-300 border border-[#0A66C2]/25 hover:bg-[#0A66C2]/15 transition-all hover:-translate-y-0.5"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* Dashboard Stats Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {profileData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-2xl p-4 shadow-sm hover:border-[#D4AF37]/50 transition-colors"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] dark:text-[#E5C158] font-mono-tech">
                    {item.isStatic ? (
                      <span className="text-lg sm:text-xl">{item.display}</span>
                    ) : (
                      <AnimatedCounter target={item.value} suffix={item.suffix} />
                    )}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#D4AF37]/30 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 gold-shimmer-bg" />

                {/* Profile Photo */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1.5 gold-shimmer-bg shadow-xl">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#0A192F]">
                      <img
                        src={profileData.photoUrl}
                        alt="L R Kumar - Lead QA/QC Engineer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="absolute -bottom-2 right-2 bg-[#0A192F] text-[#E5C158] px-3 py-1 rounded-full text-xs font-bold border border-[#D4AF37]/60 shadow-md flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>18+ YRS</span>
                    </div>
                  </div>

                  <h2 className="mt-6 text-xl font-bold text-[#0A192F] dark:text-white">
                    {profileData.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#B88917] dark:text-[#E5C158]">
                    M.Tech (Structural) • B.Tech (Civil)
                  </p>

                  <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A227] shrink-0" />
                    <span>{profileData.location}</span>
                  </div>
                </div>

                {/* Key Credentials Mini-Dashboard */}
                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10 space-y-2.5 text-xs sm:text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      Current Role
                    </span>
                    <span className="font-semibold text-[#0A192F] dark:text-white">
                      Lead QA/QC Engineer
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      Major Clients
                    </span>
                    <span className="font-semibold text-[#0A192F] dark:text-white">
                      PDO • Shell (SDO) • DEWA
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      Certification
                    </span>
                    <span className="font-semibold text-[#0A192F] dark:text-white">
                      IRCA ISO 9001:2015
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
