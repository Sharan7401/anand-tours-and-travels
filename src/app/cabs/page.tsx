import TransportBookingPage, {
  VehicleOption,
} from "@/components/TransportBookingPage";

const CAB_VEHICLES: VehicleOption[] = [
  {
    id: "dzire",
    name: "Swift Dzire (4+1)",
    seats: "4 + 1 Seats",
    luggage: "4 Bags",
    features: ["AC", "Airbags", "120 km/hr"],
    rate: "Best for Pondicherry local & outstation rides",
    rating: "4.9",
    image: "/images/old-site/dzire.webp",
  },
  {
    id: "etios",
    name: "Toyota Etios (4+1)",
    seats: "4 + 1 Seats",
    luggage: "4 Bags",
    features: ["AC", "Airbags", "120 km/hr"],
    rate: "Ideal for Chennai Airport & highway drops",
    rating: "4.8",
    image: "/images/old-site/etios.png",
  },
  {
    id: "zest",
    name: "Tata Zest (4+1)",
    seats: "4 + 1 Seats",
    luggage: "4 Bags",
    features: ["AC", "Airbags", "120 km/hr"],
    rate: "Comfortable compact sedan for city & ECR",
    rating: "4.8",
    image: "/images/old-site/zest.webp",
  },
  {
    id: "verna",
    name: "Hyundai Verna (4+1)",
    seats: "4 + 1 Seats",
    luggage: "4 Bags",
    features: ["AC", "Airbags", "Executive Sedan"],
    rate: "Sleek executive sedan for business & weddings",
    rating: "4.9",
    image: "/images/old-site/verna.webp",
  },
  {
    id: "innova",
    name: "Toyota Innova (7+1)",
    seats: "7 + 1 Seats",
    luggage: "4 Bags",
    features: ["Dual AC", "Airbags", "120 km/hr"],
    rate: "Spacious family outstation & temple tour MPV",
    rating: "4.9",
    image: "/images/old-site/innova-crysta.jpg",
  },
  {
    id: "innova-crysta",
    name: "Innova Crysta (7+1)",
    seats: "7 + 1 Seats",
    luggage: "5 Bags",
    features: ["Captain Seats", "Dual AC", "Airbags"],
    rate: "Premium comfort for Kerala, Goa & corporate trips",
    rating: "5.0",
    image: "/images/old-site/innova-crysta.jpg",
  },
];

const CAB_FAQS = [
  {
    q: "Which cabs are available for rent in Pondicherry?",
    a: "We offer Swift Dzire (4+1), Toyota Etios (4+1), Tata Zest (4+1), Hyundai Verna (4+1), Toyota Innova (7+1), and Innova Crysta — all AC-equipped with airbags and clean interiors.",
  },
  {
    q: "Do you offer 24/7 Chennai Airport (MAA) cab pickup and drop?",
    a: "Yes! We provide punctual 24/7 one-way and round-trip airport transfers between Pondicherry and Chennai Airport.",
  },
  {
    q: "Can I book a cab for Pondicherry local sightseeing?",
    a: "Yes, we offer flexible local sightseeing packages covering White Town, Auroville, Promenade Beach, Paradise Beach, and Pichavaram.",
  },
  {
    q: "What are your Tariff General Terms?",
    a: "Starting & closing km/hrs are calculated garage to garage. Rates include fuel and driver; toll, parking, and entry fees are additional. Driver batta is calculated on a calendar day basis.",
  },
];

export default function CabsPage() {
  return (
    <TransportBookingPage
      mode="cabs"
      eyebrow="PONDICHERRY CAB & TAXI RENTAL"
      heroTitle="Reliable AC Cabs, Anytime You Ride."
      heroSubtitle="Book Swift Dzire, Toyota Etios, Tata Zest, Hyundai Verna, Innova, and Innova Crysta cabs in Pondicherry for local sightseeing, Chennai Airport transfers, and outstation tours."
      whyTitle="Travel Smarter with Anand Cab Rentals"
      whySubtitle="Clean AC sedans and 7-seater MPVs with courteous local drivers available 24/7 in Pondicherry."
      fleetTitle="Choose from Our Cab Fleet"
      fleetSubtitle="Every car in our Pondicherry fleet — 4+1 sedans and 7+1 luxury MPVs ready for immediate dispatch."
      ctaBannerTitle="Book Your Cab in Minutes"
      ctaButtonLabel="Book a Cab"
      vehicles={CAB_VEHICLES}
      faqs={CAB_FAQS}
    />
  );
}
