"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    image: "/slider/slider-1.jpg",
    title: "Premium Shoot Locations",
    subtitle: "Perfect for Films & Photography",
  },
  {
    id: 2,
    image: "/slider/slider-1.jpg",
    title: "Pre Wedding Shoots",
    subtitle: "Create timeless memories",
  },
  {
    id: 3,
    image: "/slider/slider-1.jpg",
    title: "Complete Setup & Services",
    subtitle: "Everything under one roof",
  },
];

export default function FadeSlider() {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[110vh] overflow-hidden mt-0">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <Image
            src={slide.image}
            alt={slide.title}
           
            fill
            priority={index === 0}
            className="object-contain"
          />

          {/* Overlay */}
          <div className="absolute inset-0 "></div>

          {/* Content */}
         
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === current ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
