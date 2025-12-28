"use client";

import { useState } from "react";
import Image from "next/image";

const sets = [
  { title: "Rajwada", image: "/sets/rajwada.jpg" },
  { title: "Lawn", image: "/sets/w1lawn_6.jpg" },
  { title: "Western Greece", image: "/sets/w2western-greece_7.jpg" },
  { title: "Library", image: "/sets/w1library_1.jpg" },
  { title: "Royal Room", image: "/sets/w2white-suite_2.jpg" },
  { title: "Palace Corridor", image: "/sets/w10glass-house_22-900x596.jpg" },
  { title: "Palace Corridor", image: "/sets/w9palazzo_18.jpg" },
  { title: "Palace Corridor", image: "/sets/w1london-street_1.jpg" },
  { title: "Palace Corridor", image: "/sets/w1heritage-gallery_1.jpg" },
  { title: "Palace Corridor", image: "/sets/w1greenwich_3.jpg" },
  { title: "Palace Corridor", image: "/sets/w1morocco_4.jpg" },
  { title: "Palace Corridor", image: "/sets/w1raajsi_1.jpg" },
  { title: "Palace Corridor", image: "/sets/w1indian-pond_1-1.jpg" },
  { title: "Palace Corridor", image: "/sets/w1happy-nest_5.jpg" },
  { title: "Palace Corridor", image: "/sets/w2downtown-street_1.jpg" },
  { title: "Palace Corridor", image: "/sets/w2coffee-house_4.jpg" },
  { title: "Palace Corridor", image: "/sets/w1portuguese-house_2.jpg" },
  { title: "Palace Corridor", image: "/sets/w2majestic_2.jpg" },
  { title: "Palace Corridor", image: "/sets/w3vintage-yard_2.jpg" },
  { title: "Palace Corridor", image: "/sets/w1marry-me_5.jpg" },
  { title: "Palace Corridor", image: "/sets/w2ballroom_8.jpg" },
  { title: "Palace Corridor", image: "/sets/w1imperial_2.jpg" },
  { title: "Palace Corridor", image: "/sets/w2pool_1.jpg" },
  { title: "Palace Corridor", image: "/sets/w1kitchen_1.jpg" },
  { title: "Palace Corridor", image: "/sets/w2grandeur_2.jpg" },
  { title: "Palace Corridor", image: "/sets/w4bonfire_12.jpg" },
  { title: "Palace Corridor", image: "/sets/w1swing_1.jpg" },
  { title: "Palace Corridor", image: "/sets/w1under-the-sky_1.jpg" },
  { title: "Palace Corridor", image: "/sets/w1roman-horizon_5.jpg" },
  { title: "Palace Corridor", image: "/sets/w1picnic_1.jpg" }
  

  

  


  // 👉 Add remaining items up to 30
];

export default function OurSetsSection() {
  const [showAll, setShowAll] = useState(false);

  const visibleSets = showAll ? sets : sets.slice(0, 6);

  return (
    <section className="px-6 md:px-[60px] py-10 bg-white">
      {/* Heading */}
      <div className="text-center mb-12">
        <div className="inline-block border border-[#74405B] px-10 py-2">
          <h2 className="font-quicksand text-[22px] font-[700] text-[#74405B]">
            Our Sets
          </h2>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {visibleSets.map((set, index) => (
          <div key={index} className="relative overflow-hidden">
            <Image
              src={set.image}
              alt={set.title}
              width={800}
              height={500}
              className="w-full h-[260px] object-cover"
            />

            {/* Title */}
            <div className="absolute btntext bottom-3 left-1/2 -translate-x-1/2 bg-black/60 px-6 py-2">
              <span className="text-white text-sm font-[600]">
                {set.title}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {!showAll && sets.length > 6 && (
        <div className="text-center mt-10">
          <button
            onClick={() => setShowAll(true)}
            className="bg-[#ff8c1a] text-white px-8 py-3 font-[600] hover:bg-[#e57c14] transition"
          >
            Load More
          </button>
        </div>
      )}
    </section>
  );
}
