import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUrl';

interface ServicesShowcaseProps {
  onOpenConsultationWithService: (serviceTitle: string) => void;
}

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({
  onOpenConsultationWithService
}) => {
  const [activeChapter, setActiveChapter] = useState(0);

  const residential = SERVICES_DATA[0];
  const oneBhk = SERVICES_DATA[1];
  const searchAssist = SERVICES_DATA[2];
  const budgetAssist = SERVICES_DATA[3];
  const officeAssist = SERVICES_DATA[4];

  return (
    <section id="services" className="bg-[#FAF8EE] text-[#111111] border-t border-[#111111]/15">
      {/* Header Scene */}
      <div className="py-24 lg:py-32 px-6 lg:px-12 bg-[#F2EED8] border-b border-[#111111]/15">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#E09290]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#111111]/70 font-semibold font-sans">
                CHAPTER 03 // FIVE CORE SERVICES
              </span>
              <span className="text-[#111111]/25">|</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#E09290] font-mono">
                REAL ESTATE CONSULTANT · OPEN 24 HOURS
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#111111] font-normal leading-[1.03]">
              Advisory <br />
              <span className="italic font-serif text-[#111111]/50">services.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/80 font-light leading-relaxed font-sans">
              Every property need is handled with local Gaur City 2 expertise. Explore our 5 dedicated services—from 1 BHK and family flat rentals to budget-based search and office spaces.
            </p>
          </div>

          {/* Chapter Quick Switcher */}
          <div className="flex flex-wrap gap-2 self-start md:self-end">
            {SERVICES_DATA.map((srv, idx) => (
              <button
                key={srv.id}
                onClick={() => {
                  setActiveChapter(idx);
                  const el = document.getElementById(`service-chapter-${idx}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all border rounded-full ${
                  activeChapter === idx
                    ? 'bg-[#E09290] text-[#111111] font-bold border-[#E09290] shadow-sm'
                    : 'bg-[#FAF8EE] text-[#111111]/60 hover:text-[#111111] border-[#111111]/15'
                }`}
              >
                0{idx + 1} · {srv.title.split(' ').slice(0, 2).join(' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 5 Service Chapters */}
      <div className="divide-y divide-[#111111]/15">
        {/* Service 01: Residential Flat Rentals */}
        <div id="service-chapter-0" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#FAF8EE]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="flex items-center justify-between border-b border-[#111111]/10 pb-4">
              <span className="font-mono text-xs text-[#E09290] font-bold tracking-[0.25em] uppercase">
                Service 01 · Residential Flat Rentals
              </span>
              <span className="text-xs text-[#111111]/60 uppercase tracking-widest font-mono">
                Gaur City 2 &amp; Noida Extension
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-xl group">
                <img
                  src={getOptimizedImageUrl(residential.imageUrl, 1000)}
                  srcSet={getImageSrcSet(residential.imageUrl)}
                  sizes="(max-width: 768px) 100vw, 800px"
                  alt={residential.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-xs font-mono text-[#F2EED8] tracking-wider uppercase px-4 py-2 bg-[#111111]/70 backdrop-blur-md border border-[#F2EED8]/20 rounded-full">
                  1 BHK, 2 BHK &amp; 3 BHK Residential Flats · Gaur City 2
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] leading-tight">
                  {residential.title}
                </h3>
                <p className="text-base text-[#111111]/70 italic font-serif">
                  "{residential.tagline}"
                </p>
                <p className="text-sm text-[#111111]/80 font-light leading-relaxed font-sans">
                  {residential.summary}
                </p>

                <div className="space-y-2 pt-2 border-t border-[#111111]/15">
                  <p className="text-xs uppercase tracking-wider text-[#111111]/60 font-mono">What You Get:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {residential.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#111111]/85 font-sans">
                        <span className="text-[#E09290] font-bold">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => onOpenConsultationWithService(residential.title)}
                    data-cursor="INQUIRE"
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  >
                    Find Residential Flats
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service 02: 1 BHK Flat Rentals (Dusty Rose Scene) */}
        <div id="service-chapter-1" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#E09290] text-[#111111]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="flex items-center justify-between border-b border-[#111111]/15 pb-4">
              <span className="font-mono text-xs text-[#111111] font-bold tracking-[0.25em] uppercase">
                Service 02 · 1 BHK Flat Rentals
              </span>
              <span className="text-xs text-[#111111]/75 uppercase tracking-widest font-mono font-semibold">
                14th Avenue, Gaur City 2 Specialists
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
                <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] leading-tight">
                  {oneBhk.title}
                </h3>
                <p className="text-base text-[#111111]/85 italic font-serif">
                  "{oneBhk.tagline}"
                </p>
                <p className="text-sm text-[#111111]/80 font-light leading-relaxed font-sans">
                  {oneBhk.summary}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#111111]/15">
                  {oneBhk.specs.map((spec, i) => (
                    <div key={i} className="p-3.5 bg-[#FAF8EE] border border-[#111111]/10 shadow-sm">
                      <p className="text-[10px] uppercase tracking-wider text-[#111111]/60 font-mono">{spec.label}</p>
                      <p className="text-xs text-[#111111] font-semibold mt-0.5 font-sans">{spec.value}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => onOpenConsultationWithService(oneBhk.title)}
                    data-cursor="INQUIRE"
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  >
                    Explore 1 BHK Options
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-xl group order-1 lg:order-2">
                <img
                  src={getOptimizedImageUrl(oneBhk.imageUrl, 1000)}
                  srcSet={getImageSrcSet(oneBhk.imageUrl)}
                  sizes="(max-width: 768px) 100vw, 800px"
                  alt={oneBhk.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-xs font-mono text-[#F2EED8] tracking-wider uppercase px-4 py-2 bg-[#111111]/70 backdrop-blur-md border border-[#F2EED8]/20 rounded-full">
                  1 BHK Flats · Ready Move-In · 14th Avenue &amp; Nearby
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service 03: Property Search Assistance */}
        <div id="service-chapter-2" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#FAF8EE]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="flex items-center justify-between border-b border-[#111111]/10 pb-4">
              <span className="font-mono text-xs text-[#E09290] font-bold tracking-[0.25em] uppercase">
                Service 03 · Property Search Assistance
              </span>
              <span className="text-xs text-[#111111]/60 uppercase tracking-widest font-mono">
                Shortlisting · Site Tours · Paperwork
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-xl group">
                <img
                  src={getOptimizedImageUrl(searchAssist.imageUrl, 1000)}
                  srcSet={getImageSrcSet(searchAssist.imageUrl)}
                  sizes="(max-width: 768px) 100vw, 800px"
                  alt={searchAssist.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-xs font-mono text-[#F2EED8] tracking-wider uppercase px-4 py-2 bg-[#111111]/70 backdrop-blur-md border border-[#F2EED8]/20 rounded-full">
                  End-to-End Property Search · Gaur City 2 &amp; Noida Extension
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] leading-tight">
                  {searchAssist.title}
                </h3>
                <p className="text-base text-[#111111]/70 italic font-serif">
                  "{searchAssist.tagline}"
                </p>
                <p className="text-sm text-[#111111]/80 font-light leading-relaxed font-sans">
                  {searchAssist.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#111111]/15">
                  {searchAssist.deliverables.map((item, i) => (
                    <div key={i} className="p-3 bg-[#F2EED8] border border-[#111111]/10 flex items-center gap-2 text-xs text-[#111111]/85 font-sans">
                      <span className="text-[#E09290] font-bold">✓</span>
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => onOpenConsultationWithService(searchAssist.title)}
                    data-cursor="INQUIRE"
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  >
                    Start Property Search
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service 04: Budget-Based Property Assistance */}
        <div id="service-chapter-3" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#F2EED8]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="flex items-center justify-between border-b border-[#111111]/15 pb-4">
              <span className="font-mono text-xs text-[#E09290] font-bold tracking-[0.25em] uppercase">
                Service 04 · Budget-Based Property Assistance
              </span>
              <span className="text-xs text-[#111111]/60 uppercase tracking-widest font-mono">
                Transparent Rent &amp; Maintenance
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] leading-tight">
                  {budgetAssist.title}
                </h3>
                <p className="text-base text-[#111111]/70 italic font-serif">
                  "{budgetAssist.tagline}"
                </p>
                <p className="text-sm text-[#111111]/80 font-light leading-relaxed font-sans">
                  {budgetAssist.summary}
                </p>

                <div className="space-y-2 pt-2 border-t border-[#111111]/15">
                  <p className="text-xs uppercase tracking-wider text-[#111111]/60 font-mono">Budget Safeguards:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {budgetAssist.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#111111]/85 font-sans">
                        <span className="text-[#E09290] font-bold">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => onOpenConsultationWithService(budgetAssist.title)}
                    data-cursor="BUDGET"
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  >
                    Match My Budget
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 relative aspect-[16/11] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-xl group">
                <img
                  src={getOptimizedImageUrl(budgetAssist.imageUrl, 1000)}
                  srcSet={getImageSrcSet(budgetAssist.imageUrl)}
                  sizes="(max-width: 768px) 100vw, 800px"
                  alt={budgetAssist.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-xs font-mono text-[#F2EED8] tracking-wider uppercase px-4 py-2 bg-[#111111]/70 backdrop-blur-md border border-[#F2EED8]/20 rounded-full">
                  Zero Budget Creep · Tailored Gaur City 2 Options
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service 05: Office Space Assistance */}
        <div id="service-chapter-4" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#FAF8EE]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="flex items-center justify-between border-b border-[#111111]/10 pb-4">
              <span className="font-mono text-xs text-[#E09290] font-bold tracking-[0.25em] uppercase">
                Service 05 · Office Space Assistance
              </span>
              <span className="text-xs text-[#111111]/60 uppercase tracking-widest font-mono">
                Offices · Studios · Retail Suites
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-xl group">
                <img
                  src={getOptimizedImageUrl(officeAssist.imageUrl, 1000)}
                  srcSet={getImageSrcSet(officeAssist.imageUrl)}
                  sizes="(max-width: 768px) 100vw, 800px"
                  alt={officeAssist.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-xs font-mono text-[#F2EED8] tracking-wider uppercase px-4 py-2 bg-[#111111]/70 backdrop-blur-md border border-[#F2EED8]/20 rounded-full">
                  Commercial Workspaces · Gaur City 2 &amp; Noida Extension
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] leading-tight">
                  {officeAssist.title}
                </h3>
                <p className="text-base text-[#111111]/70 italic font-serif">
                  "{officeAssist.tagline}"
                </p>
                <p className="text-sm text-[#111111]/80 font-light leading-relaxed font-sans">
                  {officeAssist.summary}
                </p>

                <div className="space-y-2 pt-2 border-t border-[#111111]/15">
                  <p className="text-xs uppercase tracking-wider text-[#111111]/60 font-mono">Commercial Coverage:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {officeAssist.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#111111]/85 font-sans">
                        <span className="text-[#E09290] font-bold">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => onOpenConsultationWithService(officeAssist.title)}
                    data-cursor="OFFICE"
                    icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                  >
                    Find Office Space
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
