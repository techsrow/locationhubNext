"use client";

import Image from "next/image";

const propsData = [
  {
    title: "CYCLES",
    price: "Free",
    image: "/images/props/cycle.jpg",
  },
  {
    title: "GUITAR & PICNIC SETUP",
    price: "Free",
    image: "/images/props/guitar-and-picnic-setup.jpg",
  },
  {
    title: "Godox SL 200 - 200w",
    price: "Rs 500 (2 Hours)",
    image: "/images/props/led-spot-light.jpg",
  },
  {
    title: "SMOKE MACHINE",
    price: "Free",
    image: "/images/props/smokemachine1.jpg",
  },
  {
    title: "MARRY ME SETUP",
    price: "Free",
    image: "/images/props/marry-me.jpg",
  },
  {
    title: "Steam Iron",
    price: "Rs 150",
    image: "/images/props/steam-iron.jpg",
  },
  {
    title: "BLUETOOTH SPEAKER",
    price: "Rs 500 (6 Hours)",
    image: "/images/props/boat.jpg",
  },
  {
    title: "BUBBLE MACHINE",
    price: "Free",
    image: "/images/props/bubble-machine.jpg",
  },
  {
    title: "BLOWER",
    price: "Free",
    image: "/images/props/blower-for-site.jpg",
  },
];

export default function PropsPage() {
  return (
    <div className="bg-[#f3f0f2] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {propsData.map((item, index) => (
            <div key={index} className="bg-[#e9e3e6]">

              {/* Image */}
              <div className="relative w-full h-[250px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-['Quicksand'] text-[15px] font-bold text-[#74405B] uppercase tracking-wide">
                  {item.title}
                </h3>

                <p className="font-['Quicksand'] text-[14px] text-[#ff7905] mt-1 font-medium">
                  {item.price}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}
