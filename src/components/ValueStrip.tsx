import React from 'react';
import { Award, Clock, MapPin, Briefcase } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export const ValueStrip: React.FC = () => {
  const credentials = [
    {
      icon: Award,
      title: `${STUDIO_INFO.rating.score} ★ Google Rating`,
      subtitle: `${STUDIO_INFO.rating.count} Verified Reviews`,
      detail: "Trusted by tenants, families & businesses across Gaur City 2"
    },
    {
      icon: Clock,
      title: "Open 24 Hours",
      subtitle: "Round-the-Clock Help",
      detail: `Call or WhatsApp ${STUDIO_INFO.displayPhone} anytime for urgent visits`
    },
    {
      icon: MapPin,
      title: "14th Avenue, Gaur City 2",
      subtitle: "Ghaziabad · UP 201009",
      detail: "Hyper-local expertise across Gaur City 2 & Noida Extension region"
    },
    {
      icon: Briefcase,
      title: "5 Core Services",
      subtitle: "Flats, 1 BHK & Offices",
      detail: "Residential rentals, budget-based search & commercial office assistance"
    }
  ];

  return (
    <section className="bg-[#E09290] border-y border-[#111111]/15 py-12 px-6 lg:px-12 text-[#111111] relative overflow-hidden">
      <div className="absolute inset-0 bg-grain-rose opacity-40 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#111111]/15">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <div
                key={cred.title}
                className={`flex flex-col justify-between space-y-3 ${idx !== 0 ? 'sm:pl-6 lg:pl-8' : ''} ${idx !== 0 ? 'pt-6 sm:pt-0' : ''}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[#111111]">
                      <Icon className="w-4 h-4 text-[#111111]" />
                      <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#111111] font-mono">
                        {cred.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#111111]/50">0{idx + 1}</span>
                  </div>
                  <p className="text-lg font-serif font-medium text-[#111111] leading-tight">
                    {cred.subtitle}
                  </p>
                </div>
                <p className="text-xs text-[#111111]/80 leading-relaxed font-sans">
                  {cred.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
