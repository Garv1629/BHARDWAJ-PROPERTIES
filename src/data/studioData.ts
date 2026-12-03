export interface StudioInfo {
  name: string;
  hindiName: string;
  category: string;
  tagline: string;
  eyebrow: string;
  address: {
    line1: string;
    line2: string;
    mall: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    fullAddress: string;
    googleMapsUrl: string;
  };
  phone: string;
  displayPhone: string;
  whatsappNumber: string;
  facebookUrl: string;
  hours: string;
  shortHours: string;
  rating: {
    score: number;
    count: number;
    source: string;
  };
  contactPersonNote: string;
  serviceAreas: string[];
  onlinePresence: {
    label: string;
    status: string;
    url: string;
  }[];
}

export const STUDIO_INFO: StudioInfo = {
  name: "Bhardwaj Properties",
  hindiName: "भारद्वाज प्रोपर्टीज",
  category: "Real Estate Consultant",
  tagline: "Right homes & offices in Gaur City 2.",
  eyebrow: "REAL ESTATE CONSULTANT · GAUR CITY 2",
  address: {
    line1: "14th Avenue, Gaur City 2",
    line2: "Noida Extension Region",
    mall: "14th Avenue, Gaur City 2",
    area: "Gaur City 2, Noida Extension",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    pincode: "201009",
    country: "India",
    fullAddress: "14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Bhardwaj+Properties+14th+Avenue+Gaur+City+2+Ghaziabad+201009"
  },
  phone: "+918506867107",
  displayPhone: "+91 85068 67107",
  whatsappNumber: "918506867107",
  facebookUrl: "https://www.facebook.com/search/top/?q=Bhardwaj%20Properties%20Gaur%20City%202",
  hours: "Open 24 Hours · Available 7 Days a Week",
  shortHours: "Open 24 Hours",
  rating: {
    score: 4.8,
    count: 202,
    source: "Google Reviews"
  },
  contactPersonNote: "Piyush Bhardwaj (frequently appreciated in client reviews for responsive property assistance)",
  serviceAreas: [
    "14th Avenue, Gaur City 2",
    "Gaur City 1 & Gaur City 2",
    "Noida Extension (Greater Noida West)",
    "Techzone IV & Ek Murti Chowk",
    "Ghaziabad – Noida Extension Corridor"
  ],
  onlinePresence: [
    {
      label: "WhatsApp",
      status: "Listed · Active 24/7",
      url: "https://wa.me/918506867107?text=Hello%20Bhardwaj%20Properties%2C%20I%20am%20looking%20for%20property%20assistance%20in%20Gaur%20City%202."
    },
    {
      label: "Google Maps",
      status: "Listed · 4.8 ★ (202 Reviews)",
      url: "https://www.google.com/maps/search/?api=1&query=Bhardwaj+Properties+14th+Avenue+Gaur+City+2+Ghaziabad+201009"
    },
    {
      label: "Facebook",
      status: "Listed · Bhardwaj Properties",
      url: "https://www.facebook.com/search/top/?q=Bhardwaj%20Properties%20Gaur%20City%202"
    }
  ]
};

export const getWhatsAppUrl = (message?: string): string => {
  const defaultText = "Hello Bhardwaj Properties, I am looking for a rental flat or office space in Gaur City 2 / Noida Extension. Please share available options.";
  const encodedText = encodeURIComponent(message || defaultText);
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodedText}`;
};
