export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  specs: { label: string; value: string }[];
  imageUrl: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "residential-flat-rentals",
    number: "01",
    title: "Residential Flat Rentals",
    tagline: "Verified family & bachelor flats across Gaur City 2 & Noida Extension.",
    summary: "Complete residential rental consultancy for 1 BHK, 2 BHK, and 3 BHK apartments across 14th Avenue, Gaur City 2, and Noida Extension. We match you with clean, well-maintained homes inside secure gated societies with transparent terms and fast move-in.",
    deliverables: [
      "Verified 1 BHK, 2 BHK & 3 BHK flats in Gaur City 2 & Noida Extension",
      "Unfurnished, semi-furnished, and fully furnished residential options",
      "Direct landlord coordination, fair rent benchmarking & lease clarity",
      "Accompanied site visits scheduled at your convenience — Open 24 Hours"
    ],
    specs: [
      { label: "Coverage", value: "14th Avenue · Gaur City 2 · Noida Ext." },
      { label: "Availability", value: "Open 24 Hours / 7 Days" },
      { label: "Client Rating", value: "4.8 ★ (202 Google Reviews)" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "one-bhk-flat-rentals",
    number: "02",
    title: "1 BHK Flat Rentals",
    tagline: "Dedicated 1 BHK specialists in 14th Avenue & Gaur City 2.",
    summary: "1 BHK flats move fast in Gaur City 2. We maintain an up-to-date inventory of compact, airy 1 BHK apartments ideal for IT professionals, couples, and solo residents seeking gated security, balcony views, and easy commute access.",
    deliverables: [
      "Immediate-possession 1 BHK flats in 14th Avenue & nearby avenues",
      "Bachelor-friendly and family-friendly tower options clearly filtered",
      "Wardrobe, kitchen cabinet & appliance-ready units verified in person",
      "Quick shortlisting via WhatsApp (+91 85068 67107) before you travel"
    ],
    specs: [
      { label: "Unit Focus", value: "1 BHK & Studio Apartments" },
      { label: "Ideal For", value: "Professionals, Couples & Solo Living" },
      { label: "Turnaround", value: "Same-Day Viewing & Shortlist" },
      { label: "Location", value: "14th Avenue, Gaur City 2 & Nearby" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "property-search-assistance",
    number: "03",
    title: "Property Search Assistance",
    tagline: "Guided end-to-end search from first call to key handover.",
    summary: "Skip endless unverified listings and mismatched visits. Our Property Search Assistance filters apartments and commercial units by floor preference, sunlight, society rules, proximity to schools or transit, and move-in date.",
    deliverables: [
      "Requirement discovery call or 24/7 WhatsApp brief intake",
      "Pre-screened shortlist so every site visit matches your criteria",
      "Guided tours across 14th Avenue, Gaur City 2 & Noida Extension",
      "Support through negotiation, police verification & rent agreement"
    ],
    specs: [
      { label: "Approach", value: "Personalized 1-on-1 Search" },
      { label: "Support", value: "24-Hour Phone & WhatsApp Help" },
      { label: "Documentation", value: "Smooth Agreement Coordination" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "budget-based-property-assistance",
    number: "04",
    title: "Budget-Based Property Assistance",
    tagline: "Smart property options tailored strictly to your budget.",
    summary: "Every rupee counts when choosing a home or workspace. We specialize in Budget-Based Property Assistance—evaluating rent, society maintenance charges, and furnishing value so you secure the best address within your exact comfort zone.",
    deliverables: [
      "Strict adherence to your monthly rent or investment budget cap",
      "Clear breakdown of rent, security deposit & maintenance fees",
      "High-value alternatives across nearby avenues & sectors",
      "Zero pressure upselling—honest local market advice"
    ],
    specs: [
      { label: "Budget Focus", value: "100% Matched to Your Cap" },
      { label: "Transparency", value: "Clear Rent & Maintenance Info" },
      { label: "Trust Score", value: "4.8 / 5 Rated Local Consultant" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "office-space-assistance",
    number: "05",
    title: "Office Space Assistance",
    tagline: "Commercial offices, workspaces & retail units across Noida Extension.",
    summary: "Looking to launch or expand a business in Ghaziabad / Noida Extension? We assist founders, consultants, clinics, and retail operators in finding accessible, high-visibility office spaces with parking, power backup, and commercial lease readiness.",
    deliverables: [
      "Furnished plug-and-play cabins & bare-shell commercial offices",
      "High-visibility shops and commercial suites near Gaur City 2",
      "Parking, lift access & commercial power backup verification",
      "Budget-aligned commercial lease terms for startups & SMEs"
    ],
    specs: [
      { label: "Space Types", value: "Offices · Studios · Commercial Shops" },
      { label: "Corridor", value: "Gaur City 2 & Noida Extension" },
      { label: "Viewing Hours", value: "Flexible — Open 24 Hours" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85"
  }
];
