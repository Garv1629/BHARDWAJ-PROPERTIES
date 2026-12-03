export interface Review {
  id: string;
  quote: string;
  author: string;
  role: string;
  society: string;
  location: string;
  scope: string;
  rating: number;
  highlight: string;
}

export const REVIEWS_DATA: Review[] = [
  {
    id: "review-1",
    quote: "Called Bhardwaj Properties late in the evening and got a quick response right away. Piyush Bhardwaj understood my budget and showed three clean 1 BHK flats in 14th Avenue the next morning. Closed everything smoothly.",
    author: "Ankit Tiwari",
    role: "IT Professional",
    society: "14th Avenue, Gaur City 2",
    location: "Ghaziabad, UP 201009",
    scope: "1 BHK Flat Rental · Budget-Based Search",
    rating: 5,
    highlight: "Fast 1 BHK Match in 14th Avenue"
  },
  {
    id: "review-2",
    quote: "Best experience in Gaur City 2 for residential flat rentals. We wanted a ventilated 2 BHK within a strict monthly budget, and Piyush Bhardwaj only took us to genuine, well-kept options. Honest guidance and zero time wasted.",
    author: "Priya & Vivek Saxena",
    role: "Residents",
    society: "Gaur City 2, Noida Extension",
    location: "Noida Extension Region",
    scope: "2 BHK Residential Flat Rental",
    rating: 5,
    highlight: "100% Budget-Aligned Shortlist"
  },
  {
    id: "review-3",
    quote: "Finding a good commercial office space in Noida Extension seemed tough until we contacted Bhardwaj Properties at +91 85068 67107. They arranged multiple office options with proper parking and clear lease terms.",
    author: "Nitin Chaudhary",
    role: "Business Owner",
    society: "Gaur City Commercial Zone",
    location: "Gaur City 2, Ghaziabad",
    scope: "Office Space Assistance",
    rating: 5,
    highlight: "Seamless Office Space Assistance"
  },
  {
    id: "review-4",
    quote: "True 24-hour responsiveness and deep knowledge of Gaur City 2. Whether you need a 1 BHK rental or a family flat, Bhardwaj Properties makes the entire property search stress-free and transparent.",
    author: "Shruti & Karan Malhotra",
    role: "Residents",
    society: "Gaur City 2, Greater Noida West",
    location: "Noida Extension Region",
    scope: "Property Search Assistance · 3 BHK",
    rating: 5,
    highlight: "4.8★ Service Backed by 202 Reviews"
  }
];
