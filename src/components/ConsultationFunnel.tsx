import React, { useState, useEffect } from 'react';
import { X, ArrowRight, ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { STUDIO_INFO, getWhatsAppUrl } from '../data/studioData';
import { Button } from './Button';

interface ConsultationFunnelProps {
  isOpen: boolean;
  onClose: () => void;
  initialStep?: number;
  initialContext?: string;
}

export const ConsultationFunnel: React.FC<ConsultationFunnelProps> = ({
  isOpen,
  onClose,
  initialStep = 1,
  initialContext = ""
}) => {
  const [step, setStep] = useState<number>(initialStep);
  const [propertyType, setPropertyType] = useState<string>('1 BHK Flat');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Residential Flat Rentals']);
  const [timeline, setTimeline] = useState<string>('Immediate Move-In');
  const [consultationMode, setConsultationMode] = useState<string>('In-Person Site Visit (Gaur City 2)');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    budget: '',
    locality: '14th Avenue, Gaur City 2',
    notes: initialContext || ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== service));
      }
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const whatsappInquiryUrl = getWhatsAppUrl(
    `Hello Bhardwaj Properties! I need property assistance in ${formData.locality || 'Gaur City 2, Noida Extension'}.
Property Type: ${propertyType}
Service Needed: ${selectedServices.join(', ')}
Budget: ${formData.budget || 'Flexible'}
Move-in / Timeline: ${timeline}
Preferred Mode: ${consultationMode}
Client: ${formData.name || 'Client'} (${formData.phone || 'Phone pending'})${formData.notes ? `\nNotes: ${formData.notes}` : ''}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#FAF8EE] border border-[#111111]/15 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-y-auto max-h-[92vh] text-[#111111]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full glass-button-light text-[#111111]/70 hover:text-[#111111] transition-colors"
          aria-label="Close Consultation Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#111111]/60 uppercase tracking-[0.25em] font-mono font-bold">
                <span className="text-[#E09290]">Bhardwaj Properties · {STUDIO_INFO.hindiName}</span>
                <span className="glass-badge rounded-full px-3 py-0.5 text-[10px]">Step {step} of 4</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#111111]">
                Tell us what you are looking for.
              </h3>
              <p className="text-xs text-[#111111]/65 font-sans">
                14th Avenue, Gaur City 2, Ghaziabad, UP – 201009 · Open 24 Hours · {STUDIO_INFO.displayPhone}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i <= step ? 'bg-[#E09290]' : 'bg-[#111111]/10'
                  }`}
                />
              ))}
            </div>

            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#E09290] font-mono font-bold">
                    Step 01
                  </span>
                  <h4 className="font-serif text-2xl text-[#111111]">
                    What type of property do you need?
                  </h4>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    '1 BHK Flat',
                    '2 BHK Flat',
                    '3 BHK Flat',
                    'Studio / Bachelor Flat',
                    'Commercial Office Space',
                    'Budget-Based Search'
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPropertyType(type)}
                      className={`p-4 rounded-xl text-left border transition-all text-xs uppercase tracking-wider font-sans ${
                        propertyType === type
                          ? 'bg-[#E09290] text-[#111111] font-bold border-[#E09290] shadow-sm'
                          : 'bg-[#F2EED8] text-[#111111]/70 border-[#111111]/10 hover:border-[#111111]/30'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="pt-4 flex justify-end">
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setStep(2)}
                    className="shadow-md"
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    Next: Select Service
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#E09290] font-mono font-bold">
                    Step 02
                  </span>
                  <h4 className="font-serif text-2xl text-[#111111]">
                    Which assistance do you require?
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Residential Flat Rentals',
                    '1 BHK Flat Rentals',
                    'Property Search Assistance',
                    'Budget-Based Property Assistance',
                    'Office Space Assistance',
                    'Same-Day Site Visit'
                  ].map((service) => {
                    const isSelected = selectedServices.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={`p-3.5 rounded-xl text-left border transition-all text-xs flex items-center justify-between font-sans ${
                          isSelected
                            ? 'bg-[#F2EED8] text-[#111111] border-[#E09290] font-medium shadow-sm'
                            : 'bg-[#FAF8EE] text-[#111111]/60 border-[#111111]/10 hover:text-[#111111]'
                        }`}
                      >
                        <span>{service}</span>
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                            isSelected
                              ? 'bg-[#E09290] text-[#111111] font-bold'
                              : 'border border-[#111111]/20 text-transparent'
                          }`}
                        >
                          ✓
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <Button
                    variant="glass"
                    size="sm"
                    onClick={() => setStep(1)}
                    icon={<ArrowLeft className="w-3.5 h-3.5" />}
                    iconPosition="left"
                  >
                    Back
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setStep(3)}
                    className="shadow-md"
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    Next: Move-In Timeline
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#E09290] font-mono font-bold">
                    Step 03
                  </span>
                  <h4 className="font-serif text-2xl text-[#111111]">
                    Move-In Timeline &amp; Visit Preference
                  </h4>
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] uppercase tracking-wider text-[#111111]/60 block font-mono">
                    When do you plan to shift / start?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      'Immediate Move-In',
                      'Within 15–30 Days',
                      'Exploring Options (1+ Month)'
                    ].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTimeline(t)}
                        className={`p-3 rounded-xl text-left border text-xs font-sans transition-all ${
                          timeline === t
                            ? 'bg-[#E09290] text-[#111111] border-[#E09290] font-bold shadow-sm'
                            : 'bg-[#F2EED8] text-[#111111]/70 border-[#111111]/10 hover:text-[#111111]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <label className="text-[11px] uppercase tracking-wider text-[#111111]/60 block font-mono">
                    Preferred Assistance Mode
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      'In-Person Site Visit (Gaur City 2)',
                      'Shortlist Photos & Videos on WhatsApp',
                      'Office Consultation at 14th Avenue'
                    ].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setConsultationMode(m)}
                        className={`p-3 rounded-xl text-left border text-xs font-sans transition-all ${
                          consultationMode === m
                            ? 'bg-[#E09290] text-[#111111] border-[#E09290] font-bold shadow-sm'
                            : 'bg-[#F2EED8] text-[#111111]/70 border-[#111111]/10 hover:text-[#111111]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <Button
                    variant="glass"
                    size="sm"
                    onClick={() => setStep(2)}
                    icon={<ArrowLeft className="w-3.5 h-3.5" />}
                    iconPosition="left"
                  >
                    Back
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setStep(4)}
                    className="shadow-md"
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    Next: Contact Details
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-200">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#E09290] font-mono font-bold">
                    Step 04
                  </span>
                  <h4 className="font-serif text-2xl text-[#111111]">
                    Your Budget &amp; Contact Details
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-[#111111]/60 font-mono">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full p-3.5 rounded-xl bg-[#FAF8EE] border border-[#111111]/20 text-[#111111] text-xs focus:border-[#E09290] outline-none font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-[#111111]/60 font-mono">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full p-3.5 rounded-xl bg-[#FAF8EE] border border-[#111111]/20 text-[#111111] text-xs focus:border-[#E09290] outline-none font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-[#111111]/60 font-mono">
                      Preferred Area / Avenue *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.locality}
                      onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                      placeholder="e.g. 14th Avenue, Gaur City 2"
                      className="w-full p-3.5 rounded-xl bg-[#FAF8EE] border border-[#111111]/20 text-[#111111] text-xs focus:border-[#E09290] outline-none font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-[#111111]/60 font-mono">
                      Monthly Budget (₹)
                    </label>
                    <input
                      type="text"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      placeholder="e.g. ₹12,000 – ₹18,000/month"
                      className="w-full p-3.5 rounded-xl bg-[#FAF8EE] border border-[#111111]/20 text-[#111111] text-xs focus:border-[#E09290] outline-none font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-[#111111]/60 font-mono">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Semi-furnished, family / bachelor, near park, ground/higher floor, etc."
                    className="w-full p-3.5 rounded-xl bg-[#FAF8EE] border border-[#111111]/20 text-[#111111] text-xs focus:border-[#E09290] outline-none resize-none font-sans"
                  />
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <Button
                    variant="glass"
                    size="sm"
                    onClick={() => setStep(3)}
                    icon={<ArrowLeft className="w-3.5 h-3.5" />}
                    iconPosition="left"
                  >
                    Back
                  </Button>

                  <Button
                    variant="primary"
                    size="md"
                    type="submit"
                    className="shadow-md"
                  >
                    Request Property Shortlist →
                  </Button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="py-8 space-y-6 text-center animate-in zoom-in-95 duration-300">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#E09290]/20 flex items-center justify-center text-[#E09290]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#E09290] font-mono font-bold">
                Property Request Ready
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#111111]">
                Thank you, {formData.name || 'Client'}.
              </h3>
              <p className="text-sm text-[#111111]/70 max-w-md mx-auto font-sans">
                Send your brief straight to Bhardwaj Properties on WhatsApp ({STUDIO_INFO.displayPhone}) for immediate 24-hour assistance in Gaur City 2.
              </p>
            </div>

            <div className="p-5 bg-[#F2EED8] border border-[#111111]/15 rounded-2xl max-w-md mx-auto text-xs text-left space-y-2 font-sans">
              <div className="flex justify-between text-[#111111]/60">
                <span>Property</span>
                <span className="text-[#111111] font-semibold">{propertyType} ({formData.locality})</span>
              </div>
              <div className="flex justify-between text-[#111111]/60">
                <span>Service</span>
                <span className="text-[#111111] font-semibold">{selectedServices.slice(0, 2).join(', ')}</span>
              </div>
              <div className="flex justify-between text-[#111111]/60">
                <span>Mode</span>
                <span className="text-[#111111] font-semibold">{consultationMode}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                variant="glass"
                size="md"
                href={whatsappInquiryUrl}
                target="_blank"
                className="w-full sm:w-auto font-semibold"
                icon={<MessageCircle className="w-4 h-4 text-[#E09290]" />}
                iconPosition="left"
              >
                Send Instantly on WhatsApp
              </Button>

              <Button
                variant="secondary"
                size="md"
                onClick={onClose}
                className="w-full sm:w-auto"
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
