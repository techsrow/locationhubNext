"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUp } from "lucide-react";

const galleryImages = [
  "/images/makeup-artits/wmremove-transformed.webp",
  "/images/makeup-artits/2.jpg",
  "/images/makeup-artits/3.jpg",
  "/images/makeup-artits/4.jpg",
  "/images/makeup-artits/5.jpg",
  "/images/makeup-artits/6.jpg",
 
  "/images/makeup-artits/8.jpg",
  "/images/makeup-artits/9.webp",
  "/images/makeup-artits/10-1.jpg",
  "/images/makeup-artits/11-1.jpg",
  "/images/makeup-artits/12-1.jpg",
  "/images/makeup-artits/13.jpg",
  "/images/makeup-artits/14.jpg",
  "/images/makeup-artits/15.jpg",
  "/images/makeup-artits/16.jpg",
  "/images/makeup-artits/17.png",
  "/images/makeup-artits/18.webp",
  "/images/makeup-artits/19.jpg",
  "/images/makeup-artits/20.jpg",
  "/images/makeup-artits/21.jpg",
  "/images/makeup-artits/22.jpg",
  "/images/makeup-artits/wmremove-transformed.jpeg",
  "/images/makeup-artits/wmremove-transformed.webp",
  
];

export default function MakeupArtistPage() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <div className="bg-[#f3f0f2] min-h-screen relative">

      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* ================= LEFT COLUMN (STICKY) ================= */}
          <div className="lg:sticky lg:top-28 self-start">

            <h1 className="font-['Quicksand'] text-[22px] font-bold text-[#74405B] mb-6">
              Makeup Artist
            </h1>

            <div className="space-y-3 font-['Quicksand'] text-[18px] font-bold text-[#74405B] mb-8">
              <div>• Professional Bridal Makeup</div>
              <div>• HD & Airbrush Makeup Available</div>
              <div>• Hair Styling Included</div>
              <div>• Experienced Artists</div>
              <div>• Premium Quality Products</div>
              <div>• Cost - Rs 12,000 onwards</div>
            </div>

            <div className="font-['Quicksand'] text-[15px] leading-[30px] text-[#74405B] font-medium space-y-6">
              <p>
                Our professional makeup artists ensure you look your absolute best for your special day.
                We use premium quality products and modern techniques to enhance your natural beauty.
              </p>
              <p>
                Whether it is bridal makeup, engagement shoots, or pre wedding photoshoots,
                our artists deliver flawless results that look stunning both in person and on camera.
              </p>
            </div>

          </div>

          {/* ================= RIGHT GALLERY ================= */}
          <div className="space-y-6">
            {galleryImages.map((src, index) => (
              <div
                key={index}
                className="relative w-full h-[90vh] cursor-pointer overflow-hidden"
                onClick={() => setActiveImage(src)}
              >
                <Image
                  src={src}
                  alt="Makeup Artist"
                  fill
                  className="object-cover hover:scale-105 transition duration-500"
                />
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ================= LIGHTBOX ================= */}
      {activeImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setActiveImage(null)}
        >
          <div className="relative w-[90%] max-w-3xl h-[80vh]">
            <Image
              src={activeImage}
              alt="Preview"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* ================= SCROLL TO TOP BUTTON ================= */}
      <ScrollToTopButton />

      {/* ================= WHATSAPP FLOATING BUTTON ================= */}
      <a
        href="https://wa.me/919920060062"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition z-40"
      >
        <span className="text-white text-2xl">💬</span>
      </a>

    </div>
  );
}

/* ================= SCROLL BUTTON COMPONENT ================= */
function ScrollToTopButton() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollTop}
      className="fixed right-6 bottom-24 bg-[#74405B] w-12 h-12 rounded-md flex items-center justify-center text-white shadow-lg hover:scale-110 transition z-40"
    >
      <ArrowUp size={20} />
    </button>
  );
}
