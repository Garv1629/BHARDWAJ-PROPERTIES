import React from 'react';
import { Wallet, Search, Building2, KeyRound } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const stages = [
    {
      number: "01",
      title: "SHARE BUDGET",
      headline: "Tell us your exact requirement",
      description: "Call or WhatsApp +91 85068 67107 anytime—we are Open 24 Hours. Share whether you need a 1 BHK flat, a family apartment, or an office space, along with your monthly budget.",
      focus: "Budget-based brief & move-in timeline",
      icon: Wallet
    },
    {
      number: "02",
      title: "SHORTLIST",
      headline: "Curated Gaur City 2 matches",
      description: "We filter verified flats and commercial units across 14th Avenue, Gaur City 2, and Noida Extension—removing mismatched or overpriced options before you even step out.",
      focus: "Pre-screened flat & office options",
      icon: Search
    },
    {
      number: "03",
      title: "SITE VISITS",
      headline: "Guided tours around your clock",
      description: "Inspect shortlisted flats or offices in person with clear details on rent, society maintenance, parking, and landlord expectations—scheduled to fit your daily routine.",
      focus: "Accompanied visits in Gaur City 2",
      icon: Building2
    },
    {
      number: "04",
      title: "POSSESSION",
      headline: "Smooth agreement & key handover",
      description: "Once you finalize your space, we assist with fair rent negotiation, documentation coordination, and seamless key handover so you move in with complete peace of mind.",
      focus: "Transparent deal closure",
      icon: KeyRound
    }
  ];

  return (
    <section id="process" className="py-28 lg:py-36 px-6 lg:px-12 bg-[#FAF8EE] text-[#111111] border-t border-[#111111]/15 relative overflow-hidden">
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-20 lg:space-y-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#111111]/15">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E09290]" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#111111]/70 font-sans">
                Chapter 05 · How We Work
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#111111] font-normal leading-[1.05]">
              Search to <br />
              <span className="italic text-[#111111]/60">possession.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/80 font-light leading-relaxed font-sans">
              A clear, 4-step property search process built around your budget and available 24 hours a day across Gaur City 2 &amp; Noida Extension.
            </p>
          </div>

          <div className="text-xs text-[#111111]/60 font-mono self-start md:self-end">
            Open 24 Hours · Zero Time Wasted
          </div>
        </div>

        {/* Process Stage Cards */}
        <div className="relative">
          <div className="hidden lg:block absolute top-10 left-12 right-12 h-[1px] bg-[#111111]/15 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {stages.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.number}
                  className="bg-[#F2EED8] border border-[#111111]/10 p-8 space-y-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#E09290] font-bold">
                        Step {stage.number}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#FAF8EE] border border-[#111111]/15 flex items-center justify-center group-hover:border-[#E09290] group-hover:bg-[#E09290]/10 transition-colors">
                        <Icon className="w-4 h-4 text-[#111111] group-hover:text-[#E09290] transition-colors" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-serif text-3xl text-[#111111] tracking-wide">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-[#111111]/60 uppercase tracking-wider font-mono">
                        {stage.headline}
                      </p>
                    </div>

                    <p className="text-xs text-[#111111]/80 font-light leading-relaxed font-sans">
                      {stage.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#111111]/10 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#111111]/60 block font-mono">
                      Key Focus:
                    </span>
                    <p className="text-xs text-[#111111] font-semibold font-sans">
                      {stage.focus}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
