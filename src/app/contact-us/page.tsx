"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

export default function ContactUsPage() {
  return (
    <main className="w-full">
      {/* MAP SECTION */}
      <section className="w-full h-[380px]">
        <iframe
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Plot%20No%20648,%20Nadsur%20Village,%20Khopoli%20Pali%20Road,%20Raigad,%20Maharashtra%20410205&output=embed"
        ></iframe>
      </section>

      {/* CONTACT INFO */}
      <section className="bg-white py-10 px-6 text-center">
        <div className="inline-block border border-[#74405B] px-10 py-2 mb-10">
          <h2 className="font-quicksand text-[22px] font-[700] text-[#74405B]">
            Contact Info
          </h2>
        </div>

        <p className="text-[13px]  text-[#74405B] max-w-[900px] cheading mx-auto leading-6 mb-6">
          Plot No 648, Nadsur Village, Khopoli Pali Road, Raigad, Sudhagad,
          Maharashtra 410205
          <br />
          <span className="text-orange-500 csubheading">Check out our location</span>
        </p>

        <div className="w-[280px] h-[1px] bg-[#74405B] mx-auto my-6"></div>

        <p className="text-[14px] text-[#74405B] mb-1 cheading">
          +91 99200 60062
        </p>
        <span className="text-orange-500 text-xs csubheading">Questions? Call us</span>

        <div className="w-[280px] h-[1px] bg-[#74405B] mx-auto my-6"></div>

        <p className="text-[14px] text-[#74405B] mb-1 cheading">
          hello@locationshub.in
        </p>
        <span className="text-orange-500 text-xs csubheading">Drop us a line</span>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-4 mt-6 text-[#74405B]">
          <FaFacebookF />
          <FaInstagram />
          <FaYoutube />
          <FaWhatsapp />
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="bg-light py-10 px-6 bg-secondary">
        <div className="text-center mb-12">
          <div className="inline-block border border-[#74405B] px-10 py-2">
            <h2 className="font-quicksand text-[22px] font-[700] text-[#74405B]">
              Enquiry Form
            </h2>
          </div>

          <p className="text-[#74405B] text-[20px] mt-4 text-sm font-[600]">
            Wanna shoot with us ?
          </p>

          <p className="text-xs  mt-2 text-orange-500">
            Please fill in the details and our contact details will get back to you
          </p>
        </div>

        {/* FORM */}
        <form className="max-w-[600px] mx-auto space-y-6">
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-transparent border-b border-[#74405B] outline-none py-2 text-sm"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-transparent border-b border-[#74405B] outline-none py-2 text-sm"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full bg-transparent border-b border-[#74405B] outline-none py-2 text-sm"
          />

          <textarea
            placeholder="Enter your message..."
            rows={4}
            className="w-full bg-transparent border border-[#74405B] outline-none p-3 text-sm resize-none"
          ></textarea>

          <button
            type="submit"
            className="bg-[#74405B] text-white px-6 py-2 text-sm hover:bg-[#5f3249] transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
