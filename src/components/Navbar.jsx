import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download, ShieldCheck } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Responsibilities', href: '#responsibilities' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-[#060F1D]/90 backdrop-blur-md shadow-lg shadow-slate-900/5 dark:shadow-black/30 border-b border-slate-200/70 dark:border-[#D4AF37]/15'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="L R Kumar Home"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0A192F] dark:bg-[#112240] border border-[#D4AF37]/50 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
          </div>
          <div className="leading-tight">
            <span className="block font-bold text-base sm:text-lg tracking-tight text-[#0A192F] dark:text-white">
              L R Kumar
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-[#B88917] dark:text-[#E5C158]">
              Lead QA/QC Engineer
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-[#0A192F] dark:hover:text-[#E5C158] hover:bg-slate-100/80 dark:hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2.5 rounded-xl bg-white/80 dark:bg-[#112240]/80 border border-slate-200 dark:border-[#D4AF37]/25 text-slate-700 dark:text-[#E5C158] hover:border-[#D4AF37] transition-colors shadow-sm cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={profileData.cvUrl}
            download={profileData.cvFileName}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#0A192F] dark:bg-[#D4AF37] text-white dark:text-[#0A192F] hover:bg-[#112240] dark:hover:bg-[#E5C158] transition-all shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden p-2.5 rounded-xl bg-white/80 dark:bg-[#112240]/80 border border-slate-200 dark:border-[#D4AF37]/25 text-slate-800 dark:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-white/95 dark:bg-[#060F1D]/95 backdrop-blur-xl border-b border-slate-200 dark:border-[#D4AF37]/20 px-4 py-4 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#112240] hover:text-[#B88917] dark:hover:text-[#E5C158] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profileData.cvUrl}
            download={profileData.cvFileName}
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold bg-[#0A192F] dark:bg-[#D4AF37] text-white dark:text-[#0A192F]"
          >
            <Download className="w-4 h-4" />
            <span>Download CV (PDF)</span>
          </a>
        </div>
      )}
    </header>
  );
}
