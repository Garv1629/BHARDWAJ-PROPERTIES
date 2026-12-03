import React from 'react';
import { STUDIO_INFO, getWhatsAppUrl } from '../data/studioData';
import { ArrowUp } from 'lucide-react';
import { Button } from './Button';

interface FooterProps {
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] border-t border-[#F2EED8]/15 pt-20 pb-28 md:pb-16 px-6 lg:px-12 text-xs text-[#F2EED8]/65">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Top Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-[#F2EED8]/10">
          <div className="space-y-4 max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#E09290] font-mono font-bold block">
              {STUDIO_INFO.hindiName} · Open 24 Hours
            </span>
            <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F2EED8] font-normal leading-tight">
              Ready to find the right <br />
              <span className="italic font-serif text-[#E09290]">flat or office space?</span>
            </h3>
            <p className="text-sm text-[#F2EED8]/75 font-light font-sans">
              Reach Bhardwaj Properties at 14th Avenue, Gaur City 2, Ghaziabad, UP – 201009, or call {STUDIO_INFO.displayPhone} anytime—24/7.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={onOpenConsultation}
              className="shadow-md text-center"
            >
              Schedule Property Visit
            </Button>
            <Button
              variant="glass"
              size="md"
              href={getWhatsAppUrl()}
              target="_blank"
              className="text-center"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1">
              <span className="font-serif text-2xl tracking-[0.18em] uppercase text-[#F2EED8] block">
                {STUDIO_INFO.name}
              </span>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#F2EED8]/60 font-mono">
                {STUDIO_INFO.hindiName} · {STUDIO_INFO.category}
              </p>
            </div>
            <p className="text-xs text-[#F2EED8]/75 font-light max-w-sm leading-relaxed font-sans">
              Real Estate Consultant in Gaur City 2 &amp; Noida Extension specializing in Residential Flat Rentals, 1 BHK Flat Rentals, Property Search Assistance, Budget-Based Property Assistance, and Office Space Assistance.
            </p>
            <div className="pt-2 text-[11px] text-[#E09290] font-mono font-bold">
              {STUDIO_INFO.rating.score} ★ Rated · {STUDIO_INFO.rating.count} Google Reviews · {STUDIO_INFO.shortHours}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Business Services
            </p>
            <ul className="space-y-2 text-xs text-[#F2EED8]/70">
              <li><a href="#service-chapter-0" className="hover:text-[#E09290] transition-colors">Residential Flat Rentals</a></li>
              <li><a href="#service-chapter-1" className="hover:text-[#E09290] transition-colors">1 BHK Flat Rentals</a></li>
              <li><a href="#service-chapter-2" className="hover:text-[#E09290] transition-colors">Property Search Assistance</a></li>
              <li><a href="#service-chapter-3" className="hover:text-[#E09290] transition-colors">Budget-Based Assistance</a></li>
              <li><a href="#service-chapter-4" className="hover:text-[#E09290] transition-colors">Office Space Assistance</a></li>
            </ul>
          </div>

          {/* Online Presence & Quick Links */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Online Presence
            </p>
            <ul className="space-y-2 text-xs text-[#F2EED8]/70">
              <li><a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-[#E09290] transition-colors">WhatsApp (Listed)</a></li>
              <li><a href={STUDIO_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E09290] transition-colors">Facebook (Listed)</a></li>
              <li><a href={STUDIO_INFO.address.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E09290] transition-colors">Google Maps (Listed)</a></li>
              <li><a href="#estimator" className="hover:text-[#E09290] transition-colors">Budget Finder</a></li>
              <li><a href={`tel:${STUDIO_INFO.phone}`} className="hover:text-[#E09290] transition-colors">Call {STUDIO_INFO.displayPhone}</a></li>
            </ul>
          </div>

          {/* Address & Hours */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Location &amp; Contact
            </p>
            <p className="text-xs text-[#F2EED8]/85 leading-relaxed">
              14th Avenue, Gaur City 2, <br />
              Ghaziabad, Uttar Pradesh – 201009, <br />
              India (Noida Extension Region)
            </p>
            <p className="text-[11px] text-[#E09290] pt-1 font-mono font-semibold">
              Open 24 Hours
            </p>
            <p className="text-xs text-[#F2EED8] font-semibold">
              <a href={`tel:${STUDIO_INFO.phone}`} className="hover:text-[#E09290] transition-colors">
                {STUDIO_INFO.displayPhone}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F2EED8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans">
          <p>© {new Date().getFullYear()} Bhardwaj Properties ({STUDIO_INFO.hindiName}). Real Estate Consultant · Gaur City 2, Ghaziabad.</p>

          <button
            onClick={scrollToTop}
            className="glass-button rounded-full px-4 py-2 flex items-center gap-1.5 text-[#F2EED8] transition-colors uppercase tracking-wider font-mono font-bold text-[10px]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
