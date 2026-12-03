import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { STUDIO_INFO } from '../data/studioData';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUrl';

interface WhyEliteProps {
  onOpenConsultation: () => void;
}

export const WhyElite: React.FC<WhyEliteProps> = ({ onOpenConsultation }) => {
  const pillars = [
    {
      title: "14th Avenue Presence",
      tagline: "Local Gaur City 2 expertise.",
      description: "Based right at 14th Avenue, Gaur City 2, Ghaziabad (201009), we know every avenue, tower quality, ventilation layout, and prevailing rental rate firsthand."
    },
    {
      title: "Budget-Based Matching",
      tagline: "Options tailored to your wallet.",
      description: "We respect your stated budget from the first call. Only verified residential flats, 1 BHK units, and offices that genuinely match your budget make your shortlist."
    },
    {
      title: "Open 24 Hours",
      tagline: "Available whenever you move.",
      description: "Relocating late at night or planning early-morning site visits before work? Reach us 24/7 on +91 85068 67107 via call or WhatsApp."
    },
    {
      title: "4.8 ★ Client Trust",
      tagline: "202 Google Reviews & counting.",
      description: "Backed by a 4.8/5 rating across 202 reviews, with tenants and business owners consistently highlighting responsive, honest service from Piyush Bhardwaj."
    }
  ];

  return (
    <section className="py-28 lg:py-36 px-6 lg:px-12 bg-[#F2EED8] border-t border-[#111111]/15 text-[#111111]">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Why Bhardwaj Properties Grid */}
        <div className="space-y-16">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E09290]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#111111]/70 font-semibold font-sans">
                Chapter 06 · Why Bhardwaj Properties
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#111111] font-normal leading-[1.05]">
              Local insight. <br />
              <span className="italic font-serif text-[#111111]/60">Honest guidance.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/80 font-light leading-relaxed font-sans">
              Bhardwaj Properties ({STUDIO_INFO.hindiName}) combines 24-hour availability with hyper-local knowledge of 14th Avenue, Gaur City 2, and Noida Extension.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-8 bg-[#FAF8EE] border border-[#111111]/10 space-y-4 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#E09290] font-bold block">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#E09290] uppercase tracking-wider font-mono font-bold">
                    {pillar.tagline}
                  </p>
                  <p className="text-xs text-[#111111]/75 font-light leading-relaxed pt-2 font-sans">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#111111]/10 flex items-center gap-2 text-[11px] text-[#111111]/60 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E09290]" />
                  <span>Gaur City 2 Consultant Standard</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Bhardwaj Properties */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-16 border-t border-[#111111]/15">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#E09290] block font-mono font-bold">
                About {STUDIO_INFO.name} · {STUDIO_INFO.hindiName}
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] leading-tight">
                Your 24/7 partner in <br />
                <span className="italic font-serif text-[#111111]/60">Gaur City 2 &amp; Noida Extension.</span>
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#111111]/85 font-light leading-relaxed font-sans">
              As a dedicated Real Estate Consultant serving the Gaur City 2 and Noida Extension region, we assist professionals, families, and businesses with Residential Flat Rentals, 1 BHK Flat Rentals, Property Search Assistance, Budget-Based Property Assistance, and Office Space Assistance.
            </p>

            <p className="text-xs sm:text-sm text-[#111111]/65 leading-relaxed font-sans">
              Find us at <strong className="text-[#111111] font-semibold">{STUDIO_INFO.address.fullAddress}</strong>, active on WhatsApp, Facebook, and Google Maps, or call <strong className="text-[#111111] font-semibold">{STUDIO_INFO.displayPhone}</strong> anytime—Open 24 Hours.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button
                variant="secondary"
                size="md"
                onClick={onOpenConsultation}
                icon={<ArrowUpRight className="w-4 h-4" />}
              >
                Schedule Property Visit
              </Button>

              <Button
                variant="glass"
                size="md"
                href="#studio"
              >
                View Location &amp; Links
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-xl">
            <img
              src={getOptimizedImageUrl("https://images.unsplash.com/photo-1582407947304-fd86f028f716", 800)}
              srcSet={getImageSrcSet("https://images.unsplash.com/photo-1582407947304-fd86f028f716")}
              sizes="(max-width: 768px) 100vw, 600px"
              loading="lazy"
              decoding="async"
              alt="Bhardwaj Properties — 14th Avenue Gaur City 2 Real Estate Consultant"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#E09290] font-mono font-bold">
                  Real Estate Consultant
                </p>
                <p className="font-serif text-xl text-[#F2EED8]">
                  14th Avenue, Gaur City 2
                </p>
                <p className="text-xs text-[#F2EED8]/70 font-sans">
                  Ghaziabad, Uttar Pradesh – 201009 · Open 24 Hours
                </p>
              </div>

              <div className="glass-badge text-xs text-[#111111] px-4 py-1.5 font-mono font-bold rounded-full">
                {STUDIO_INFO.rating.score} ★ ({STUDIO_INFO.rating.count} Reviews)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
