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
    rate: "Best for city rides & small family trips",
    rating: "4.9",
    image: "/images/fleet-innova.jpg",
  },
  {
    id: "etios",
    name: "Toyota Etios (4+1)",
    seats: "4 + 1 Seats",
    luggage: "4 Bags",
    features: ["AC", "Airbags", "Extra Boot"],
    rate: "Ideal for Chennai Airport & highway drops",
    rating: "4.8",
    image: "/images/fleet-innova.jpg",
  },
  {
    id: "innova",
    name: "Toyota Innova (7+1)",
    seats: "7 + 1 Seats",
    luggage: "5 Bags",
    features: ["Dual AC", "Airbags", "Spacious"],
    rate: "Comfortable family outstation travel",
    rating: "4.9",
    image: "/images/fleet-innova.jpg",
  },
  {
    id: "innova-crysta",
    name: "Innova Crysta (7+1)",
    seats: "7 + 1 Seats",
    luggage: "5 Bags",
    features: ["Captain Seats", "Dual AC", "Executive"],
    rate: "Premium comfort for Kerala, Goa & corporate trips",
    rating: "5.0",
    image: "/images/fleet-innova.jpg",
  },
];

const CAB_FAQS = [
  {
    q: "Which cabs are available for rent in Pondicherry?",
    a: "We offer Swift Dzire (4+1), Toyota Etios (4+1), Tata Zest, Toyota Innova (7+1), and Innova Crysta — all AC-equipped with airbags and clean interiors.",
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
    q: "How are outstation cab rates calculated?",
    a: "We offer transparent per-km and day-package tariffs with no hidden fees. Submit the booking bar above for an instant quote on WhatsApp.",
  },
];

export default function CabsPage() {
  return (
    <TransportBookingPage
      mode="cabs"
      eyebrow="PONDICHERRY CAB & TAXI RENTAL"
      heroTitle="Reliable AC Cabs, Anytime You Ride."
      heroSubtitle="Book Swift Dzire, Toyota Etios, Innova, and Innova Crysta cabs in Pondicherry for local sightseeing, Chennai Airport transfers, and outstation tours."
      whyTitle="Travel Smarter with Anand Cab Rentals"
      whySubtitle="Clean AC sedans and 7-seater MPVs with courteous local drivers available 24/7 in Pondicherry."
      fleetTitle="Choose from the Best Cabs"
      fleetSubtitle="Well-maintained 4+1 sedans and 7+1 luxury MPVs ready for immediate dispatch."
      ctaBannerTitle="Book Your Cab in Minutes"
      ctaButtonLabel="Book a Cab"
      vehicles={CAB_VEHICLES}
      faqs={CAB_FAQS}
    />
  );
}
