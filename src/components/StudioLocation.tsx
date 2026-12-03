import React from 'react';
import { STUDIO_INFO, getWhatsAppUrl } from '../data/studioData';
import { MapPin, Navigation, Clock, Phone, MessageCircle, Globe, Star, UserCheck } from 'lucide-react';
import { Button } from './Button';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUrl';

interface StudioLocationProps {
  onOpenConsultation: () => void;
}

export const StudioLocation: React.FC<StudioLocationProps> = ({ onOpenConsultation }) => {
  return (
    <section id="studio" className="py-28 lg:py-36 px-6 lg:px-12 bg-[#FAF8EE] border-t border-[#111111]/15 text-[#111111]">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E09290]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#111111]/70 font-semibold font-sans">
              Chapter 09 · Office Location &amp; Online Presence
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#111111] font-normal leading-[1.05]">
            Visit or reach us 24/7.
          </h2>
          <p className="text-base sm:text-lg text-[#111111]/80 font-light leading-relaxed font-sans">
            Connect with Bhardwaj Properties ({STUDIO_INFO.hindiName}) at 14th Avenue, Gaur City 2, Ghaziabad, or reach out anytime on phone, WhatsApp, Facebook, and Google Maps.
          </p>
        </div>

        {/* Location Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Address & Contact Card */}
          <div className="lg:col-span-5 bg-[#F2EED8] border border-[#111111]/15 p-8 sm:p-10 flex flex-col justify-between space-y-8 shadow-sm">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#111111]/15">
                <div>
                  <span className="font-serif text-2xl sm:text-3xl text-[#111111] block">
                    {STUDIO_INFO.name}
                  </span>
                  <span className="text-xs text-[#575249] font-sans">
                    {STUDIO_INFO.hindiName} · {STUDIO_INFO.category}
                  </span>
                </div>
                <span className="text-xs uppercase tracking-wider text-[#E09290] font-mono font-bold shrink-0">
                  Gaur City 2
                </span>
              </div>

              <div className="space-y-4 text-xs text-[#111111]/85 font-sans">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E09290] mt-0.5 shrink-0" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#111111] text-sm">
                      {STUDIO_INFO.address.line1}
                    </p>
                    <p>{STUDIO_INFO.address.city}, {STUDIO_INFO.address.state} – {STUDIO_INFO.address.pincode}</p>
                    <p>{STUDIO_INFO.address.country} ({STUDIO_INFO.address.line2})</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#111111]/10">
                  <Phone className="w-4 h-4 text-[#E09290] mt-0.5 shrink-0" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-[#111111]">Contact Number</p>
                    <a
                      href={`tel:${STUDIO_INFO.phone}`}
                      className="text-[#111111] font-mono font-semibold hover:text-[#E09290] transition-colors"
                    >
                      {STUDIO_INFO.displayPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#111111]/10">
                  <Clock className="w-4 h-4 text-[#E09290] mt-0.5 shrink-0" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-[#111111]">Operating Hours</p>
                    <p className="text-[#111111]/70">{STUDIO_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#111111]/10">
                  <Star className="w-4 h-4 text-[#E09290] mt-0.5 shrink-0" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-[#111111]">Google Rating</p>
                    <p className="text-[#111111]/70">
                      {STUDIO_INFO.rating.score} / 5 ({STUDIO_INFO.rating.count} Google Reviews)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#111111]/10">
                  <UserCheck className="w-4 h-4 text-[#E09290] mt-0.5 shrink-0" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-[#111111]">Business Contact</p>
                    <p className="text-[#111111]/70">
                      Piyush Bhardwaj (frequently cited in client reviews; ownership not independently verified)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-[#111111]/15">
              <Button
                variant="secondary"
                size="md"
                fullWidth
                href={STUDIO_INFO.address.googleMapsUrl}
                target="_blank"
                className="shadow-md"
                icon={<Navigation className="w-4 h-4" />}
                iconPosition="left"
              >
                Open in Google Maps
              </Button>

              <Button
                variant="glass"
                size="md"
                fullWidth
                onClick={onOpenConsultation}
                className="font-semibold text-center"
              >
                Schedule Property Visit
              </Button>
            </div>
          </div>

          {/* Map Visual & Online Presence */}
          <div className="lg:col-span-7 bg-[#F2EED8] border border-[#111111]/15 p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden shadow-sm">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[#E09290] font-mono font-bold">
                  Gaur City 2 · Noida Extension Region
                </span>
                <span className="text-xs text-[#111111]/60 font-mono">
                  PIN 201009 · Open 24 Hours
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111] border border-[#111111]/10">
                <img
                  src={getOptimizedImageUrl("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab", 800)}
                  srcSet={getImageSrcSet("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab")}
                  sizes="(max-width: 768px) 100vw, 700px"
                  loading="lazy"
                  decoding="async"
                  alt="14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh 201009"
                  className="w-full h-full object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-[#111111]/45" />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#E09290] text-[#111111] flex items-center justify-center shadow-xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="glass-panel px-5 py-2.5 rounded-full shadow-lg">
                    <p className="font-serif text-lg text-[#111111] font-medium">
                      Bhardwaj Properties · {STUDIO_INFO.hindiName}
                    </p>
                    <p className="text-[11px] text-[#111111]/70 uppercase tracking-wider font-mono">
                      14th Avenue · Gaur City 2 · Ghaziabad, UP 201009
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Online Presence Strip */}
            <div className="space-y-3 pt-2 border-t border-[#111111]/10">
              <p className="text-[11px] uppercase tracking-wider text-[#111111]/60 font-mono">
                Verified Online Presence:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#FAF8EE] border border-[#111111]/10 hover:border-[#E09290] transition-colors flex items-center gap-2.5 text-xs font-sans"
                >
                  <MessageCircle className="w-4 h-4 text-[#E09290] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">WhatsApp</p>
                    <p className="text-[10px] text-[#111111]/65 font-mono">Listed · Active 24/7</p>
                  </div>
                </a>

                <a
                  href={STUDIO_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#FAF8EE] border border-[#111111]/10 hover:border-[#E09290] transition-colors flex items-center gap-2.5 text-xs font-sans"
                >
                  <Globe className="w-4 h-4 text-[#E09290] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">Facebook</p>
                    <p className="text-[10px] text-[#111111]/65 font-mono">Listed · Directory</p>
                  </div>
                </a>

                <a
                  href={STUDIO_INFO.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#FAF8EE] border border-[#111111]/10 hover:border-[#E09290] transition-colors flex items-center gap-2.5 text-xs font-sans"
                >
                  <MapPin className="w-4 h-4 text-[#E09290] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">Google Maps</p>
                    <p className="text-[10px] text-[#111111]/65 font-mono">4.8 ★ (202 Reviews)</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Service Coverage Badges */}
            <div className="space-y-2 pt-2 border-t border-[#111111]/10">
              <p className="text-[11px] uppercase tracking-wider text-[#111111]/60 font-mono">
                Primary Property Coverage:
              </p>
              <div className="flex flex-wrap gap-2">
                {STUDIO_INFO.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="text-xs text-[#111111] bg-[#FAF8EE] border border-[#111111]/10 px-3 py-1 rounded-full font-sans"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
