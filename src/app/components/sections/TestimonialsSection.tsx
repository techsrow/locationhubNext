"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Bharti More",
    image: "/testimonials/1-Rajeev-Jaiswal.jpg",
    review:
      "Sets are obviously very beautiful & premium. One of the main benefits of shooting pre-wedding over here is getting outfits for both boys & girls. Staff behaviour good & overall good experience.",
  },
  {
    name: "Gaural Pundir",
    image: "/testimonials/2-Nisha-Mahendra.jpg",
    review:
      "It was a great experience. The site looks very lifelike and realistic. The food was also amazing. Overall loved the stay at Locations Hub.",
  },
  {
    name: "Rajeev Jaiswal",
    image: "/testimonials/3-Aayushi-Kasarpu.jpg",
    review:
      "Everything under one roof. Surreal sets with loads of greenery. Cooperative staff and surroundings are lush green.",
  },
  {
    name: "Aayushi Kasarpu",
    image: "/testimonials/4-Dhiraj-Pandey.jpg",
    review:
      "Almost felt like I was somewhere far away from India. These sets are subtle, classy and not over the top.",
  },
  {
    name: "Arshina Virani",
    image: "/testimonials/5-Arshina-Virani.jpg",
    review:
      "Best place for any shoot. Everything is well maintained and the owners are super polite and helpful.",
  },
  {
    name: "Arshina Virani",
    image: "/testimonials/7-Prashin-Rao.jpg",
    review:
      "Best place for any shoot. Everything is well maintained and the owners are super polite and helpful.",
  },
  {
    name: "Arshina Virani",
    image: "/testimonials/8-Rishi-Panchal.jpg",
    review:
      "Best place for any shoot. Everything is well maintained and the owners are super polite and helpful.",
  },
  {
    name: "Arshina Virani",
    image: "/testimonials/9-Bharti-More.jpg",
    review:
      "Best place for any shoot. Everything is well maintained and the owners are super polite and helpful.",
  },
  {
    name: "Arshina Virani",
    image: "/testimonials/10-Gaural-Pundir.jpg",
    review:
      "Best place for any shoot. Everything is well maintained and the owners are super polite and helpful.",
  },
  {
    name: "Arshina Virani",
    image: "/testimonials/image-1 (1).webp",
    review:
      "Best place for any shoot. Everything is well maintained and the owners are super polite and helpful.",
  },
  {
    name: "Arshina Virani",
    image: "/testimonials/image-1.webp",
    review:
      "Best place for any shoot. Everything is well maintained and the owners are super polite and helpful.",
  },
  {
    name: "Arshina Virani",
    image: "/testimonials/image-2.webp",
    review:
      "Best place for any shoot. Everything is well maintained and the owners are super polite and helpful.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="px-6 md:px-[20px] py-10 bg-white">
      {/* Heading */}
      <div className="text-center mb-14">
        <div className="inline-block border border-[#74405B] px-10 py-2">
          <h2 className="font-quicksand text-[22px] font-[700] text-[#74405B]">
            Client Reviews
          </h2>
        </div>
      </div>

      {/* Slider */}
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 5 },
        }}
        className="pb-16"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative">
              {/* Image */}
              <Image
                src={item.image}
                alt={item.name}
                width={500}
                height={700}
                className="w-full h-[520px] object-cover"
              />

            
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CTA */}
      <div className="text-center">
        <button className="bg-[#ff8c1a] text-white px-10 py-3 font-[600] hover:bg-[#e57c14] transition">
          Book Now
        </button>
      </div>
    </section>
  );
}
