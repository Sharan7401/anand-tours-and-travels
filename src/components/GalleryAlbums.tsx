"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

const ALBUMS = [
  {
    src: "/images/pondicherry-promenade.jpg",
    title: "Pondicherry French Quarter",
    location: "White Town & Promenade",
  },
  {
    src: "/images/kerala-munnar.jpg",
    title: "Munnar Tea Estates",
    location: "Kerala Western Ghats",
  },
  {
    src: "/images/hero-travel.jpg",
    title: "Coastal Highway Coaches",
    location: "Pondicherry • ECR",
  },
  {
    src: "/images/old-site/innova-crysta.jpg",
    title: "Innova Crysta Tours",
    location: "Family & Executive",
  },
  {
    src: "/images/pondicherry-promenade.jpg",
    title: "Goa & Mahabalipuram",
    location: "Beach & Heritage",
  },
  {
    src: "/images/kerala-munnar.jpg",
    title: "Ooty & Yercaud Hills",
    location: "Hill Station Retreats",
  },
];

export default function GalleryAlbums() {
  const [activeIdx, setActiveIdx] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    const next = (activeIdx + dir + ALBUMS.length) % ALBUMS.length;
    setActiveIdx(next);
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#eef1f6] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Header with Right-Hand Scroll Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-[#1a4fff] shadow-xs border border-slate-200/70 mb-3">
              Our Gallery
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0b1528] max-w-md">
              Moments that make the journey feel personal.
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-medium text-slate-500 mr-1">
              Scroll albums →
            </span>
            <button
              type="button"
              aria-label="Previous album"
              onClick={() => scrollByAmount(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b1528] shadow-sm border border-slate-200 hover:bg-[#1a4fff] hover:text-white transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next album"
              onClick={() => scrollByAmount(1)}
              className="bg-anand-gradient flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bigger Right-Hand Scrollable Album Strip */}
        <div
          ref={scrollRef}
          className="gallery-strip flex items-center gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
        >
          {ALBUMS.map((album, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={`${album.title}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`gallery-card group relative snap-start shrink-0 overflow-hidden rounded-3xl text-left transition-all duration-500 cursor-pointer ${
                  isActive
                    ? "h-80 sm:h-[400px] w-72 sm:w-80 ring-4 ring-white shadow-2xl scale-[1.02]"
                    : "h-64 sm:h-80 w-56 sm:w-64 opacity-85 hover:opacity-100 hover:scale-[1.01] shadow-lg"
                }`}
              >
                <img
                  src={album.src}
                  alt={album.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/85 via-[#061326]/15 to-transparent" />

                <div className="absolute inset-x-4 bottom-4">
                  <div
                    className={`rounded-2xl px-4 py-2.5 backdrop-blur-md transition ${
                      isActive
                        ? "bg-white/95 text-[#0b1528] shadow-lg"
                        : "bg-[#061326]/65 text-white border border-white/15"
                    }`}
                  >
                    <p className="font-display text-xs sm:text-sm font-bold truncate">
                      {album.title}
                    </p>
                    <p
                      className={`mt-0.5 flex items-center gap-1 text-[10px] ${
                        isActive ? "text-[#1a4fff]" : "text-white/75"
                      }`}
                    >
                      <MapPin className="h-3 w-3 shrink-0" />
                      {album.location}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
