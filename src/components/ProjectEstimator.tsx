import React, { useState } from 'react';
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { getWhatsAppUrl } from '../data/studioData';
import { Button } from './Button';

interface ProjectEstimatorProps {
  onOpenConsultationWithEstimate: (estimateSummary: string) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  onOpenConsultationWithEstimate
}) => {
  const [propertyType, setPropertyType] = useState<'1bhk' | '2bhk' | '3bhk' | 'office'>('1bhk');
  const [monthlyBudget, setMonthlyBudget] = useState<number>(15000);
  const [preferences, setPreferences] = useState<{
    semiFurnished: boolean;
    fullyFurnished: boolean;
    avenue14: boolean;
    parking: boolean;
    immediateMoveIn: boolean;
    bachelorFriendly: boolean;
  }>({
    semiFurnished: true,
    fullyFurnished: false,
    avenue14: true,
    parking: true,
    immediateMoveIn: true,
    bachelorFriendly: false
  });
  const [zone, setZone] = useState<'avenue14' | 'gaurcity2' | 'noidaext'>('avenue14');

  const handlePropertyChange = (type: '1bhk' | '2bhk' | '3bhk' | 'office') => {
    setPropertyType(type);
    if (type === '1bhk') setMonthlyBudget(14000);
    if (type === '2bhk') setMonthlyBudget(20000);
    if (type === '3bhk') setMonthlyBudget(26000);
    if (type === 'office') setMonthlyBudget(25000);
  };

  const propertyLabels = {
    '1bhk': '1 BHK Flat Rental',
    '2bhk': '2 BHK Residential Flat',
    '3bhk': '3 BHK Residential Flat',
    'office': 'Commercial Office Space'
  };

  const zoneLabels = {
    'avenue14': '14th Avenue, Gaur City 2',
    'gaurcity2': 'Gaur City 2 (All Avenues)',
    'noidaext': 'Noida Extension Region'
  };

  const lowRange = Math.max(7000, Math.round((monthlyBudget * 0.9) / 500) * 500);
  const highRange = Math.round((monthlyBudget * 1.1) / 500) * 500;

  const activePreferences = [
    preferences.semiFurnished && 'Semi-Furnished',
    preferences.fullyFurnished && 'Fully Furnished',
    preferences.avenue14 && '14th Avenue / Prime Tower',
    preferences.parking && 'Covered / Visitor Parking',
    preferences.immediateMoveIn && 'Immediate Move-In',
    preferences.bachelorFriendly && 'Bachelor / Professional Friendly'
  ].filter(Boolean) as string[];

  const estimateSummaryText = `${propertyLabels[propertyType]} in ${zoneLabels[zone]} · Target Budget: ₹${lowRange.toLocaleString('en-IN')} – ₹${highRange.toLocaleString('en-IN')}/mo · Preferences: ${activePreferences.join(', ') || 'Flexible'}`;

  const whatsappMessage = `Hello Bhardwaj Properties, I used your Budget-Based Property Finder:\n• Property: ${propertyLabels[propertyType]}\n• Location: ${zoneLabels[zone]}\n• Budget Range: ₹${lowRange.toLocaleString('en-IN')} – ₹${highRange.toLocaleString('en-IN')}/month\n• Preferences: ${activePreferences.join(', ') || 'Standard options'}\nPlease share available properties.`;

  return (
    <section id="estimator" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#F2EED8] border-t border-[#111111]/15 text-[#111111]">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#111111]/15">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E09290]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#111111]/70 font-semibold font-sans">
                Chapter 07 · Budget-Based Property Assistance
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#111111] font-normal leading-[1.05]">
              Match your <br />
              <span className="italic text-[#111111]/60">property budget.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#111111]/80 font-light font-sans">
              Select your flat or office type, target monthly budget, and preferences in Gaur City 2 &amp; Noida Extension to send an exact shortlist request.
            </p>
          </div>

          <div className="text-xs text-[#111111]/60 self-start md:self-end font-mono">
            Open 24 Hours · Budget-First Shortlisting
          </div>
        </div>

        {/* Budget Matcher Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-[#FAF8EE] border border-[#111111]/10 p-6 sm:p-10 lg:p-12 shadow-sm">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Property Type */}
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-[0.2em] text-[#E09290] block font-mono font-bold">
                01 · Select Space Requirement
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['1bhk', '2bhk', '3bhk', 'office'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => handlePropertyChange(type)}
                    className={`py-3 px-3 text-xs uppercase tracking-wider transition-all border font-sans rounded-full ${
                      propertyType === type
                        ? 'bg-[#E09290] text-[#111111] font-bold border-[#E09290] shadow-sm'
                        : 'bg-[#F2EED8] text-[#111111]/70 border-[#111111]/10 hover:border-[#111111]/30'
                    }`}
                  >
                    {type === '1bhk' && '1 BHK Flat'}
                    {type === '2bhk' && '2 BHK Flat'}
                    {type === '3bhk' && '3 BHK Flat'}
                    {type === 'office' && 'Office Space'}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Monthly Budget Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.2em] text-[#E09290] font-mono font-bold">
                  02 · Target Monthly Rent / Budget
                </span>
                <span className="font-mono text-sm text-[#111111] font-bold">
                  ₹{monthlyBudget.toLocaleString('en-IN')} / mo
                </span>
              </div>
              <input
                type="range"
                min={8000}
                max={60000}
                step={1000}
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                className="w-full accent-[#E09290] bg-[#F2EED8] h-2 cursor-pointer rounded-full"
              />
              <div className="flex justify-between text-[11px] text-[#111111]/60 font-mono">
                <span>₹8,000</span>
                <span>₹30,000</span>
                <span>₹60,000+</span>
              </div>
            </div>

            {/* Step 3: Preferences Checklist */}
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-[0.2em] text-[#E09290] block font-mono font-bold">
                03 · Property Preferences
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { key: 'semiFurnished', label: 'Semi-Furnished (Wardrobes & Kitchen)' },
                  { key: 'fullyFurnished', label: 'Fully Furnished (AC, Bed & Appliances)' },
                  { key: 'avenue14', label: '14th Avenue / Park-Facing Tower' },
                  { key: 'parking', label: 'Covered / Visitor Parking Access' },
                  { key: 'immediateMoveIn', label: 'Immediate Move-In Ready' },
                  { key: 'bachelorFriendly', label: 'Working Professionals / Bachelors Allowed' }
                ].map((item) => {
                  const isChecked = preferences[item.key as keyof typeof preferences];
                  return (
                    <button
                      key={item.key}
                      onClick={() =>
                        setPreferences((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key as keyof typeof preferences]
                        }))
                      }
                      className={`p-3.5 text-left text-xs flex items-center justify-between border transition-all font-sans rounded-2xl ${
                        isChecked
                          ? 'bg-[#F2EED8] border-[#E09290] text-[#111111] font-medium shadow-sm'
                          : 'bg-[#FAF8EE] border-[#111111]/10 text-[#111111]/60 hover:text-[#111111]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center border text-[10px] shrink-0 ${
                          isChecked
                            ? 'bg-[#E09290] border-[#E09290] text-[#111111] font-bold'
                            : 'border-[#111111]/20 text-transparent'
                        }`}
                      >
                        ✓
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Location Zone */}
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-[0.2em] text-[#E09290] block font-mono font-bold">
                04 · Preferred Location Zone
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'avenue14', title: '14th Avenue', desc: 'Gaur City 2 core towers' },
                  { id: 'gaurcity2', title: 'Gaur City 2', desc: 'All avenues & commercial hubs' },
                  { id: 'noidaext', title: 'Noida Extension', desc: 'Nearby Greater Noida West sectors' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setZone(tier.id as any)}
                    className={`p-4 text-left border transition-all rounded-2xl ${
                      zone === tier.id
                        ? 'bg-[#E09290] text-[#111111] border-[#E09290] shadow-sm'
                        : 'bg-[#F2EED8] text-[#111111]/70 border-[#111111]/10 hover:border-[#111111]/30'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-wider font-bold font-sans">
                      {tier.title}
                    </p>
                    <p className="text-[10px] mt-1 text-[#111111]/70 font-sans">
                      {tier.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-[#F2EED8] border border-[#111111]/15 p-6 sm:p-8 flex flex-col justify-between space-y-8 shadow-sm">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#111111]/15">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#E09290] font-mono font-bold">
                  Curated Match Brief
                </span>
                <span className="text-xs text-[#111111]/60 font-mono">
                  {propertyLabels[propertyType]}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-[#111111]/60 uppercase tracking-wider font-mono">
                  Target Monthly Budget Bracket
                </p>
                <div className="font-serif text-3xl sm:text-4xl text-[#111111]">
                  ₹{lowRange.toLocaleString('en-IN')} – ₹{highRange.toLocaleString('en-IN')}{' '}
                  <span className="text-lg font-sans font-light text-[#E09290]">/ month</span>
                </div>
                <p className="text-xs text-[#111111]/60 font-sans">
                  *We shortlist verified flats and office spaces strictly within this range in {zoneLabels[zone]}.
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#111111]/15">
                <p className="text-xs uppercase tracking-wider text-[#111111]/60 font-mono">
                  Selected Filters:
                </p>
                <div className="space-y-1.5">
                  {activePreferences.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#111111]/85 font-sans">
                      <span className="text-[#E09290] font-bold">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                  {activePreferences.length > 4 && (
                    <p className="text-xs text-[#111111]/60 font-mono">
                      + {activePreferences.length - 4} more filters
                    </p>
                  )}
                </div>
              </div>

              <div className="p-3.5 bg-[#FAF8EE] border border-[#111111]/10 space-y-1 text-xs shadow-sm">
                <div className="flex items-center gap-2 text-[#111111]">
                  <ShieldCheck className="w-4 h-4 text-[#E09290]" />
                  <span className="font-semibold font-sans">24-Hour Property Search Assistance</span>
                </div>
                <p className="text-[11px] text-[#111111]/70 pl-6 font-sans">
                  Rated 4.8 / 5 across 202 Google Reviews in Gaur City 2.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#111111]/15">
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={() => onOpenConsultationWithEstimate(estimateSummaryText)}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Book Guided Site Visits
              </Button>

              <Button
                variant="glass"
                size="md"
                fullWidth
                href={getWhatsAppUrl(whatsappMessage)}
                target="_blank"
                className="font-semibold text-center"
                icon={<MessageCircle className="w-4 h-4 text-[#E09290]" />}
                iconPosition="left"
              >
                Send Budget to WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
