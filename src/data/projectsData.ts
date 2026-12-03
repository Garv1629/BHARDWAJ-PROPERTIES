export interface ProjectRoom {
  name: string;
  description: string;
  imageUrl: string;
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  subTitle: string;
  typology: string;
  category: '1bhk' | 'residential' | 'office';
  location: string;
  area: string;
  year: string;
  heroImage: string;
  aspect: 'portrait' | 'landscape' | 'wide';
  brief: string;
  direction: string;
  materials: string[];
  keyFeatures: string[];
  rooms: ProjectRoom[];
  testimonial?: {
    quote: string;
    client: string;
    society: string;
  };
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "14th-avenue-1bhk-rentals",
    title: "14th Avenue 1 BHK Suites",
    subTitle: "Move-In Ready · Ideal for Professionals & Couples",
    typology: "1 BHK Flat Rental",
    category: "1bhk",
    location: "14th Avenue, Gaur City 2",
    area: "585 – 720 sq ft",
    year: "Available 24/7",
    heroImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
    aspect: "wide",
    brief: "Curated 1 BHK rental apartments inside 14th Avenue, Gaur City 2 and adjoining Noida Extension towers. Thoughtfully matched to working professionals, bachelors, and young couples seeking safe gated communities within their exact monthly budget.",
    direction: "Semi-furnished and fully furnished configurations with modular wardrobes, kitchen setup, balcony views, 24/7 security, power backup, and immediate possession.",
    materials: ["Gated High-Rise Security", "Semi & Full Furnished", "24x7 Power Backup", "Immediate Move-In"],
    keyFeatures: [
      "Direct landlord coordination with transparent rental terms",
      "Options in 14th Avenue and nearby Gaur City 2 towers",
      "Same-day site visits arranged around your work schedule",
      "Budget-first shortlisting with zero wasted inspections"
    ],
    rooms: [
      {
        name: "Living & Lounge Zone",
        description: "Bright, well-ventilated living room opening onto a wide society balcony with natural daylight and cross-breeze.",
        imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
        details: ["Balcony sunlight", "Gated tower access", "Ready internet connectivity"]
      },
      {
        name: "Compact Modular Kitchen",
        description: "Functional kitchen layout with overhead cabinets, granite counter, chimney provision, and dedicated utility balcony.",
        imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
        details: ["Modular cabinetry", "Attached utility balcony", "24/7 water supply"]
      },
      {
        name: "Private Bedroom Suite",
        description: "Comfortable bedroom fitted with full-height wardrobe storage, AC provision, and peaceful park-facing or avenue views.",
        imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        details: ["Built-in wardrobe", "Attached bath fittings", "Quiet high-floor options"]
      }
    ],
    testimonial: {
      quote: "Found a clean 1 BHK flat in 14th Avenue the very same evening I called. Piyush Bhardwaj showed only properties that fit my exact budget.",
      client: "Rohan Verma",
      society: "14th Avenue, Gaur City 2"
    }
  },
  {
    id: "gaur-city-2-residential-rentals",
    title: "Gaur City 2 Family Residences",
    subTitle: "2 BHK & 3 BHK Residential Flat Rentals",
    typology: "2 & 3 BHK Flat Rental",
    category: "residential",
    location: "Gaur City 2, Ghaziabad",
    area: "1,055 – 1,680 sq ft",
    year: "Available 24/7",
    heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    aspect: "portrait",
    brief: "Spacious 2 BHK and 3 BHK residential flats tailored for families seeking park-facing towers, proximity to schools, daily-needs markets, and effortless connectivity across Noida Extension.",
    direction: "Handpicked family apartments featuring multiple balconies, covered parking, club access, and verified society clearances.",
    materials: ["Park & Club Views", "Covered Car Parking", "Family-Friendly Towers", "Verified Agreements"],
    keyFeatures: [
      "Multiple 2 BHK & 3 BHK layouts across Gaur City 2 avenues",
      "Proximity to schools, hospitals, and Gaur City Mall",
      "Transparent rent negotiation and documentation support",
      "Options for unfurnished, semi-furnished, and furnished homes"
    ],
    rooms: [
      {
        name: "Family Living & Dining",
        description: "Generous living-dining layout built for family routines and hosting guests with seamless balcony access.",
        imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        details: ["Wide balcony deck", "Ventilated corner layouts", "Society club amenities"]
      },
      {
        name: "Family Kitchen & Utility",
        description: "Well-proportioned kitchen space designed for daily home cooking with storage cabinetry and washing balcony.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        details: ["Spacious counter layout", "Dedicated utility area", "Piped gas availability"]
      },
      {
        name: "Master & Kids Bedrooms",
        description: "Quiet, sunlit bedrooms overlooking landscaped podium greens with wardrobes and attached washrooms.",
        imageUrl: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80",
        details: ["Park-facing windows", "Full-height wardrobes", "24/7 gated security"]
      }
    ],
    testimonial: {
      quote: "Moving to Gaur City 2 with our parents felt smooth because Bhardwaj Properties understood our floor, park-view, and budget needs immediately.",
      client: "Ankita & Deepak Sharma",
      society: "Gaur City 2, Noida Extension"
    }
  },
  {
    id: "noida-extension-budget-homes",
    title: "Budget-Smart Noida Extension",
    subTitle: "Curated Flats Matched Strictly to Your Budget",
    typology: "Budget-Based Property",
    category: "residential",
    location: "Noida Extension Region",
    area: "600 – 1,350 sq ft",
    year: "Verified Options",
    heroImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
    aspect: "wide",
    brief: "Dedicated budget-based property assistance across Gaur City 2 and Noida Extension. Share your target monthly rent or budget cap, and we shortlist only genuine, high-value flats that protect both comfort and savings.",
    direction: "Value-maximizing apartments near major chowks, markets, and transit corridors without inflated quotes or hidden surprises.",
    materials: ["Zero Budget Creep", "Verified Rent Benchmarks", "Ready Possession", "Direct Site Tours"],
    keyFeatures: [
      "Curated shortlist strictly within your stated budget bracket",
      "Side-by-side comparison of rent, maintenance & furnishing",
      "Honest guidance on avenue connectivity & tower quality",
      "24-hour phone & WhatsApp availability for urgent relocations"
    ],
    rooms: [
      {
        name: "Smart 2 BHK Living",
        description: "Efficiently planned apartments offering maximum usable carpet area and bright interiors at sensible monthly rents.",
        imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        details: ["High carpet efficiency", "Low maintenance tiers", "Transit access nearby"]
      },
      {
        name: "Ready-to-Move Bedrooms",
        description: "Clean, freshly painted rooms ready for immediate occupancy with essential electricals and wardrobe fittings.",
        imageUrl: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
        details: ["Freshly maintained", "Essential lighting & fans", "Quick lease turnaround"]
      }
    ],
    testimonial: {
      quote: "Other brokers kept pushing expensive flats. Bhardwaj Properties respected our budget from call one and closed a great deal in 48 hours.",
      client: "Saurabh Mishra",
      society: "Noida Extension, Ghaziabad"
    }
  },
  {
    id: "gaur-city-office-spaces",
    title: "Gaur City Commercial & Offices",
    subTitle: "Office Space Assistance · Startups, Studios & Practices",
    typology: "Office Space Rental",
    category: "office",
    location: "Gaur City 2 & Techzone IV",
    area: "350 – 2,200 sq ft",
    year: "Commercial Ready",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    aspect: "landscape",
    brief: "Dedicated office space assistance for startups, consulting practices, coaching centers, and retail brands looking to establish a high-visibility address in Gaur City 2 and the Noida Extension commercial belt.",
    direction: "Plug-and-play workspaces, bare-shell commercial units, and main-road facing offices with strong footfall, elevator access, and client parking.",
    materials: ["High-Footfall Corridors", "Plug & Play Workspaces", "Client Parking Access", "Commercial Power Backup"],
    keyFeatures: [
      "Lockable office suites, studio spaces & retail showrooms",
      "Close to Gaur Chowk, Gaur City Mall & 14th Avenue hubs",
      "Flexible floorplates for 4-person teams up to 30+ seats",
      "End-to-end commercial lease coordination"
    ],
    rooms: [
      {
        name: "Executive Workspaces",
        description: "Glass-partitioned office suites with natural light, acoustic privacy, and clean reception areas for client meetings.",
        imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        details: ["Glass meeting cabins", "High-speed fiber ready", "24/7 building security"]
      },
      {
        name: "Collaborative Studio Floors",
        description: "Open-plan commercial units adaptable for agencies, clinics, realty desks, and growing Noida Extension teams.",
        imageUrl: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80",
        details: ["Customizable layout", "Central AC / split ready", "Visitor parking zone"]
      }
    ],
    testimonial: {
      quote: "We needed a commercial office near Gaur City 2 with easy client access. Bhardwaj Properties arranged three exact matches in a single afternoon.",
      client: "Vikash Tiwari",
      society: "Gaur City Commercial Belt"
    }
  }
];
