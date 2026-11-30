export const CONTACT = {
  brandName: "Anand Tours & Travels",
  shortName: "Anand Travels",
  city: "Pondicherry",
  phoneDisplay: "+91 77087 52882",
  phoneRaw: "917708752882",
  email: "anandtoursandtravelspdy@gmail.com",
  address:
    "No: 93, Mission St, next to Just Parathas, Viratipatu, Heritage Town, Puducherry, 605001",
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export interface FleetVehicle {
  id: string;
  name: string;
  category: "Cab" | "MPV" | "Van & Bus";
  seats: string;
  luggage: string;
  speed: string;
  features: string[];
  rateHint: string;
  image: string;
  rating: string;
}

export const FLEET: FleetVehicle[] = [
  {
    id: "dzire",
    name: "Swift Dzire 4+1",
    category: "Cab",
    seats: "4 + 1",
    luggage: "4 Bags",
    speed: "120 km/hr",
    features: ["AC", "Airbags", "City & Outstation"],
    rateHint: "Best for couples & small families",
    image: "/images/fleet-innova.jpg",
    rating: "4.9",
  },
  {
    id: "etios",
    name: "Toyota Etios 4+1",
    category: "Cab",
    seats: "4 + 1",
    luggage: "4 Bags",
    speed: "120 km/hr",
    features: ["AC", "Airbags", "Extra Boot Space"],
    rateHint: "Ideal for airport & highway rides",
    image: "/images/fleet-innova.jpg",
    rating: "4.8",
  },
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta 7+1",
    category: "MPV",
    seats: "7 + 1",
    luggage: "5 Bags",
    speed: "120 km/hr",
    features: ["Dual AC", "Airbags", "Captain Seats"],
    rateHint: "Premium family & executive travel",
    image: "/images/fleet-innova.jpg",
    rating: "5.0",
  },
  {
    id: "tempo-traveller",
    name: "Tempo Traveller (12–17 Seater)",
    category: "Van & Bus",
    seats: "12–17 Seats",
    luggage: "12+ Bags",
    speed: "Push-Back",
    features: ["Full AC", "Music System", "Group Tours"],
    rateHint: "Great for family reunions & offsites",
    image: "/images/hero-travel.jpg",
    rating: "4.9",
  },
  {
    id: "tourist-bus",
    name: "Luxury Tourist Bus (35–50 Seater)",
    category: "Van & Bus",
    seats: "35–50 Seats",
    luggage: "Large Bay",
    speed: "Air Suspension",
    features: ["AC / Non-AC", "PA Mic", "Weddings & Colleges"],
    rateHint: "Built for long-distance group comfort",
    image: "/images/hero-travel.jpg",
    rating: "4.9",
  },
];

export interface DestinationItem {
  id: string;
  index: string;
  title: string;
  location: string;
  tag: string;
  rating: string;
  description: string;
  image: string;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: "pondicherry",
    index: "01",
    title: "Pondicherry Heritage & Coast",
    location: "White Town, Auroville & Paradise Beach",
    tag: "Local Favorite",
    rating: "4.9",
    description:
      "Explore French Quarter boulevards, Promenade sunrise, Auroville Matrimandir, and serene coastal backwaters in comfort.",
    image: "/images/pondicherry-promenade.jpg",
  },
  {
    id: "mahabalipuram",
    index: "02",
    title: "Mahabalipuram Coastal Trail",
    location: "ECR Highway, Tamil Nadu",
    tag: "Weekend Escape",
    rating: "4.8",
    description:
      "Scenic East Coast Road drive to UNESCO Shore Temple, Five Rathas, and coastal resorts — just 95 km from Pondicherry.",
    image: "/images/pondicherry-promenade.jpg",
  },
  {
    id: "kerala",
    index: "03",
    title: "Munnar, Thekkady & Alleppey",
    location: "Kerala Backwaters & Hills",
    tag: "Most Booked",
    rating: "5.0",
    description:
      "Misty tea estates in Munnar, wildlife spice trails in Thekkady, and an unforgettable private houseboat stay in Alleppey.",
    image: "/images/kerala-munnar.jpg",
  },
  {
    id: "goa",
    index: "04",
    title: "Goa Sun & Heritage Escape",
    location: "North & South Goa",
    tag: "5-Day Package",
    rating: "4.9",
    description:
      "Golden beaches, Old Goa churches, sunset cruises, and handpicked hotel stays arranged end-to-end.",
    image: "/images/pondicherry-promenade.jpg",
  },
  {
    id: "ooty",
    index: "05",
    title: "Ooty & Kodaikanal Hills",
    location: "Nilgiris & Western Ghats",
    tag: "Family Retreat",
    rating: "4.8",
    description:
      "Cool mountain air, botanical gardens, misty lakes, and experienced hill-route drivers for a stress-free climb.",
    image: "/images/kerala-munnar.jpg",
  },
];

export interface PopularRoute {
  from: string;
  to: string;
  price: string;
  duration: string;
  image: string;
}

export const POPULAR_ROUTES: PopularRoute[] = [
  {
    from: "Pondicherry",
    to: "Chennai Airport",
    price: "₹2,400",
    duration: "3h 15m",
    image: "/images/pondicherry-promenade.jpg",
  },
  {
    from: "Pondicherry",
    to: "Mahabalipuram",
    price: "₹1,800",
    duration: "1h 45m",
    image: "/images/pondicherry-promenade.jpg",
  },
  {
    from: "Pondicherry",
    to: "Bangalore",
    price: "₹5,200",
    duration: "6h 30m",
    image: "/images/hero-travel.jpg",
  },
  {
    from: "Pondicherry",
    to: "Tirupati",
    price: "₹4,500",
    duration: "4h 30m",
    image: "/images/kerala-munnar.jpg",
  },
];

export interface TourPackage {
  code: string;
  title: string;
  duration: string;
  route: string;
  originalPrice: string;
  price: string;
  highlights: string;
  image: string;
}

export const PACKAGES: TourPackage[] = [
  {
    code: "#WT-CODE 704",
    title: "5 Days Goa Tour Package",
    duration: "5 Days / 4 Nights",
    route: "Pondicherry → Goa",
    originalPrice: "₹30,000",
    price: "₹25,000",
    highlights: "Beach stays, North & South Goa sightseeing, and comfortable AC transfers.",
    image: "/images/pondicherry-promenade.jpg",
  },
  {
    code: "#WT-CODE 700",
    title: "5 Days Kerala Package — Munnar, Thekkady & Alleppey",
    duration: "5 Days / 4 Nights",
    route: "Pondicherry → Kerala",
    originalPrice: "₹32,000",
    price: "₹29,000",
    highlights: "Tea gardens, wildlife sanctuary, and serene Alleppey backwater stay.",
    image: "/images/kerala-munnar.jpg",
  },
  {
    code: "#WT-CODE 670",
    title: "5 Best Destinations From Pondicherry",
    duration: "5 Days / 4 Nights",
    route: "Pondicherry • Mahabalipuram",
    originalPrice: "₹21,000",
    price: "₹18,000",
    highlights: "Heritage temples, ECR coastal spots, and complete hotel + cab package.",
    image: "/images/pondicherry-promenade.jpg",
  },
  {
    code: "CUSTOM GROUP",
    title: "Wedding, College & Corporate Bus Tours",
    duration: "Flexible Dates",
    route: "Pan-South India",
    originalPrice: "Custom",
    price: "Best Quote",
    highlights: "12–17 seater Tempo Travellers & 35–50 seater luxury tourist buses.",
    image: "/images/hero-travel.jpg",
  },
];

export const PLANNING_SERVICES = [
  {
    id: "cabs",
    title: "Local & Outstation Cab Rental",
    description:
      "Clean, well-maintained Swift Dzire, Toyota Etios, and Innova Crysta cabs with courteous local drivers for hourly, daily, or multi-city trips.",
    cta: "Book a Cab",
    image: "/images/fleet-innova.jpg",
  },
  {
    id: "bus",
    title: "Tourist Bus & Tempo Traveller",
    description:
      "Spacious 12–17 seater Tempo Travellers and 35–50 seater luxury coaches designed for long-distance comfort, college tours, and pilgrimages.",
    cta: "Request Bus Quote",
    image: "/images/hero-travel.jpg",
  },
  {
    id: "packages",
    title: "Curated Holiday Packages with Stay",
    description:
      "All-in-one holiday packages to Goa, Kerala, Mahabalipuram, and hill stations including handpicked accommodation and private sightseeing.",
    cta: "Explore Packages",
    image: "/images/kerala-munnar.jpg",
  },
  {
    id: "events",
    title: "Weddings, Corporate & Airport Transfers",
    description:
      "Punctual Chennai & Pondicherry airport pickups, multi-car wedding guest logistics, and seamless corporate offsite transport.",
    cta: "Plan Group Travel",
    image: "/images/pondicherry-promenade.jpg",
  },
];

export const JOURNEY_TYPES = [
  {
    title: "Family Vacations",
    desc: "Spacious Innova Crystas and curated stays for relaxed multi-generational trips.",
    image: "/images/kerala-munnar.jpg",
  },
  {
    title: "Pilgrimage & Temple Tours",
    desc: "Comfortable group vans and buses for Tirupati, Navagraha, and Madurai circuits.",
    image: "/images/pondicherry-promenade.jpg",
  },
  {
    title: "College & Industrial Visits",
    desc: "Safe, GPS-equipped 50-seater tourist buses with experienced highway drivers.",
    image: "/images/hero-travel.jpg",
  },
  {
    title: "Wedding Guest Transport",
    desc: "Coordinated fleet of sedans, SUVs, and coaches for seamless marriage logistics.",
    image: "/images/fleet-innova.jpg",
  },
  {
    title: "Corporate Offsites",
    desc: "Punctual executive cabs and Tempo Travellers for team retreats around ECR & hills.",
    image: "/images/kerala-munnar.jpg",
  },
  {
    title: "Airport & Station Transfers",
    desc: "24/7 reliable pickups and drops between Pondicherry and Chennai Airport (MAA).",
    image: "/images/fleet-innova.jpg",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "We booked an Innova Crysta from Pondicherry for our 5-day Kerala family trip. The driver knew every route, the car was spotless, and Anand Tours handled all our hotel stays smoothly.",
    name: "Karthik Subramanian",
    location: "Pondicherry • Family Tour",
  },
  {
    quote:
      "Hired two 50-seater tourist buses for our college industrial visit and a Tempo Traveller for a wedding. Very punctual, transparent pricing, and super responsive on WhatsApp.",
    name: "Priya Narayanan",
    location: "Chennai • Group & Wedding Fleet",
  },
  {
    quote:
      "My go-to cab service whenever I land at Chennai Airport for Pondicherry. Fixed transparent rates, polite drivers, and zero last-minute surprises even at 2 AM.",
    name: "Rohan Deshmukh",
    location: "Bangalore • Airport Transfer",
  },
];

export const FAQS = [
  {
    q: "How do I book a cab or tourist bus with Anand Tours and Travels?",
    a: "You can use the instant booking bar at the top of this page, click any vehicle or package to send a pre-filled WhatsApp message, or call us directly at +91 77087 52882 for immediate confirmation.",
  },
  {
    q: "What vehicles are available in your Pondicherry fleet?",
    a: "We offer Swift Dzire (4+1), Toyota Etios (4+1), Tata Zest, Toyota Innova & Innova Crysta (7+1), 12–17 seater Tempo Travellers, and 35–50 seater luxury tourist buses.",
  },
  {
    q: "Do your tour packages include hotel accommodation?",
    a: "Yes! Our curated Goa, Kerala (Munnar–Thekkady–Alleppey), and Pondicherry–Mahabalipuram packages include comfortable accommodation, private AC transport, and sightseeing.",
  },
  {
    q: "Do you provide 24/7 Chennai Airport pickup and drop from Pondicherry?",
    a: "Yes, we operate 24/7 airport transfers between Pondicherry and Chennai International Airport (MAA) as well as Bangalore and Trichy.",
  },
  {
    q: "Can we customize a college tour, wedding fleet, or corporate package?",
    a: "Absolutely. Share your headcount, dates, and destinations on WhatsApp and our Heritage Town team will prepare a custom itinerary and fleet quote within minutes.",
  },
];
