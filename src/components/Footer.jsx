import { ShieldCheck, Mail, Phone, ArrowUpRight } from 'lucide-react';
import LinkedInIcon from './LinkedInIcon';
import { profileData } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060F1D] text-slate-300 border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#112240] border border-[#D4AF37]/50 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <div className="font-bold text-white text-lg">{profileData.name}</div>
                <div className="text-xs font-medium text-[#E5C158]">{profileData.title}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              {profileData.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E5C158] mb-3">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#about" className="hover:text-[#E5C158] transition-colors">
                About
              </a>
              <a href="#experience" className="hover:text-[#E5C158] transition-colors">
                Experience
              </a>
              <a href="#skills" className="hover:text-[#E5C158] transition-colors">
                Skills
              </a>
              <a href="#certifications" className="hover:text-[#E5C158] transition-colors">
                Certifications
              </a>
              <a href="#projects" className="hover:text-[#E5C158] transition-colors">
                Projects
              </a>
              <a href="#contact" className="hover:text-[#E5C158] transition-colors">
                Contact
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E5C158] mb-3">
              Connect
            </h4>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-2 hover:text-[#E5C158] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span>{profileData.email}</span>
              </a>
              <a
                href={`tel:${profileData.phones[0].replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-2 hover:text-[#E5C158] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{profileData.phones[0]}</span>
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sky-400 hover:underline"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} L R Kumar — Lead QA/QC Engineer. All rights reserved.</p>
          <p>{profileData.location}</p>
        </div>
      </div>
    </footer>
  );
}
