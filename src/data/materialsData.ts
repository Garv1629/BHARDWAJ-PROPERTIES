export interface MaterialItem {
  id: string;
  category: string;
  label: string;
  sublabel: string;
  headline: string;
  description: string;
  imageUrl: string;
  finishes: string[];
  tactileFeel: string;
  recommendedUse: string;
  studioGuarantee: string;
}

export const MATERIALS_DATA: MaterialItem[] = [
  {
    id: "1bhk-flats",
    category: "1 BHK FLATS",
    label: "1 BHK Rental Suites in Gaur City 2",
    sublabel: "14th Avenue · Semi-Furnished · Fully Furnished",
    headline: "Compact, secure, and move-in ready 1 BHK homes.",
    description: "Our signature specialty in 14th Avenue and Gaur City 2. Ideal for IT professionals, bachelors, and couples seeking gated high-rise living with wide balconies, power backup, and quick access to daily essentials.",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    finishes: ["14th Avenue Towers", "Park & Avenue Facing", "Wardrobe & Modular Kitchen", "Same-Day Site Visits"],
    tactileFeel: "Bright sunlit rooms inside a calm, well-maintained gated community",
    recommendedUse: "Working professionals, solo residents & couples in Noida Extension",
    studioGuarantee: "Verified 1 BHK Inventory · Open 24 Hours"
  },
  {
    id: "family-flats",
    category: "2 & 3 BHK",
    label: "Residential Family Flat Rentals",
    sublabel: "Gaur City 2 · Noida Extension · Gated Townships",
    headline: "Spacious family apartments with parks, schools & club life.",
    description: "Thoughtfully shortlisted 2 BHK and 3 BHK homes across Gaur City 2 and adjoining Noida Extension societies. Enjoy landscaped podium parks, kids play zones, 24/7 security, and covered parking.",
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    finishes: ["2 BHK & 3 BHK Layouts", "Multiple Balconies", "Covered Car Parking", "Club & Park Access"],
    tactileFeel: "Warm family living with generous daylight and community peace of mind",
    recommendedUse: "Families relocating to Gaur City 2 & Greater Noida West",
    studioGuarantee: "Direct Landlord & Fair Rent Alignment"
  },
  {
    id: "office-spaces",
    category: "OFFICE SPACES",
    label: "Commercial Offices & Workspaces",
    sublabel: "Gaur City Commercial Hubs · Noida Extension",
    headline: "Accessible business addresses built for client confidence.",
    description: "From compact consulting cabins to multi-desk studio floors, our Office Space Assistance connects startups, clinics, and agencies with high-visibility commercial spaces in the Gaur City 2 corridor.",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Plug & Play Cabins", "Bare-Shell Retail & Office", "Visitor Parking Zone", "100% Power Backup"],
    tactileFeel: "Professional, welcoming commercial environment with easy main-road access",
    recommendedUse: "Startups, consultants, clinics & commercial operators",
    studioGuarantee: "Verified Commercial Leases · 24/7 Support"
  },
  {
    id: "14th-avenue",
    category: "14TH AVENUE",
    label: "14th Avenue, Gaur City 2 Advantage",
    sublabel: "Ghaziabad, Uttar Pradesh – 201009",
    headline: "Right at the heart of Gaur City 2's most sought-after avenue.",
    description: "Located directly at 14th Avenue, Gaur City 2, Bhardwaj Properties brings hyper-local tower knowledge—knowing which wings offer better ventilation, quieter floors, and best value per square foot.",
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    finishes: ["14th Avenue Office Base", "Hyper-Local Tower Insights", "Immediate Keys Access", "Daily Market Walkability"],
    tactileFeel: "Neighborhood familiarity that turns house-hunting into a 1-day decision",
    recommendedUse: "Anyone prioritizing 14th Avenue & Gaur City 2 living",
    studioGuarantee: "4.8 ★ Google Rating (202 Reviews)"
  },
  {
    id: "budget-picks",
    category: "BUDGET PICKS",
    label: "Budget-Based Property Shortlisting",
    sublabel: "Tailored Options · Zero Hidden Costs",
    headline: "Every recommendation filtered strictly around your budget.",
    description: "Tell us your exact monthly rent comfort or office budget ceiling. We never waste your time with overpriced tours—instead we compare rent, maintenance, and furnishing value transparently.",
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Strict Budget Matching", "Maintenance Clarity", "Value Comparison", "Fast Shortlist via WhatsApp"],
    tactileFeel: "Confidence and clarity before you sign any rental agreement",
    recommendedUse: "Budget-conscious tenants, students, professionals & SMEs",
    studioGuarantee: "Honest Local Rent Benchmarking"
  },
  {
    id: "connectivity",
    category: "CONNECTIVITY",
    label: "Noida Extension & Ghaziabad Links",
    sublabel: "NH-24 · Gaur Chowk · Sector 62 & Noida",
    headline: "Seamless daily commutes across NCR work hubs.",
    description: "Gaur City 2 connects smoothly to Noida Sector 62, Sector 63, Electronic City Metro, NH-24/NH-9, and Greater Noida West—making 14th Avenue an ideal base for both living and offices.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Near Gaur Chowk", "Quick NH-24 / NH-9 Access", "Noida Sec 62/63 Corridor", "Schools & Hospitals Nearby"],
    tactileFeel: "Effortless daily travel with complete township convenience at your doorstep",
    recommendedUse: "NCR commuters working in Noida, Ghaziabad & East Delhi",
    studioGuarantee: "Available 24 Hours · +91 85068 67107"
  }
];
