import Image from "next/image";

const services = [
  { name: "Photographer", image: "/services/1-Photographer.png" },
  { name: "Cinematographer", image: "/services/2-cinematographer.png" },
  { name: "Makeup", image: "/services/3-makeup.png" },
  { name: "Restaurant", image: "/services/4-restaurant.png" },
  { name: "Props", image: "/services/5-props.png" },
  {
    name: "Overnight\nAccommodation",
    image: "/services/7-over-night-accommodation.png",
  },
  { name: "Costumes", image: "/services/6-Costime-services-1.png" },
];

export default function AddOnServicesParallax() {
  return (
    <section
      className="relative w-full bg-fixed bg-center bg-cover py-10"
      style={{
        backgroundImage: "url('/parallax/add-on-services-bg.jpg')",
      }}
    >
      {/* MAROON OVERLAY */}
     <div className="absolute inset-0 bg-[#4B1D33]/25 transition-all duration-300"></div>


      {/* CONTENT */}
      <div className="relative z-10 px-6 md:px-[100px] text-center text-white">
        {/* Heading */}
        <div className="inline-block border border-white px-8 py-2 mb-14">
          <h2 className="font-quicksand text-[22px] font-[700]">
            Add on services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 max-w-[900px] mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-4"
            >
              <Image
                src={service.image}
                alt={service.name}
                width={150}
                height={150}
                className="object-contain"
              />
              <span className="text-sm font-[600] whitespace-pre-line">
                {service.name}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16">
          <button className="bg-[#ff8c1a] text-white px-10 py-3 font-[600] hover:bg-[#e57c14] transition">
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
}
